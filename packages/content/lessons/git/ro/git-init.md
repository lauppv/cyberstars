Camille face un mic quiz zilnic pentru site. I-a pus fișierele într-un folder numit
`quiz`, dar Git încă nu are grijă de folderul ăsta. Te roagă pe tine să-l pregătești.

Un folder de pe calculator e doar un folder. Git nu-l urmărește până nu-i ceri. Ca să
transformi un folder în repository, folosești **git init**. „Init” vine de la
inițializare: să pregătești ceva ca să poată porni. Îl rulezi în folder.

Încearcă întâi pe un folder al tău. În locul de joacă de mai jos e un folder numit
`notes`, cu două fișiere mici, `note1` și `note2`, și fără repository. Intră în el și
pregătește-l:

```bash
cd notes
git init
```

```playground
notes
```

Git îți răspunde:

```text
Initialized empty Git repository in /home/student/notes/.git/
```

Ce s-a întâmplat? Git a făcut un folder nou în `notes`, numit `.git`. Numele lui începe
cu un punct, deci e ascuns: un `ls` simplu nu-l arată, dar `ls -a` da. Încearcă-le pe
amândouă în locul de joacă. În folderul ascuns ăsta ține Git totul: fiecare commit,
fiecare setare, tot istoricul proiectului. Fișierele tale rămân exact unde erau.

Acum întreabă-l pe Git cum arată folderul, cu `git status`. Înainte de `git init`, Git
spune doar că ăsta e `not a git repository` (nu e un repository Git). După, Git
răspunde:

```text
On branch main

No commits yet

Untracked files:
  (use "git add <file>..." to include in what will be committed)
	note1
	note2

nothing added to commit but untracked files present (use "git add" to track)
```

Acum Git vede ambele fișiere, dar încă nu are grijă de ele. Înveți să citești răspunsul
ăsta în lecția următoare.

Nu schimba niciodată nimic de mână în `.git`. Comenzile lui Git fac asta pentru tine, în
siguranță. Arunci o privire înăuntru peste câteva lecții.

Git spune că repository-ul e „gol” (empty). Asta înseamnă că nu are încă niciun commit.
`git init` nu-ți salvează fișierele. Doar începe să urmărească folderul. Primul tău
commit vine peste câteva lecții.

### Un repository pentru fiecare proiect

Rulează `git init` în folderul proiectului, niciodată într-un folder de deasupra. Dacă
l-ai rula în folderul tău personal, de exemplu, Git ar urmări tot ce e acolo ca pe un
singur proiect mare, cu toate proiectele tale amestecate. Dacă se întâmplă vreodată din
greșeală, fără panică: șterge folderul `.git` pe care l-a făcut, și nu se pierde nimic
altceva.

O scurtătură: `git init notes` face același lucru ca `cd notes` urmat de `git init`. Îi
dai numele folderului și îl pregătește pe acela, fără să te mute în el.

---

## Misiune: Un repo pentru quiz

Transformă folderul `quiz` al Camillei într-un repo Git doar al lui. Fișierele ei
trebuie să rămână cum sunt.

**Rezultat așteptat**

`quiz` are propriul folder `.git`, lângă cele două fișiere ale Camillei, `file1` și
`file2`.
