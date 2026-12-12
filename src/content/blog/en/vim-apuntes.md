---
title: NeoVim/Vim, notes for using the console editor
heroImage: https://res.cloudinary.com/salrion/images/w_310,h_150,q_90,f_auto/salrionblog/rock/apuntes-de-vim.jpg
description: Notes and annotations about vim and neovim. Keyboard shortcuts for the different editing, insert, visual mode options, and mnemonics to remember the shortcuts.
pubDate: 2016-06-06
tags:
  - porfolio
---

Vim and neovim are very versatile console editors, but being quite old they have their quirks — one of them is that it's designed to be used only with the keyboard; in fact, since old keyboards didn't have cursor keys, other keys were used to move around the text. This means that to use it effectively can be fairly tedious for a user used to the keyboard and mouse. Knowing this, I made myself a small cheat sheet to know the keyboard shortcuts and the basic behavior.

As an advantage, since you don't need to move your hands off the keyboard, we improve, in theory, editing speed.

## Cursor movement

| **Key**  | **Action**                                                          | **Mnemonic**            |
| ---------- | ------------------------------------------------------------------- | -------------------------- |
| h, j, k, l | move left, down, up, right respectively           | j is like a down arrow |
| w          | jump to the beginning of a word (punctuation counts as a word) | word                       |
| W          | jump words (spaces separate words)   | Word                       |
| e          | go to the end of words (punctuation counts as a word)    | end                        |
| E          | go to the end of words (punctuation doesn't count as a word)  | End                        |
| b          | jump words backwards (including punctuation)                     | backwards                  |
| B          | jump words backwards (not including punctuation)                | Backwards                  |
| 0          | (zero) beginning of line                                            | 0 is the start             |
| ^          | first non-space character on a line                     | ^ is always the start     |
| \$         | end of line                                                        | \$ is always the end          |
| G          | go to the line (numeric prefix - 5G goes to line 5)                | Go                         |

**Note:** The prefix on a cursor movement command repeats it. Example, 4j moves down 4 lines.

| **Key** | **Action**                    | **Mnemonic** |
| --------- | ----------------------------- | --------------- |
| gg        | go to the beginning of the document |                 |
| G         | go to the end of the document     |                 |
| 4G        | go to line 4               |                 |

## Insert (Mode) - Insert/Add text

| **Key** | **Action**                                      | **Mnemonic**  |
| --------- | ----------------------------------------------- | ---------------- |
| i         | insert at the cursor position              | insert           |
| I         | insert at the beginning of the line                      | Insert           |
| a         | add after the cursor                         | add              |
| A         | add at the end of the line                      | Add              |
| o         | add (open) a blank line below the current line | Open line        |
| O         | add (open) a blank line above the current line | Open line        |
| ea        | add at the end of the word                   | end append       |
| Esc       | exit insert mode                            | Esc always exits |

## Edit (Mode)

| **Key** | **Action**                                                   | **Mnemonic** |
| --------- | ------------------------------------------------------------ | --------------- |
| r         | replace a single character without entering insert mode            | replace         |
| J         | joins the line below with the current one                             | Join            |
| cc        | changes (replaces) a whole line                        | change           |
| cw        | changes (replaces) up to the end of a word             | change word     |
| c\$       | changes (replaces) up to the end of the line                | change end      |
| s         | deletes the character under the cursor and replaces text             | suprime         |
| S         | deletes the line under the cursor and replaces text (same as cc) | Suprime         |
| xp        | transpose two letters (delete and paste, technically)          | trasXPose       |
| u         | undo                                                     | undo            |
| .         | repeats the last command                                     |

## Marking text (visual mode)

| **Key** | **Action**                                                   | **Mnemonic** |
| --------- | ------------------------------------------------------------ | --------------- |
| v         | visual mode, marks lines and then a command (like y - yank) | visual          |
| V         | visual mode, starting with the line                            | Visual          |
| o         | moves to the other end of the marked area                           | other           |
| Ctrl+v    | block visual mode                                        | visual block    |
| O         | move to Other corner of block                                |
| aw        | mark a word                                                  |
| ab        | a () block (with braces)                                     |
| aB        | a {} block (with brackets)                                   |
| ib        | inner () block                                               |
| iB        | inner {} block                                               |
| Esc       | exit visual mode                                             | Esc to exit  |

## Visual commands

| **Key** | **Action**                   | **Mnemonic** |
| --------- | ---------------------------- | --------------- |
| >         | indent to the right          |
| <         | indent to the left        |
| y         | yank (copy) the marked text | yank            |
| d         | delete the marked text       | delete          |
| ~         | switch case                  |

## Copy and paste

| **Key** | **Action**                                                 | **Mnemonic**         |
| --------- | ---------------------------------------------------------- | ----------------------- |
| yy        | yank (copy) a line                                         | yank                    |
| 2yy       | yank 2 lines                                               | 2 yank                  |
| yw        | yank word                                                  | yank word               |
| y\$       | yank to end of line                                        | yank \$ = end of line   |
| p         | paste the clipboard content after the cursor | put                     |
| P         | paste before the cursor                              | Put                     |
| dd        | delete (cut) a line                                    | delete                  |
| d\$       | delete to the end of a line                          | delete \$ = end of line |
| dw        | delete (cut) a word                                    | delete word             |
| x         | cut the current character                             | x like cut           |

**Note**: it's possible to combine a number with the operator so that if I press 4 and then d I delete 4 characters, and it's also possible to mix movement operators — if I press d to delete and then w for word, I delete the whole word.
E.g. - delete 6 words d6w (or 6dw) deletes six words

## Moving between files

| **Key** | **Action**         | **Mnemonic**  |
| --------- | ------------------ | ---------------- |
| gd        | go to the definition | go to definition |
| gf        | go to the function    | go to function   |

## Exiting

| **Key** | **Action**                              | **Mnemonic** |
| --------- | --------------------------------------- | --------------- |
| :w        | writes (save) the file, but without exiting | write           |
| :wq       | writes (save) and exits                     | write quit      |
| :q        | exits (fails if something changed)        | quit            |
| :q!       | exits and discards all changes          | quit            |

## Find/Replace

| **Key**          | **Action**                                                                    | **Mnemonic** |
| ------------------ | ----------------------------------------------------------------------------- | --------------- |
| /_pattern_         | search for a pattern                                                               |
| ?_pattern_         | search for a pattern backwards                                                   |
| n                  | repeat search in the same direction                                         |
| N                  | repeat search in the opposite direction                                          |
| :%s/_old_/_new_/g  | replaces the _old_ with the _new_ throughout the file                      |
| :%s/_old_/_new_/gc | replaces the _old_ with the _new_ throughout the file with confirmations |

## Working with multiple files

| **Key**       | **Action**                                         | **Mnemonic**         |
| --------------- | -------------------------------------------------- | ----------------------- |
| :e _filename_   | Edit a file in a new buffer               | edit                    |
| :bnext (or :bn) | go to the next buffer                               |
| :bprev (of :bp) | go to the previous buffer                              |
| :bd             | delete one (close file)                         |
| :sp _filename_  | Open a file in a new buffer and split the window |
| ctrl+ws         | split window                                    | window split            |
| ctrl+ww         | switch between windows                             | windows sWitch          |
| ctrl+wq         | close window                                    | windows quit            |
| ctrl+wv         | split window vertically                      | windows split Verticaly |

## Base vim config

Create a .vimrc in $HOME

```lua
"""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""
" => General
"""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""
syntax on		" activate vim syntax coloring
set number		" enable numbers 'set nu' for short
set ru			" enable row numbers
set mouse=a		" allow cursor movement by clicking
" set expandtab		" use spaces instead of tabs
set smarttab		" be smart when using tabs 
set shiftwidth=4	" set (1 tab == 4 spaces)
" set tabstop=4

"""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""
" => Indentation
"""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""""
set autoindent		" enable autoindent 'set ai' for short
set si			" smart indent
set wrap		" enable lines wrapping
" set cindent		" enable c lang indent
set tabstop=4		" this enable vscode format like alignement
```

