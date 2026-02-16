<div align="center">

# WebRealityCheck

**Instant design constraint validator that checks if UI mockups are actually buildable**

![React](https://img.shields.io/badge/React-333?style=flat-square) ![CSS-Tree parser](https://img.shields.io/badge/CSS--Tree%20parser-333?style=flat-square) ![Canvas API](https://img.shields.io/badge/Canvas%20API-333?style=flat-square)
![Utility Tool](https://img.shields.io/badge/Utility-Tool-success?style=flat-square)
![Type](https://img.shields.io/badge/Type-Web%20App-blue?style=flat-square)
![Tests](https://img.shields.io/badge/Tests-13%2F14-brightgreen?style=flat-square)

</div>

---

## Problem

UI designers creating designs oblivious to web constraints like z-index nightmares, fixed heights, and impossible breakpoints

## Who Is This For?

Frontend developers receiving designs from UI/UX teams


## Inspiration & Source

This product was built to address **real user needs** discovered from community feedback:

- **r/webdev**: [UI Designers, please, for the love of all that is holy, learn some basic web con](https://reddit.com/r/webdev/comments/1r14g35/ui_designers_please_for_the_love_of_all_that_is/) (464 upvotes, 175 comments)

> Built because real people asked for it.


## Features

- **CSS Constraint Scanner - paste CSS or upload screenshot for instant violation flags**
- **Responsive Reality Check - simulate how breakpoints actually behave**
- **Dev Handoff Score - generate a 'build complexity' rating to push back on designs**

## Tech Stack

| Technology | Purpose |
|-----------|---------|
| React | Core dependency |
| CSS-Tree parser | Core dependency |
| Canvas API | Core dependency |

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18+
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone https://github.com/malikmuhammadsaadshafiq-dev/mvp-webrealitycheck.git
cd mvp-webrealitycheck
```

2. Install dependencies
```bash
npm install
```

3. Start the development server
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage Guide

### Core Workflows

**1. CSS Constraint Scanner - paste CSS or upload screenshot for instant violation flags**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time

**2. Responsive Reality Check - simulate how breakpoints actually behave**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time

**3. Dev Handoff Score - generate a 'build complexity' rating to push back on designs**
   - Navigate to the relevant section in the app
   - Follow the on-screen prompts to complete the action
   - Results are displayed in real-time


## Quality Assurance

| Test | Status |
|------|--------|
| Has state management | ✅ Pass |
| Has form/input handling | ✅ Pass |
| Has click handlers (2+) | ✅ Pass |
| Has demo data | ⚠️ Needs attention |
| Has loading states | ✅ Pass |
| Has user feedback | ✅ Pass |
| No placeholder text | ✅ Pass |
| Has CRUD operations | ✅ Pass |
| Has empty states | ✅ Pass |
| Has responsive layout | ✅ Pass |
| Has search/filter | ✅ Pass |
| Has tab navigation | ✅ Pass |
| Has data persistence | ✅ Pass |
| No dead links | ✅ Pass |

**Overall Score: 13/14**

## Project Structure

```
├── src/
│   ├── app/
│   │   ├── layout.tsx    # Root layout
│   │   ├── page.tsx      # Homepage
│   │   └── globals.css   # Global styles
│   └── components/       # Reusable UI components
├── public/               # Static assets
├── package.json          # Dependencies
├── next.config.js        # Next.js configuration
├── tailwind.config.ts    # Tailwind CSS config
└── tsconfig.json         # TypeScript config
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License — use freely for personal and commercial projects.

---

<div align="center">

**Built autonomously by [NeuraFinity MVP Factory](https://github.com/malikmuhammadsaadshafiq-dev/NeuraFinity)** — an AI-powered system that discovers real user needs and ships working software.

</div>
