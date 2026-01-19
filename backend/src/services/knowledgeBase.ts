// Knowledge Base Service - Aggregates all course content for RAG
import { courseContent } from '../data/courseContent';
import { pageContent } from '../data/pageContent';
import { quizzes } from '../data/quizzes';
import * as fs from 'fs';
import * as path from 'path';
import mammoth from 'mammoth';

export interface KnowledgeChunk {
  id: string;
  content: string;
  source: string;
  section?: string;
  topic?: string;
  type: 'page' | 'course' | 'quiz' | 'document';
}

class KnowledgeBaseService {
  private chunks: KnowledgeChunk[] = [];
  private initialized: boolean = false;

  constructor() {
    // Initialize asynchronously
    this.buildKnowledgeBase().then(() => {
      this.initialized = true;
    }).catch((error) => {
      console.error('Error initializing knowledge base:', error);
      // Continue with empty chunks if initialization fails
      this.chunks = [];
      this.initialized = true;
    });
  }

  private async buildKnowledgeBase() {
    // Add all page content
    Object.entries(pageContent).forEach(([pageNum, content]) => {
      this.chunks.push({
        id: `page-${pageNum}`,
        content: content,
        source: `Page ${pageNum}`,
        type: 'page',
      });
    });

    // Add course content
    Object.entries(courseContent).forEach(([sectionKey, section]) => {
      // Add section overview
      this.chunks.push({
        id: `section-${sectionKey}`,
        content: `Section: ${section.title}\n\nDescription: ${section.description}\n\nDuration: ${section.estimatedDuration}\n\nTopics: ${section.topics.join(', ')}`,
        source: section.title,
        section: sectionKey,
        type: 'course',
      });

      // Add activities
      section.activities?.forEach((activity, idx) => {
        if (activity.content) {
          this.chunks.push({
            id: `activity-${sectionKey}-${idx}`,
            content: `Activity: ${activity.name}\n\n${activity.content}`,
            source: `${section.title} - ${activity.name}`,
            section: sectionKey,
            type: 'course',
          });
        }
      });
    });

    // Add quiz content (questions and answers)
    Object.entries(quizzes).forEach(([quizKey, quiz]) => {
      quiz.questions.forEach((question, idx) => {
        const questionText = question.question;
        const options = question.options?.join('\n') || '';
        const correctAnswer = question.correctAnswer || '';
        const explanation = question.explanation || '';

        this.chunks.push({
          id: `quiz-${quizKey}-q${idx}`,
          content: `Quiz Question: ${questionText}\n\nOptions:\n${options}\n\nCorrect Answer: ${correctAnswer}\n\nExplanation: ${explanation}`,
          source: `${quiz.title} - Question ${idx + 1}`,
          type: 'quiz',
        });
      });
    });

    // Try to load additional documents if they exist
    await this.loadAdditionalDocuments();
  }

