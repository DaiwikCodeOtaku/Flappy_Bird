# 🐦 Flappy Bird - HTML5 Canvas Arcade Clone

A responsive, lightweight rewrite of the classic mobile game built completely from scratch using native JavaScript and HTML5 Canvas. No external frameworks or engine wrappers.

👉 **[PLAY THE GAME LIVE HERE](ADD_YOUR_GITHUB_PAGES_LINK_HERE)**

---

## 🛠️ The Development Journey (Honest Dev Notes)

This project started as a standard clone to practice writing structured code, but quickly became an exploration into the deeper mechanics of browser performance, core physics, and input unification.

### Core Architecture & Technical Wins:
* **Memory Management & RAM Safety:** Standard canvas loops can leak data rapidly as obstacles spawn. I implemented a clean array filter (`.filter()`) to actively slice off past objects the absolute second they clear the screen, allowing the browser's Garbage Collector to safely free up memory.
* **Unified Input System:** Replaced traditional, latent input handlers with `pointerdown` and `keydown` event listeners, creating an identical, zero-lag experience across both keyboard (Spacebar) and native mobile touch screens.
* **The High-Refresh Rate Monitor Trap (Locked 60 FPS):** Originally, upgrading to `requestAnimationFrame` caused the game loop speed to warp uncontrollably on 120Hz and 144Hz displays. I built a precise timing gate calculation that acts as a throttling mechanism, ensuring consistent physics speeds across every single phone or monitor type.

---

## 🕹️ Game Features
* **Hover State Entry:** The game begins in an idle floating state, allowing the user to steady their fingers before kicking off gravity with their first tap.
* **Pixel Boundaries:** Implemented bounding-box collision detection that smoothly freezes the canvas environment and renders a custom visual "Game Over" overlay HUD directly onto the canvas.

---

## 🚀 How to Run Locally

1. Clone this repository:
   ```bash
   git clone [https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git](https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git)