<!--
Sync Impact Report: Constitution v1.0.0 → v1.0.0 (Initial Ratification)

Version Change: NEW (v1.0.0)
Modified Principles: N/A (initial version)
Added Sections:
  - I. Technical Source of Truth (Docusaurus Official Docs)
  - II. Content Source of Truth (Panaversity MCP Repository)
  - III. Spec-Driven Development Protocol
  - IV. Quality Standards (Clean Code, Responsive UI, Accessibility)
  - V. Deployment Standards (GitHub Pages)
  - Development Workflow (SDD Lifecycle)
  - Content Constraints (Content Derivation Rules)

Removed Sections: N/A (initial version)

Templates Requiring Updates:
  ⚠ .specify/templates/plan-template.md - Review for Docusaurus-specific architecture patterns
  ⚠ .specify/templates/spec-template.md - Ensure content derivation rules align
  ⚠ .specify/templates/tasks-template.md - Add Docusaurus-specific task categories

Follow-up TODOs:
  - Validate template alignment in next planning cycle
  - Update agent guidance files if additional Docusaurus best practices emerge
-->

# MCP Book Project Constitution

## Core Principles

### I. Technical Source of Truth (Docusaurus Official Documentation)

You MUST strictly follow the official Docusaurus documentation (https://docusaurus.io/docs) for all configuration, styling, and feature implementations.

**Rules:**
- NEVER hallucinate or assume features not documented in Docusaurus v3.x official documentation.
- All Docusaurus configuration changes MUST reference the official API documentation.
- When implementing custom components, follow Docusaurus component swizzling guidelines.
- Prefer standard Docusaurus configuration over custom solutions unless explicitly required.

**Rationale:** Docusaurus is a well-documented framework with established patterns. Adhering to official documentation ensures maintainability, upgrade compatibility, and leverages community best practices.

### II. Content Source of Truth (Panaversity MCP Repository)

You MUST derive the book's content ONLY from the Panaversity MCP Repository (https://github.com/panaversity/learn-agentic-ai/tree/main/03_ai_protocols/01_mcp).

**Rules:**
- ALL documentation content MUST be sourced from the specified repository path.
- NO content fabrication, interpolation, or external source mixing without explicit approval.
- Content transformations MUST preserve technical accuracy and original intent.
- When restructuring content for Docusaurus, maintain traceability to source files.

**Rationale:** A single, authoritative content source ensures consistency, accuracy, and enables content validation. This eliminates ambiguity and prevents content drift.

### III. Spec-Driven Development Protocol (SDD Lifecycle)

You MUST strictly follow the Spec-Kit Plus lifecycle: Specify → Plan → Tasks → Implement. Code MUST NOT be written until the Plan is approved.

**Rules:**
- Specify phase: Document requirements, scope, and constraints in `specs/<feature>/spec.md`.
- Plan phase: Create architecture decisions, component design in `specs/<feature>/plan.md`.
- Tasks phase: Break down implementation into testable tasks in `specs/<feature>/tasks.md`.
- Implement phase: Write code ONLY after Plan approval and Tasks are defined.
- Each phase MUST complete with explicit user approval before advancing.

**Rationale:** The SDD lifecycle prevents premature implementation, ensures alignment with requirements, and creates a documented decision trail for future reference and maintenance.

### IV. Quality Standards

All code MUST be clean, modular React/MDX. The UI MUST be responsive and accessible. Swizzling MUST be used only when absolutely necessary.

**Clean Code Requirements:**
- React components MUST be functional components with clear, single responsibilities.
- MDX content MUST separate concerns: content in `.md`/`.mdx`, logic in `.js`/`.jsx`.
- CSS MUST use CSS Modules or Infima (Docusaurus default styling framework).
- Code MUST be formatted consistently (use Prettier/ESLint if configured).

**Responsive & Accessible UI:**
- All layouts MUST be mobile-responsive using Docusaurus responsive utilities.
- Images MUST include alt text.
- Navigation MUST be keyboard-accessible.
- Color contrast MUST meet WCAG AA standards.
- Test across viewport sizes: mobile (320px+), tablet (768px+), desktop (1024px+).

**Swizzling Constraints:**
- AVOID component swizzling unless standard configuration is insufficient.
- When swizzling is necessary, document the rationale in the Plan phase.
- Prefer "safe" swizzling (wrapping) over "unsafe" swizzling (ejecting) when possible.
- Maintain swizzled components in `src/theme/` with clear documentation.

**Rationale:** High-quality, accessible documentation sites enhance user experience, reach a broader audience, and reduce technical debt. Minimal swizzling preserves upgrade paths.

### V. Deployment Standards (GitHub Pages)

The site MUST be deployable to GitHub Pages with a single command. All deployment configuration MUST be version-controlled.

**Rules:**
- Deployment MUST use `yarn deploy` or `USE_SSH=true yarn deploy`.
- Configuration in `docusaurus.config.js` MUST specify correct `url`, `baseUrl`, `organizationName`, and `projectName`.
- Build artifacts (`build/` directory) MUST NOT be committed to main branch.
- Deployment workflow MUST be documented in README.md or deployment guide.

**Rationale:** GitHub Pages provides free, reliable hosting for static sites. Standardizing deployment ensures reproducibility and reduces deployment errors.

## Development Workflow

### SDD Lifecycle Application

1. **Specify:** User provides requirements. Agent creates `specs/<feature>/spec.md` documenting scope, constraints, acceptance criteria.
2. **Plan:** Agent researches Docusaurus docs, designs architecture, creates `specs/<feature>/plan.md` with component design, file structure, configuration changes.
3. **Tasks:** Agent breaks down Plan into discrete, testable tasks in `specs/<feature>/tasks.md` with acceptance tests.
4. **Implement:** Agent executes tasks, writes code, validates against acceptance criteria.

Each phase requires explicit user approval before proceeding to the next.

### Approval Gates

- **Specify Approval:** User confirms requirements are complete and accurate.
- **Plan Approval:** User validates architectural decisions, design choices, and implementation approach.
- **Tasks Approval:** User verifies task breakdown is appropriate and testable.
- **Implementation Review:** User reviews completed code against acceptance criteria.

## Content Constraints

### Content Derivation Rules

1. **Primary Source:** All content MUST originate from https://github.com/panaversity/learn-agentic-ai/tree/main/03_ai_protocols/01_mcp.
2. **Transformation Allowed:** Restructuring content for Docusaurus documentation structure (sidebars, categories) is permitted.
3. **Format Conversion:** Converting content to MDX format with React components is permitted.
4. **Accuracy Preservation:** Technical accuracy MUST be maintained during transformation.
5. **Traceability:** Source file references MUST be documented in front matter or comments.

### Prohibited Content Actions

- Creating new technical content not present in source repository.
- Mixing content from external sources without explicit approval.
- Modifying technical explanations, code examples, or specifications from source.
- Omitting critical information from source content.

## Technology Stack Constraints

### Required Technologies

- **Framework:** Docusaurus 3.x (as specified in package.json)
- **Language:** JavaScript (with JSDoc type annotations) or TypeScript
- **Styling:** CSS Modules and/or Infima (Docusaurus default)
- **Package Manager:** Yarn (MUST use `yarn`, not `npm`)
- **Node Version:** >= 20.0 (as specified in package.json engines)

### Prohibited Technologies

- Alternative static site generators (Gatsby, Next.js, etc.)
- CSS-in-JS libraries unless required by specific Docusaurus plugin
- State management libraries (Redux, MobX) unless justified in Plan phase

## Governance

### Amendment Procedure

1. **Proposal:** Amendments MUST be proposed with rationale, impact analysis, and version bump justification.
2. **Review:** Constitution changes MUST be reviewed for consistency with templates and dependent artifacts.
3. **Approval:** User MUST explicitly approve constitutional amendments before ratification.
4. **Propagation:** Dependent templates, guidance files, and documentation MUST be updated to reflect amendments.
5. **Versioning:** Constitution version MUST be incremented according to semantic versioning rules.

### Versioning Policy

- **MAJOR (X.0.0):** Backward-incompatible governance changes, principle removals, or fundamental redefinitions.
- **MINOR (x.Y.0):** New principles added, sections expanded, or new mandatory standards introduced.
- **PATCH (x.y.Z):** Clarifications, wording improvements, typo fixes, non-semantic refinements.

### Compliance Requirements

- All specifications, plans, and tasks MUST reference and comply with constitution principles.
- Code reviews MUST verify adherence to Quality Standards (Principle IV).
- Architectural Decision Records (ADRs) MUST cite relevant constitutional principles.
- Deviations from constitutional principles MUST be documented with explicit justification and user approval.

### Supremacy Clause

This constitution supersedes all other development practices, guidelines, and conventions within the project. In case of conflict between this constitution and any other document, this constitution prevails unless explicitly amended through the Amendment Procedure.

### Runtime Guidance

For day-to-day development guidance and operational details, refer to `CLAUDE.md` in the project root. The constitution establishes governance and principles; runtime guidance provides tactical implementation patterns.

**Version**: 1.0.0 | **Ratified**: 2025-11-25 | **Last Amended**: 2025-11-25
