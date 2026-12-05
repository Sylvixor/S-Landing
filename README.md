[![Tech used](https://skillicons.dev/icons?i=html,css,ts,react,threejs,vite)](https://skillicons.dev)

# S-Landing

A simple landing page project for my website.

## Overview

This project is the landing page for my website. It renders the whole page as an old CRT monitor using TypeScript, React and Three.js, built with Vite. The UI (headline, buttons and credit) is drawn to a canvas and shown through a custom WebGL shader together with a looping background video.

## Features

-   **CRT look:** barrel distortion, rounded screen edges, scanlines, an RGB phosphor mask, vignette, film grain, chromatic aberration, bloom and a rolling tracking bar.
-   **Boot sequence:** a phosphor dot opens into the screen, then terminal lines type out with aligned `[ OK ]` status tags. The `tuning signal` step waits for the background video to load (or gives up after 6 seconds), then the lines slide away and the headline types in.
-   **Mouse effects (desktop):** the screen tilts toward the cursor, the text and video layers move in opposite directions for depth, a color-spectrum "magnet" swirls around the cursor, and fast movement adds extra color split. Buttons glitch on hover and click.
-   **Optional sound:** a `[ sound: off ]` toggle in the bottom-left corner plays a synthesized CRT hum and UI beeps. It uses the Web Audio API, so there are no audio files.
-   **Accessible:** the canvas content is mirrored in hidden HTML (a heading and real links) for screen readers and keyboard users. Users with "reduced motion" enabled skip the animations.
-   **Any screen size:** windows at least 768px wide get a 16:9 screen with the whole video, scaled to fit with black bars where needed (ultrawides, tablets in portrait). Narrower screens (phones) get a compact layout: no video (it is not even downloaded), the text and buttons centered on a screen that follows the phone's shape, with all CRT effects. Rendering adapts to display scaling (2x, 125%, 150%, phones) so it stays sharp. Touch screens skip the hover-only mouse effects.

## Customizing

Edit `src/config.ts`:

-   `headline`: the headline lines. The full layout joins them with a space; the compact (phone) layout shows one per line, centered.
-   `buttons`: the project links (`text` and `url`). Click areas follow the drawn buttons automatically.

## Prerequisites

Before you begin, ensure you have the following installed:

-   [Node.js](https://nodejs.org/) (v20.19 or higher, required by Vite 7)
-   [npm](https://www.npmjs.com/) or [Yarn](https://yarnpkg.com/)

## Installation

1.  Clone the repository:

    ```bash
    git clone https://github.com/Sylvixor/S-Landing.git
    cd S-Landing
    ```

2.  Install the dependencies:

    ```bash
    npm install # or yarn install
    ```

## Development

To start the development server:

```bash
npm run dev # or yarn dev
```

This will start the Vite development server, and you can view the project in your browser.

## Build

To build the project for production:

```bash
npm run build # or yarn build
```

This will create an optimized build of the project in the `dist` directory.

## Project Structure

```
S-Landing/
├── .gitignore
├── LICENSE
├── README.md
├── index.html
├── package-lock.json
├── package.json
├── public/
|   ├── BG.mp4
|   └── favicon.svg
├── src/
│   ├── config.ts
│   ├── events.ts
|   ├── main.tsx
|   ├── sound.ts
|   └── components/
|       ├── App.tsx
|       ├── Effects.tsx
|       ├── Scene.tsx
|       └── UI.tsx
├── style.css
├── tsconfig.json
├── tsconfig.node.json
└── wrangler.jsonc
```

-   `index.html`: Main HTML file (tab title, favicon, meta tags).
-   `src/`: Contains the React components and TypeScript source code.
    -   `config.ts`: Headline text and buttons.
    -   `events.ts`: Mouse input: hover and click hit-testing (mirrors the shader's screen distortion), tilt, cursor tracking and glitch triggers.
    -   `main.tsx`: Entry point for the React application.
    -   `sound.ts`: Synthesized CRT hum and UI beeps (Web Audio API).
    -   `components/`: Contains the components.
        -   `App.tsx`: Renders the scene and the hidden accessible heading and links.
        -   `Effects.tsx`: The CRT shader.
        -   `Scene.tsx`: Renderer, full/compact layout choice, screen sizing and resolution, background video, boot timing and the sound toggle.
        -   `UI.tsx`: Draws the boot sequence and the main screen (typewriter, cursor, divider, buttons, credit) to a canvas, laid out for the screen's shape.
-   `public/`: Static assets.
    -   `BG.mp4`: Background video.
    -   `favicon.svg`: Tab icon.
-   `style.css`: Basic styles for the landing page, the sound toggle and the hidden accessible links.
-   `tsconfig.json`: TypeScript configuration file.
-   `wrangler.jsonc`: Cloudflare deployment configuration (serves `dist/`).
-   `LICENSE`: License file.
-   `README.md`: Documentation file.

## License

S-Landing © 2025 by Sylvixor is licensed under CC BY-NC-SA 4.0.