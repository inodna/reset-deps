# reset-deps

CLI tool to reset all package.json dependencies minor and patch versions to 0 while preserving major versions and prefixes.

## Installation

### Global Installation (Recommended)

Install globally for use in any project:

```bash
npm install -g reset-deps
```

Then run from any project directory:

```bash
reset-deps
```

### One-time Use with npx

No installation needed:

```bash
npx reset-deps
```

## Usage

Run from the root directory of your project (where `package.json` is located):

```bash
# If installed globally
reset-deps

# Or with npx
npx reset-deps
```

## What it does

Transforms your dependencies like this:

```json
{
  "dependencies": {
    "react": "^18.2.0", // becomes "^18.0.0"
    "express": "~4.18.2", // becomes "~4.0.0"
    "lodash": "4.17.21" // becomes "4.0.0"
  }
}
```

- Preserves major version numbers
- Preserves version prefixes (`^`, `~`)
- Resets minor and patch versions to `.0.0`

## Requirements

- Node.js >= 18.0.0

## License

MIT
