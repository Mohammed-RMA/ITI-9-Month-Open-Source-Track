![[Pasted image 20261128184749.png]]

to download a remote repo 
```
git clone + url
```

to push or upload commits
```
git push 
```
if there is no branch in the remote to push into it 
for example if we made a new branch feature in the local and we need to push it to remote but there is no branch with name feature in the remote we do this 

```
git push -u origin feature
```
and after that we do  this only 
```
git push 
```

**to get updates from remote**
we do this 
```
git fetch 
then 
git merge 
```
or in an easy way we do this 
```
git pull
```