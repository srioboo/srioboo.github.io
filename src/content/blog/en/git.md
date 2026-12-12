---
title: "Git: version control"
pubDate: 2020-05-04
heroImage: https://res.cloudinary.com/salrion/image/upload/w_310,h_150,q_90,f_auto/salrionblog/git.jpg
description: Short notes and annotations about Git and GitFlow, usage, main commands and initialization of one of the most popular version control tools.
tags:
  - porfolio
---

Git lets groups of people work on the same documents or code at the same time without stepping on each other. Like CVS or Subversion it is a version control system, although in this case it's distributed, letting each user have a local copy of the repository.

## Configuration and initialization

To initialize a new directory to work with git.

```bash
# create a directory
mkdir my_directory

# go into the directory
cd my_directory

# initialize git
git init
```

To set a global user and email for the user

```bash
git config --global user.name user@mail.net

git config --global user.email user@mail.net
```

If we want it to be for a local user

```bash
git config --local user.name user@mail.net

git config --local user.email user@mail.net
```

**Note**: To include it in the system configuration we use _--system_

We can also add some aliases to simplify writing commands.

```bash
git config --global alias.co checkout
```

Or configure colors in the output

```bash
git config --global color.ui auto
```

It's very useful to be able to save credentials in credential.helper

```bash
# Save credentials locally
git config credential.helper store

# Save credentials globally
git config --global credential.helper store
```

## Checking status and logs

Check the status of files, whether they have been added, whether they're in the staging area, etc.

```bash
git status
```

If the output is very long, use _-p_

```bash
git -p status
```

The log can be checked in different ways

```bash
# normal log
git log

# one-line log
git log --oneline

# one-line log with a single level
git log --oneline --first-parent
```

## Including/excluding files in git, commit and pushing them to the server

After creating a file you need to add it to the index for tracking, to do that

```bash
git add file.ext
```

This adds the file to the staging area

If we want to add all the files in the current directory

```bash
git add .
```

If we want to remove the file from the staging area

```bash
git reset my_file
```

Once the changes are finished we add them to git and to the log with a message

```bash
git commit -m "my message"
```

But this only adds it locally; if we want to push the changes to a server we need to do a push

```bash
git push
```

We can also see differences between files

```bash
# To see the differences of a file against what's in stage
git diff

# To see the differences of a file that is staged but not committed
git diff --staged
```

## Checking and switching branches

```bash
# Check branches
git branch

# Check remote branches
git branch --remote
git branch -r

# Create a branch with the given name
git branch branch_name

# Switch to a branch
git switch

# Checkout a created branch
git checkout

# Checkout while creating the branch
git checkout -b branch_name
```

Checkout also lets us discard the changes of a file using

```bash
git checkout -- file.ext

# if we want to discard all changes
git checkout -- .
```

## Sharing a repository

To start sharing changes with others you need to sync with the remote repository.

```bash
# Add a remote repository
git remote add origin https://github.com/githubuser/MyRepository.git

# To send a commit to master
git push -u origin master

# Once it's set up, it can be done with
git push

# see existing remote branches
git branch --remote
git branch -r

# to rename a branch
git branch -m new_name
# or to force the rename
git branch -M new_name # -M is equivalent to -m --force
```

## Stash, save changes for later

```bash
# Add a set of changes to a stash to use them later with
git stash
# with -u you would also add the untracked ones

# lists the files that are in the stash
git stash list

# returns the changes that were in the stash to the working branch, and removes them from the stash
git stash pop

# returns the changes that were in the stash to the working branch without removing them from the stash
git stash apply

# I can also list the stashes and get the identifier to apply it
git stash apply stash@{2}

# discards the changes at the top of the stack, removes the data from the stash
git stash drop
```

## Fetching data from the remote repository

```bash
# Get all the branches from the remote repository
git fetch

# If besides fetching we also want to delete the information of branches that were deleted on the remote, we pass the prune parameter
git fecth -p

# To get all the commits of a branch
git pull

# this changes if we want to rebase that data onto our local
git pull --rebase
git pull -r
```

## Combining branches and resetting changes

```bash
# merges the given branch with the current branch
git merge <branch>

# Another option, but instead of doing a merge it does a rebase
git rebase <branch>

# removes the changes from stage, and returns the branch to the state of the given commit
git reset --hard <commit>
```

