# Contract: Docusaurus Configuration

**File**: `docusaurus.config.js`
**Purpose**: Main configuration file defining site metadata, theme, plugins, and deployment settings
**Constitutional Reference**: Principle I (Docusaurus Official Documentation)

## Configuration Schema

###Site Metadata

```javascript
{
  title: String,              // "Model Context Protocol" (required)
  tagline: String,            // Brief description for homepage hero
  favicon: String,            // Path to favicon file
  url: String,                // Production URL (GitHub Pages)
  baseUrl: String,            // Base path (usually '/' or '/repo-name/')
  organizationName: String,   // GitHub organization/username
  projectName: String,        // Repository name
  onBrokenLinks: 'throw',     // Fail build on broken links (SC-001)
  onBrokenMarkdownLinks: 'throw',
}
```

**Validation Rules**:
- `title` must be "Model Context Protocol" (from spec)
- `url` must be valid HTTPS URL
- `baseUrl` must start and end with `/`
- `onBrokenLinks` MUST be 'throw' to ensure zero broken links (SC-001)

---

## Preset Configuration

```javascript
presets: [
  [
    'classic',
    {
      docs: {
        sidebarPath: './sidebars.js',
        routeBasePath: 'docs',
        editUrl: String | undefined,  // Optional GitHub edit URL
      },
      blog: false,  // Disabled per user input
      theme: {
        customCss: './src/css/custom.css',
      },
    },
  ],
]
```

**Validation Rules**:
- `blog` MUST be `false` (requirement from user input)
- `sidebarPath` must reference valid JavaScript file
- `customCss` must reference existing CSS file

---

## Theme Configuration

```javascript
themeConfig: {
  colorMode: {
    defaultMode: 'light',
    disableSwitch: false,
    respectPrefersColorScheme: true,  // System preference detection (FR-004)
  },

  navbar: {
    title: 'MCP',
    logo: {
      alt: 'MCP Logo',
      src: 'img/mcp-logo.svg',  // Must exist in static/img/
    },
    items: [
      {
        type: 'docSidebar',
        sidebarId: 'mcpGuidebookSidebar',
        position: 'left',
        label: 'Guidebook',
      },
      {
        href: 'https://github.com/panaversity/learn-agentic-ai/tree/main/03_ai_protocols/01_mcp',
        label: 'GitHub',
        position: 'right',
      },
      {
        to: '/about',
        label: 'About',
        position: 'right',
      },
    ],
  },

  footer: {
    style: 'dark',
    links: [
      {
        title: 'Learn',
        items: [
          {
            label: 'Introduction',
            to: '/docs/intro',
          },
        ],
      },
      {
        title: 'Resources',
        items: [
          {
            label: 'Panaversity MCP Repo',
            href: 'https://github.com/panaversity/learn-agentic-ai/tree/main/03_ai_protocols/01_mcp',
          },
          {
            label: 'Anthropic MCP Docs',
            href: 'https://docs.anthropic.com/mcp',
          },
        ],
      },
    ],
    copyright: `Copyright © ${new Date().getFullYear()} MCP Guidebook. Content sourced from Panaversity.`,
  },

  prism: {
    theme: prismThemes.github,        // Light mode theme
    darkTheme: prismThemes.dracula,   // Dark mode theme (FR-004, SC-007)
    additionalLanguages: ['python', 'typescript', 'json', 'bash'],  // FR-005
  },
}
```

**Validation Rules (Navbar)**:
- Navbar items must include: Guidebook (docs), GitHub link, About page (FR-007)
- GitHub `href` must link to Panaversity MCP repository
- Logo file must exist in `static/img/` directory

**Validation Rules (Color Mode)**:
- `respectPrefersColorScheme` MUST be `true` (User Story 3 requirement)
- Both light and dark themes must meet WCAG AA contrast (SC-007)

**Validation Rules (Prism)**:
- `additionalLanguages` must include: python, typescript, json, bash (FR-005)
- Themes must be imported from `prism-react-renderer`

---

## Search Configuration (Optional - Algolia)

