```message
Maya: Pagina ta „Despre” arată super. Trimite-o pe server, ca s-o primim toți!
```

Commit-urile tale rămân pe calculatorul tău până le trimiți. Nimeni altcineva nu le
poate vedea încă. **git push** trimite commit-urile branch-ului tău pe server.

Încearcă în locul de joacă. În copia lui a repo-ului de exerciții, commit-ul tău "Add
the contact page" nu e încă pe server. Întreabă întâi cu `git status`:

```playground
ahead
```

```bash
git status
```

```text
On branch main
Your branch is ahead of 'origin/main' by 1 commit.
  (use "git push" to publish your local commits)

nothing to commit, working tree clean
```

"Ahead by 1 commit" înseamnă că ai un commit pe care serverul nu-l are. În lista de
deasupra terminalului, la `contact.html` scrie „în commit, nu e pe remote”. Acum
trimite-l:

```bash
git push
```

```text
To /home/student/server/practice.git
   017afad..61728fc  main -> main
```

Hai să-l citim: `main -> main` înseamnă că `main`-ul tău a ajuns la `main`-ul de pe
server, iar `017afad..61728fc` spune că `main`-ul serverului s-a mutat de la primul
commit la al doilea.

În listă, `contact.html` e acum „pe remote”, ca toate celelalte fișiere. Rulează din nou
`git status` și îți spune "Your branch is up to date with 'origin/main'."

### origin/main

Repository-ul tău mai ține minte și unde erau branch-urile serverului ultima dată când
ai vorbit cu el. Acestea sunt **branch-urile de urmărire a remote-ului**
(remote-tracking branches), numite după remote: `origin/main` înseamnă „`main`, așa cum
îl avea `origin`”. Gândește-te la el ca la o fotografie a branch-ului de pe server: se
schimbă doar când vorbești din nou cu serverul.

O poți vedea în `git log`, cu `--decorate` pe care îl știi deja: scrie numele
branch-urilor lângă commit-urile lor. Așa arată repo-ul de exerciții înainte de push:

```bash
git log --oneline --decorate -2
```

```text
61728fc (HEAD -> main) Add the contact page
017afad (origin/main, origin/HEAD) Add a lesson about loops
```

`main`-ul tău e cu un commit deasupra lui `origin/main`. Exact acel commit îl trimite
push-ul. După push, aceeași comandă arată ambele nume pe același commit:

```text
61728fc (HEAD -> main, origin/main, origin/HEAD) Add the contact page
017afad Add a lesson about loops
```

`origin/HEAD` spune doar care e branch-ul principal de pe server. Îl poți ignora.

---

## Misiune: Împarte-o cu echipa

Trimite commit-ul tău `Add the about page` pe serverul echipei.

**Rezultat așteptat**

`main` de pe server are commit-ul tău, iar `git status` spune că branch-ul tău e la zi
cu `origin/main`.