## Tracking path changes

```bash
# delete the file from the project and stage the change for commit
git rm <file>

# change the file's path and stage the change
git mv [existing-path] [new-path]

# show the log of all committed changes with path changes
git log --stat -M

```

If we want to remove a file or files that are already committed (e.g. .idea)

```shell
#check if they exist with
git ls-files .idea

# if they exist and we want to remove them
git rm -r --cached .idea
```

Afterwards the commit will be made to remove them from the server

## Renaming a branch

A branch has been created:

```shell
git checkout -b initial-branch-name
```

and we want to rename it

### Locally

if we're on the branch

```shell
git checkout -m new-branch-name
```

from a different branch

```shell
git branch -m initial-branch-name new-branch-name
```

### Remotely

If the branch is already in the repo, you would push the new branch created locally

```shell
git push origin -u new-branch-name
```

and delete the old one

```shell
git push origin --delete initial-branch-name
```

## .gitignore and ignoring patterns

If we want to ignore certain files, we can create a gitignore file

```bash
touch .gitignore
```

The file is edited and the files to ignore are added

Force add a file

```sh
git add file_path/file.txt --force

# or also

git add file_path/file.txt --force

# the following line bypasses the ignore
git add file_path/file.txt -u
```

## Squash

Squash a branch with rebase

```bash
git rebase -i 070e0e8d4304f953092a7375f0fdf39e41d1c6ac

# the given commit is right before the one you want to squash
```

## Create aliases

```bash
git config --global alias.slog "log --graph --all --topo-order --pretty='format:%h %ai %s%d (%an)'"
git config --local alias.st "status"
git config --local alias.l "log --oneline"
```

## Rebase

Mnemonic rule `rebase == put onto this branch what develop has`

1. We update develop with the repository's changes

   `git checkout develop && git pull`

   If all goes well, it will show

   `Switched to branch 'develop' Your branch is up to date with 'origin/develop'. Already up to date.`

2. Now we go to the `branch-to-update` branch and make sure it's up to date

   `git checkout branch-to-update && git pull`

   `Switched to branch 'branch-to-update' Your branch is up to date with 'origin/branch-to-update'. Already up to date.`

3. We rebase with develop

   `git rebase develop`

4. And finally `push` to the repository

   `git push` , use `--force` if needed

## cherry pick 

Lets you bring commits from one branch to another; it's done from the oldest commit to the newest, from the branch you want to add the commits to

```shell
git cherry-pick 4150415^..952015
```

 in the example it would go from 4150415 to 952015

### Configuration

Autoconfiguring remote branches: if your local branch isn't connected, or is a new branch, you can autoconfigure "--set-upstream" automatically in the config with:
```bash
git config --global push.autoSetupRemote true
```

### Fixing user email

If for some reason you need to change the user's email in the log history, the following query will do that task

```shell
git rebase -r <commit-hash> \
    --exec 'if [ "$(git log -n 1 --format="%ae")" = "youremail@something.com" ]; then git commit --amend --no-edit --reset-author --date="$(git log -n 1 --format=%aD)"; fi'
```

You need to specify the email you want to search for and change, and the hash from which you want to perform the operation; it will also keep the date the commit was created.


### Showing a number of commits

Show the last 5 commits on one line along with the file changes

```bash
git log --oneline --name-status -5
```

Show the history of a specific file

```bash
git log --oneline --name-status -5 -- <file-path>
```

### Git Worktrees

```shell
# Create a new worktree
git worktree add <new-worktree-path> <branch>
```

```shell
# List worktrees
git worktree list
```

```shell
# Remove a worktree
git worktree remove <worktree-path>
```

### Git with multiple remotes

having several remote repositories to update the code across multiple remotes and have a project backup:

```shell
# first remote
git remote add origin git@bitbucket.org:user/repository.git 
# first remote with all
git remote add all git@github.com:user/repository.git 
# second remote with all
git remote set-url --add all git@bitbucket.org:user/repository.git

# how to push to all?
git push all

```

### References

[Atlassian Git Spanish](https://www.atlassian.com/es/git) (es)
[Atlassian Git English](https://www.atlassian.com/git) (en)
