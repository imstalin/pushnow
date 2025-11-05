# Setup and Usage Guide for pushnow CLI

## 📋 Project Overview

**pushnow** is a complete CLI tool for deploying static sites to Deployly.app with the following features:
- Content-addressed deployments using SHA256 hashing
- Smart incremental uploads (only changed files)
- Preview URLs with deterministic petnames
- Alias management and rollback support
- Beautiful CLI with spinners and colored output

## 🚀 Getting Started

### Step 1: Install Dependencies

```bash
cd /Users/imstalin/surge-pushnow
npm install
```

This will install all required dependencies:
- **Runtime**: chalk, commander, conf, fast-glob, ignore, mime-types, ora, p-limit, undici, zod
- **Dev Tools**: TypeScript, tsx, tsup, eslint

### Step 2: Build the Project

```bash
npm run build
```

This compiles TypeScript to JavaScript and creates the `dist/` folder with:
- `dist/index.js` - Bundled CLI executable
- `dist/index.d.ts` - Type definitions

### Step 3: Install Globally for Testing

```bash
npm install -g .
```

Now `pushnow` command is available globally on your system!

## 🧪 Testing the CLI

### 1. Login to Deployly.app

```bash
pushnow login --token YOUR_API_TOKEN --api https://api.deployly.app
```

**Note**: Replace `YOUR_API_TOKEN` with your actual token from Deployly.app

Verify login:
```bash
pushnow whoami
```

### 2. Initialize a Test Project

Create a test project:
```bash
mkdir ~/test-deploy
cd ~/test-deploy

# Create a simple HTML site
mkdir dist
echo '<html><body><h1>Hello from pushnow!</h1></body></html>' > dist/index.html
echo 'body { font-family: Arial; }' > dist/style.css

# Initialize pushnow
pushnow init
```

### 3. Deploy Your Site

Try a dry run first:
```bash
pushnow deploy --dry-run
```

Deploy for real:
```bash
pushnow deploy
```

You'll see:
- Spinner showing "Deploying…"
- Preview URL like: `https://brisk-otter-42.deployly.app`

### 4. Test Other Commands

List deployments:
```bash
pushnow deploys ls
```

Get deployment details:
```bash
pushnow deploys get <deployment-id>
```

Create an alias:
```bash
pushnow alias <deployment-id> my-awesome-site
# Creates: https://my-awesome-site.deployly.app
```

Remove an alias:
```bash
pushnow alias rm my-awesome-site
```

Rollback:
```bash
pushnow rollback <old-deployment-id> --alias my-awesome-site
```

Test petname generator:
```bash
pushnow petname "my-feature-branch"
# Output: clever-panda-73 (deterministic)
```

## 📁 Project Structure

```
surge-pushnow/
├── src/
│   ├── index.ts           # Main CLI entry point with all commands
│   ├── api.ts             # API client (GET, POST, DELETE)
│   ├── config.ts          # Configuration storage using 'conf'
│   ├── deploy.ts          # Core deployment logic
│   ├── files.ts           # File collection and SHA256 hashing
│   ├── init.ts            # Project initialization
│   ├── ignore.ts          # .pushnowignore file handling
│   ├── mime.ts            # MIME type detection
│   ├── petname.ts         # Deterministic petname generator
│   ├── cli-util.ts        # Spinner utilities
│   └── types.ts           # TypeScript type definitions
├── dist/                  # Built output (generated)
├── package.json           # Dependencies and scripts
├── tsconfig.json          # TypeScript configuration
├── .gitignore             # Git ignore patterns
├── .pushnowignore         # Example deployment ignore patterns
├── README.md              # User documentation
└── SETUP.md               # This file - setup guide

Auto-generated config:
~/.config/pushnow/config.json  # Stores API URL and token
```

## 🔧 Development Commands

### Build for production
```bash
npm run build
```

### Run in development mode (without building)
```bash
npm run dev -- <command>

# Examples:
npm run dev -- --help
npm run dev -- deploy --dry-run
npm run dev -- petname "test-seed"
```

