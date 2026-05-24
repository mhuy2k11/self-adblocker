/**
 * PROJECT: NOTANAXOLOTL AD-BLOCKER (MAIN WORLD)
 * VERSION: v2.0.0
 * DESCRIPTION: High-efficiency hijacking via direct Player manipulation.
 */
(function() {
    const BLACK_VIDEO_URL = window.NOTANAXOLOTL_VIDEO_URL;

    // [STABILIZE] Override play() to prevent unexpected pauses from YouTube's ad-engine
    const nativePlay = HTMLVideoElement.prototype.play;
    HTMLVideoElement.prototype.play = function() {
        return nativePlay.apply(this, arguments);
    };

    /**
     * [STABILIZE] Hijack loop utilizing requestAnimationFrame 
     * to keep CPU usage minimal and perfectly synced with the display.
     */
    function adHijackEngine() {
        const ad = document.querySelector('.ad-showing');
        const video = document.querySelector('video.html5-main-video');

        if (ad && video && video.src !== BLACK_VIDEO_URL) {
            video.src = BLACK_VIDEO_URL;
            video.play().catch(() => {});
        }

        // Automatic skip button interaction
        const skipBtn = document.querySelector('.ytp-skip-ad-button, .ytp-ad-skip-button');
        if (skipBtn) skipBtn.click();

        requestAnimationFrame(adHijackEngine);
    }

    adHijackEngine();
    console.log("👑 [NotAnAxolotl v2.0.0] Core Engine Active.");
})();
