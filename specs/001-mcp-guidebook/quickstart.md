# Quickstart: MCP Guidebook Development

**Feature**: MCP Guidebook
**Branch**: 001-mcp-guidebook
**Audience**: Developers implementing the MCP Guidebook

## Prerequisites

- Node.js >= 20.0 installed
- npm or yarn package manager
- Git repository cloned
- Basic familiarity with Docusaurus and React

## Project Status

✅ Docusaurus 3.9.2 already installed
✅ Project scaffolding complete (docs/, src/, blog/ directories exist)
✅ package.json configured with scripts

## Quick Start Commands

### 1. Install Dependencies (if not already installed)

```bash
# Navigate to project root
cd learn-mcp

# Install dependencies (if node_modules/ doesn't exist)
npm install
# or
yarn install
```

### 2. Start Development Server

```bash
npm run start
# or
yarn start
```

**Expected Output**:
```
[SUCCESS] Docusaurus website is running at: http://localhost:3000/
```

**What This Does**:
- Starts local development server on port 3000
- Enables hot module replacement (changes reflect immediately)
- Opens browser automatically

### 3. Build for Production

```bash
npm run build
# or
yarn build
```

**Expected Output**:
```
[SUCCESS] Generated static files in build/
```

**What This Does**:
- Compiles MDX to HTML/JavaScript
- Generates search indexes
- Creates static assets for deployment
- Validates all links (fails on broken links per Constitutional requirement)

### 4. Test Production Build Locally

```bash
npm run serve
# or
yarn serve
```

**Expected Output**:
```
[SUCCESS] Serving build directory at: http://localhost:3000/
```

**What This Does**:
- Serves the production build from `build/` directory
- Allows testing production-like environment locally
- No hot reload (static files)

### 5. Deploy to GitHub Pages

```bash
GIT_USER=<your-github-username> npm run deploy
# or
GIT_USER=<your-github-username> yarn deploy
```

**What This Does**:
- Runs production build
- Pushes build artifacts to `gh-pages` branch
- GitHub Pages automatically deploys from that branch

---

## Directory Structure

```
learn-mcp/
├── docs/                              # Documentation content (MAIN WORK AREA)
│   ├── intro.md                       # Landing page for docs
│   ├── 01-http-theory/                # Section 1
│   │   ├── index.md
│   │   ├── _category_.json
│   │   └── ...
│   ├── 02-rest/                       # Section 2
│   ├── 03-json-rpc/                   # Section 3
│   ├── 04-fundamental-primitives/     # Section 4
│   ├── 05-capabilities-and-transport/ # Section 5
│   ├── 06-openai-agents-sdk/          # Section 6
│   ├── 07-mcp-specs/                  # Section 7
│   ├── 08-projects/                   # Section 8
│   ├── 09-oauth/                      # Section 9
│   ├── 10-extra-stateful-capabilities/# Section 10
│   └── 11-extra/                      # Section 11
│
├── src/                               # Custom React components
│   ├── components/
│   │   └── HomepageFeatures/          # Homepage feature cards
│   ├── css/
│   │   └── custom.css                 # Global styles and Infima overrides
│   └── pages/
│       ├── index.js                   # Homepage (Hero section)
│       └── about.md                   # About page (create this)
│
├── static/                            # Static assets
│   └── img/                           # Images and diagrams
│       ├── mcp-logo.svg               # Navbar logo (create this)
│       └── ...                        # Section-specific images
│
├── docusaurus.config.js               # Main configuration (UPDATE THIS)
├── sidebars.js                        # Sidebar navigation (UPDATE THIS)
├── package.json                       # Dependencies and scripts
└── README.md                          # Project README

IGNORE (not needed):
├── blog/                              # Delete or keep for future
└── .docusaurus/                       # Auto-generated (gitignored)
```

---

## Development Workflow

### Step 1: Configure Site Metadata

Edit `docusaurus.config.js`:

```javascript
const config = {
  title: 'Model Context Protocol',
  tagline: 'The open standard for connecting AI systems to external data sources and tools',

  // Update these for your GitHub Pages deployment
  url: 'https://YOUR-USERNAME.github.io',
  baseUrl: '/learn-mcp/',
  organizationName: 'YOUR-USERNAME',
  projectName: 'learn-mcp',

  // ... rest of config
};
```

### Step 2: Disable Blog (per requirement)

In `docusaurus.config.js` preset configuration:

```javascript
presets: [
  [
    'classic',
    {
      docs: { /* ... */ },
      blog: false,  // Add this line to disable blog
      theme: { /* ... */ },
    },
  ],
],
```

### Step 3: Configure Sidebar

Edit `sidebars.js` to define all 11 sections (see `contracts/sidebar-config-contract.md` for full structure).

### Step 4: Create Content Directories

```bash
# Create all 11 section directories
mkdir -p docs/01-http-theory
mkdir -p docs/02-rest
mkdir -p docs/03-json-rpc
mkdir -p docs/04-fundamental-primitives
mkdir -p docs/05-capabilities-and-transport
mkdir -p docs/06-openai-agents-sdk
mkdir -p docs/07-mcp-specs
mkdir -p docs/08-projects
mkdir -p docs/09-oauth
mkdir -p docs/10-extra-stateful-capabilities
mkdir -p docs/11-extra
```

