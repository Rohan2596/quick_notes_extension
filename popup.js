const noteArea = document.getElementById('note');
const status = document.getElementById('status');

// Load note on popup open
chrome.storage.local.get(['quickNote'], (result) => {
    if(result.quickNote) {
        noteArea.value = result.quickNote;
    }
});

// Auto-save with debounce
let timeout;
noteArea.addEventListener('input', () => {
    clearTimeout(timeout);
    timeout = setTimeout(() => {
        chrome.storage.local.set({quickNote: noteArea.value}, () => {
            status.classList.add('show');
            setTimeout(() => status.classList.remove('show'), 1000);
        });
    }, 500);
});

// Optional: Simulated drag effect
const titleBar = document.querySelector('.title-bar');
let isDragging = false;
let offset = {x: 0, y: 0};

titleBar.addEventListener('mousedown', (e) => {
    isDragging = true;
    const rect = document.querySelector('.window').getBoundingClientRect();
    offset.x = e.clientX - rect.left;
    offset.y = e.clientY - rect.top;
});

document.addEventListener('mousemove', (e) => {
    if(isDragging) {
        const win = document.querySelector('.window');
        win.style.position = 'absolute';
        win.style.left = `${e.clientX - offset.x}px`;
        win.style.top = `${e.clientY - offset.y}px`;
    }
});

document.addEventListener('mouseup', () => {
    isDragging = false;
});
