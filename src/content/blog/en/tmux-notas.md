---
title: "Tmux: multi-window manager for the console"
heroImage: /blog-placeholder-5.jpg
description: Notes about tmux, tab management, panes, configuration, keyboard shortcuts and other features. Productivity tool for the console.
pubDate: 2017-04-28
tags:
  - porfolio
---

Tmux lets you create new panes and windows in the console, giving you a "multi-console" setup so you can be more productive.
## Base tmux config

Create a .tmux.conf in $HOME

```bash
# TMUX base

###
## base
###

## Prefix key
set -g prefix C-a
set -g prefix2 C-b

# history limit and mouse
set -g mouse on
set -g history-limit 10000

###
## optional
###

## Status position
set -g status-position top

## Base number for pane and windows
set -g base-index 1
setw -g pane-base-index 1
set -g renumber-windows on

```
## tmux notes

| **Key**                     | **Action**                      | **Mnemonic** |
| ---------------------------- | ------------------------------- | --------------- |
| tmux                        | start using it                  |                 |
| tmux new -s myname          | start using it with a session name |                 |
| tmux a # (or at, or attach)   | attach                          |                 |
| tmux a -t myname            | attach to a named session       |                 |
| tmux ls                     | list sessions                   |                 |
| tmux kill-session -t myname | kill a session                  |                 |

In tmux, press the prefix 'ctrl+b' ('ctrl+a' in my case) to run any command

**NOTE:** from here on **PREFIX=ctrl+b** (or ctrl+a, depending on how it was defined)

## Sessions

| **Key**   | **Action**      | **Mnemonic** |
| ----------- | --------------- | --------------- |
| PREFIX :new | new session     | new             |
| PREFIX s    | list sessions   |                 |
| PREFIX \$   | rename session  |                 |

## Windows or tabs

| **Key** | **Action**        | **Mnemonic** |
| --------- | ----------------- | --------------- |
| PREFIX c  | create window     | create          |
| PREFIX w  | list windows      |                 |
| PREFIX n  | next window       | next            |
| PREFIX p  | previous window   | previous        |
| PREFIX f  | find window       | find            |
| PREFIX ,  | rename window      |                 |
| PREFIX &  | kill window       |                 |

## Splitting into panes

| **Key**    | **Action**                                                                               | **Mnemonic** |
| ------------ | ---------------------------------------------------------------------------------------- | --------------- |
| PREFIX %     | vertical split                                                                      | similar drawing  |
| PREFIX \"    | horizontal split                                                                    | similar drawing  |
| PREFIX o     | swap panes                          |                 |
| PREFIX q     | show pane numbers                           |                 |
| PREFIX x     | close pane                                                                             | eXit            |
| PREFIX \+    | break panes into windows (e.g. to select text with the mouse to copy)       |                 |
| PREFIX \-    | restore pane from window                                                            |                 |
| PREFIX space | switch between layouts                                                                    |                 |
| PREFIX q     | Shows the pane numbers; once shown, press the key to jump to that pane | |
| PREFIX {     | move the current pane to the left                                     |                 |
| PREFIX }     | move the pane to the right                                             |                 |
| PREFIX z     | toggle zoom on the pane                                                                 |                 |
