# Aurum

React + TypeScript app built with Vite.

## Prerequisites

Install [Node.js](https://nodejs.org/) **20.19 or later**, or **22.12 or later**. Vite 8 does not run on older Node versions.

Check that Node is available:

```bash
node --version
```

## Install pnpm

### Linux

Official installer (bash or zsh):

```bash
curl -fsSL https://get.pnpm.io/install.sh | sh -
```

Close the terminal and open a new one so `pnpm` is on your `PATH`, then confirm:

```bash
pnpm --version
```

If Node.js is already installed, you can use Corepack instead:

```bash
corepack enable
corepack prepare pnpm@latest --activate
```

### Windows

In PowerShell:

```powershell
iwr https://get.pnpm.io/install.ps1 -useb | iex
```

Close PowerShell and open a new window, then confirm:

```powershell
pnpm --version
```

With [winget](https://learn.microsoft.com/en-us/windows/package-manager/winget/):

```powershell
winget install --id pnpm.pnpm -e
```

If npm is already available, this works on both Windows and Linux:

```bash
npm install -g pnpm
```

## Run the project

From the repository root:

```bash
pnpm install
pnpm dev
```

Vite prints a local URL (usually http://localhost:5173). Open that in a browser.

Other scripts:

| Command | What it does |
| --- | --- |
| `pnpm dev` | Start the dev server with hot reload |
| `pnpm build` | Typecheck and build for production |
| `pnpm preview` | Serve the production build locally |
| `pnpm lint` | Run Oxlint |

## React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some Oxlint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is enabled on this template. See [this documentation](https://react.dev/learn/react-compiler) for more information.

Note: This will impact Vite dev & build performances.
You can also try [the experimental native React Compiler support in plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md#rust-react-compiler) by using `compiler: true` in the plugin options instead of using the Babel plugin.

## Expanding the Oxlint configuration

If you are developing a production application, we recommend enabling type-aware lint rules by installing `tsrs` and editing `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
