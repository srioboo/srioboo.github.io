---
title: Commitizen, improve the quality of your git commits
description: Installation guide for commitizen to generate commits using the conventional commits format and improve git log readability
pubDate: 2024-12-09
heroImage: /blog-placeholder-1.jpg
tags:
  - porfolio
---
Commitizen lets you write git commits using the "conventional commits" format more intuitively.

Conventional commit is a commit message format that improves log readability and lets us generate a changelog for the different releases of the code.

Installation:

```shell
# Install commitizen, 
# @commitlint/cz-commitlint (adapter), and
# inquirer (peer dependency of @commitlint/cz-commitlint)
pnpm add -D commitizen @commitlint/cz-commitlint inquirer
```

Integration in projects with package.json
```json
...
  "scripts": {
    "commit": "cz"
  }
```

We use `@commitlint/cz-commitlint` as an adapter to make sure the commit follows the convention configured in `commitlint.config.cjs`.