```javascript
themeConfig: {
  algolia: {
    appId: String,        // Algolia application ID
    apiKey: String,       // Search-only API key
    indexName: String,    // Index name (e.g., 'mcp-guidebook')
    contextualSearch: true,
    searchParameters: {},
  },
}
```

**Note**: If using default Docusaurus search, this section is omitted.

**Validation Rules**:
- If Algolia enabled, all fields required
- `apiKey` must be search-only (not admin key)
- Index must be created and configured in Algolia dashboard

---

## Deployment Configuration

```javascript
{
  url: 'https://<username>.github.io',
  baseUrl: '/learn-mcp/',
  organizationName: '<github-username>',
  projectName: 'learn-mcp',
  deploymentBranch: 'gh-pages',
  trailingSlash: false,
}
```

**Validation Rules** (Constitutional Principle V):
- `deploymentBranch` MUST be 'gh-pages' or configured branch
- `url` must match GitHub Pages domain
- `baseUrl` must match repository name for project pages

**Deployment Command**:
```bash
GIT_USER=<username> yarn deploy
```

---

## I18n Configuration (Future)

```javascript
i18n: {
  defaultLocale: 'en',
  locales: ['en'],
  // Future: Add more locales if multi-language support added
}
```

**Validation Rules**:
- `defaultLocale` must be 'en' (specification: English-only initial release)
- Additional locales: Non-goal NG-004 (excluded for initial release)

---

## Complete Configuration Example

```javascript
// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Model Context Protocol',
  tagline: 'The open standard for connecting AI systems to external data sources and tools',
  favicon: 'img/mcp-favicon.ico',

  url: 'https://your-username.github.io',
  baseUrl: '/learn-mcp/',

  organizationName: 'your-username',
  projectName: 'learn-mcp',
  deploymentBranch: 'gh-pages',

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      /** @type {import('@docusaurus/preset-classic').Options} */
      ({
        docs: {
          sidebarPath: './sidebars.js',
          routeBasePath: 'docs',
        },
        blog: false,  // Disabled
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      colorMode: {
        defaultMode: 'light',
        disableSwitch: false,
        respectPrefersColorScheme: true,
      },

      navbar: {
        title: 'MCP',
        logo: {
          alt: 'MCP Logo',
          src: 'img/mcp-logo.svg',
        },
        items: [
          {
            type: 'docSidebar',
            sidebarId: 'mcpGuidebookSidebar',
            position: 'left',
            label: 'Guidebook',
          },
          {
            href: 'https://github.com/panaversity/learn-agentic-ai/tree/main/03_ai_protocols/01_mcp',
            label: 'GitHub',
            position: 'right',
          },
          {
            to: '/about',
            label: 'About',
            position: 'right',
          },
        ],
      },

      footer: {
        style: 'dark',
        links: [
          {
            title: 'Learn',
            items: [
              {label: 'Introduction', to: '/docs/intro'},
              {label: 'HTTP Theory', to: '/docs/01-http-theory'},
            ],
          },
          {
            title: 'Resources',
            items: [
              {
                label: 'Panaversity MCP Repo',
                href: 'https://github.com/panaversity/learn-agentic-ai/tree/main/03_ai_protocols/01_mcp',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} MCP Guidebook. Built with Docusaurus.`,
      },

      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['python', 'typescript', 'json', 'bash'],
      },
    }),
};

export default config;
```

---

## Acceptance Criteria

Configuration must satisfy:

- ✅ Site metadata correctly set (title, tagline, favicon)
- ✅ Blog disabled (`blog: false`)
- ✅ Navbar includes: Guidebook, GitHub, About (FR-007)
- ✅ Dark/light mode with system preference detection (FR-004)
- ✅ Syntax highlighting for Python, JavaScript, TypeScript, JSON, Bash (FR-005)
- ✅ Broken links throw build errors (SC-001)
- ✅ GitHub Pages deployment configured (Constitutional Principle V)
- ✅ Footer includes Panaversity repo link
- ✅ Responsive navbar (hamburger menu on mobile)

---

## References

- **Docusaurus Config API**: https://docusaurus.io/docs/api/docusaurus-config
- **Theme Configuration**: https://docusaurus.io/docs/api/themes/configuration
- **Deployment**: https://docusaurus.io/docs/deployment