### Lint code
```bash
npm run lint
```

## 📦 Publishing to NPM

When ready to publish:

### 1. Update version in package.json
```json
{
  "version": "0.2.0"  // Increment version
}
```

### 2. Build and publish
```bash
npm run build
npm publish --access public
```

### 3. Users can install with
```bash
npm install -g pushnow
```

## 🔍 How Deployment Works

1. **File Collection** (`src/files.ts`)
   - Scans dist directory for all files
   - Calculates SHA256 hash for each file
   - Respects `.pushnowignore` patterns

2. **Manifest Upload** (`src/deploy.ts`)
   - Sends file manifest to API: `POST /v1/deploys`
   - API returns `missing_hashes` (files not in CDN)

3. **Smart Upload**
   - Only uploads files with missing hashes
   - Gets presigned S3 URLs: `POST /v1/uploads/presign`
   - Uploads up to 8 files in parallel (using `p-limit`)

4. **Finalization**
   - Finalizes deployment: `POST /v1/deploys/:id/finalize`
   - Returns preview URL with deterministic petname

## 🎯 Configuration Storage

Config is stored using the `conf` package at:
- **macOS**: `~/Library/Preferences/pushnow-nodejs/config.json`
- **Linux**: `~/.config/pushnow/config.json`
- **Windows**: `%APPDATA%\pushnow\Config\config.json`

Contents:
```json
{
  "api_url": "https://api.deployly.app",
  "token": "your-api-token"
}
```

## 🐛 Troubleshooting

### "Not logged in" error
```bash
pushnow login --token <TOKEN> --api https://api.deployly.app
pushnow whoami  # verify
```

### "No files found in dist"
- Check your `pushnow.json` has correct dist path
- Verify files exist in dist directory
- Check `.pushnowignore` isn't excluding everything

### Build errors
```bash
rm -rf node_modules dist
npm install
npm run build
```

### Command not found after global install
```bash
npm uninstall -g pushnow
npm install -g .
```

## 🎨 Features Explained

### Deterministic Petnames
- Uses FNV-1a hash of seed (branch name, commit, etc.)
- Format: `{adjective}-{animal}-{number}`
- Same seed always generates same name
- Example: `brisk-otter-42`

### Content-Addressed Storage
- Files identified by SHA256 hash
- Deduplication across deployments
- Only changed files are uploaded
- Efficient CDN distribution

### Smart Ignoring
- Reads `.pushnowignore` in project root
- Uses gitignore-style patterns
- Excludes logs, source maps, etc.

## 📚 Next Steps

1. **Test with real projects**
   - Deploy Next.js sites (`npm run build` → dist/.next/out)
   - Deploy React apps (`npm run build` → dist/build)
   - Deploy Vue apps (`npm run build` → dist/dist)

2. **Customize**
   - Add more commands in `src/index.ts`
   - Enhance API client in `src/api.ts`
   - Add progress bars for uploads

3. **Publish**
   - Update package.json metadata (author, repository, etc.)
   - Add license file
   - Publish to npm

## ✅ Complete Feature List

- ✅ Authentication (login, whoami)
- ✅ Project initialization (auto-detect dist)
- ✅ Deployment (with progress spinner)
- ✅ Dry-run mode
- ✅ List/get deployments
- ✅ Alias management (add/remove)
- ✅ Rollback support
- ✅ Logs (MVP placeholder)
- ✅ Petname generator
- ✅ Content-addressed uploads (SHA256)
- ✅ Parallel uploads (8 concurrent)
- ✅ Ignore patterns (.pushnowignore)
- ✅ MIME type detection
- ✅ Beautiful CLI (chalk colors + ora spinners)

## 🤝 Contributing

Feel free to enhance the tool:
- Add more commands
- Improve error handling
- Add progress bars for uploads
- Add remote log streaming
- Add deployment history
- Add environment management

---

**Happy Deploying! 🚀**

