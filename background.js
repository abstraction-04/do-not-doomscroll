// background.js

console.log("Mindful Scroller Service Worker ready.");

// Listen for messages from content.js
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    
    if (request.action === "triggerNotification") {
        // Create a native system notification
        chrome.notifications.create({
            type: "basic",
            iconUrl: "icon.png", // Must match the file in your folder
            title: "Mindful Scroller",
            message: request.message,
            priority: 2
        });
        
        
        // Let the content script know we handled it
        sendResponse({ status: "Notification fired" });
    }
    
    return true; // Keeps the message channel open
});
