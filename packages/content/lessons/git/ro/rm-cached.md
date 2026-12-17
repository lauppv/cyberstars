```message
Diego: Of. Unul dintre fișierele pe care le-am pus în commit săptămâna trecută are parola mea de la baza de date, și nu mai știu care. Poți să-l scoți din proiect? Am nevoie de el pe calculatorul meu.
Lukas: Și ai grijă să nu-l mai pună nimeni în commit.
```

`.gitignore` are o capcană: merge doar pentru fișierele pe care Git nu le urmărește
încă. Un fișier care e deja într-un commit rămâne urmărit, chiar dacă îi adaugi numele
în `.gitignore`.

Ca să nu-l mai urmărească, scoate-l din repository, dar nu din folderul tău:

```bash
git rm --cached api-key.txt
```

`--cached` înseamnă „doar din zona de staging”. Fără el, `git rm` ar șterge fișierul și
din folderul tău. Scoaterea e pusă în staging, așa că următorul commit scoate fișierul
din proiect. Adaugă-i numele în `.gitignore` în același commit, ca să nu se poată
întoarce din greșeală.

Încearcă în locul de joacă. În repo-ul lui de exerciții, Lukas a pus din greșeală
`api-key.txt` într-un commit. Nu-l mai urmări și rulează `git status`:

```playground
tracked-key
```

```text
On branch main
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
	deleted:    api-key.txt

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	api-key.txt
```

Același fișier de două ori: șters din proiect în zona de staging, și încă în folderul
tău, neurmărit. `ls` îl arată încă. Odată ce `.gitignore` îl numește, a doua parte
dispare.

### Commit-urile vechi îl au încă

Ține minte: Git nu uită. Fișierul rămâne în commit-urile vechi, și oricine are
repository-ul le poate deschide și îl poate citi. Așa că, dacă o parolă adevărată a
ajuns într-un commit, singura reparație sigură e să schimbi parola. Rescrierea întregului
istoric e posibilă, dar e o muncă mare pentru toată echipa, iar parola poate să fi fost
văzută deja.

---

## Misiune: Rămâne local

Găsește fișierul cu parola lui Diego. Scoate-l din proiect, dar lasă-l în folder, fă ca Git să-l ignore de acum înainte și fă commit cu ambele schimbări. Celelalte fișiere ale lui Diego rămân în proiect.

**Rezultat așteptat**

Fișierul cu parola e tot în folder, dar nu mai e în proiect, Git îl ignoră, iar `git status` spune că working tree-ul e curat.
