/**
 * Shared TypeScript types for the extension
 */

/**
 * Message types for communication between components
 */
export type MessageType = 'PROCESS_URL' | 'GET_STATUS' | 'ANALYZE_PAGE';

/**
 * Message payload structure
 */
export interface MessagePayload {
  type: MessageType;
  data: unknown;
}

/**
 * Message response structure
 */
export interface MessageResponse {
  success: boolean;
  data?: unknown;
  error?: string;
}

/**
 * Extension settings
 */
export interface ExtensionSettings {
  autoProtect: boolean;
  apiEndpoint?: string;
}

/**
 * API Response types (for future backend integration)
 */
export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

/**
 * URL processing result
 */
export interface UrlProcessResult {
  processed: boolean;
  message: string;
  timestamp?: number;
}

/**
 * Page analysis result
 */
export interface PageAnalysisResult {
  url: string;
  title: string;
  timestamp: number;
}
