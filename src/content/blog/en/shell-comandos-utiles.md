---
title: "Shell: some useful commands"
heroImage: https://res.cloudinary.com/salrion/image/upload/w_310,h_150,q_90,f_auto/salrionblog/macbook.jpg
description: Useful shell commands
pubDate: 2023-03-11
tags:
  - porfolio
---

## gzip

Decompress a file
```bash
gzip -d a_compressed_file.txt.gz
```

Compress a batch of files (replacing the original file)
```bash
gzip *.xml
```

Replaces every xml with xml.gz, compressing them

## SED

Replace a regular expression with empty text

```bash
sed -i -E "s/\/([a-z0-9]){4}\///" test_text.txt
```

Where:

- _-E_ -> indicates a regular expression is being used
- _-i_ -> indicates the file will be overwritten
