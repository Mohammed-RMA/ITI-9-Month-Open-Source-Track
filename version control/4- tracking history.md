this is how we track history 
![[Pasted image 20261128131352.png]]
every commit pointer to her parent 
this means that c4 commit created after c3 and c3 after c2 and so on 

**What is git diff?**
It allows you to compare changes between different versions of your files
```
git diff
```
```output
- <h1>Hello World</h1>
+ <h1>Hello Git</h1>
  <p>Welcome to my website</p>
```
and this command gives us only the difference between wd and the staging area 

if we need to know the difference between staging area and the repo we do this command 
```
git diff --staged
```
how to know the differences between 2 commits 
```
git diff SHA1..SHA2
```

to print the commits history 
```
git log 
or 
git log --oneline
```

**Git show**
it takes the SHA and gives us what is the object containing
```
git show + SHA
```

**tags in git**
	Tags are used to mark specific commits
A. Lightweight Tags :
	git tag +name 
	and to list the tags 
	git tag
B-Annotated tags
git tag -a +name -m "message"
to get info about a specific tag 
```
git show + name
```

[[5- undoing things]]