# Data Model: MCP Guidebook

**Feature**: MCP Guidebook
**Branch**: 001-mcp-guidebook
**Date**: 2025-11-25

## Overview

This document defines the content organization and structural entities for the MCP Guidebook documentation site. As a static documentation site, there are no backend databases or persisted user data. The "data model" represents the content structure, metadata, and relationships between documentation entities.

## Core Entities

### 1. Learning Section

Represents one of the 11 main chapters in the MCP learning path.

**Attributes**:
- `id`: String - Unique identifier (e.g., "01-http-theory")
- `title`: String - Display name (e.g., "HTTP Theory")
- `order`: Integer - Sequential position (1-11)
- `description`: String - Brief overview of section content
- `path`: String - URL path (e.g., "/docs/01-http-theory")
- `category_config`: Object - Docusaurus `_category_.json` configuration

**Relationships**:
- Contains multiple `Content Pages`
- May contain nested subsections
- Part of ordered `Navigation Hierarchy`

**Validation Rules**:
- `order` must be unique and sequential (1-11)
- `id` must match directory name (lowercase, hyphens)
- `path` must start with `/docs/`
- Each section must have at least one content page

**State Transitions**: N/A (static content)

**Example**:
```yaml
id: "01-http-theory"
title: "HTTP Theory"
order: 1
description: "Foundational HTTP concepts for understanding MCP"
path: "/docs/01-http-theory"
category_config:
  label: "HTTP Theory"
  position: 1
  link:
    type: "generated-index"
    description: "Learn the HTTP fundamentals that underpin MCP"
```

**Source Mapping**:
- Derived from Panaversity repo directory: `03_ai_protocols/01_mcp/01_http_theory/`

---

### 2. Content Page

Individual documentation page within a learning section.

**Attributes**:
- `id`: String - Unique slug (e.g., "intro", "rest-principles")
- `title`: String - Page heading
- `section_id`: String - Parent learning section ID
- `path`: String - Full URL path
- `content`: MDX - Markdown/React content
- `frontmatter`: Object - Page metadata
- `sidebar_position`: Integer - Order within section
- `source_file`: String - Original Panaversity repo file path (traceability)

**Frontmatter Schema**:
```yaml
title: String (required)
sidebar_position: Integer (optional)
sidebar_label: String (optional, overrides title)
description: String (optional, for SEO)
tags: Array<String> (optional)
source_file: String (required for traceability - FR-014)
```

**Relationships**:
- Belongs to one `Learning Section`
- May link to other `Content Pages` (internal links)
- May reference external resources (GitHub links)
- Contains multiple `Code Examples`
- May embed `Diagrams`

**Validation Rules**:
- `title` required in frontmatter
- `source_file` must reference valid Panaversity repo path
- Internal links must resolve to existing pages
- Markdown must be valid MDX syntax
- Images must have alt text (accessibility - FR-015)

**Content Constraints** (Constitutional Principle II):
- All content must originate from Panaversity MCP repository
- Technical accuracy preserved during transformation
- No content fabrication or external source mixing

**Example**:
```markdown
---
title: "Introduction to HTTP"
sidebar_position: 1
description: "Understanding HTTP protocol fundamentals"
source_file: "03_ai_protocols/01_mcp/01_http_theory/readme.md"
---

# Introduction to HTTP

HTTP (Hypertext Transfer Protocol) is...
```

---

### 3. Navigation Node

Hierarchical structure representing sidebar organization.

**Attributes**:
- `id`: String - Unique identifier
- `label`: String - Display text in sidebar
- `type`: Enum - "category" | "doc" | "link"
- `path`: String - URL path (for type="doc" or type="link")
- `items`: Array<NavigationNode> - Child nodes (for type="category")
- `parent_id`: String | null - Parent node ID
- `position`: Integer - Order among siblings

**Relationships**:
- Tree structure with parent-child relationships
- Root nodes represent main learning sections (1-11)
- Leaf nodes represent individual content pages

**Validation Rules**:
- Root nodes must be ordered 1-11
- All leaf nodes must resolve to valid content pages
- No circular references in hierarchy
- Labels must be concise (< 50 characters)

**Sidebar Configuration Example**:
```javascript
{
  type: 'category',
  label: 'HTTP Theory',
  link: { type: 'generated-index' },
  items: [
    { type: 'doc', id: '01-http-theory/intro' },
    { type: 'doc', id: '01-http-theory/methods' },
    // ...
  ],
  position: 1
}
```

---

### 4. Code Example

Code block within documentation content.

**Attributes**:
- `language`: String - Programming language (python, javascript, json, typescript, bash)
- `code`: String - Source code content
- `title`: String (optional) - Code block title/filename
- `highlights`: Array<Integer> (optional) - Line numbers to emphasize

**Relationships**:
- Embedded in `Content Page`
- May reference external code repositories

**Validation Rules**:
- `language` must be supported by Prism (configured in docusaurus.config.js)
- Code must be syntactically valid (linting recommended)
- Long code blocks (>50 lines) should include line numbers

**Rendering Requirements** (FR-005):
- Syntax highlighting for all languages
- Copy-to-clipboard button
- Horizontal scrolling on mobile (responsive - FR-012)
- Readable in both light and dark themes (SC-007)

**Example**:
````markdown
```python title="server.py"
from mcp import Server

server = Server("my-mcp-server")

@server.tool()
def get_weather(location: str):
    return f"Weather in {location}"
```
````

---

### 5. Diagram

Visual content (images, SVGs, diagrams) within documentation.

