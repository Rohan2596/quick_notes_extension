document.addEventListener('DOMContentLoaded', () => {
    const noteArea = document.getElementById('note');
    const status = document.getElementById('status');
    const themeToggle = document.getElementById('themeToggle');
    const copyBtn = document.getElementById('copyBtn');
    const body = document.body;

    // 1. Load Data & Theme Preference from local storage
    chrome.storage.local.get(['quickNote', 'theme'], (result) => {
        // Restore the note content
        if (result.quickNote) {
            noteArea.value = result.quickNote;
        }
        
        // Restore the theme preference
        if (result.theme === 'dark') {
            body.classList.add('dark-mode');
            themeToggle.textContent = '☀️';
        } else {
            themeToggle.textContent = '🌙';
        }
    });

    // 2. Auto-Save with Debounce (prevents excessive writing to disk)
    let timeout = null;
    noteArea.addEventListener('input', () => {
        clearTimeout(timeout);
        timeout = setTimeout(() => {
            chrome.storage.local.set({ 'quickNote': noteArea.value }, () => {
                showStatus("Saved");
            });
        }, 500); // Saves 500ms after the user stops typing
    });

    // 3. Copy to Clipboard Feature
    copyBtn.addEventListener('click', () => {
        const textToCopy = noteArea.value;
        
        if (!textToCopy.trim()) {
            showStatus("Nothing to copy!");
            return;
        }

        navigator.clipboard.writeText(textToCopy).then(() => {
            showStatus("Copied!");
        }).catch(err => {
            console.error('Copy failed:', err);
            showStatus("Error copying");
        });
    });

    // 4. Theme Toggle Logic
    themeToggle.addEventListener('click', () => {
        const isDark = body.classList.toggle('dark-mode');
        themeToggle.textContent = isDark ? '☀️' : '🌙';
        
        // Save preference so it persists on next open
        chrome.storage.local.set({ 'theme': isDark ? 'dark' : 'light' });
    });

    // 5. Visual Feedback Helper
    function showStatus(msg) {
        status.textContent = msg;
        status.classList.add('show');
        
        // Hide the status message after 1.5 seconds
        setTimeout(() => {
            status.classList.remove('show');
        }, 1500);
    }
});