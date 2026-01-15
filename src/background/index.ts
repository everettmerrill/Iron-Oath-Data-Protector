/**
 * Background Service Worker (Manifest V3)
 * Handles extension lifecycle, message passing, and background tasks
 */

import type { MessageType, MessagePayload, MessageResponse } from '@/shared/types';

// Service worker install event
chrome.runtime.onInstalled.addListener((details) => {
  console.log('Extension installed:', details.reason);
  
  if (details.reason === 'install') {
    // Perform first-time installation tasks
    initializeExtension();
  } else if (details.reason === 'update') {
    // Handle extension updates
    console.log('Extension updated to version:', chrome.runtime.getManifest().version);
  }
});

/**
 * Initialize extension on first install
 */
async function initializeExtension(): Promise<void> {
  try {
    // Set default storage values
    await chrome.storage.local.set({
      initialized: true,
      settings: {
        autoProtect: false,
      },
    });
    console.log('Extension initialized successfully');
  } catch (error) {
    console.error('Failed to initialize extension:', error);
  }
}

/**
 * Handle messages from popup or content scripts
 */
chrome.runtime.onMessage.addListener(
  (
    message: MessagePayload,
    sender: chrome.runtime.MessageSender,
    sendResponse: (response: MessageResponse) => void
  ) => {
    console.log('Received message:', message.type, 'from', sender.tab?.id || 'popup');

    // Handle different message types
    switch (message.type as MessageType) {
      case 'PROCESS_URL':
        handleProcessUrl(message.data as string)
          .then((result) => sendResponse({ success: true, data: result }))
          .catch((error) => sendResponse({ success: false, error: error.message }));
        break;

      case 'GET_STATUS':
        handleGetStatus()
          .then((result) => sendResponse({ success: true, data: result }))
          .catch((error) => sendResponse({ success: false, error: error.message }));
        break;

      default:
        sendResponse({ success: false, error: 'Unknown message type' });
    }

    // Return true to indicate async response
    return true;
  }
);

/**
 * Handle URL processing request
 */
async function handleProcessUrl(url: string): Promise<{ processed: boolean; message: string }> {
  console.log('Processing URL:', url);
  
  // TODO: Implement actual URL processing logic
  // This is a stub that simulates async processing
  await new Promise((resolve) => setTimeout(resolve, 500));
  
  return {
    processed: true,
    message: `URL ${url} processed successfully`,
  };
}

/**
 * Handle status request
 */
async function handleGetStatus(): Promise<{ active: boolean; message: string }> {
  // TODO: Implement actual status checking logic
  return {
    active: true,
    message: 'Extension is active and running',
  };
}

/**
 * Listen for browser action clicks (optional)
 */
chrome.action.onClicked.addListener((tab) => {
  console.log('Extension icon clicked on tab:', tab.id);
  // The popup will handle UI, so this is only logged for debugging
});

// Keep the service worker alive with periodic pings if needed
// Note: Service workers should be event-driven, not long-running
console.log('Background service worker loaded');
