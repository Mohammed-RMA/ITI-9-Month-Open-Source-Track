1- to return a file from staging area to WD (tracked==> untracked)

```
git rm --cashed
```

2- to remove the changes from wd to be = staging area 
file is modified but un staged
```
git restore + file name
```
this restores from staging area to wd

3- if wd = staging != repo 
and we need to restore 
file modified and staged
```
git restore --staged + file name
```

4- to retore from repo to staging area we move the HEAD and the HEAD is the pointer that pointes to the last commit 
```
git reset HEAD ~  num
num here is the number of commits i need the head to reset to 
if git reset HEAD ~ 1
the head will points to the commit before last commit
```

if we need to reset directly from repo to the wd
we do this 
```
git reset --hard HEAD ~ number
```

if we need to move the head forward 
we do this 
```
git reaet HEAD @{the commit number we need to go to}

and we get these commit number by this command

git reflog 
```

[[6- branches]]