  private async loadAdditionalDocuments() {
    // Load onboarding plan
    try {
      const possiblePaths = [
        path.join(__dirname, '../../../7_day_onboarding_plan.md'),
        path.join(process.cwd(), '7_day_onboarding_plan.md'),
        path.join(process.cwd(), '../7_day_onboarding_plan.md'),
      ];
      
      for (const onboardingPath of possiblePaths) {
        try {
          if (fs.existsSync(onboardingPath)) {
            const content = fs.readFileSync(onboardingPath, 'utf-8');
            // Split into sections for better search
            const sections = content.split(/\n##\s+/);
            sections.forEach((section, idx) => {
              if (section.trim()) {
                this.chunks.push({
                  id: `onboarding-plan-${idx}`,
                  content: section.trim(),
                  source: '7-Day Onboarding Plan',
                  type: 'document',
                });
              }
            });
            console.log(`✓ Loaded onboarding plan (${sections.length} sections)`);
            break;
          }
        } catch (fileError) {
          continue;
        }
      }
    } catch (error) {
      console.warn('Could not load onboarding plan:', error);
    }

    // Load extracted page content (page_1.txt through page_11.txt)
    try {
      const possiblePaths = [
        path.join(__dirname, '../../../extracted/data'),
        path.join(process.cwd(), 'extracted/data'),
        path.join(process.cwd(), '../extracted/data'),
      ];
      
      for (const extractedPath of possiblePaths) {
        try {
          if (fs.existsSync(extractedPath) && fs.statSync(extractedPath).isDirectory()) {
            // Load page files (page_1.txt to page_11.txt)
            for (let i = 1; i <= 11; i++) {
              const pageFile = path.join(extractedPath, `page_${i}.txt`);
              if (fs.existsSync(pageFile)) {
                try {
                  const content = fs.readFileSync(pageFile, 'utf-8');
                  if (content.trim()) {
                    this.chunks.push({
                      id: `extracted-page-${i}`,
                      content: content.trim(),
                      source: `Page ${i} - Extracted Content`,
                      type: 'document',
                    });
                  }
                } catch (fileError) {
                  console.warn(`Could not read page_${i}.txt:`, fileError);
                }
              }
            }
            
            // Load other text files
            const files = fs.readdirSync(extractedPath);
            files.forEach((file) => {
              if (file.endsWith('.txt') && !file.startsWith('page_')) {
                try {
                  const filePath = path.join(extractedPath, file);
                  const content = fs.readFileSync(filePath, 'utf-8');
                  if (content.trim()) {
                    this.chunks.push({
                      id: `extracted-${file}`,
                      content: content.trim(),
                      source: `Extracted: ${file.replace('.txt', '')}`,
                      type: 'document',
                    });
                  }
                } catch (fileError) {
                  console.warn(`Could not read ${file}:`, fileError);
                }
              }
            });
            
            console.log(`✓ Loaded extracted data files from ${extractedPath}`);
            break;
          }
        } catch (pathError) {
          continue;
        }
      }
    } catch (error) {
      console.warn('Could not load extracted content:', error);
    }

    // Load H2H content
    try {
      const possiblePaths = [
        path.join(__dirname, '../../../extracted/h2h'),
        path.join(process.cwd(), 'extracted/h2h'),
        path.join(process.cwd(), '../extracted/h2h'),
      ];
      
      for (const h2hPath of possiblePaths) {
        try {
          if (fs.existsSync(h2hPath) && fs.statSync(h2hPath).isDirectory()) {
            const files = fs.readdirSync(h2hPath);
            files.forEach((file) => {
              if (file.endsWith('.txt')) {
                try {
                  const filePath = path.join(h2hPath, file);
                  const content = fs.readFileSync(filePath, 'utf-8');
                  if (content.trim()) {
                    this.chunks.push({
                      id: `h2h-${file}`,
                      content: content.trim(),
                      source: `H2H Review: ${file.replace('.txt', '').replace('h2h_page_', 'Page ')}`,
                      type: 'document',
                    });
                  }
                } catch (fileError) {
                  console.warn(`Could not read H2H file ${file}:`, fileError);
                }
              }
            });
            console.log(`✓ Loaded H2H content from ${h2hPath}`);
            break;
          }
        } catch (pathError) {
          continue;
        }
      }
    } catch (error) {
      console.warn('Could not load H2H content:', error);
    }

    // Load documents from custom folder (C:\Users\Sarfaraz\Downloads\doc)
    await this.loadCustomDocuments();

    console.log(`📚 Knowledge base loaded: ${this.chunks.length} total chunks`);
  }

  private async loadCustomDocuments() {
    // Load from custom folder
    const customDocPaths = [
      'C:\\Users\\Sarfaraz\\Downloads\\doc',
      path.join(process.cwd(), 'documents'),
      path.join(process.cwd(), '../documents'),
    ];

    for (const docPath of customDocPaths) {
      try {
        if (fs.existsSync(docPath) && fs.statSync(docPath).isDirectory()) {
          console.log(`📂 Loading documents from: ${docPath}`);
          await this.loadDocumentsFromFolder(docPath);
          break;
        }
      } catch (error) {
        continue;
      }
    }

    // Load specific additional documents
    const additionalDocs = [
      'C:\\Users\\Sarfaraz\\Downloads\\Head to Head (H2H) Navigator Evals (1).docx',
    ];

    for (const docPath of additionalDocs) {
      try {
        if (fs.existsSync(docPath) && fs.statSync(docPath).isFile()) {
          console.log(`📄 Loading additional document: ${docPath}`);
          const fileName = path.basename(docPath);
          await this.loadDocxFile(docPath, fileName);
        } else {
          console.warn(`⚠ Document not found: ${docPath}`);
        }
      } catch (error) {
        console.error(`✗ Error loading document ${docPath}:`, error);
      }
    }
  }

  private async loadDocumentsFromFolder(folderPath: string, basePath: string = '') {
    try {
      const items = fs.readdirSync(folderPath);
      
      for (const item of items) {
        const itemPath = path.join(folderPath, item);
        const relativePath = basePath ? `${basePath}/${item}` : item;
        
        try {
          const stats = fs.statSync(itemPath);
          
          if (stats.isDirectory()) {
            // Recursively load from subdirectories
            await this.loadDocumentsFromFolder(itemPath, relativePath);
          } else if (stats.isFile()) {
            // Load text-based files
            const ext = path.extname(item).toLowerCase();
            
            if (ext === '.txt' || ext === '.md') {
              try {
                const content = fs.readFileSync(itemPath, 'utf-8');
                if (content.trim()) {
                  // Split large files into chunks - use larger chunks to preserve complete examples
                  const chunks = this.splitIntoChunks(content, 8000);
                  chunks.forEach((chunk, idx) => {
                    this.chunks.push({
                      id: `doc-${relativePath.replace(/[^a-zA-Z0-9]/g, '-')}-${idx}`,
                      content: chunk.trim(),
                      source: `Document: ${relativePath}${chunks.length > 1 ? ` (Part ${idx + 1})` : ''}`,
                      type: 'document',
                    });
                  });
                  console.log(`  ✓ Loaded ${item} (${chunks.length} chunks)`);
                }
              } catch (fileError) {
                console.warn(`  ✗ Could not read ${item}:`, fileError);
              }
            } else if (ext === '.html') {
              // Load HTML files and extract text content
              try {
                const htmlContent = fs.readFileSync(itemPath, 'utf-8');
                // Simple HTML to text conversion (remove tags, keep content)
                const textContent = htmlContent
                  .replace(/<script[^>]*>[\s\S]*?<\/script>/gi, '')
                  .replace(/<style[^>]*>[\s\S]*?<\/style>/gi, '')
                  .replace(/<[^>]+>/g, ' ')
                  .replace(/\s+/g, ' ')
                  .trim();
                
                if (textContent.length > 100) {
                  const chunks = this.splitIntoChunks(textContent, 8000);
                  chunks.forEach((chunk, idx) => {
                    this.chunks.push({
                      id: `doc-html-${relativePath.replace(/[^a-zA-Z0-9]/g, '-')}-${idx}`,
                      content: chunk.trim(),
                      source: `Document: ${relativePath}${chunks.length > 1 ? ` (Part ${idx + 1})` : ''}`,
                      type: 'document',
                    });
                  });
                  console.log(`  ✓ Loaded ${item} (${chunks.length} chunks)`);
                }
              } catch (fileError) {
                console.warn(`  ✗ Could not read HTML ${item}:`, fileError);
              }
            } else if (ext === '.docx') {
              // Load DOCX files and extract text content (including examples with screenshots)
              try {
                await this.loadDocxFile(itemPath, relativePath);
              } catch (error) {
                console.warn(`  ✗ Could not read DOCX ${item}:`, error);
              }
            }
          }
        } catch (itemError) {
          console.warn(`  ✗ Error processing ${item}:`, itemError);
        }
      }
    } catch (error) {
      console.warn(`Could not load documents from ${folderPath}:`, error);
    }
  }

  private async loadDocxFile(filePath: string, relativePath: string) {
    try {
      const result = await mammoth.extractRawText({ path: filePath });
      const text = result.value;
      
      if (text.trim().length > 100) {
        // DOCX files often contain examples with screenshots - preserve structure
        // Use much larger chunks to preserve complete examples and explanations
        const chunks = this.splitIntoChunks(text, 10000); // Very large chunks to preserve complete examples
        chunks.forEach((chunk, idx) => {
          this.chunks.push({
            id: `docx-${relativePath.replace(/[^a-zA-Z0-9]/g, '-')}-${idx}`,
            content: chunk.trim(),
            source: `Document: ${relativePath.replace('.docx', '')}${chunks.length > 1 ? ` (Part ${idx + 1})` : ''}`,
            type: 'document',
          });
        });
        console.log(`  ✓ Loaded ${relativePath} (${chunks.length} chunks)`);
      }
    } catch (error) {
      console.warn(`Error loading DOCX ${relativePath}:`, error);
      throw error;
    }
  }

  private splitIntoChunks(text: string, maxChunkSize: number): string[] {
    const chunks: string[] = [];
    
    // For very large chunks (like examples), try to preserve complete sections
    // Split by major section markers first (##, ###, Example:, Definition:, Error Type:, Explanation:, etc.)
    const sectionMarkers = /(?:^|\n)(?:#{1,3}\s+|Example\s*:|Definition\s*:|Error\s*Type\s*:|Explanation\s*:|Dissatisfactory\s*Output\s*:)/i;
    const sections = text.split(sectionMarkers);
    
    if (sections.length > 1) {
      // We have sections - try to keep them together
      let currentChunk = '';
      for (let i = 0; i < sections.length; i++) {
        const section = sections[i];
        if (currentChunk.length + section.length > maxChunkSize && currentChunk.length > 0) {
          chunks.push(currentChunk.trim());
          currentChunk = section;
        } else {
          currentChunk += (currentChunk ? '\n\n' : '') + section;
        }
      }
      if (currentChunk.trim()) {
        chunks.push(currentChunk.trim());
      }
    }
    
    // If no sections found or chunks are still too large, split by paragraphs
    if (chunks.length === 0 || chunks.some(chunk => chunk.length > maxChunkSize * 1.2)) {
      chunks.length = 0; // Reset
      const paragraphs = text.split(/\n\s*\n/);
      let currentChunk = '';
      
      for (const paragraph of paragraphs) {
        if (currentChunk.length + paragraph.length > maxChunkSize && currentChunk.length > 0) {
          chunks.push(currentChunk.trim());
          currentChunk = paragraph;
        } else {
          currentChunk += (currentChunk ? '\n\n' : '') + paragraph;
        }
      }
      
      if (currentChunk.trim()) {
        chunks.push(currentChunk.trim());
      }
    }
    
    // Last resort: split by sentences if still too large
    if (chunks.some(chunk => chunk.length > maxChunkSize * 1.5)) {
      const finalChunks: string[] = [];
      for (const chunk of chunks) {
        if (chunk.length <= maxChunkSize * 1.5) {
          finalChunks.push(chunk);
        } else {
          const sentences = chunk.split(/[.!?]+\s+/);
          let currentChunk = '';
          for (const sentence of sentences) {
            if (currentChunk.length + sentence.length > maxChunkSize && currentChunk.length > 0) {
              finalChunks.push(currentChunk.trim());
              currentChunk = sentence;
            } else {
              currentChunk += (currentChunk ? '. ' : '') + sentence;
            }
          }
          if (currentChunk.trim()) {
            finalChunks.push(currentChunk.trim());
          }
        }
      }
      return finalChunks.length > 0 ? finalChunks : [text];
    }
    
    return chunks.length > 0 ? chunks : [text];
  }

  // Enhanced semantic search with better matching (handles different vocabulary/synonyms)
  search(query: string, limit: number = 15): KnowledgeChunk[] {
    const queryLower = query.toLowerCase().trim();
    const queryWords = queryLower.split(/\s+/).filter((w) => w.length > 2);
    
    // Extract key terms (remove common words in multiple languages)
    const stopWords = [
      // English
      'the', 'what', 'how', 'when', 'where', 'why', 'is', 'are', 'was', 'were', 'do', 'does', 'did', 'can', 'could', 'should', 'would', 'will', 'this', 'that', 'these', 'those', 'and', 'or', 'but', 'for', 'with', 'about', 'from', 'which', 'who', 'whom',
      // Hindi (common words)
      'क्या', 'कैसे', 'कब', 'कहाँ', 'क्यों', 'यह', 'वह', 'और', 'या', 'लेकिन', 'के', 'का', 'की', 'को', 'से', 'में', 'पर',
      // Spanish
      'qué', 'cómo', 'cuándo', 'dónde', 'por', 'qué', 'es', 'son', 'era', 'fueron', 'hacer', 'puede', 'debería', 'este', 'ese', 'y', 'o', 'pero', 'para', 'con', 'sobre', 'desde',
      // French
      'quoi', 'comment', 'quand', 'où', 'pourquoi', 'est', 'sont', 'était', 'étaient', 'faire', 'peut', 'devrait', 'ce', 'cet', 'et', 'ou', 'mais', 'pour', 'avec', 'sur', 'de',
      // Generic question words
      'what', 'how', 'when', 'where', 'why', 'who', 'which'
    ];
    const keyTerms = queryWords.filter(w => !stopWords.includes(w));
    
    // Semantic synonyms and related terms mapping (helps with different vocabulary)
    const semanticMap: Record<string, string[]> = {
      'trajectory': ['trajectory', 'process', 'steps', 'path', 'journey', 'workflow', 'execution'],
      'status': ['status', 'state', 'result', 'outcome', 'mark', 'marking', 'select', 'choose'],
      'error': ['error', 'mistake', 'issue', 'problem', 'fault', 'bug', 'wrong', 'incorrect'],
      'mark': ['mark', 'select', 'choose', 'pick', 'label', 'categorize', 'classify'],
      'output': ['output', 'result', 'summary', 'response', 'answer', 'final'],
      'dissatisfactory': ['dissatisfactory', 'wrong', 'incorrect', 'bad', 'poor', 'unsatisfactory'],
      'early': ['early', 'premature', 'too soon', 'before', 'insufficient'],
      'stopping': ['stopping', 'stopped', 'stop', 'end', 'finish', 'complete'],
      'persistence': ['persistence', 'persistent', 'trying', 'effort', 'attempt'],
      'hallucination': ['hallucination', 'hallucinated', 'imagined', 'made up', 'fake'],
      'ui': ['ui', 'interface', 'button', 'element', 'click', 'interaction'],
      'time': ['time', 'date', 'temporal', 'when', 'schedule'],
      'misunderstanding': ['misunderstanding', 'misunderstood', 'wrong understanding', 'confusion'],
    };
    
    // Expand query with semantic synonyms
    const expandedTerms: string[] = [...keyTerms];
    keyTerms.forEach(term => {
      Object.keys(semanticMap).forEach(key => {
        if (term.includes(key) || semanticMap[key].some(syn => term.includes(syn))) {
          expandedTerms.push(...semanticMap[key]);
        }
      });
    });
    
    // For non-English queries, also search for English translations of key concepts
    // This helps find relevant content even if query is in another language

    // Detect if query is about trajectory status
    const isTrajectoryQuery = queryLower.includes('trajectory') || 
                              (queryLower.includes('step') && (queryLower.includes('error') || queryLower.includes('mark'))) ||
                              queryLower.includes('trajectory status');

    // Score chunks based on keyword matches
    const scoredChunks = this.chunks.map((chunk) => {
      const contentLower = chunk.content.toLowerCase();
      const sourceLower = chunk.source.toLowerCase();
      let score = 0;

      // Boost score for trajectory-related chunks when query is about trajectory
      if (isTrajectoryQuery && (contentLower.includes('trajectory status') || contentLower.includes('trajectory'))) {
        score += 150;
      }

      // Exact phrase match gets highest score
      if (contentLower.includes(queryLower)) {
        score += 200;
      }

      // Partial phrase matches (3+ word phrases)
      if (queryWords.length >= 3) {
        const phrase = queryWords.slice(0, 3).join(' ');
        if (contentLower.includes(phrase)) {
          score += 150;
        }
      }

      // Key term matches (weighted by importance) - also check semantic synonyms
      keyTerms.forEach((term) => {
        // Escape special regex characters to prevent regex errors
        const escapedTerm = term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const termRegex = new RegExp(escapedTerm, 'gi');
        const contentMatches = (contentLower.match(termRegex) || []).length;
        const sourceMatches = (sourceLower.match(termRegex) || []).length;
        
        // Content matches are more valuable
        score += contentMatches * 15;
        // Source matches get bonus
        score += sourceMatches * 30;
        
        // Check for semantic synonyms (handles different vocabulary for same concepts)
        Object.keys(semanticMap).forEach(key => {
          if (term.includes(key) || semanticMap[key].some(syn => term.includes(syn))) {
            semanticMap[key].forEach(synonym => {
              const synonymRegex = new RegExp(synonym, 'gi');
              const synonymContentMatches = (contentLower.match(synonymRegex) || []).length;
              const synonymSourceMatches = (sourceLower.match(synonymRegex) || []).length;
              // Semantic matches get slightly lower weight but still boost score
              score += synonymContentMatches * 10;
              score += synonymSourceMatches * 20;
            });
          }
        });
      });

      // All query words present gets bonus
      const allWordsPresent = queryWords.every(word => contentLower.includes(word));
      if (allWordsPresent && queryWords.length > 1) {
        score += 100;
      }

      // Title/source matches get bonus
      if (sourceLower.includes(queryLower)) {
        score += 80;
      }

      // Type-based bonuses (prefer documents and pages over quizzes)
      if (chunk.type === 'document' || chunk.type === 'page') {
        score += 10;
      }

      // Prioritize Trajectory Status content when query is about trajectory
      if (isTrajectoryQuery) {
        if (contentLower.includes('trajectory status') && 
            (contentLower.includes('marking rules') || 
             contentLower.includes('if task status') ||
             contentLower.includes('success') && contentLower.includes('failure'))) {
          score += 200; // Very high priority for Trajectory Status rules
        }
        if (contentLower.includes('trajectory') && contentLower.includes('step')) {
          score += 50; // Boost for trajectory + step content
        }
      }

      return { chunk, score };
    });

    // Sort by score and return top results
    const results = scoredChunks
      .filter((item) => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, limit)
      .map((item) => item.chunk);

    // If no results, try a more lenient search
    if (results.length === 0 && keyTerms.length > 0) {
      const lenientResults = scoredChunks
        .filter((item) => {
          const contentLower = item.chunk.content.toLowerCase();
          return keyTerms.some(term => contentLower.includes(term));
        })
        .sort((a, b) => b.score - a.score)
        .slice(0, limit)
        .map((item) => item.chunk);
      
      return lenientResults;
    }

    return results;
  }

  getAllChunks(): KnowledgeChunk[] {
    return this.chunks;
  }

  getChunkById(id: string): KnowledgeChunk | undefined {
    return this.chunks.find((chunk) => chunk.id === id);
  }
}

// Singleton instance - lazy initialization to avoid startup errors
let knowledgeBaseInstance: KnowledgeBaseService | null = null;

export const knowledgeBase = {
  getInstance(): KnowledgeBaseService {
    if (!knowledgeBaseInstance) {
      knowledgeBaseInstance = new KnowledgeBaseService();
    }
    return knowledgeBaseInstance;
  },
  search(query: string, limit?: number): KnowledgeChunk[] {
    return this.getInstance().search(query, limit);
  },
  getAllChunks(): KnowledgeChunk[] {
    return this.getInstance().getAllChunks();
  },
  getChunkById(id: string): KnowledgeChunk | undefined {
    return this.getInstance().getChunkById(id);
  }
};
