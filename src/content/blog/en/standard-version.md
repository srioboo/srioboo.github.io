---
title: standard version
description: standard version
pubDate: 2024-10-09
tags:
  - porfolio
---

## Standard-version

> Standard-version is deprecated and other alternatives are recommended,
> such as https://github.com/googleapis/release-please or https://github.com/absolute-version/commit-and-tag-version

```sh
# Install standard-version
pnpm add -D standard-version

# Install standard-version with npm
npm i --save-dev standard-version


npm i --save-dev commit-and-tag-version
```

We add the script to `package.json`.  

```json
...
  "scripts": {
    "release": "standard-version --no-verify" 
    // use --no-verify to skip git hooks we'll introduce later
  }

// or
{
  "scripts": {
    "release": "standard-version"
  }
}
```

We can customize it by creating a `.versionrc` in the project's root folder, for example:  

```
{
  "types": [
    {
      "type": "feat",
      "section": "✨ Features"
    },
    {
      "type": "fix",
      "section": "🐛 Bug Fixes"
    },
    {
      "type": "chore",
      "hidden": false,
      "section": "🚚 Chores"
    },
    {
      "type": "docs",
      "hidden": false,
      "section": "📝 Documentation"
    },
    {
      "type": "style",
      "hidden": false,
      "section": "💄 Styling"
    },
    {
      "type": "refactor",
      "hidden": false,
      "section": "♻️ Code Refactoring"
    },
    {
      "type": "perf",
      "hidden": false,
      "section": "⚡️ Performance Improvements"
    },
    {
      "type": "test",
      "hidden": false,
      "section": "✅ Testing"
    }
  ]
}

```

> You can see more options in [Conventional Changelog Configuration Spec](https://github.com/conventional-changelog/conventional-changelog-config-spec/blob/master/versions/2.1.0/README.md).


