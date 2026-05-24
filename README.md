# NotAnAxolotl Ad-Blocker v2.0.0

## Overview
NotAnAxolotl utilizes **Main World Injection** to interact directly with the YouTube Video Player. By operating within the same execution environment as the webpage, the extension gains privileged control over the player, effectively bypassing browser-level gesture-starvation restrictions.

## Key Features
* **Main World Injection:** Bypasses isolated world constraints, allowing deep DOM manipulation.
* **Hardware-Synced Pulse:** Leverages `requestAnimationFrame` for optimal performance, maintaining extremely low CPU usage (<1%).
* **Anti-Pause Lock:** Overrides native playback methods to neutralize forced pauses from the ad-serving engine.

## Contributing
This project serves as a foundation for researching performant ad-blocking strategies, including potential optimizations for Brave Browser's native ad-blocking engine. Contributions focused on performance and stability are highly encouraged.

## Known Issues
* YouTube's ad-engine CSS selectors may change periodically; updates to the selector logic in `inject.js` may be required.
* Potential conflicts may occur when running alongside heavy third-party ad-blockers.
