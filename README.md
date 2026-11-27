~~~bash
git clone https://github.com/themarcospaulo/Git-Flow-Achados-e-Perdidos.git
cd Git-Flow-Achados-e-Perdidos
git status
git pull

git add README.md
git commit -m "docs: comandos principais de Git"
git push

git add index.html
git commit -m "push 1: formulário de achados e perdidos"

git add style.css
git commit -m "push 2: estilo do formulário"

git add script.js
git commit -m "push 3: validação dos campos e devolução de objetos"
git push

git diff
git diff --staged
git log --oneline
~~~

~~~bash
git switch main
git switch -c develop
git switch -c feature/devolver-objeto
git branch
git switch develop
git merge feature/devolver-objeto
git push -u origin develop
~~~

~~~bash
git commit --amend -m "mensagem corrigida"
~~~

~~~bash
git add <arquivo-esquecido>
git commit --amend --no-edit
~~~

~~~bash
git log --oneline
git revert <hash-do-commit>
git push
~~~