**Attributes**:
- `src`: String - Image file path (relative or absolute)
- `alt`: String - Accessibility text (required - FR-015)
- `title`: String (optional) - Caption
- `width`: Integer (optional) - Display width
- `height`: Integer (optional) - Display height

**Relationships**:
- Embedded in `Content Page`
- Stored in `/static/img/` directory

**Validation Rules**:
- `alt` text required (non-empty, descriptive)
- Image files must exist at specified path
- Supported formats: PNG, JPG, SVG, GIF
- Max file size: 500KB (performance consideration)

**Responsive Requirements** (SC-006):
- Scale proportionally on mobile devices
- Use `max-width: 100%` to prevent overflow
- Maintain aspect ratio

**Example**:
```markdown
![MCP Architecture Diagram](./images/mcp-architecture.svg "MCP three-tier architecture")
```

---

### 6. Search Index

Searchable content extracted from all documentation pages (generated automatically by Docusaurus).

**Attributes**:
- `page_id`: String - Reference to content page
- `title`: String - Page title
- `headings`: Array<String> - H1, H2, H3 headings
- `body_text`: String - Plain text content (stripped of markdown)
- `path`: String - Page URL
- `keywords`: Array<String> - Extracted keywords

**Relationships**:
- Aggregates content from all `Content Pages`
- Generated during build process

**Validation Rules**:
- All pages must be indexed (SC-005: search returns results)
- Headings must preserve hierarchy
- Special characters properly escaped

**Search Configuration** (docusaurus.config.js):
```javascript
algolia: {  // or local search config
  appId: 'YOUR_APP_ID',
  apiKey: 'YOUR_API_KEY',
  indexName: 'mcp-guidebook',
  contextualSearch: true,
}
```

**Performance Requirements** (SC-005):
- Search results returned in < 1 second
- Rank by relevance (page title > headings > body)
- Support partial matches and typo tolerance

---

## Entity Relationships Diagram

```
┌─────────────────────┐
│  Learning Section   │ (11 sections)
│  - id               │
│  - title            │
│  - order (1-11)     │
└──────────┬──────────┘
           │
           │ contains
           │
           ▼
┌─────────────────────┐
│   Content Page      │ (multiple per section)
│  - id               │
│  - title            │
│  - content (MDX)    │
│  - source_file      │
└──────┬───────┬──────┘
       │       │
       │       │ embeds
       │       │
       │       ▼
       │    ┌──────────────┐
       │    │ Code Example │
       │    │ - language   │
       │    │ - code       │
       │    └──────────────┘
       │
       │ embeds
       │
       ▼
    ┌──────────────┐
    │   Diagram    │
    │ - src        │
    │ - alt (req)  │
    └──────────────┘

┌─────────────────────┐
│ Navigation Node     │ (hierarchical)
│  - label            │
│  - type             │
│  - items[]          │
└─────────────────────┘
       │
       │ references
       │
       ▼
    [Content Pages]

┌─────────────────────┐
│   Search Index      │ (auto-generated)
│  - page_id          │
│  - title            │
│  - body_text        │
└─────────────────────┘
       │
       │ aggregates
       │
       ▼
    [All Content Pages]
```

## Data Flow

### Content Creation Flow

```
Panaversity MCP Repo
        │
        │ 1. Manual conversion
        │
        ▼
  Content Pages (MDX)
  + Frontmatter
  + Source file reference
        │
        │ 2. Build process
        │
        ▼
  ┌──────────────────┐
  │ Static HTML/JS   │
  │ + Search Index   │
  │ + Sidebar Config │
  └──────────────────┘
        │
        │ 3. Deployment
        │
        ▼
   GitHub Pages
```

### Navigation Generation Flow

```
docs/ Directory Structure
        │
        │ Docusaurus scans
        │
        ▼
  _category_.json files
  + Frontmatter metadata
        │
        │ Build process
        │
        ▼
   Sidebar Navigation
   (sidebars.js output)
```

## Content Transformation Rules

### From Panaversity to Docusaurus

| Source Format | Transformation | Docusaurus Format |
|---------------|----------------|-------------------|
| `readme.md` | Rename → | `index.md` |
| `01_topic/` | Convert underscores → | `01-topic/` |
| `![img](./local.png)` | Move to static → | `![img](/img/section/local.png)` |
| `[link](../other.md)` | Convert to route → | `[link](../other)` |
| Heading `# Title` | Add frontmatter → | `---\ntitle: Title\n---` |
| N/A | Add traceability → | `source_file: path/to/original.md` |

## Validation Checklist

Before moving to tasks phase, verify:

- [ ] All 11 learning sections mapped from source repository
- [ ] Directory structure defined (`docs/01-topic/` format)
- [ ] Frontmatter schema documented with required fields
- [ ] Image handling strategy (alt text, responsive scaling)
- [ ] Code block configuration (languages, themes)
- [ ] Navigation hierarchy (sidebar structure)
- [ ] Search indexing requirements
- [ ] Content traceability mechanism (source_file field)
- [ ] Accessibility requirements (alt text, ARIA labels)
- [ ] Responsive design constraints (mobile 320px+)

## Notes

**Static Site Characteristics**:
- No server-side processing
- No user accounts or personalization
- No runtime data mutations
- All "data" is content files transformed at build time

**Performance Considerations**:
- Lazy loading for images
- Code splitting by route
- Search index optimized for client-side filtering

**Content Quality Assurance**:
- Manual review required per Constitutional Principle II
- Source file references enable audit trail
- Link validation during build catches broken references