### Step 5: Add Category Configuration Files

Create `_category_.json` in each section directory:

```json
{
  "label": "HTTP Theory",
  "position": 1,
  "link": {
    "type": "generated-index",
    "description": "Foundational HTTP concepts for understanding MCP"
  }
}
```

### Step 6: Migrate Content from Panaversity Repo

For each section:

1. **Fetch source content**: Download from https://github.com/panaversity/learn-agentic-ai/tree/main/03_ai_protocols/01_mcp
2. **Convert to MDX**: Rename `readme.md` → `index.md`, add frontmatter
3. **Add frontmatter**:
   ```markdown
   ---
   title: "HTTP Fundamentals"
   sidebar_position: 1
   source_file: "03_ai_protocols/01_mcp/01_http_theory/readme.md"
   ---
   ```
4. **Fix image paths**: Move images to `/static/img/section-name/`, update references
5. **Fix internal links**: Convert markdown links to Docusaurus routes
6. **Validate**: Check page renders correctly in dev server

### Step 7: Customize Homepage

Edit `src/pages/index.js`:

```javascript
function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <h1 className="hero__title">{siteConfig.title}</h1>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/intro">
            Start Learning MCP
          </Link>
        </div>
      </div>
    </header>
  );
}
```

### Step 8: Create About Page

Create `src/pages/about.md`:

```markdown
---
title: About
description: About the MCP Guidebook
---

# About the MCP Guidebook

This guidebook is a comprehensive resource for learning the Model Context Protocol (MCP).

## Content Source

All content is sourced from the [Panaversity MCP Repository](https://github.com/panaversity/learn-agentic-ai/tree/main/03_ai_protocols/01_mcp).

## Built With

- [Docusaurus 3](https://docusaurus.io/) - Static site generator
- [React 19](https://react.dev/) - UI library
- [MDX](https://mdxjs.com/) - Markdown with React components
```

---

## Common Tasks

### Add a New Documentation Page

1. Create `.md` or `.mdx` file in appropriate section directory
2. Add frontmatter:
   ```markdown
   ---
   title: "Page Title"
   sidebar_position: 2
   source_file: "path/to/original/file.md"
   ---
   ```
3. Write content in markdown
4. File automatically appears in sidebar (autogenerated config)

### Add an Image

1. Place image in `/static/img/section-name/`
2. Reference in markdown:
   ```markdown
   ![Alt text](/img/section-name/diagram.png)
   ```
3. Always include descriptive alt text (accessibility requirement)

### Add Code Examples

```markdown
```python title="server.py"
from mcp import Server

server = Server("my-server")
```
```

Supported languages: python, javascript, typescript, json, bash, jsx, tsx

### Customize Colors/Styles

Edit `src/css/custom.css`:

```css
:root {
  --ifm-color-primary: #2e8555;  /* Change primary color */
  --ifm-code-font-size: 95%;
}

[data-theme='dark'] {
  --ifm-color-primary: #25c2a0;  /* Dark mode primary */
}
```

---

## Troubleshooting

### Port 3000 Already in Use

```bash
# Specify different port
npm run start -- --port 3001
```

### Build Fails on Broken Links

- Check error output for broken link path
- Fix link or remove if unnecessary
- Remember: `onBrokenLinks: 'throw'` is required per Constitution

### Images Not Loading

- Verify image is in `/static/img/` directory
- Check path starts with `/img/` (not `./static/img/`)
- Ensure file extension is correct (case-sensitive on Linux/Mac)

### Sidebar Not Updating

1. Stop dev server (Ctrl+C)
2. Clear cache: `npm run clear`
3. Restart: `npm run start`

### Dark Mode Colors Wrong

- Check `prism.darkTheme` in `docusaurus.config.js`
- Verify custom CSS has dark mode variables defined
- Test contrast with browser DevTools color picker

---

## Quality Checklist

Before considering work complete:

- [ ] All 11 sections have content
- [ ] Each page has frontmatter with `source_file` reference
- [ ] All images have alt text
- [ ] No broken internal links (build passes)
- [ ] Site works on mobile (test Chrome DevTools responsive mode)
- [ ] Dark mode and light mode both readable
- [ ] Search returns results for common terms
- [ ] Homepage hero section clear and concise (<50 words)
- [ ] About page explains guidebook purpose
- [ ] Build completes with zero errors
- [ ] Lighthouse score 85+ for performance

---

## Next Steps

After quickstart setup:

1. **Content Migration**: Migrate all 11 sections from Panaversity repo
2. **Quality Review**: Validate each page against specification requirements
3. **Accessibility Audit**: Run axe DevTools to check WCAG compliance
4. **Performance Test**: Run Lighthouse audit on production build
5. **Deployment**: Deploy to GitHub Pages and verify live site

---

## Resources

- **Docusaurus Docs**: https://docusaurus.io/docs
- **MDX Syntax**: https://mdxjs.com/
- **Infima CSS**: https://infima.dev/
- **Panaversity MCP Repo**: https://github.com/panaversity/learn-agentic-ai/tree/main/03_ai_protocols/01_mcp
- **Project Constitution**: `.specify/memory/constitution.md`
- **Feature Specification**: `specs/001-mcp-guidebook/spec.md`
