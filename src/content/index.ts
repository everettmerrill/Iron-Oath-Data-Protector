/**
 * Content Script
 * Runs in the context of web pages
 * Can interact with the DOM and communicate with the background service worker
 */

import type { MessagePayload, MessageResponse } from '@/shared/types';

console.log('Content script loaded');

/**
 * Initialize content script
 */
function init() {
  console.log('Content script initialized on:', window.location.href);
  
  // TODO: Add DOM manipulation or page analysis logic here
  // Example: Monitor form submissions, analyze page content, etc.
}

/**
 * Listen for messages from background or popup
 */
chrome.runtime.onMessage.addListener(
  (
    message: MessagePayload,
    sender: chrome.runtime.MessageSender,
    sendResponse: (response: MessageResponse) => void
  ) => {
    console.log('Content script received message:', message.type);

    // Handle messages sent to content script
    switch (message.type) {
      case 'ANALYZE_PAGE':
        handleAnalyzePage()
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
 * Analyze current page (stub implementation)
 */
async function handleAnalyzePage(): Promise<{ url: string; title: string }> {
  // TODO: Implement actual page analysis logic
  return {
    url: window.location.href,
    title: document.title,
  };
}

/**
 * Send message to background service worker (stub - currently unused)
 * Uncomment when implementing content-to-background communication
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function _sendMessageToBackground(message: MessagePayload): Promise<MessageResponse> {
  return new Promise((resolve, reject) => {
    chrome.runtime.sendMessage(message, (response: MessageResponse) => {
      if (chrome.runtime.lastError) {
        reject(new Error(chrome.runtime.lastError.message));
      } else {
        resolve(response);
      }
    });
  });
}

/**
 * Example: Monitor DOM changes (stub - currently unused)
 * Uncomment when implementing DOM observation
 */
// eslint-disable-next-line @typescript-eslint/no-unused-vars
function _setupDOMObserver() {
  // TODO: Implement MutationObserver if needed
  const observer = new MutationObserver((mutations) => {
    console.log('DOM mutations detected:', mutations.length);
  });

  // Observe configuration
  observer.observe(document.body, {
    childList: true,
    subtree: true,
  });

  return observer;
}

// Initialize on load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
