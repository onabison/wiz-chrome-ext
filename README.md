# Zendesk Image Fixer

This Chrome extension replaces `support.wiz.io` with `wizio.zendesk.com` in image URLs on the active page, fixing broken images in Zendesk tickets.

## Files

- `manifest.json`: The core configuration file for the extension.
- `popup.html`: The HTML for the popup UI that appears when you click the extension icon.
- `popup.js`: The JavaScript that powers the popup. It injects the image-fixing code into the active page.
- `images/`: This folder needs to be created by you to hold the extension icons.

## How to Install

1.  Create an `images` folder inside the `zendesk-image-fixer` directory.
2.  Place your icon files (`icon16.png`, `icon48.png`, `icon128.png`) inside the `images` folder. You can use any simple PNG images for now.
3.  Open Google Chrome and navigate to `chrome://extensions/`.
4.  In the top-right corner, toggle on **Developer mode**.
5.  Click the **Load unpacked** button.
6.  Select the `zendesk-image-fixer` folder.

The extension icon should now appear in your browser's toolbar. Navigate to a Zendesk ticket with broken images and click the icon to test it!