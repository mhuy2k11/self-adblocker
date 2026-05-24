# Contributing to NotAnAxolotl

Thank you for your interest in improving NotAnAxolotl! Our goal is to provide a high-performance, lightweight, and stealthy ad-blocking solution using Main World Injection.

## 🛠 How to Contribute

### 1. Reporting Bugs
If you encounter ads that slip through or performance issues, please open an issue and include:
* **YouTube URL:** The specific video link where the ad appeared.
* **Browser Version:** (e.g., Brave v1.6x, Chrome v12x).
* **Console Logs:** Check `chrome://extensions` -> `Inspect Views (background/content)` for any error traces (e.g., "Extension context invalidated").

### 2. Improving Selector Logic
YouTube frequently updates its ad-engine CSS selectors. If you find a new selector that our engine should target, please:
1. Locate the ad-showing class or the skip-button class.
2. Submit a Pull Request updating the `adHijackEngine` function in `inject.js`.

### 3. Performance Optimization
We prioritize low CPU overhead. If you suggest changes:
* Ensure all loops use `requestAnimationFrame`.
* Avoid blocking the Main World thread.
* Include performance benchmarks (using Chrome DevTools Performance tab) to verify that your change improves or maintains the <1% CPU usage target.

## 🧪 Development Workflow
* **Branching:** Work on a `dev` branch.
* **Testing:** Always test in a clean browser profile to ensure no third-party extensions are interfering with the injection.
* **Documentation:** If you add a new feature, please update the `README.md` and this `CONTRIBUTING.md` file accordingly.

## 🤝 Community Goals
Our long-term goal is to refine these high-performance blocking techniques to the point where they can be proposed as optimization patches to browser engines like Brave or integrated into global ad-blocking filter lists. Let’s keep it fast, lean, and effective.
