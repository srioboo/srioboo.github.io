---
title: Husky, run actions before pushing your code
description: Installing husky to run actions before commits, pushes and other git actions
pubDate: 2024-12-09
tags:
  - porfolio
---


```sh
# Install husky
npm add -D husky

# Enable hooks
npx husky install

## we add a script in package.json
npm pkg set scripts.commitlint="commitlint --edit"

## we add the corresponding code in commit-msg
npx husky add .husky/commit-msg 'npm run commitlint ${1}'

```

The code above:
1. adds husky in developer mode
2. installs the husky folder for configuration
3. adds the first hook that checks the commit message with commitlint

#### Other hooks
Before pushing, we can add other hooks to improve code quality, such as formatting, linting and testing.

Even though "Format On Save" has been added for linting, unit tests, etc. in "watch mode", this is often a personal preference. To improve the code and enable efficient collaboration, we can add git hooks like `pre-commit` or `pre-push` to format, lint and test before opening a MR/PR.

Below we take as an example a project with the SvelteKit skeleton, where we have selected Typescript, Prettier, ESLint and Playwright.

First we add formatting and linting in `pre-commit`:

```sh
# Add pre-commit hook
npx husky add .husky/pre-commit 'pnpm format && pnpm lint'

# if we want to add files to staging, we run
npx husky add .husky/pre-commit 'pnpm format && pnpm lint && git add'
```

Second, optionally we add `svelte-check` in the `pre-push` stage:  

```sh
# Add pre-push hook
npx husky add .husky/pre-push 'pnpm check'
```

> It's better to run `playwright test` in CI, since it's an e2e test.
> If you use jest, uvu, or vitest, you can consider running unit or component tests in `pre-commit` or `pre-push`.

#### Warnings

`git hooks` aren't foolproof, you can always bypass them in several ways, but it would be good to align on this with your team.

> Some argue that running linting and testing in `git hooks` hurts productivity and that it can't always be enforced. "Why do it if we already have it in CI?"
