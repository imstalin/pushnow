# pushnow

**pushnow** is a powerful CLI tool for deploying static sites to Deployly.app. It provides content-addressed deployments with SHA256 hashing, preview URLs with deterministic petnames, and comprehensive deployment management.

## Features

- 🚀 **Fast deployments** - Content-addressed uploads with SHA256 hashing
- 🔒 **Secure** - Token-based authentication
- 📦 **Smart uploads** - Only uploads changed files
- 🎯 **Preview URLs** - Deterministic petnames for easy testing
- 🔄 **Rollbacks** - Easy rollback to previous deployments
- 🏷️ **Aliases** - Custom domain mapping
- 🎨 **Beautiful CLI** - Colored output and progress spinners

## Installation

### From NPM (when published)

```bash
npm install -g pushnow
```

### Local Development

```bash
# Clone the repository
git clone <your-repo>
cd pushnow

# Install dependencies
npm install

# Build the project
npm run build

# Install globally for testing
npm install -g .
```

## Quick Start

### 1. Login

First, authenticate with your Deployly.app API token:

```bash
pushnow login --token <YOUR_TOKEN> --api https://api.deployly.app
```

Verify your authentication:

```bash
pushnow whoami
```

### 2. Initialize Your Project

In your project directory:

```bash
pushnow init
```

This creates a `pushnow.json` file with auto-detected dist directory (looks for: dist, build, .next/out, .next, public).

### 3. Deploy

Deploy your static site:

```bash
pushnow deploy
```

Or specify a custom directory:

```bash
pushnow deploy --dist build
```

Test without deploying:

```bash
pushnow deploy --dry-run
```

## Commands

### Authentication

#### `pushnow login`
Login with token and API URL.

```bash
pushnow login --token <token> --api <url>
```

**Options:**
- `--token <token>` - Your API token (required)
- `--api <url>` - API URL (required)

#### `pushnow whoami`
Show current authenticated user.

```bash
pushnow whoami
```

### Project Setup

#### `pushnow init`
Create `pushnow.json` and auto-detect dist directory.

```bash
pushnow init
```

### Deployment

#### `pushnow deploy`
Deploy static site from dist directory.

```bash
pushnow deploy [options]
```

**Options:**
- `--dist <dir>` - Specify dist directory (overrides pushnow.json)
- `--dry-run` - Test deployment without uploading

### Managing Deployments

#### `pushnow deploys ls`
List all deployments.

```bash
pushnow deploys ls
```

#### `pushnow deploys get <id>`
Get details for a specific deployment.

```bash
pushnow deploys get abc123
```

#### `pushnow logs <id>`
Show logs for a deployment (MVP - local logs only).

```bash
pushnow logs abc123
```

### Aliases

#### `pushnow alias <deploy-id> <name>`
Create an alias to map a custom name to a deployment.

```bash
pushnow alias abc123 my-site
# Creates: https://my-site.deployly.app
```

#### `pushnow alias rm <name>`
Remove an alias.

```bash
pushnow alias rm my-site
```

### Rollback

#### `pushnow rollback <deploy-id>`
Rollback to a previous deployment.

```bash
pushnow rollback abc123 --alias my-site
```

**Options:**
- `--alias <name>` - Alias to repoint to the specified deployment

### Utilities

#### `pushnow petname <seed>`
Generate a deterministic petname from a seed string.

```bash
pushnow petname "my-branch-name"
# Output: brisk-otter-42
```

## Configuration

### pushnow.json

Created by `pushnow init`:

```json
{
  "dist": "dist"
}
```

### .pushnowignore

Add patterns to exclude files from deployment (gitignore syntax):

```
# Logs
*.log

# OS files
.DS_Store
Thumbs.db

# Source maps
*.map
```

## How It Works

1. **File Collection**: Scans your dist directory and hashes all files with SHA256
2. **Manifest Upload**: Sends file manifest to API
3. **Smart Upload**: API returns `missing_hashes` - only new/changed files are uploaded
4. **Presigned URLs**: Each file gets a presigned S3 URL for direct upload
5. **Parallel Upload**: Uploads up to 8 files concurrently
6. **Finalize**: Deployment is finalized and preview URL is generated

## Development

### Scripts

```bash
# Build for production
npm run build

# Development mode
npm run dev

# Lint
npm run lint
```

### Project Structure

```
pushnow/
├── src/
│   ├── index.ts          # Main CLI entry point
│   ├── api.ts            # API client functions
│   ├── config.ts         # Configuration management
│   ├── deploy.ts         # Deployment logic
│   ├── files.ts          # File collection and hashing
│   ├── init.ts           # Project initialization
│   ├── ignore.ts         # .pushnowignore handling
│   ├── mime.ts           # MIME type detection
│   ├── petname.ts        # Petname generator
│   ├── cli-util.ts       # CLI utilities (spinners)
│   └── types.ts          # TypeScript types
├── package.json
├── tsconfig.json
└── README.md
```

## Publishing

Update version in `package.json`, then:

```bash
npm run build
npm publish --access public
```

## Requirements

- Node.js >= 18.18
- npm or pnpm

## License

MIT

## Contributing

Contributions welcome! Please open an issue or PR.

## Support

For issues or questions, please open an issue on GitHub.

---

Built with ❤️ for Deployly.app

