# Iron Oath Data Protector - Chrome Extension Setup Guide

A Chrome Extension (Manifest V3) built with TypeScript for data protection functionality.

## 🚀 Features

- **Manifest V3** - Latest Chrome extension platform
- **TypeScript** - Full type safety across all scripts
- **Vite Build System** - Fast bundling for multiple entry points
- **Plain HTML/CSS/TS** - No frameworks, lightweight and performant
- **ESLint + Prettier** - Code quality and formatting
- **Background Service Worker** - Handles extension lifecycle
- **Content Script** - Interacts with web pages (stub)
- **Popup UI** - User interface with form and status display

## 📁 Project Structure

```
Iron Oath Data Protector/
├── src/
│   ├── background/         # Background service worker
│   │   └── index.ts
│   ├── popup/              # Extension popup UI
│   │   ├── index.html
│   │   ├── popup.ts
│   │   └── popup.css
│   ├── content/            # Content scripts
│   │   └── index.ts
│   └── shared/             # Shared utilities and types
│       ├── api.ts          # API client (stub)
│       └── types.ts        # TypeScript types
├── public/
│   ├── manifest.json       # Extension manifest
│   └── icons/              # Extension icons (placeholders)
├── dist/                   # Build output (generated)
├── package.json
├── tsconfig.json
├── vite.config.ts
└── .eslintrc.json
```

## 🛠️ Setup

### Prerequisites

- Node.js (v18 or higher)
- npm (v9 or higher)
- Google Chrome

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Build the extension:**
   ```bash
   npm run build
   ```

3. **Load in Chrome:**
   - Open Chrome and navigate to `chrome://extensions/`
   - Enable "Developer mode" (top right)
   - Click "Load unpacked"
   - Select the `dist` folder from this project

## 📜 NPM Scripts

- **`npm run dev`** - Build in watch mode (auto-rebuilds on file changes)
- **`npm run build`** - Production build with type checking
- **`npm run lint`** - Run ESLint to check code quality
- **`npm run lint:fix`** - Fix ESLint errors automatically
- **`npm run format`** - Format code with Prettier

## 🔧 Development

### Watch Mode

During development, use watch mode to automatically rebuild on file changes:

```bash
npm run dev
```

After making changes, go to `chrome://extensions/` and click the refresh icon on your extension.

### Project Components

#### Background Service Worker
[src/background/index.ts](src/background/index.ts) - Handles:
- Extension lifecycle events
- Message passing between components
- Background tasks and storage

#### Popup UI
[src/popup/](src/popup/) - Contains:
- `index.html` - Popup structure
- `popup.ts` - UI logic and event handling
- `popup.css` - Styling

The popup includes:
- URL input field
- Submit button
- Status display
- Result section

#### Content Script
[src/content/index.ts](src/content/index.ts) - Stub implementation for:
- DOM interaction
- Page analysis
- Communication with background worker

#### Shared Utilities
[src/shared/](src/shared/) - Contains:
- `types.ts` - TypeScript interfaces and types
- `api.ts` - API client utilities (stub functions)

### API Client

The API client in [src/shared/api.ts](src/shared/api.ts) provides typed stub functions for future backend integration:

- `submitUrl()` - Submit URL for processing
- `getUrlStatus()` - Check processing status
- `fetchSettings()` - Get user settings
- `updateSettings()` - Update user settings
- `authenticate()` - User authentication
- `logEvent()` - Analytics logging
- `checkApiHealth()` - API health check

All functions are currently stubs that log to console. Implement actual network logic as needed.

## 🎨 Customization

### Icons

Replace placeholder icons in `public/icons/` with actual PNG files:
- `icon16.png` (16×16px)
- `icon48.png` (48×48px)
- `icon128.png` (128×128px)

### Manifest

Edit [public/manifest.json](public/manifest.json) to:
- Add permissions
- Configure content script matching patterns
- Update extension metadata

### Styling

Modify [src/popup/popup.css](src/popup/popup.css) to customize the popup appearance.

## 🏗️ Build System

The project uses Vite to bundle multiple entry points:
- Background service worker
- Popup HTML/JS/CSS
- Content script

Configuration in [vite.config.ts](vite.config.ts) includes:
- TypeScript path aliases (`@/` → `src/`)
- Proper output directory structure
- Manifest and public file copying
- HTML path fixing for Chrome extension compatibility

## 📝 TypeScript Configuration

TypeScript is configured for Chrome extension development:
- Target: ES2020
- Module: ESNext
- Strict type checking enabled
- Chrome and Node types included
- Path aliases for cleaner imports

## 🧪 Testing in Chrome

1. Build the extension: `npm run build`
2. Open Chrome: `chrome://extensions/`
3. Enable "Developer mode"
4. Click "Load unpacked"
5. Select the `dist` folder
6. Click the extension icon to open the popup
7. Test the URL input and submission

### Debugging

- **Popup**: Right-click the popup and select "Inspect"
- **Background Worker**: Click "service worker" link in extension details
- **Content Script**: Open DevTools on the target page

Console logs from all components will help trace message flow.

## 🚧 TODO

- [ ] Replace icon placeholders with actual icons
- [ ] Implement actual API network calls in `src/shared/api.ts`
- [ ] Add error handling and retry logic
- [ ] Implement content script functionality
- [ ] Add user authentication
- [ ] Create settings page
- [ ] Add unit tests
- [ ] Add E2E tests with Playwright

## 📄 License

MIT

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run `npm run lint` and `npm run format`
5. Test in Chrome
6. Submit a pull request

---

**Note:** This extension uses Manifest V3, which is the current standard for Chrome extensions. Manifest V2 is being phased out.
