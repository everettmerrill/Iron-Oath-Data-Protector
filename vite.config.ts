import { defineConfig } from 'vite';
import { resolve } from 'path';
import { mkdirSync, existsSync, readFileSync, writeFileSync, rmSync } from 'fs';

export default defineConfig({
  publicDir: 'public',
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        // Popup entry point
        popup: resolve(__dirname, 'src/popup/index.html'),
        // Background service worker entry point
        background: resolve(__dirname, 'src/background/index.ts'),
        // Content script entry point
        content: resolve(__dirname, 'src/content/index.ts'),
      },
      output: {
        entryFileNames: (chunkInfo) => {
          // Place each script in its appropriate directory
          if (chunkInfo.name === 'background') {
            return 'background/index.js';
          }
          if (chunkInfo.name === 'content') {
            return 'content/index.js';
          }
          if (chunkInfo.name === 'popup') {
            return 'popup/index.js';
          }
          return '[name].js';
        },
        chunkFileNames: 'chunks/[name]-[hash].js',
        assetFileNames: (assetInfo) => {
          // Keep HTML files in their respective directories
          if (assetInfo.name?.endsWith('.html')) {
            return 'popup/[name][extname]';
          }
          // Keep CSS files in their respective directories
          if (assetInfo.name?.endsWith('.css')) {
            return 'popup/[name][extname]';
          }
          return 'assets/[name]-[hash][extname]';
        },
      },
    },
    // Generate source maps for easier debugging
    sourcemap: process.env.NODE_ENV === 'development',
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
    },
  },
  plugins: [
    {
      name: 'post-build-fixes',
      closeBundle() {
        // Move popup HTML to correct location
        const srcHtml = resolve(__dirname, 'dist/src/popup/index.html');
        const destHtml = resolve(__dirname, 'dist/popup/index.html');
        const destDir = resolve(__dirname, 'dist/popup');
        const srcDir = resolve(__dirname, 'dist/src');
        
        try {
          if (existsSync(srcHtml)) {
            if (!existsSync(destDir)) {
              mkdirSync(destDir, { recursive: true });
            }
            
            // Read the HTML content
            let htmlContent = readFileSync(srcHtml, 'utf-8');
            
            // Fix paths to use relative paths without leading slashes
            htmlContent = htmlContent
              .replace(/src="\/popup\//g, 'src="./')
              .replace(/href="\/popup\//g, 'href="./');
            
            // Write the fixed HTML
            writeFileSync(destHtml, htmlContent);
            
            // Clean up the duplicate src directory
            if (existsSync(srcDir)) {
              rmSync(srcDir, { recursive: true, force: true });
            }
            
            console.log('✓ Moved and fixed popup HTML');
          }
        } catch (error) {
          console.error('Failed to process popup HTML:', error);
        }
      },
    },
  ],
});
