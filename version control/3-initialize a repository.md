in the folder we need to create a repo we enter in it 
and write this command 
```git
git init
```

list files 
1-Working Directory
```git
ls
```

2- staging area
```git
git ls-files
```

3- repo 
```git
find .git/objects/ -type f
```

`git cat-file`. It's a Git command used to inspect Git objects stored inside the repository.

it's syntax 
```git
git cat-file <option> <object>
```
most used options are:
1-  -t  Get the object type
```
git cat-file -t <hash>
```

2- -s get the object size

3-  -p get the object content

**Git objets**
![[Pasted image 20261128125157.png]]

here is a example 
![[Pasted image 20261128125820.png]]
this means that there is a commit with name initial commit and it contains a tree and this tree contains a blob with content Hello , Git

**so every commit makes at least 3 objects **

[[4- tracking history]]