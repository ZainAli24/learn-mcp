// @ts-check
// `@type` JSDoc annotations allow editor autocompletion and type checking
// (when paired with `@ts-check`).
// There are various equivalent ways to declare your Docusaurus config.
// See: https://docusaurus.io/docs/api/docusaurus-config

import {themes as prismThemes} from 'prism-react-renderer';

// This runs in Node.js - Don't use client-side code here (browser APIs, JSX...)

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Model Context Protocol',
  tagline: 'The open standard for connecting AI systems to external data sources and tools',
  favicon: 'img/image.jpg',

  // Future flags, see https://docusaurus.io/docs/api/docusaurus-config#future
  future: {
    v4: true, // Improve compatibility with the upcoming Docusaurus v4
  },

  // Set the production url of your site here
  url: 'https://ZainAli24.github.io',
  // Set the /<baseUrl>/ pathname under which your site is served
  // For GitHub pages deployment, it is often '/<projectName>/'
  baseUrl: '/learn-mcp/',

  // GitHub pages deployment config.
  // If you aren't using GitHub pages, you don't need these.
  organizationName: 'ZainAli24', // Usually your GitHub org/user name.
  projectName: 'learn-mcp', // Usually your repo name.

  onBrokenLinks: 'throw',
  onBrokenMarkdownLinks: 'throw',

  // Even if you don't use internationalization, you can use this field to set
  // useful metadata like html lang. For example, if your site is Chinese, you
  // may want to replace "en" with "zh-Hans".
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
          // Please change this to your repo.
          // Remove this to remove the "edit this page" links.
          editUrl:
            'https://github.com/facebook/docusaurus/tree/main/packages/create-docusaurus/templates/shared/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      }),
    ],
  ],

  themeConfig:
    /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
    ({
      // Replace with your project's social card
      image: 'img/mcp_banner.jpg',
      colorMode: {
        respectPrefersColorScheme: true,
      },
      navbar: {
        title: 'MCP',
        logo: {
          alt: 'MCP Logo',
          src: 'img/image.jpg',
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
              {
                label: 'Getting Started',
                to: '/docs/http-theory',
              },
              {
                label: 'MCP Specifications',
                to: '/docs/mcp-specs',
              },
            ],
          },
          {
            title: 'Resources',
            items: [
              {
                label: 'GitHub Repository',
                href: 'https://github.com/panaversity/learn-agentic-ai/tree/main/03_ai_protocols/01_mcp',
              },
              {
                label: 'About',
                to: '/about',
              },
              {
                label: 'Author',
                href: 'https://www.linkedin.com/in/zainaliagenticai/',
              },
            ],
          },
          {
            title: 'Author',
            items: [
              {
                label: 'LinkedIn Profile',
                href: 'https://www.linkedin.com/in/zainaliagenticai/',
              },
              {
                label: 'Certifications',
                href: 'https://www.linkedin.com/in/zainaliagenticai/details/certifications/',
              },
              {
                label: 'Agentic AI Engineer',
                href: 'https://www.linkedin.com/in/zainaliagenticai/',
              },
            ],
          },
        ],
        copyright: `Copyright © ${new Date().getFullYear()} MCP Guidebook. Created by Zain Ali - Agentic AI Engineer. Built with Docusaurus.`,
      },
      prism: {
        theme: prismThemes.github,
        darkTheme: prismThemes.dracula,
        additionalLanguages: ['python', 'typescript', 'json', 'bash'],
      },
    }),
};

export default config;
