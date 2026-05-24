/**
 * BRIDGE: Acts as the gateway between the Extension (Isolated World) 
 * and the Webpage (Main World).
 */
const videoUrl = chrome.runtime.getURL('black.mp4');
window.NOTANAXOLOTL_VIDEO_URL = videoUrl;

const script = document.createElement('script');
script.src = chrome.runtime.getURL('inject.js');
(document.head || document.documentElement).appendChild(script);
