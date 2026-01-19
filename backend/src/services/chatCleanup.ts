// Chat cleanup service - deletes expired chat messages (older than 1 day)
import { supabase } from '../config/database';

class ChatCleanupService {
  private cleanupInterval: NodeJS.Timeout | null = null;
  private readonly CLEANUP_INTERVAL_MS = 60 * 60 * 1000; // Run every hour

  start() {
    console.log('🧹 Starting chat cleanup service...');
    
    // Run cleanup immediately on start
    this.cleanup();

    // Then run cleanup every hour
    this.cleanupInterval = setInterval(() => {
      this.cleanup();
    }, this.CLEANUP_INTERVAL_MS);
  }

  stop() {
    if (this.cleanupInterval) {
      clearInterval(this.cleanupInterval);
      this.cleanupInterval = null;
      console.log('🧹 Chat cleanup service stopped');
    }
  }

  private async cleanup() {
    try {
      const now = new Date().toISOString();
      
      // Delete all messages where expiresAt is in the past
      const { data, error } = await supabase
        .from('chat_messages')
        .delete()
        .lt('expiresAt', now);

      if (error) {
        console.error('❌ Chat cleanup error:', error);
        return;
      }

      // Note: Supabase delete doesn't return count, but we log success
      console.log(`✅ Chat cleanup completed at ${new Date().toISOString()}`);
    } catch (error) {
      console.error('❌ Chat cleanup failed:', error);
    }
  }
}

export const chatCleanupService = new ChatCleanupService();
