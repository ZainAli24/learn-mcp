# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a **Docusaurus 3.9.2** documentation website project titled "Model Context Protocol". It uses React 19 and includes a blog, documentation pages, and custom components.

**Package Manager**: This project uses `yarn` (not npm)
**Node Requirement**: Node.js >= 20.0

## Essential Commands

### Development
```bash
yarn                # Install dependencies
yarn start          # Start local dev server (opens browser, hot reload enabled)
yarn build          # Build static site to build/ directory
yarn serve          # Serve production build locally
```

### Docusaurus-Specific
```bash
yarn docusaurus <command>      # Run any Docusaurus CLI command
yarn clear                     # Clear cache
yarn swizzle                   # Customize theme components
yarn write-translations        # Generate translation files
yarn write-heading-ids         # Add heading IDs to markdown
```

### Deployment
```bash
yarn deploy                              # Deploy to GitHub Pages (non-SSH)
USE_SSH=true yarn deploy                 # Deploy to GitHub Pages (SSH)
GIT_USER=<username> yarn deploy          # Deploy with specific GitHub user
```

## Project Architecture

### Configuration
- **docusaurus.config.js**: Main configuration file
  - Site metadata (title, tagline, favicon)
  - Theme configuration (navbar, footer, color mode)
  - Plugin/preset configuration (docs, blog, theme)
  - i18n settings (currently en only)
  - Future flag enabled: `v4: true` for Docusaurus v4 compatibility

### Directory Structure
```
learn-mcp/
├── docs/                          # Documentation markdown files
│   ├── intro.md                   # Landing page for docs
│   ├── tutorial-basics/           # Basic tutorial section
│   └── tutorial-extras/           # Advanced tutorial section
├── blog/                          # Blog posts (with date prefixes)
├── src/
│   ├── components/
│   │   └── HomepageFeatures/      # Feature cards on homepage
│   │       ├── index.js           # FeatureList array with SVG refs
│   │       └── styles.module.css
│   ├── css/
│   │   └── custom.css             # Global custom styles
│   └── pages/
│       ├── index.js               # Homepage (HomepageHeader + HomepageFeatures)
│       ├── index.module.css
│       └── markdown-page.md       # Example standalone page
├── static/
│   └── img/                       # Static assets (logos, SVGs, images)
├── sidebars.js                    # Docs sidebar configuration
├── docusaurus.config.js           # Main config
└── package.json
```

### Key Components

**Homepage** (`src/pages/index.js`):
- Uses `HomepageHeader` component (hero section with title/tagline)
- Uses `HomepageFeatures` component (3-column feature grid)
- Layout wrapper from `@theme/Layout`

**HomepageFeatures** (`src/components/HomepageFeatures/index.js`):
- Exports a `FeatureList` array with SVG imports and descriptions
- Feature cards rendered in responsive grid (`col col--4`)
- SVGs loaded from `static/img/` directory

### Content Organization

**Documentation**:
- Stored in `docs/` directory
- Uses front matter for metadata
- Organized by subdirectories with `_category_.json` files
- Sidebar configured in `sidebars.js`

**Blog**:
- Stored in `blog/` directory
- File naming: `YYYY-MM-DD-title.md` or `YYYY-MM-DD-title/index.md`
- Supports RSS/Atom feeds
- Shows reading time by default

### Theme & Styling

- **Prism Themes**: GitHub (light) and Dracula (dark)
- **Color Mode**: Respects system preference (`respectPrefersColorScheme: true`)
- **Custom CSS**: `src/css/custom.css` for global overrides
- **CSS Modules**: Component-specific styles (e.g., `index.module.css`)

## Development Workflow

### Adding New Documentation
1. Create `.md` file in `docs/` directory
2. Add front matter (title, sidebar_position, etc.)
3. Content appears automatically in sidebar
4. Use `_category_.json` to configure subdirectory appearance

### Adding Blog Posts
1. Create `blog/YYYY-MM-DD-title.md` or `blog/YYYY-MM-DD-title/index.md`
2. Add front matter (title, authors, tags, etc.)
3. Use `<!--truncate-->` comment to control preview length

### Customizing Components
1. Use `yarn swizzle` to eject/wrap theme components
2. Create custom components in `src/components/`
3. Import with `@site/` alias (e.g., `@site/src/components/MyComponent`)

### Static Assets
- Place in `static/` directory
- Reference as `/img/filename.png` (no `static` prefix)
- Automatically copied to build output

## Important Notes

- **Always use `yarn`**, not `npm`, to maintain lock file consistency
- Dev server runs on port 3000 by default
- `onBrokenLinks: 'throw'` means broken internal links will fail the build
- The project uses CommonJS (`module.exports`/`require`) and ES modules (`import`/`export`) - config file uses ES modules
- Docusaurus uses MDX - standard markdown with JSX support

## Spec-Driven Development Integration

This project includes SpecKit Plus templates and workflows:

**Available Slash Commands**:
- `/sp.specify` - Create/update feature specifications
- `/sp.plan` - Generate implementation plans
- `/sp.tasks` - Generate task lists
- `/sp.implement` - Execute implementation
- `/sp.clarify` - Ask clarification questions
- `/sp.constitution` - Update project constitution
- `/sp.adr` - Create architectural decision records
- `/sp.phr` - Create prompt history records
- `/sp.git.commit_pr` - Git commit and PR workflow

**Project Artifacts**:
- `.specify/memory/constitution.md` - Project principles (currently template)
- `specs/<feature>/` - Feature specifications, plans, tasks
- `history/prompts/` - Prompt history records (PHRs)
- `history/adr/` - Architectural decision records
