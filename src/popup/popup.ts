/**
 * Popup UI Logic
 * Handles form submission and communication with background service worker
 */

import type { MessagePayload, MessageResponse } from '@/shared/types';

// DOM elements
const form = document.getElementById('urlForm') as HTMLFormElement;
const urlInput = document.getElementById('urlInput') as HTMLInputElement;
const submitBtn = document.getElementById('submitBtn') as HTMLButtonElement;
const statusText = document.getElementById('statusText') as HTMLParagraphElement;
const resultDiv = document.getElementById('result') as HTMLDivElement;
const resultText = document.getElementById('resultText') as HTMLParagraphElement;

/**
 * Initialize popup
 */
async function init() {
  console.log('Popup initialized');
  
  // Load saved settings from storage
  try {
    const data = await chrome.storage.local.get(['settings']);
    if (data.settings) {
      console.log('Loaded settings:', data.settings);
    }
  } catch (error) {
    console.error('Failed to load settings:', error);
  }

  // Check background service worker status
  checkStatus();
}

/**
 * Check extension status
 */
async function checkStatus() {
  try {
    const response = await sendMessageToBackground({
      type: 'GET_STATUS',
      data: null,
    });

    if (response.success && response.data) {
      const data = response.data as { message: string };
      updateStatus(data.message, 'success');
    } else {
      updateStatus('Failed to get status', 'error');
    }
  } catch (error) {
    console.error('Status check failed:', error);
    updateStatus('Error checking status', 'error');
  }
}

/**
 * Handle form submission
 */
form.addEventListener('submit', async (e: Event) => {
  e.preventDefault();
  
  const url = urlInput.value.trim();
  
  if (!url) {
    updateStatus('Please enter a URL', 'error');
    return;
  }

  // Validate URL format
  try {
    new URL(url);
  } catch {
    updateStatus('Invalid URL format', 'error');
    return;
  }

  // Disable form during processing
  setFormEnabled(false);
  updateStatus('Processing...', 'loading');
  hideResult();

  try {
    const response = await sendMessageToBackground({
      type: 'PROCESS_URL',
      data: url,
    });

    if (response.success && response.data) {
      const data = response.data as { message: string };
      updateStatus('Success!', 'success');
      showResult(data.message);
    } else {
      updateStatus(response.error || 'Processing failed', 'error');
    }
  } catch (error) {
    console.error('Failed to process URL:', error);
    updateStatus('Error processing URL', 'error');
  } finally {
    setFormEnabled(true);
  }
});

/**
 * Send message to background service worker
 */
function sendMessageToBackground(message: MessagePayload): Promise<MessageResponse> {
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
 * Update status message
 */
function updateStatus(message: string, type: 'success' | 'error' | 'loading') {
  statusText.textContent = message;
  statusText.className = `status-${type}`;
}

/**
 * Show result section
 */
function showResult(message: string) {
  resultText.textContent = message;
  resultDiv.classList.remove('hidden');
}

/**
 * Hide result section
 */
function hideResult() {
  resultDiv.classList.add('hidden');
}

/**
 * Enable/disable form controls
 */
function setFormEnabled(enabled: boolean) {
  urlInput.disabled = !enabled;
  submitBtn.disabled = !enabled;
}

// Initialize on load
init();
