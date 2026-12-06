// OmniMAC project page configuration. Section content is generated into sections/*.js by tools/build_sections.py.
// Venue label: edit this one field when the venue changes (design Q1: "arXiv 2026" until the review ends).
const VENUE = { name: "arXiv", year: "2026" };

window.PAPER = {
  themeColor: "#0E7490",
  title: "Extreme Omnimodal Video Token Reduction via State-Space Scanning",
  titleLines: [
    "Extreme Omnimodal Video Token Reduction",
    "via State-Space Scanning"
  ],
  emblem: "assets/emblem/omnimac-mascot.webp",
  emblem2x: "assets/emblem/omnimac-mascot@2x.webp",
  "og-image": "assets/og-image.png",
  // Pending blocks (method loop, talk video) stay hidden until their files exist; re-run tools/sync_assets.py + build_sections.py.
  hidePending: true,
  // Header bar: AIM Lab mark + partner logos, same markup/CSS as the A-PACK page (assets/logos/SOURCES.md).
  lab: {
    name: "AIM Lab", url: "https://aim.skku.edu/",
    logo: "sources/logos/aim-mark.png", logoDark: "sources/logos/aim-mark-dark.png",
    partners: [
      { image: "assets/logos/skku-signature.svg", alt: "Sungkyunkwan University", url: "https://www.skku.edu/", className: "logo-skku" },
      { image: "assets/logos/ku-logotype-en.svg", alt: "Korea University", url: "https://www.korea.ac.kr/", className: "logo-ku" }
    ]
  },
  // Author links from ../data/authors.json (homepage first; no link when none is confirmed).
  authors: [
    {"name": "Kyeongyoon Lee", "affiliations": [1], "url": "https://yooonlee.github.io/"},
    {"name": "Soyun Choi", "affiliations": [1], "url": "https://soyunchoi.github.io"},
    {"name": "Jaehyuk Yeon", "affiliations": [2]},
    {"name": "Aecheon Jung", "affiliations": [1], "url": "https://sites.google.com/view/kasurashan"},
    {"name": "Josep Marques", "affiliations": [3], "url": "https://jmarques01.github.io/"},
    {"name": "Youngeun Kim", "affiliations": [2], "url": "https://lotusroot-kim.github.io/research_homepage"},
    {"name": "Sungeun Hong", "affiliations": [3], "url": "https://www.csehong.com/"}
  ],
  affiliations: ["Department of Immersive Media Engineering, Sungkyunkwan University", "School of Electrical Engineering, Korea University", "Department of Applied Artificial Intelligence, Sungkyunkwan University"],
  venue: VENUE,
  // Buttons without a URL show a disabled "Soon" pill. Fill in url when the arXiv page / code repository exist.
  resources: [
    { label: "arXiv", icon: "paper", url: "", pendingLabel: "Soon", primary: true },
    { label: "Code", icon: "code", url: "", pendingLabel: "Soon" }
  ],
  credits: [
    { label: "The overview video shows a sample clip from OmniVideoBench. Its narration is synthesized (Kokoro TTS)." }
  ],
  sectionFiles: [
    "sections/video.js",
    "sections/motivation.js",
    "sections/method.js",
    "sections/results.js",
    "sections/citation.js"
  ]
};
