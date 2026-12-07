---
title: prettier
description: prettier
pubDate: 2024-09-10
tags:
  - porfolio
---

- [ ] document the line-ending change with prettier

```
# install globally
npm install --global prettier

# or
npx prettier --end-of-line crlf --write .

# then run
prettier --end-of-line lf --write .


# with git
git config core.autocrlf false
git rm --cached -r .
git reset --hard
```
