
![[Pasted image 20261126215659.png]]

Git objects:
	blob  (file)
	tree (folder)
	commit
	tagged annotation

**3 tree architecture**
![[Pasted image 20261126221316.png]]

first the files or blobs in the working directory are untracked 
we tracked it by this command
```git
 git add + file name 
 if we need to add all files 
 git add .
```
and this  will put it staging area by generating a SHA and put it in the staging 
after that we put in the repo by writing this command 
```git
git commit -m "message"
```
if we need to modify the message of the last commit
```
git add --amend
```
if we need to add and commit 
```
git commit -am "message"
```
the states of the file 
![[Pasted image 20261126222204.png]]

**What does** `git status` **do?**
Shows you the current state of your Working Directory and Staging Area compared with your latest commit.
```git
git status
```
It tells you:

- Which files are modified.
- Which files are untracked.
- Which files are staged.
- Whether your local branch is ahead or behind the remote branch.

[[3-initialize a repository]]
