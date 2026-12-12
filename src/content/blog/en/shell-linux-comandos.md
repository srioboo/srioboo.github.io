---
title: Linux/Unix/Mac shell commands
description: Table with the most useful Linux/Unix commands for the terminal
heroImage: /blog-placeholder-5.jpg
pubDate: 2021-03-06
tags:
  - porfolio
---

# linux/unix commands

## Directories

| command           | parameter | summary                              | **example**         |
| :---------------- | :-------- | :----------------------------------- | :------------------ |
| **cd directory** |           | go to the directory                     | cd /home/user    |
| **ls**            |           | list directory                    | ls                  |
|                   | -a        | also show hidden files              | ls -a               |
|                   | -l        | long format                        | ls -l               |
|                   | -t        | show date                        | ls -t               |
|                   | -r        | reversed                             | ls -r               |
|                   | -ltr      | combination of parameters            | ls -ltr             |
| **du**            |           | file sizes in a directory    | du /home/user    |
|                   | -c        | shows total size of the files | du -c /home/user |

## Files

| command            | parameter | summary                       | example                   |
| :----------------- | :-------- | :---------------------------- | :------------------------ |
| **cat a1 > a2**    |           | concatenates files            | cat file1.txt file2.txt     |
| **cat a1> a2 > r** |           | sends concatenation to a file | cat a1.txt a2.txt > r.txt |
| **cat arc1**       |           | shows the content          | cat file1.txt              |

## Searching in files

| command           | parameter | summary                             | example                  |
| :---------------- | :-------- | :---------------------------------- | :----------------------- |
| **grep text file** |           | searches for text in files             | grep hello file1.txt       |
|                   | -c        | counts the lines with matches  | grep hello file1.txt -c    |
|                   | -n        | shows the line number          | grep hello file1.txt -n    |
|                   | -v        | shows the lines that don't match | grep hello file1.txt -v    |
|                   | -i        | ignores case                | grep hello file1.txt -i    |
|                   | -R        | searches recursively in a directory  | grep hello directory/ -R |

### grep examples

Search for a pattern and save it to a file:

```shell
grep -v \"hello\" > test_file.txt
```

this searches for the pattern **"hello"** (the quotes are escaped with a backslash)

And to save the results that don't match the pattern:

```shell
grep -v \"hello\" > test_file.txt
```

## The less command to view files

The “less” command allows some interactivity; once you enter a file:

```shell
less file_name
```

You can use the keyboard to navigate, search, etc. in a way similar to vi/vim:

| **Key** | **Action**                                                                               |     |
| --------- | ---------------------------------------------------------------------------------------- | --- |
| **g**     | takes you to the beginning of the file                                                           |     |
| **G**     | takes you to the end of the file                                                               |     |
| **F**     | keeps reloading the file, similar to "tail -f"; press ctrl+c to exit this option |     |
| **q**     | exits the file                                                                         |     |
| **h**     | shows the help                                                                         |     |

## Screen

Screen lets you have a "backup" session in case you're working on a machine and need to disconnect and reconnect.
To create a session

```
screen
```

And to disconnect from the session, ctrl+a and then the d key; ctrl+a acts as the prefix to run a command

Afterwards we can log in from somewhere else and resume the previous session with:

```
screen -dr
```

## find

find lets you search for files in a directory, for example

```
find directory
```

this shows all the files in the directory and subdirectory

We can filter with grep:

```
find directory | grep string_to_search
```

## Filtering files with AWK

AWK is a pattern-processing tool for text lines. Its standard use is to filter files or the output of UNIX commands, processing the lines to, for example, show certain information about them.

This command with 'seen' shows repeated elements; if it shows nothing there are no duplicates

```shell
cat file_name.csv |  awk -F, 'seen[$0]++'

# this results in the 4 duplicated columns:

cat file_name.csv | awk -F, 'a[$1$2$3$4]++{print $0}'

# or better, to compare by columns

awk -F, 'a[$1$2$3$4]++{print $0}' file_name.csv
```

> [!INFO] >http://www.sromero.org/wiki/linux/aplicaciones/uso_de_awk

## Other

- **duf** like df but with an ncurses graphical display
- **btop** like htop or top but more visual
- **neofetch** system information
- **sed** can search, replace, insert and delete. The most common use is search and replace. It lets you edit files without opening them.
- **curl** curl -sS -k -u $SPI_CREDS -X GET $JOBSTATUS_UR

## Differences between files

- diff
  - differences only: diff -c fileone filetwo
  - https://geekland.eu/comparar-directorios-y-archivos-comando-diff-linux/
  - diff -y '/home/joan/Desktop/

See the differences between 2 directories or 2 files
```shell
diff a.csv b.csv --suppress-common-lines -y --color
```

With grep
```shell
diff -u a.csv b.csv | grep -E "^\\+" > new.csv
```

