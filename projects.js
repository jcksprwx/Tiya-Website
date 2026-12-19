/**
 * Tiya Ecosystem — Project Registry
 * ------------------------------------------------------------
 * Want to add a new project in the future?
 * Just append a new object to `TIYA_PROJECTS` below and push!
 * Everything (cards, filters, live GitHub stars, latest release
 * tags, and stats) updates automatically.
 */

window.TIYA_SITE = {
  brand: "Tiya's Garden",
  tagline: "Native, fast, zero-bloat desktop software.",
  author: "Rituraj",
  githubProfile: "https://github.com/jcksprwx",
  domain: "https://tiya.pages.dev",
  email: "https://itsmadhav.in"
};

window.TIYA_PROJECTS = [
  {
    id: "tdm",
    name: "Tiya Download Manager",
    shortName: "TDM",
    category: "Utilities",
    status: "Active",
    tagline: "The download manager you already know, rebuilt to be 5× faster.",
    description:
      "Free, open-source download manager with the classic IDM layout. Every connection at once, crash-safe resume, torrents, web video capture, browser integration, and 87 languages.",
    website: "https://tdm.pages.dev",
    github: "https://github.com/jcksprwx/Tiya-Download-Manager",
    repo: "jcksprwx/Tiya-Download-Manager",
    accent: "#2563eb",
    accent2: "#10b981",
    platforms: ["Windows", "Linux", "macOS"],
    stack: ["Native", "Open Source", "87 Languages"],
    highlights: [
      "5× faster multi-connection engine",
      "Crash-safe resume & torrents",
      "Browser extension & video grabber"
    ],
    icon: "download",
    iconImg: "icons/tdm.webp"
  },
  {
    id: "tiyamusic",
    name: "TiyaMusic",
    shortName: "Music",
    category: "Media",
    status: "Active",
    tagline: "Your Music. Your World. Zero Electron.",
    description:
      "A fast, lightweight, native YouTube Music desktop client for Windows written in Rust with egui and rodio. Word-by-word synced lyrics, romanization, 30 themes, and Discord Rich Presence.",
    website: "https://tiyamusic.pages.dev",
    github: "https://github.com/jcksprwx/TiyaMusic",
    repo: "jcksprwx/TiyaMusic",
    accent: "#ff2433",
    accent2: "#ffb347",
    platforms: ["Windows"],
    stack: ["Rust", "egui", "rodio"],
    highlights: [
      "Word-by-word synced & romanized lyrics",
      "30 built-in themes & 256 kbps audio",
      "Listen together & Spotify transfer"
    ],
    icon: "music",
    iconImg: "icons/tiyamusic.png"
  },
  {
    id: "tiyatube",
    name: "TiyaTube",
    shortName: "Tube",
    category: "Media",
    status: "Active",
    tagline: "Watch YouTube & local media, natively.",
    description:
      "A fast, open-source Windows 10/11 YouTube and local media client built in Rust + GPUI + libmpv. Zero ads, SponsorBlock, DeArrow, Return YouTube Dislike, and multi-window playback.",
    website: "https://tiyatube.pages.dev",
    github: "https://github.com/jcksprwx/TiyaTube",
    repo: "jcksprwx/TiyaTube",
    accent: "#ff0033",
    accent2: "#7a3cf5",
    platforms: ["Windows 10/11"],
    stack: ["Rust", "GPUI", "libmpv"],
    highlights: [
      "Zero ads + SponsorBlock & DeArrow",
      "Local media library & 50 shortcuts",
      "GPU-accelerated multi-window playback"
    ],
    icon: "play",
    iconImg: "icons/tiyatube.png"
  },
  {
    id: "tiyaphotos",
    name: "Tiya Photos",
    shortName: "Photos",
    category: "Media",
    status: "Active",
    tagline: "Your photos. Your memories. Your world.",
    description:
      "A blazing-fast, 100% pure Rust photo viewer, 50,000+ photo gallery, and nondestructive editor for Windows 10 & 11. Borderless frosted dark-blur viewer with 18+ image & camera RAW formats.",
    website: "https://tiyaphotos.pages.dev",
    github: "https://github.com/jcksprwx/TiyaPhotos",
    repo: "jcksprwx/TiyaPhotos",
    accent: "#06b6d4",
    accent2: "#8b5cf6",
    platforms: ["Windows 10/11"],
    stack: ["Rust", "Pure Native", "RAW Support"],
    highlights: [
      "Borderless Picasa-style frosted viewer",
      "50,000+ photo virtualized gallery",
      "18+ formats, camera RAW & nondestructive edit"
    ],
    icon: "photo",
    iconImg: "icons/tiyaphotos.png"
  },
  {
    id: "tiyatv",
    name: "Tiya TV",
    shortName: "TV",
    category: "Media",
    status: "Active",
    tagline: "Live IPTV streaming, reimagined.",
    description:
      "Live IPTV streaming platform with fast channel discovery, electronic program guide (EPG), and adaptive HLS playback right in your browser.",
    website: "https://tiyatv.pages.dev",
    github: "https://github.com/jcksprwx/TiyaTV",
    repo: "jcksprwx/TiyaTV",
    accent: "#a855f7",
    accent2: "#ec4899",
    platforms: ["Web"],
    stack: ["IPTV", "EPG", "HLS"],
    highlights: [
      "Fast live channel discovery",
      "Electronic Program Guide (EPG)",
      "Adaptive HLS streaming playback"
    ],
    icon: "play",
    iconImg: "icons/tiyatv.png"
  },
  {
    id: "tiyaradio",
    name: "Tiya Radio",
    shortName: "Radio",
    category: "Media",
    status: "Active",
    tagline: "The World Is Playing. Tune In.",
    description:
      "Explore live internet radio stations across the globe by country and genre, with instant search, favorites, listening history, and high-reliability streaming right in your browser.",
    website: "https://tiyaradio.pages.dev",
    github: "https://github.com/jcksprwx/TiyaRadio",
    repo: "jcksprwx/TiyaRadio",
    accent: "#38bdf8",
    accent2: "#10b981",
    platforms: ["Web"],
    stack: ["Countries & Genres", "Live Radio", "Streaming"],
    highlights: [
      "Browse by countries, genres & nearby stations",
      "Instant global radio search & favorites",
      "High-reliability live audio streaming"
    ],
    icon: "music",
    iconImg: "icons/tiyaradio.png"
  },
  {
    id: "tiyabg",
    name: "Tiya BG Remover",
    shortName: "BG Remover",
    category: "Utilities",
    status: "Active",
    tagline: "Remove backgrounds. Keep what matters.",
    description:
      "Free AI background remover that runs locally in your browser via WebGPU & WebAssembly. Refine edges, replace backgrounds, and export transparent PNGs with zero uploads.",
    website: "https://tiyabg.pages.dev",
    github: "https://github.com/jcksprwx/Tiya-BG-Remover",
    repo: "jcksprwx/Tiya-BG-Remover",
    accent: "#6366f1",
    accent2: "#ec4899",
    platforms: ["Web"],
    stack: ["WebGPU", "WebAssembly", "Local AI"],
    highlights: [
      "100% browser-side AI, zero image uploads",
      "Edge refinement & batch processing",
      "Transparent PNG & custom backgrounds"
    ],
    icon: "photo",
    iconImg: "icons/tiyabg.svg"
  },
  {
    id: "tiyaapps",
    name: "Tiya Apps",
    shortName: "Apps",
    category: "Utilities",
    status: "Active",
    tagline: "Discover. Explore. Download.",
    description:
      "An independent directory of third-party open-source and freeware applications. Discover software, explore features, inspect GitHub repositories, and download official releases directly.",
    website: "https://tiyaapps.pages.dev",
    github: "https://github.com/jcksprwx/TiyaApps",
    repo: "jcksprwx/TiyaApps",
    accent: "#10b981",
    accent2: "#38bdf8",
    platforms: ["Web"],
    stack: ["Open Source", "Freeware", "Directory"],
    highlights: [
      "Curated open-source & freeware catalog",
      "Inspect GitHub repos & official releases",
      "Direct downloads without bundleware"
    ],
    icon: "download",
    iconImg: "icons/tiyaapps.svg"
  }
];
