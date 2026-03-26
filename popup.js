// --- Injected Functions ---

function activateZenMode() {
  // Heuristics to find the main content element
  const selectors = ['article', 'main', '[role="main"]', '#content', '#main', '.post', '.entry-content', '.article-body'];
  let mainContent = null;
  for (const selector of selectors) {
    mainContent = document.querySelector(selector);
    if (mainContent) break;
  }

  // If no specific content found, we can't proceed reliably.
  if (!mainContent) {
    alert("Zen Reader couldn't find the main content on this page.");
    return;
  }

  // Style the body for a clean reading experience
  document.body.innerHTML = mainContent.innerHTML;
  document.body.style.backgroundColor = '#f9f9f9';
  document.body.style.color = '#333';
  document.body.style.fontFamily = 'Georgia, serif';
  document.body.style.lineHeight = '1.8';
  document.body.style.maxWidth = '800px';
  document.body.style.margin = '40px auto';
  document.body.style.padding = '20px';
  document.body.style.fontSize = '18px';
}

function applyTheme(theme) {
  const themes = {
    light: { bg: '#f9f9f9', text: '#333' },
    dark: { bg: '#1e1e1e', text: '#e0e0e0' },
    sepia: { bg: '#f4e8d1', text: '#5b4636' },
  };

  const selectedTheme = themes[theme];
  if (selectedTheme) {
    document.body.style.backgroundColor = selectedTheme.bg;
    document.body.style.color = selectedTheme.text;
    // Persist the theme choice
    chrome.storage.sync.set({ zen_reader_theme: theme });
  }
}

// --- Popup Event Listeners ---

document.addEventListener('DOMContentLoaded', () => {
  const cleanBtn = document.getElementById('clean-btn');
  const lightThemeBtn = document.getElementById('light-theme-btn');
  const darkThemeBtn = document.getElementById('dark-theme-btn');
  const sepiaThemeBtn = document.getElementById('sepia-theme-btn');
  const resetBtn = document.getElementById('reset-btn');

  async function getCurrentTab() {
    let queryOptions = { active: true, currentWindow: true };
    let [tab] = await chrome.tabs.query(queryOptions);
    return tab;
  }

  cleanBtn.addEventListener('click', async () => {
    const tab = await getCurrentTab();
    if (tab) {
      chrome.scripting.executeScript(
        {
          target: { tabId: tab.id },
          function: activateZenMode,
        },
        () => {
          // After cleaning, apply the stored theme
          chrome.storage.sync.get(['zen_reader_theme'], (result) => {
            if (result.zen_reader_theme) {
              chrome.scripting.executeScript({
                target: { tabId: tab.id },
                function: applyTheme,
                args: [result.zen_reader_theme],
              });
            }
          });
        }
      );
    }
  });

  function handleThemeClick(theme) {
    return async () => {
      const tab = await getCurrentTab();
      if (tab) {
        chrome.scripting.executeScript({
          target: { tabId: tab.id },
          function: applyTheme,
          args: [theme],
        });
      }
    };
  }

  lightThemeBtn.addEventListener('click', handleThemeClick('light'));
  darkThemeBtn.addEventListener('click', handleThemeClick('dark'));
  sepiaThemeBtn.addEventListener('click', handleThemeClick('sepia'));

  resetBtn.addEventListener('click', async () => {
    const tab = await getCurrentTab();
    if (tab) {
      chrome.tabs.reload(tab.id);
      window.close(); // Close the popup
    }
  });
});
