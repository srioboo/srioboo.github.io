---
title: Interesting configurations for a new project
description: Essential or interesting configurations for new projects that make a developer's life easier
pubDate: 2023-10-12
tags:
  - porfolio
---

Configurations that are essential, or at least interesting to have, for a new project.

## Husky configuration for monorepos

#### husky Installation

To install husky in a monorepo, run the following in the root folder

```shell
npx husky install
npx husky add .husky/pre-commit "npm test"
```

Installing the linters, this is done in the frontend project (in backend it will depend on how it's configured)

```shell
npm install husky lint-staged --save-dev
```

If you don't have any linter installed

```shell
npm install eslint-plugin-prettier eslint-config-prettier --save-dev
npm install --save-dev --save-exact prettier
```

these are only for development, hence the use of --save-dev

Create the .eslintignore and .prettierignore files with the following code:

```sh
.DS_Store
node_modules
/build
/.svelte-kit
/package
.env
.env.*
!.env.example

# Ignore files for PNPM, NPM and YARN
pnpm-lock.yaml
package-lock.json
yarn.lock

# ignore github files
.github
```

this will avoid trying to validate directories that aren't necessary.

Configuring package.json, should this be at the root?

- add the following lines in the scripts section

```
"prepare": "cd .. && husky install frontend/.husky"
```

with this, running **npm prepare** is triggered before we commit the code

We add the linting configuration:

```json
"lint-staged": {
        "*.{js,ts,tsx, jsx}": [
            "eslint --quiet --fix"
        ],
        "*.{json,md,html,js,jsx,ts,tsx}": [
            "prettier --write"
        ]
    },
```

And we add the line to the scripts:

```json
"lint-front": "lint-staged"
```

With **npm run lint-front** the application's linting will run.

Finally we modify the pre-commit script

```sh
#!/bin/sh
. "$(dirname "$0")/_/husky.sh"

cd frontend
npm run lint-frontend
```
