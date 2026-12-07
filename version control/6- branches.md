to make a new branch 
```
git branch + name
```
to get branches 
```
git branch 
```
to switch between branches 
```
git switch + branch name
or
git checkout + branch name 
```
to create and switch to the new branch 
```
git switch -c + new branch name 
```

**Merge Branches**
1. Fast-Forward Merge
A---B  main
     \
      C---D  feature
if we do this
```
git switch main
git merge feature
```
the result would be
```
A---B---C---D  main, feature
```
**Important:** Git doesn't create a new commit in this situation. It just moves the branch pointer forward.

2. Three-Way Merge
         C---D  feature
        /
A---B
        \ 
            E---F  main

Git looks at three things:
1. The common ancestor (`B`).
2. The latest commit on `main` (`F)
3. The latest commit on `feature` (`D`)
if we do this 
```
git switch main
git merge feature
```
Git combines their changes and creates a new merge commit (M).

```
       C---D
      /      \
A---B          M  main
      \      /
       E---F
```
new commit M  created This commit has two parents: F and D.

3. Merge Conflict 
if there is a modification on the same file in more than one branch this would lead to a conflict and this must be solved with us we choose which one to continue with 



[[7- remote repos]]