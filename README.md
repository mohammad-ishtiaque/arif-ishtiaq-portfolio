# Arif Ishtiaq — Developer Portfolio

A VS Code-themed developer portfolio built with React, Vite, and Tailwind CSS v3. Features an interactive terminal and a contact form.


---

## Project Structure

```
portfolio/
├── public/
│   └── Arif_Ishtiaq_Resume.pdf # Resume (served as static asset)
├── src/
│   ├── components/
│   │   ├── TitleBar.jsx          # MacOS chrome
│   │   ├── MenuBar.jsx           # File / Edit / View menu
│   │   ├── ActivityBar.jsx       # Left icon bar
│   │   ├── Sidebar.jsx           # File explorer panel
│   │   ├── TabBar.jsx            # Open file tabs
│   │   ├── Breadcrumb.jsx        # Path display
│   │   ├── Terminal.jsx          # Interactive terminal with real commands
│   │   ├── StatusBar.jsx         # Bottom status bar
│   │   ├── CommandPalette.jsx    # Ctrl+P file search
│   │   ├── Toast.jsx             # Notification toasts
│   │   ├── MobileSidebar.jsx     # Drawer navigation for mobile
│   ├── pages/
│   │   ├── HomePage.jsx          # Landing with typewriter effect
│   │   ├── AboutPage.jsx         # Bio and links
│   │   ├── ProjectsPage.jsx      # Project cards
│   │   ├── SkillsPage.jsx        # Skills with progress bars
│   │   ├── ExperiencePage.jsx    # Work history timeline
│   │   ├── ContactPage.jsx       # Contact form and social links
│   │   └── ReadmePage.jsx        # Markdown-style README page
│   ├── hooks/
│   │   ├── useTypewriter.js      # Typewriter animation hook
│   │   ├── useClock.js           # Live clock hook
│   │   ├── useReveal.js          # Scroll reveal hook
│   │   └── useTheme.js           # Theme switching hook
│   ├── data/
│   │   └── index.js              # All portfolio data in one place
│   ├── icons/
│   │   └── index.jsx             # SVG icons as React components
│   ├── App.jsx                   # Main layout and routing
│   ├── main.jsx                  # React entry point
│   └── index.css                 # Tailwind directives and custom CSS
├── index.html
├── package.json
├── tailwind.config.js
└── vite.config.js
```

---

## Getting Started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
# Runs at http://localhost:5173

# Build for production
npm run build

# Preview production build
npm run preview
```

## Terminal Commands

Open the terminal via the Terminal menu or the bottom status bar, then try:

```
help              list all available commands
ls                list files in the explorer
cat projects.js   open a file in the editor
open about.html   same as cat
whoami            show personal info
git log           see recent commits
python --version  Python 3.11.0
clear             clear the terminal
```

---

<!-- ## Customisation

All portfolio data lives in `src/data/index.js`. Update:

- `ME` — name, role, email, social links
- `PROJECTS` — project cards
- `EXPERIENCE` — work history timeline
- `SKILLS` — skill groups and levels
- `EDUCATION` — academic background
- `TYPEWRITER_LINES` — animated text on the home page

--- -->

## Deployment

Vercel (recommended):

```bash
npm i -g vercel
vercel
```

---

## Tech Stack

React, Vite, Tailwind CSS v3, Formspree
