---
sidebar_position: 1
title: Introduction to MCP
---

# Model Context Protocol (MCP)

Welcome to the Model Context Protocol (MCP) Guidebook - your comprehensive resource for understanding and implementing the open standard for connecting AI systems to external data sources and tools.

## What is MCP?

MCP is an **open protocol that enables seamless integration between LLM applications and external data sources and tools**. The protocol functions as a standardized bridge allowing AI systems to connect with diverse external resources without requiring custom integrations for each source.

## Architecture Overview

The system operates on a **Host → Client → Server** model:

- **MCP Hosts**: AI applications requiring external data access
- **MCP Clients**: Connection managers handling security and authentication
- **MCP Servers**: Lightweight programs exposing tools and resources

Communication occurs through **JSON-RPC 2.0**, supporting dynamic two-way interactions with built-in security controls and tool discovery capabilities.

## Key Technical Features

- OAuth 2.1 authentication framework
- Streamable HTTP transport
- WebSocket/SSE support for real-time capabilities
- Dynamic tool discovery
- Serverless and persistent deployment options
- Batch processing capabilities

## OpenAI's March 2025 Adoption

OpenAI announced MCP integration across its product suite, with the Agents SDK already shipping this functionality. This signals industry movement toward standardized AI-tool integration, potentially reducing vendor-specific solutions and improving developer efficiency.

## Why MCP?

MCP distinguishes itself from REST APIs, GraphQL, and gRPC through **native AI-LLM integration focus**, making it specifically engineered for language model interactions rather than generic API purposes.

## Current Ecosystem

Implementation includes:
- Anthropic Claude Desktop
- OpenAI's Agents SDK
- VS Code extensions
- Enterprise tools like GitHub and Slack connectors

## Learning Path

This guidebook is organized into 11 comprehensive sections:

1. **HTTP Theory** - Foundational concepts
2. **REST APIs** - RESTful architecture principles
3. **JSON-RPC 2.0** - The core protocol MCP uses
4. **Fundamental Primitives** - Core MCP building blocks
5. **Capabilities & Transport** - How MCP communicates
6. **OpenAI Agents SDK** - Integration with OpenAI
7. **MCP Specifications** - Detailed protocol specs
8. **Hands-On Projects** - Practical implementation
9. **OAuth 2.1** - Authentication and security
10. **Extra Stateful Capabilities** - Advanced features
11. **Extra Resources** - Additional learning materials

## Get Started

Begin your journey by exploring the first section on **HTTP Theory** to build a solid foundation for understanding MCP.
