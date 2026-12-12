---
title: Commitlint, check that your commits have the correct format. Installation in web projects
description: Installation guide for Commitlint for any framework, to check the correct commit message format and get a clean, useful log
pubDate: 2023-10-28
tags:
  - porfolio
---
## What is Commitlint?

Commitlint checks the structure of commits so they have the correct format; if they don't have the correct format it won't let you make the commit. This is a good option in collaborative environments, since it allows standardizing commits, for example using conventional commits, and so achieving a cleaner, more useful log.
## Install with pnpm

```sh
# Install commitlint cli and conventional config
pnpm add -D @commitlint/config-conventional @commitlint/cli

# Configure it to use the conventional config
echo "module.exports = {extends: ['@commitlint/config-conventional']}" > commitlint.config.js
```

### verify

```sh
echo "hello world" | pnpm commitlint
```

## Install with npm

```sh
### Install globally
npm install -g @commitlint/cli @commitlint/config-conventional

# Install locally
npm i -D @commitlint/cli @commitlint/config-conventional

# Configure it to use the conventional config
echo "module.exports = {extends: ['@commitlint/config-conventional']}" > commitlint.config.js
```

### verify

```sh
echo "hello world" | commitlint
```

## Add a hook with husky

This allows automating the project, and prevents incorrect commits from being created.

First you need to install [[husky]]

```sh
npx husky add .husky/commit-msg  'npx --no -- commitlint --edit ${1}'
```

Another approach would be to first add a script in package.json, and then include it in the hook

```sh
npm pkg set scripts.commitlint="commitlint --edit"
npx husky add .husky/commit-msg 'npm run commitlint ${1}'
```

**Note:** commitlint's "--edit" option acts against the COMMIT_EDITMSG file in the "git" directory
