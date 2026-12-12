---
title: release it
description: release it
pubDate: 2024-10-09
tags:
  - porfolio
---

https://www.npmjs.com/package/release-it

Install release-it, it needs commitlint

```sh
npm i --save-dev release-it @release-it/conventional-changelog
```

add a script in package.json, example
```json
"scripts": {  
	"release": "release-it"  
},
```

.release-it.json file

```json
{  
	"git": {  
		"commitMessage": "chore: release v${version}"  
	},  
	"github": {  
		"release": true  
	},  
	"npm": {  
		"publish": false  
	},  
	"plugins": {  
		"@release-it/conventional-changelog": {  
			"infile": "CHANGELOG.md",  
			"preset": {  
				"name": "conventionalcommits",  
				"types": [  
					{  
					"type": "feat",  
					"section": "Features"  
					},  
					{  
					"type": "fix",  
					"section": "Bug Fixes"  
					} 
				]  
			}  
		}  
	}  
}
```

Alternative
```json
{  
	"git": {  
		"commitMessage": "chore: release v${version}"  
	},  
	"github": {  
		"release": true  
	},  
	"npm": {  
		"publish": false  
	},  
	"plugins": {  
		"@release-it/conventional-changelog": {  
			"infile": "CHANGELOG.md",  
			"preset": {  
				"name": "conventionalcommits",  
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
		}  
	}  
}
```
