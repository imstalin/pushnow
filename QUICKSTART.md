# 🚀 Quick Start Guide

Get up and running with pushnow in 5 minutes!

## Install & Build

```bash
# Navigate to project
cd /Users/imstalin/surge-pushnow

# Install dependencies
npm install

# Build the project
npm run build

# Install globally
npm install -g .
```

## Configure

```bash
# Login (get token from Deployly.app)
pushnow login --token YOUR_TOKEN --api https://api.deployly.app

# Verify
pushnow whoami
```

## Deploy a Test Site

```bash
# Create test project
mkdir ~/test-site && cd ~/test-site

# Create a simple site
mkdir dist
echo '<html><body><h1>Hello pushnow!</h1></body></html>' > dist/index.html

# Initialize and deploy
pushnow init
pushnow deploy
```

## All Commands Cheat Sheet

```bash
# Authentication
pushnow login --token <token> --api <url>
pushnow whoami

# Setup
pushnow init

# Deploy
pushnow deploy
pushnow deploy --dist build
pushnow deploy --dry-run

# Manage Deployments
pushnow deploys ls
pushnow deploys get <id>
pushnow logs <id>

# Aliases
pushnow alias <deploy-id> <name>
pushnow alias rm <name>

# Rollback
pushnow rollback <deploy-id> --alias <name>

# Utility
pushnow petname <seed>
pushnow --help
pushnow <command> --help
```

## Development

```bash
# Run without building
npm run dev -- <command>

# Example
npm run dev -- deploy --dry-run

# Rebuild after changes
npm run build
```

## Publish to NPM

```bash
# Update version in package.json
# Then:
npm run build
npm publish --access public
```

---

For detailed documentation, see [README.md](README.md) and [SETUP.md](SETUP.md)

