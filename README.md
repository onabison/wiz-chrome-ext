# Zen Reader - Chrome Extension

This is a simple Chrome extension to clean up article pages for a better reading experience.

**Note:** Activating "Zen Mode" will replace the current page's content with only the main article text. To go back, you must use the "Reset Page" button in the extension popup, which reloads the page.

## Files

- `manifest.json`: The core configuration file for the extension (Manifest V3).
- `popup.html`: The HTML for the popup UI that appears when you click the extension icon.
- `popup.js`: The JavaScript that powers the popup UI. It handles button clicks and injects code into the active page to perform the cleanup and apply themes.
- `styles.css`: Basic CSS for styling the popup.
- `images/`: This folder should contain the icons for the extension. You will need to create these yourself.
    - `icon16.png`: 16x16 icon for the toolbar.
    - `icon48.png`: 48x48 icon for the extensions page.
    - `icon128.png`: 128x128 icon for the Chrome Web Store.

## How to Install

1.  Create an `images` folder inside `wiz-project-ext`.
2.  Place your `icon16.png`, `icon48.png`, and `icon128.png` files inside the `images` folder. You can find placeholder icons online for now.
3.  Open Google Chrome.
4.  Navigate to `chrome://extensions/`.
5.  In the top-right corner, enable **Developer mode**.
6.  Click the **Load unpacked** button.
7.  Select the `wiz-project-ext` folder containing all these files.

The extension icon should now appear in your browser's toolbar. Navigate to an article and try it out!
