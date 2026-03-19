// content.js
console.log("Mindful Scroller: Eyes are open and watching.");

let scrollCount = 0;
let lastScrollTime = 0;
let lastUrl = location.href;

// 1. AGGRESSIVE SCROLL DETECTION
// Using 'capture: true' intercepts the event before the website can block it
window.addEventListener('wheel', handleScroll, { passive: false, capture: true });
window.addEventListener('keydown', handleKeydown, { capture: true });

function handleScroll(event) {
    const now = Date.now();
    // 1.5 second cooldown so one big swipe doesn't count as 5 reels
    if (now - lastScrollTime < 1000) return; 

    // deltaY > 0 means scrolling DOWN (next video)
    if (event.deltaY > 0) {
        registerNewReel("Scroll Event");
    }
}

function handleKeydown(event) {
    if (event.key === 'ArrowDown' || event.key === 'PageDown') {
        const now = Date.now();
        if (now - lastScrollTime < 1500) return;
        registerNewReel("Keyboard Event");
    }
}

// 2. THE FAILSAFE: URL TRACKING
// YouTube Shorts change the URL (e.g., /shorts/xyz) on every swipe.
// This MutationObserver watches the URL in case the scroll events get swallowed.
new MutationObserver(() => {
    const url = location.href;
    if (url !== lastUrl) {
        lastUrl = url;
        const now = Date.now();
        
        // Only count if it's been a second (prevents double counting with the scroll listener)
        if (now - lastScrollTime > 1000) {
            registerNewReel("URL Change Failsafe");
        }
    }
}).observe(document, {subtree: true, childList: true});


// 3. THE LOGIC
function registerNewReel(triggerSource) {
    scrollCount++;
    lastScrollTime = Date.now();
    
    // Log this so you can see exactly what triggered it in the console!
    console.log(`🎬 Reel #${scrollCount} detected via: ${triggerSource}`);

    if (scrollCount >= 3) {
        applyGrayscale();
    }
}

// 4. THE INTERVENTION
function applyGrayscale() {
    console.log("Applying interventions...");
    document.body.classList.add('mindful-grayscale');
    
    // Radio the service worker to fire the notification
    chrome.runtime.sendMessage({ 
        action: "triggerNotification", 
        message: "You've watched 3 reels. Time to take a breath." 
    }, (response) => {
        // This confirms the background script heard us
        if (chrome.runtime.lastError) {
            console.error("Radio failed: Service Worker might be asleep.", chrome.runtime.lastError);
        } else {
            console.log("Service Worker confirmed:", response);
        }
    });
}