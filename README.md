# 🌐 Universal Web & WASM Apps (Multi-OS Auto-Builder)

A curated collection of **100 browser-native and WebAssembly (WASM) applications**—spanning developer tools, media editors, office suites, AI assistants, search engines, and social platforms—automatically packaged for every major operating system with built-in **Ad-Blocking** and **Tracker-Blocking**.

Every entry launches **directly into the functional web interface** (bypassing marketing landing pages) and runs client-side or via standard web APIs with zero heavy desktop runtimes required.

## 📦 Supported Platforms & Downloads

Head over to the **[Releases](../../releases)** page to download pre-built packages for your platform:

* **Windows:** `.msi` (Built via Pake / Tauri)
* **macOS:** `.dmg` (Built via Pake / Tauri)
* **Debian / Ubuntu:** `.deb` (Built via Pake `--targets deb,rpm,zst`)
* **Fedora / RHEL / openSUSE:** `.rpm` (Built via Pake `--targets deb,rpm,zst`)
* **Arch Linux:** `.pkg.tar.zst` (Built natively via Pake `--targets deb,rpm,zst`)
* **Android:** `.apk` (Native WebView wrapper with injected blockers)

## 🛡️ Built-in Privacy & Clean UI

All 100 generated applications automatically inject two global scripts at page load:
* `scripts/adblocker.js`: Blocks ad network requests (`fetch`/`XHR`), hides ad containers via pre-render CSS, and auto-skips HTML5 video ads.
* `scripts/trackerblocker.js`: Neutralizes analytics scripts, `navigator.sendBeacon` telemetry, 1x1 tracking pixels, and third-party tracking SDKs.

## 🗂️ Categories Included (100 Apps)

* **Dev & Data (20):** DuckDB Shell, SQLite Viewer, JupyterLite, CyberChef, IT-Tools, Hoppscotch, Regex101, JSON Crack, Transform Tools, DevToys Web, CodeSandbox, StackBlitz, GitHub.dev, VS Code Web, Compiler Explorer, Rust/Go/TS Playgrounds, WebVM, JSLinux.
* **Media & 3D Graphics (20):** Squoosh, Photopea, Vectorpea, Excalidraw, Draw.io, Mermaid Live, Penpot, Figma, Photopea Jam, Pixlr Editor, Sumopaint, Kleki, SVGOMG, Boxy SVG, F3D Viewer, Three.js Editor, SculptGL, Tinkercad, Onshape, Womp 3D.
* **Audio & Video (10):** OmniTools, AudioMass, BandLab Studio, Soundtrap, BeepBox, TwistedWave, Clipchamp, CapCut Web, Kapwing, Screenity.
* **PDF & Office (15):** BentoPDF, PDF24 Tools, iLovePDF, Sejda, StackEdit, Dillinger, HackMD, Overleaf, Typst, CryptPad, Etherpad, Notion, Obsidian Publish, Trello, Linear.
* **AI Assistants (10):** ChatGPT, Claude, Perplexity, DeepSeek, Mistral Le Chat, HuggingChat, Poe, Phind, DuckDuckGo AI, Google AI Studio.
* **Social & Communications (10):** Telegram Web, WhatsApp Web, Discord, Element (Matrix), Bluesky, Mastodon, Reddit, X, Threads, Jitsi Meet.
* **Search & Knowledge (10):** DuckDuckGo, Brave Search, Startpage, Kagi, SearXNG, Wikipedia, WolframAlpha, Desmos, GeoGebra, OpenStreetMap.
* **Utilities & Media (5):** PairDrop, LocalSend Web, YouTube Music, Invidious, Internet Archive.

Full catalog available in [`apps.json`](apps.json).

## 🤝 Contributing

Direct pushes to `main` are locked. To propose a new web app or improve the global blocker scripts, please submit a **Pull Request** following the guidelines in [CONTRIBUTING.md](CONTRIBUTING.md).
