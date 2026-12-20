# Bazele Git {#git-basics}

Dacă poți citi un singur capitol ca să pornești cu Git, acesta e.
Capitolul acoperă fiecare comandă de bază de care ai nevoie ca să faci marea majoritate a lucrurilor cu care îți vei petrece, până la urmă, timpul în Git.
Până la finalul capitolului, ar trebui să poți configura și inițializa un repository, să începi și să oprești urmărirea fișierelor și să pui în staging și să faci commit la schimbări.
Îți vom arăta și cum să setezi Git să ignore anumite fișiere și tipare de fișiere, cum să anulezi greșelile repede și ușor, cum să răsfoiești istoricul proiectului și să vezi schimbările dintre commit-uri și cum să faci push și pull cu repository-uri remote.

## 2.1 Cum obții un repository Git {#21-getting-a-git-repository}

De obicei obții un repository Git în unul din două moduri:

1. Poți lua un folder local care încă nu e sub controlul versiunilor și să-l transformi într-un repository Git, sau
2. Poți *clona* un repository Git existent de altundeva.

În ambele cazuri, ajungi cu un repository Git pe calculatorul tău, gata de lucru.

### Inițializarea unui repository într-un folder existent {#initializing-a-repository-in-an-existing-directory}

Dacă ai un folder de proiect care încă nu e sub controlul versiunilor și vrei să începi să-l controlezi cu Git, mai întâi trebuie să mergi în folderul acelui proiect.
Dacă n-ai mai făcut asta niciodată, arată puțin diferit în funcție de sistemul pe care rulezi:

pe Linux:

```console
$ cd /home/user/my_project
```

pe macOS:

```console
$ cd /Users/user/my_project
```

pe Windows:

```console
$ cd C:/Users/user/my_project
```

și scrie:

```console
$ git init
```

Asta creează un subfolder nou numit `.git`, care conține toate fișierele necesare ale repository-ului, un schelet de repository Git.
În acest moment, nimic din proiectul tău nu e încă urmărit.
Vezi [Git pe dinăuntru](git-internals.md) pentru mai multe informații despre ce fișiere conține exact folderul `.git` pe care tocmai l-ai creat.

Dacă vrei să începi controlul versiunilor pentru fișiere existente (și nu pentru un folder gol), probabil ar trebui să începi să urmărești acele fișiere și să faci un commit inițial.
Poți face asta cu câteva comenzi `git add` care specifică fișierele pe care vrei să le urmărești, urmate de un `git commit`:

```console
$ git add *.c
$ git add LICENSE
$ git commit -m 'Initial project version'
```

Vom vedea ce fac aceste comenzi imediat.
În acest moment, ai un repository Git cu fișiere urmărite și un commit inițial.

### Clonarea unui repository existent {#cloning-an-existing-repository}

Dacă vrei să obții o copie a unui repository Git existent (de exemplu, un proiect la care ai vrea să contribui), comanda de care ai nevoie e `git clone`.
Dacă ești familiarizat cu alte VCS-uri, cum ar fi Subversion, vei observa că această comandă e „clone”, nu „checkout”.
E o distincție importantă. În loc să primească doar o copie de lucru, Git primește o copie completă a aproape tuturor datelor pe care le are serverul.
Fiecare versiune a fiecărui fișier din istoricul proiectului e descărcată implicit când rulezi `git clone`.
De fapt, dacă discul serverului se strică, poți folosi de multe ori aproape oricare dintre clonele de pe oricare client ca să aduci serverul înapoi la starea în care era când a fost clonat (s-ar putea să pierzi niște hook-uri de pe server și alte asemenea, dar toate datele versionate ar fi acolo; vezi [Cum pui Git pe un server](git-on-the-server.md#42-getting-git-on-a-server) pentru mai multe detalii).

Clonezi un repository cu `git clone <url>`.
De exemplu, dacă vrei să clonezi biblioteca Git care se poate lega în programe, numită `libgit2`, o poți face așa:

```console
$ git clone https://github.com/libgit2/libgit2
```

Asta creează un folder numit `libgit2`, inițializează în el un folder `.git`, descarcă toate datele acelui repository și face checkout la o copie de lucru a celei mai noi versiuni.
Dacă intri în noul folder `libgit2`, care tocmai a fost creat, vei vedea acolo fișierele proiectului, gata să lucrezi la ele sau să le folosești.

Dacă vrei să clonezi repository-ul într-un folder cu alt nume decât `libgit2`, poți da noul nume al folderului ca argument în plus:

```console
$ git clone https://github.com/libgit2/libgit2 mylibgit
```

Comanda face același lucru ca cea de dinainte, dar folderul țintă se numește `mylibgit`.

Git are mai multe protocoale de transfer pe care le poți folosi.
Exemplul de mai sus folosește protocolul `https://`, dar poți întâlni și `git://` sau `user@server:path/to/repo.git`, care folosește protocolul de transfer SSH.
[Cum pui Git pe un server](git-on-the-server.md#42-getting-git-on-a-server) îți va prezenta toate opțiunile pe care le poate configura serverul ca să ai acces la repository-ul tău Git, cu avantajele și dezavantajele fiecăreia.

## 2.2 Cum înregistrezi schimbările în repository {#22-recording-changes-to-the-repository}

În acest moment ar trebui să ai un repository Git *bona fide* (în toată regula) pe calculatorul tău și, în fața ta, un checkout sau o *copie de lucru* a tuturor fișierelor lui.
De obicei, vei vrea să începi să faci schimbări și să salvezi în repository, prin commit, snapshot-uri ale acestor schimbări de fiecare dată când proiectul ajunge într-o stare pe care vrei s-o înregistrezi.

Ține minte că fiecare fișier din folderul tău de lucru poate fi într-una din două stări: *urmărit* (tracked) sau *neurmărit* (untracked).
Fișierele urmărite sunt fișierele care erau în ultimul snapshot, plus orice fișiere puse de curând în staging; ele pot fi nemodificate, modificate sau în staging.
Pe scurt, fișierele urmărite sunt fișierele despre care Git știe.

Fișierele neurmărite sunt tot restul, orice fișiere din folderul tău de lucru care nu erau în ultimul snapshot și nu sunt în zona de staging.
Când clonezi prima dată un repository, toate fișierele vor fi urmărite și nemodificate, pentru că Git tocmai le-a adus prin checkout și tu n-ai editat nimic.

Pe măsură ce editezi fișiere, Git le vede ca modificate, pentru că le-ai schimbat de la ultimul commit.
În timp ce lucrezi, pui în staging, pe rând, fișierele modificate pe care le alegi și apoi faci commit la toate schimbările din staging, iar ciclul se repetă.

![Ciclul de viață al stării fișierelor tale](pictures/lifecycle.png "Figura 8. Ciclul de viață al stării fișierelor tale")

### Cum verifici starea fișierelor {#checking-the-status-of-your-files}

Principala unealtă cu care afli ce fișiere sunt în ce stare e comanda `git status`.
Dacă rulezi comanda imediat după o clonare, ar trebui să vezi ceva de genul:

```console
$ git status
On branch master
Your branch is up-to-date with 'origin/master'.
nothing to commit, working tree clean
```

Asta înseamnă că ai un folder de lucru curat; altfel spus, niciunul dintre fișierele urmărite nu e modificat.
Git nu vede nici fișiere neurmărite, altfel ar fi listate aici.
În sfârșit, comanda îți spune pe ce branch ești și te anunță că nu s-a îndepărtat de același branch de pe server.
Deocamdată, acel branch e mereu `master`, care e cel implicit; nu-ți bate capul cu asta aici.
[Lucrul cu branch-uri în Git](git-branching.md) va trece prin branch-uri și referințe în detaliu.

> [!NOTE]
> GitHub a schimbat numele branch-ului implicit din `master` în `main` la jumătatea lui 2020, iar alte gazde Git i-au urmat exemplul.
> Așa că s-ar putea să vezi că în unele repository-uri create recent numele branch-ului implicit e `main`, nu `master`.
> În plus, numele branch-ului implicit se poate schimba (cum ai văzut în [Numele implicit al branch-ului](getting-started.md#your-default-branch-name)), așa că s-ar putea să vezi alt nume pentru branch-ul implicit.
>
> Totuși, Git însuși folosește încă `master` ca nume implicit, așa că îl vom folosi în toată cartea.

Să zicem că adaugi un fișier nou în proiect, un simplu fișier `README`.
Dacă fișierul nu exista înainte și rulezi `git status`, îți vezi fișierul neurmărit așa:

```console
$ echo 'My Project' > README
$ git status
On branch master
Your branch is up-to-date with 'origin/master'.
Untracked files:
  (use "git add <file>..." to include in what will be committed)

    README

nothing added to commit but untracked files present (use "git add" to track)
```

Vezi că noul tău fișier `README` e neurmărit, pentru că apare sub titlul „Untracked files” (fișiere neurmărite) în ce afișează status.
Neurmărit înseamnă, practic, că Git vede un fișier pe care nu-l aveai în snapshot-ul anterior (commit) și care încă n-a fost pus în staging; Git nu va începe să-l includă în snapshot-urile commit-urilor până nu-i spui tu explicit s-o facă.
Face asta ca să nu începi din greșeală să incluzi fișiere binare generate sau alte fișiere pe care nu voiai să le incluzi.
Pe `README` chiar vrei să-l incluzi, așa că hai să începem să urmărim fișierul.

### Cum urmărești fișiere noi {#tracking-new-files}

Ca să începi să urmărești un fișier nou, folosești comanda `git add`.
Ca să începi să urmărești fișierul `README`, poți rula asta:

```console
$ git add README
```

Dacă rulezi din nou comanda status, vezi că fișierul `README` e acum urmărit și pus în staging, gata pentru commit:

```console
$ git status
On branch master
Your branch is up-to-date with 'origin/master'.
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)

    new file:   README
```

Îți dai seama că e în staging pentru că apare sub titlul „Changes to be committed” (schimbări care vor intra în commit).
Dacă faci commit acum, versiunea fișierului din momentul în care ai rulat `git add` e cea care va intra în următorul snapshot din istoric.
Poate îți amintești că atunci când ai rulat mai devreme `git init`, ai rulat apoi `git add <files>`. Asta era ca să începi să urmărești fișierele din folder.
Comanda `git add` primește calea unui fișier sau a unui folder; dacă e un folder, comanda adaugă recursiv toate fișierele din el.

### Cum pui în staging fișierele modificate {#staging-modified-files}

Hai să schimbăm un fișier care era deja urmărit.
Dacă schimbi un fișier urmărit dinainte, numit `CONTRIBUTING.md`, și apoi rulezi din nou comanda `git status`, obții ceva de genul:

```console
$ git status
On branch master
Your branch is up-to-date with 'origin/master'.
Changes to be committed:
  (use "git reset HEAD <file>..." to unstage)

    new file:   README

Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git checkout -- <file>..." to discard changes in working directory)

    modified:   CONTRIBUTING.md
```

Fișierul `CONTRIBUTING.md` apare într-o secțiune numită „Changes not staged for commit” (schimbări care nu sunt în staging pentru commit), ceea ce înseamnă că un fișier urmărit a fost modificat în folderul de lucru, dar încă n-a fost pus în staging.
Ca să-l pui în staging, rulezi comanda `git add`.
`git add` e o comandă bună la toate. O folosești ca să începi să urmărești fișiere noi, ca să pui fișiere în staging și ca să faci și alte lucruri, cum ar fi să marchezi ca rezolvate fișierele cu conflicte de merge.
Te poate ajuta să te gândești la ea mai degrabă ca la „adaugă exact acest conținut în următorul commit” decât ca la „adaugă acest fișier în proiect”.
Hai să rulăm acum `git add` ca să punem în staging fișierul `CONTRIBUTING.md`, apoi să rulăm din nou `git status`:

```console
$ git add CONTRIBUTING.md
$ git status
On branch master
Your branch is up-to-date with 'origin/master'.
Changes to be committed:
  (use "git reset HEAD <file>..." to unstage)

    new file:   README
    modified:   CONTRIBUTING.md
```

Ambele fișiere sunt în staging și vor intra în următorul tău commit.
Acum, să presupunem că îți amintești de o mică schimbare pe care vrei s-o faci în `CONTRIBUTING.md` înainte să-i faci commit.
Îl deschizi din nou, faci schimbarea și ești gata de commit.
Totuși, hai să rulăm `git status` încă o dată:

```console
$ vim CONTRIBUTING.md
$ git status
On branch master
Your branch is up-to-date with 'origin/master'.
Changes to be committed:
  (use "git reset HEAD <file>..." to unstage)

    new file:   README
    modified:   CONTRIBUTING.md

Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git checkout -- <file>..." to discard changes in working directory)

    modified:   CONTRIBUTING.md
```

Ce naiba?
Acum `CONTRIBUTING.md` apare și în staging, *și* în afara lui.
Cum e posibil?
Se pare că Git pune un fișier în staging exact așa cum e în momentul în care rulezi comanda `git add`.
Dacă faci commit acum, în commit va intra versiunea lui `CONTRIBUTING.md` așa cum era când ai rulat ultima dată comanda `git add`, nu versiunea fișierului așa cum arată în folderul de lucru când rulezi `git commit`.
Dacă modifici un fișier după ce rulezi `git add`, trebuie să rulezi din nou `git add` ca să pui în staging cea mai nouă versiune a fișierului:

```console
$ git add CONTRIBUTING.md
$ git status
On branch master
Your branch is up-to-date with 'origin/master'.
Changes to be committed:
  (use "git reset HEAD <file>..." to unstage)

    new file:   README
    modified:   CONTRIBUTING.md
```

### Status pe scurt {#short-status}

Deși ce afișează `git status` e destul de complet, e și destul de vorbăreț.
Git are și o opțiune pentru status pe scurt, ca să-ți vezi schimbările într-un mod mai compact.
Dacă rulezi `git status -s` sau `git status --short`, comanda îți afișează ceva mult mai simplu:

```console
$ git status -s
 M README
MM Rakefile
A  lib/git.rb
M  lib/simplegit.rb
?? LICENSE.txt
```

Fișierele noi care nu sunt urmărite au `??` lângă ele, fișierele noi care au fost adăugate în zona de staging au `A`, fișierele modificate au `M` și așa mai departe.
Rezultatul are două coloane. Coloana din stânga arată starea zonei de staging, iar coloana din dreapta arată starea working tree-ului.
Așa că, de exemplu, în rezultatul de mai sus, fișierul `README` e modificat în folderul de lucru, dar încă nu e în staging, în timp ce fișierul `lib/simplegit.rb` e modificat și pus în staging.
`Rakefile` a fost modificat, pus în staging și apoi modificat din nou, așa că are schimbări atât în staging, cât și în afara lui.

### Cum ignori fișiere {#ignoring-files}

Deseori vei avea o categorie de fișiere pe care nu vrei ca Git să le adauge automat sau măcar să ți le arate ca neurmărite.
De regulă sunt fișiere generate automat, cum ar fi fișierele de log sau fișierele produse de sistemul tău de build.
În astfel de cazuri, poți crea un fișier numit `.gitignore`, care listează tipare care li se potrivesc.
Iată un exemplu de fișier `.gitignore`:

```console
$ cat .gitignore
*.[oa]
*~
```

Prima linie îi spune lui Git să ignore orice fișiere care se termină în „.o” sau „.a”, fișiere obiect și arhive care pot rezulta din compilarea codului tău.
A doua linie îi spune lui Git să ignore toate fișierele al căror nume se termină cu tildă (`~`), folosită de multe editoare de text, cum ar fi Emacs, ca să marcheze fișierele temporare.
Poți include și un folder log, tmp sau pid, documentație generată automat și așa mai departe.
În general e o idee bună să-ți configurezi un fișier `.gitignore` pentru noul repository înainte să te apuci de treabă, ca să nu faci din greșeală commit la fișiere pe care chiar nu le vrei în repository-ul Git.

Regulile pentru tiparele pe care le poți pune în fișierul `.gitignore` sunt următoarele:

- Liniile goale sau liniile care încep cu `#` sunt ignorate.
- Tiparele glob obișnuite funcționează și se aplică recursiv în tot working tree-ul.
- Poți începe tiparele cu o bară oblică (`/`) ca să eviți recursivitatea.
- Poți termina tiparele cu o bară oblică (`/`) ca să specifici un folder.
- Poți nega un tipar dacă îl începi cu un semn de exclamare (`!`).

Tiparele glob sunt ca niște expresii regulate simplificate, pe care le folosesc shell-urile.
Un asterisc (`*`) se potrivește cu zero sau mai multe caractere; `[abc]` se potrivește cu orice caracter dintre paranteze (în acest caz a, b sau c); un semn de întrebare (`?`) se potrivește cu un singur caracter; iar parantezele care cuprind caractere despărțite de o cratimă (`[0-9]`) se potrivesc cu orice caracter dintre ele (în acest caz de la 0 la 9).
Poți folosi și două asteriscuri ca să te potrivești cu foldere imbricate; `a/**/z` s-ar potrivi cu `a/z`, `a/b/z`, `a/b/c/z` și așa mai departe.

Iată încă un exemplu de fișier `.gitignore`:

```text
# ignore all .a files
*.a

# but do track lib.a, even though you're ignoring .a files above
!lib.a

# only ignore the TODO file in the current directory, not subdir/TODO
/TODO

# ignore all files in any directory named build
build/

# ignore doc/notes.txt, but not doc/server/arch.txt
doc/*.txt

# ignore all .pdf files in the doc/ directory and any of its subdirectories
doc/**/*.pdf
```

> [!TIP]
> GitHub întreține la <https://github.com/github/gitignore> o listă destul de completă de exemple bune de fișiere `.gitignore` pentru zeci de proiecte și limbaje, dacă vrei un punct de plecare pentru proiectul tău.

> [!NOTE]
> În cazul simplu, un repository poate avea un singur fișier `.gitignore` în folderul rădăcină, care se aplică recursiv în tot repository-ul.
> Totuși, se pot avea și fișiere `.gitignore` în plus, în subfoldere.
> Regulile din aceste fișiere `.gitignore` imbricate se aplică doar fișierelor din folderul în care se află.
> Repository-ul cu sursele kernelului Linux are 206 fișiere `.gitignore`.
>
> Detaliile despre mai multe fișiere `.gitignore` depășesc scopul acestei cărți; vezi `man gitignore` pentru detalii.

### Cum vezi schimbările din staging și din afara lui {#viewing-your-staged-and-unstaged-changes}

Dacă comanda `git status` e prea vagă pentru tine (vrei să știi exact ce ai schimbat, nu doar ce fișiere s-au schimbat), poți folosi comanda `git diff`.
Vom vorbi despre `git diff` mai în detaliu mai târziu, dar probabil o vei folosi cel mai des ca să răspunzi la aceste două întrebări: Ce ai schimbat, dar încă n-ai pus în staging?
Și ce ai pus în staging și urmează să intre în commit?
Deși `git status` răspunde la aceste întrebări foarte general, listând numele fișierelor, `git diff` îți arată exact liniile adăugate și șterse, patch-ul, cum s-ar zice.

Să zicem că editezi și pui din nou în staging fișierul `README`, apoi editezi fișierul `CONTRIBUTING.md` fără să-l pui în staging.
Dacă rulezi comanda `git status`, vezi din nou ceva de genul:

```console
$ git status
On branch master
Your branch is up-to-date with 'origin/master'.
Changes to be committed:
  (use "git reset HEAD <file>..." to unstage)

    modified:   README

Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git checkout -- <file>..." to discard changes in working directory)

    modified:   CONTRIBUTING.md
```

Ca să vezi ce ai schimbat, dar încă n-ai pus în staging, scrie `git diff` fără alte argumente:

```console
$ git diff
diff --git a/CONTRIBUTING.md b/CONTRIBUTING.md
index 8ebb991..643e24f 100644
--- a/CONTRIBUTING.md
+++ b/CONTRIBUTING.md
@@ -65,7 +65,8 @@ branch directly, things can get messy.
 Please include a nice description of your changes when you submit your PR;
 if we have to read the whole diff to figure out why you're contributing
 in the first place, you're less likely to get feedback and have your change
-merged in.
+merged in. Also, split your changes into comprehensive chunks if your patch is
+longer than a dozen lines.

 If you are starting to work on a particular area, feel free to submit a PR
 that highlights your work in progress (and note in the PR title that it's
```

Comanda compară ce e în folderul tău de lucru cu ce e în zona de staging.
Rezultatul îți arată schimbările pe care le-ai făcut și pe care încă nu le-ai pus în staging.

Dacă vrei să vezi ce ai pus în staging și va intra în următorul commit, poți folosi `git diff --staged`.
Comanda compară schimbările din staging cu ultimul tău commit:

```console
$ git diff --staged
diff --git a/README b/README
new file mode 100644
index 0000000..03902a1
--- /dev/null
+++ b/README
@@ -0,0 +1 @@
+My Project
```

E important de reținut că `git diff` singur nu arată toate schimbările făcute de la ultimul commit, ci doar schimbările care încă nu sunt în staging.
Dacă ai pus în staging toate schimbările, `git diff` nu va afișa nimic.

Ca alt exemplu, dacă pui în staging fișierul `CONTRIBUTING.md` și apoi îl editezi, poți folosi `git diff` ca să vezi schimbările din fișier care sunt în staging și pe cele care nu sunt.
Dacă mediul nostru arată așa:

```console
$ git add CONTRIBUTING.md
$ echo '# test line' >> CONTRIBUTING.md
$ git status
On branch master
Your branch is up-to-date with 'origin/master'.
Changes to be committed:
  (use "git reset HEAD <file>..." to unstage)

    modified:   CONTRIBUTING.md

Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git checkout -- <file>..." to discard changes in working directory)

    modified:   CONTRIBUTING.md
```

Acum poți folosi `git diff` ca să vezi ce încă nu e în staging:

```console
$ git diff
diff --git a/CONTRIBUTING.md b/CONTRIBUTING.md
index 643e24f..87f08c8 100644
--- a/CONTRIBUTING.md
+++ b/CONTRIBUTING.md
@@ -119,3 +119,4 @@ at the
 ## Starter Projects

 See our [projects list](https://github.com/libgit2/libgit2/blob/development/PROJECTS.md).
+# test line
```

și `git diff --cached` ca să vezi ce ai pus în staging până acum (`--staged` și `--cached` sunt sinonime):

```console
$ git diff --cached
diff --git a/CONTRIBUTING.md b/CONTRIBUTING.md
index 8ebb991..643e24f 100644
--- a/CONTRIBUTING.md
+++ b/CONTRIBUTING.md
@@ -65,7 +65,8 @@ branch directly, things can get messy.
 Please include a nice description of your changes when you submit your PR;
 if we have to read the whole diff to figure out why you're contributing
 in the first place, you're less likely to get feedback and have your change
-merged in.
+merged in. Also, split your changes into comprehensive chunks if your patch is
+longer than a dozen lines.

 If you are starting to work on a particular area, feel free to submit a PR
 that highlights your work in progress (and note in the PR title that it's
```

> [!NOTE] Git diff într-o unealtă externă
> Vom continua să folosim comanda `git diff` în diverse feluri în restul cărții.
> Există și alt mod de a te uita la aceste diff-uri, dacă preferi în schimb un program grafic sau extern pentru vizualizat diff-uri.
> Dacă rulezi `git difftool` în loc de `git diff`, poți vedea oricare dintre aceste diff-uri într-un program ca emerge, vimdiff și multe altele (inclusiv produse comerciale).
> Rulează `git difftool --tool-help` ca să vezi ce e disponibil pe sistemul tău.

### Cum faci commit la schimbări {#committing-your-changes}

Acum că zona de staging e pregătită așa cum vrei, poți face commit la schimbări.
Ține minte că orice e încă în afara zonei de staging (orice fișiere pe care le-ai creat sau modificat și pe care n-ai mai rulat `git add` de când le-ai editat) nu va intra în acest commit.
Ele vor rămâne ca fișiere modificate pe disc.
În cazul ăsta, să zicem că ultima dată când ai rulat `git status` ai văzut că totul era în staging, așa că ești gata să faci commit la schimbări.
Cel mai simplu mod de a face commit e să scrii `git commit`:

```console
$ git commit
```

Asta îți pornește editorul preferat.

> [!NOTE]
> Editorul e setat de variabila de mediu `EDITOR` a shell-ului tău, de obicei vim sau emacs, deși îl poți configura cu ce vrei tu folosind comanda `git config --global core.editor`, cum ai văzut în [Primii pași](getting-started.md).

Editorul afișează textul următor (exemplul acesta e un ecran din Vim):

```text
# Please enter the commit message for your changes. Lines starting
# with '#' will be ignored, and an empty message aborts the commit.
# On branch master
# Your branch is up-to-date with 'origin/master'.
#
# Changes to be committed:
#	new file:   README
#	modified:   CONTRIBUTING.md
#
~
~
~
".git/COMMIT_EDITMSG" 9L, 283C
```

Vezi că mesajul implicit al commit-ului conține ultimul rezultat al comenzii `git status`, pus în comentarii, și o linie goală deasupra.
Poți șterge aceste comentarii și scrie mesajul commit-ului, sau le poți lăsa acolo ca să te ajute să-ți amintești la ce faci commit.

> [!NOTE]
> Ca să ai o amintire și mai explicită a ce ai modificat, poți da opțiunea `-v` lui `git commit`.
> Asta pune în editor și diff-ul schimbării tale, ca să vezi exact la ce schimbări faci commit.

Când ieși din editor, Git îți creează commit-ul cu acel mesaj (fără comentarii și fără diff).

Ca variantă, poți scrie mesajul commit-ului direct în comanda `commit`, dându-l după opțiunea `-m`, așa:

```console
$ git commit -m "Story 182: fix benchmarks for speed"
[master 463dc4f] Story 182: fix benchmarks for speed
 2 files changed, 2 insertions(+)
 create mode 100644 README
```

Acum ți-ai creat primul commit!
Vezi că commit-ul ți-a afișat câteva informații despre el: pe ce branch ai făcut commit (`master`), ce checksum SHA-1 are commit-ul (`463dc4f`), câte fișiere s-au schimbat și statistici despre liniile adăugate și șterse în commit.

Ține minte că un commit înregistrează snapshot-ul pe care l-ai pregătit în zona de staging.
Tot ce n-ai pus în staging stă încă acolo, modificat; poți face alt commit ca să-l adaugi în istoric.
De fiecare dată când faci un commit, înregistrezi un snapshot al proiectului la care poți reveni sau cu care poți compara mai târziu.

### Cum sari peste zona de staging {#skipping-the-staging-area}

Deși poate fi uimitor de utilă ca să-ți construiești commit-urile exact cum vrei, zona de staging e uneori puțin mai complicată decât îți trebuie în fluxul tău de lucru.
Dacă vrei să sari peste zona de staging, Git îți oferă o scurtătură simplă.
Dacă adaugi opțiunea `-a` la comanda `git commit`, Git pune automat în staging fiecare fișier deja urmărit înainte să facă commit-ul, iar tu poți sări peste partea cu `git add`:

```console
$ git status
On branch master
Your branch is up-to-date with 'origin/master'.
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git checkout -- <file>..." to discard changes in working directory)

    modified:   CONTRIBUTING.md

no changes added to commit (use "git add" and/or "git commit -a")
$ git commit -a -m 'Add new benchmarks'
[master 83e38c7] Add new benchmarks
 1 file changed, 5 insertions(+), 0 deletions(-)
```

Observă că, în cazul ăsta, nu trebuie să rulezi `git add` pe fișierul `CONTRIBUTING.md` înainte de commit.
Asta pentru că opțiunea `-a` include toate fișierele schimbate.
E comod, dar ai grijă; uneori, din cauza acestei opțiuni, vei include schimbări pe care nu le voiai.

### Cum ștergi fișiere {#removing-files}

Ca să ștergi un fișier din Git, trebuie să-l scoți dintre fișierele urmărite (mai exact, să-l scoți din zona de staging) și apoi să faci commit.
Comanda `git rm` face asta și șterge totodată fișierul din folderul de lucru, ca să nu-l mai vezi data viitoare ca fișier neurmărit.

Dacă doar ștergi fișierul din folderul de lucru, el apare în zona „Changes not staged for commit” (adică în afara zonei de staging, *unstaged*) din ce afișează `git status`:

```console
$ rm PROJECTS.md
$ git status
On branch master
Your branch is up-to-date with 'origin/master'.
Changes not staged for commit:
  (use "git add/rm <file>..." to update what will be committed)
  (use "git checkout -- <file>..." to discard changes in working directory)

        deleted:    PROJECTS.md

no changes added to commit (use "git add" and/or "git commit -a")
```

Apoi, dacă rulezi `git rm`, ștergerea fișierului e pusă în staging:

```console
$ git rm PROJECTS.md
rm 'PROJECTS.md'
$ git status
On branch master
Your branch is up-to-date with 'origin/master'.
Changes to be committed:
  (use "git reset HEAD <file>..." to unstage)

    deleted:    PROJECTS.md
```

Data viitoare când faci commit, fișierul va dispărea și nu va mai fi urmărit.
Dacă ai modificat fișierul sau l-ai adăugat deja în zona de staging, trebuie să forțezi ștergerea cu opțiunea `-f`.
E o măsură de siguranță, ca să nu ștergi din greșeală date care încă n-au fost înregistrate într-un snapshot și care nu pot fi recuperate din Git.

Alt lucru util pe care poate vrei să-l faci e să păstrezi fișierul în working tree, dar să-l scoți din zona de staging.
Altfel spus, poate vrei să păstrezi fișierul pe hard disk, dar să nu-l mai urmărească Git.
Asta e foarte util mai ales dacă ai uitat să adaugi ceva în fișierul `.gitignore` și l-ai pus din greșeală în staging, cum ar fi un fișier de log mare sau o grămadă de fișiere `.a` compilate.
Ca să faci asta, folosește opțiunea `--cached`:

```console
$ git rm --cached README
```

Poți da comenzii `git rm` fișiere, foldere și tipare glob de fișiere.
Asta înseamnă că poți face lucruri de genul:

```console
$ git rm log/\*.log
```

Observă backslash-ul (`\`) din fața lui `*`.
E necesar pentru că Git face propria expandare a numelor de fișiere, pe lângă cea făcută de shell.
Comanda șterge toate fișierele cu extensia `.log` din folderul `log/`.
Sau poți face ceva de genul:

```console
$ git rm \*~
```

Comanda șterge toate fișierele al căror nume se termină cu `~`.

### Cum muți fișiere {#moving-files}

Spre deosebire de multe alte VCS-uri, Git nu urmărește explicit mutarea fișierelor.
Dacă redenumești un fișier în Git, nu se salvează în Git nicio metadată care să-i spună că ai redenumit fișierul.
Totuși, Git e destul de isteț ca să-și dea seama de asta după aceea. Ne vom ocupa puțin mai târziu de detectarea mutării fișierelor.

Așa că e puțin derutant că Git are o comandă `mv`.
Dacă vrei să redenumești un fișier în Git, poți rula ceva de genul:

```console
$ git mv file_from file_to
```

și merge perfect.
De fapt, dacă rulezi ceva de genul ăsta și te uiți la status, vei vedea că Git îl consideră un fișier redenumit:

```console
$ git mv README.md README
$ git status
On branch master
Your branch is up-to-date with 'origin/master'.
Changes to be committed:
  (use "git reset HEAD <file>..." to unstage)

    renamed:    README.md -> README
```

Totuși, asta e echivalent cu a rula ceva de genul:

```console
$ mv README.md README
$ git rm README.md
$ git add README
```

Git își dă seama implicit că e o redenumire, așa că nu contează dacă redenumești un fișier așa sau cu comanda `mv`.
Singura diferență reală e că `git mv` e o singură comandă în loc de trei. E o funcție de comoditate.
Mai important, poți folosi orice unealtă vrei ca să redenumești un fișier și să te ocupi de `add`/`rm` mai târziu, înainte de commit.

## 2.3 Cum vezi istoricul commit-urilor {#23-viewing-the-commit-history}

După ce ai creat mai multe commit-uri, sau dacă ai clonat un repository care are deja un istoric de commit-uri, probabil vei vrea să te uiți înapoi să vezi ce s-a întâmplat.
Cea mai de bază și mai puternică unealtă pentru asta e comanda `git log`.

Exemplele acestea folosesc un proiect foarte simplu, numit „simplegit”.
Ca să obții proiectul, rulează:

```console
$ git clone https://github.com/schacon/simplegit-progit
```

Când rulezi `git log` în acest proiect, ar trebui să obții ceva de genul:

```console
$ git log
commit ca82a6dff817ec66f44342007202690a93763949
Author: Scott Chacon <schacon@gee-mail.com>
Date:   Mon Mar 17 21:52:11 2008 -0700

    Change version number

commit 085bb3bcb608e1e8451d4b2432f8ecbe6306e7e7
Author: Scott Chacon <schacon@gee-mail.com>
Date:   Sat Mar 15 16:40:33 2008 -0700

    Remove unnecessary test

commit a11bef06a3f659402fe7563abf99ad00de2209e6
Author: Scott Chacon <schacon@gee-mail.com>
Date:   Sat Mar 15 10:31:28 2008 -0700

    Initial commit
```

Implicit, fără argumente, `git log` listează commit-urile făcute în acel repository în ordine cronologică inversă; adică cele mai noi commit-uri apar primele.
Cum vezi, comanda listează fiecare commit cu checksum-ul lui SHA-1, numele și emailul autorului, data la care a fost scris și mesajul commit-ului.

Comanda `git log` are o mulțime de opțiuni, de tot felul, care îți arată exact ce cauți.
Aici îți vom arăta câteva dintre cele mai populare.

Una dintre opțiunile mai utile e `-p` sau `--patch`, care arată diferența (rezultatul sub formă de *patch*) adusă de fiecare commit.
Poți și limita numărul de intrări afișate din log, de exemplu cu `-2`, ca să le vezi doar pe ultimele două.

```console
$ git log -p -2
commit ca82a6dff817ec66f44342007202690a93763949
Author: Scott Chacon <schacon@gee-mail.com>
Date:   Mon Mar 17 21:52:11 2008 -0700

    Change version number

diff --git a/Rakefile b/Rakefile
index a874b73..8f94139 100644
--- a/Rakefile
+++ b/Rakefile
@@ -5,7 +5,7 @@ require 'rake/gempackagetask'
 spec = Gem::Specification.new do |s|
     s.platform  =   Gem::Platform::RUBY
     s.name      =   "simplegit"
-    s.version   =   "0.1.0"
+    s.version   =   "0.1.1"
     s.author    =   "Scott Chacon"
     s.email     =   "schacon@gee-mail.com"
     s.summary   =   "A simple gem for using Git in Ruby code."

commit 085bb3bcb608e1e8451d4b2432f8ecbe6306e7e7
Author: Scott Chacon <schacon@gee-mail.com>
Date:   Sat Mar 15 16:40:33 2008 -0700

    Remove unnecessary test

diff --git a/lib/simplegit.rb b/lib/simplegit.rb
index a0a60ae..47c6340 100644
--- a/lib/simplegit.rb
+++ b/lib/simplegit.rb
@@ -18,8 +18,3 @@ class SimpleGit
     end

 end
-
-if $0 == __FILE__
-  git = SimpleGit.new
-  puts git.show
-end
```

Opțiunea afișează aceleași informații, dar cu un diff imediat după fiecare intrare.
E foarte util pentru code review sau ca să răsfoiești rapid ce s-a întâmplat într-o serie de commit-uri adăugate de un colaborator.
Poți folosi cu `git log` și o serie de opțiuni care fac rezumate.
De exemplu, dacă vrei să vezi niște statistici prescurtate pentru fiecare commit, poți folosi opțiunea `--stat`:

```console
$ git log --stat
commit ca82a6dff817ec66f44342007202690a93763949
Author: Scott Chacon <schacon@gee-mail.com>
Date:   Mon Mar 17 21:52:11 2008 -0700

    Change version number

 Rakefile | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)

commit 085bb3bcb608e1e8451d4b2432f8ecbe6306e7e7
Author: Scott Chacon <schacon@gee-mail.com>
Date:   Sat Mar 15 16:40:33 2008 -0700

    Remove unnecessary test

 lib/simplegit.rb | 5 -----
 1 file changed, 5 deletions(-)

commit a11bef06a3f659402fe7563abf99ad00de2209e6
Author: Scott Chacon <schacon@gee-mail.com>
Date:   Sat Mar 15 10:31:28 2008 -0700

    Initial commit

 README           |  6 ++++++
 Rakefile         | 23 +++++++++++++++++++++++
 lib/simplegit.rb | 25 +++++++++++++++++++++++++
 3 files changed, 54 insertions(+)
```

Cum vezi, opțiunea `--stat` afișează sub fiecare commit o listă de fișiere modificate, câte fișiere s-au schimbat și câte linii din acele fișiere au fost adăugate și șterse.
La sfârșit pune și un rezumat al acestor informații.

Altă opțiune foarte utilă e `--pretty`.
Opțiunea schimbă formatul în care e afișat log-ul în alte formate decât cel implicit.
Ai la dispoziție câteva valori gata făcute pentru această opțiune.
Valoarea `oneline` afișează fiecare commit pe o singură linie, ceea ce e util dacă te uiți la multe commit-uri.
În plus, valorile `short`, `full` și `fuller` afișează rezultatul cam în același format, dar cu mai puține, respectiv mai multe informații:

```console
$ git log --pretty=oneline
ca82a6dff817ec66f44342007202690a93763949 Change version number
085bb3bcb608e1e8451d4b2432f8ecbe6306e7e7 Remove unnecessary test
a11bef06a3f659402fe7563abf99ad00de2209e6 Initial commit
```

Cea mai interesantă valoare e `format`, care îți permite să specifici propriul format de afișare a log-ului.
E deosebit de util când generezi un rezultat care va fi citit de un program. Pentru că specifici formatul explicit, știi că nu se va schimba odată cu actualizările lui Git:

```console
$ git log --pretty=format:"%h - %an, %ar : %s"
ca82a6d - Scott Chacon, 6 years ago : Change version number
085bb3b - Scott Chacon, 6 years ago : Remove unnecessary test
a11bef0 - Scott Chacon, 6 years ago : Initial commit
```

[Specificatori utili pentru `git log --pretty=format`](#23-viewing-the-commit-history) listează câțiva dintre cei mai utili specificatori pe care îi acceptă `format`.

Tabelul 1. Specificatori utili pentru `git log --pretty=format`

| Specificator | Descrierea rezultatului |
| --- | --- |
| `%H` | Hash-ul commit-ului |
| `%h` | Hash-ul prescurtat al commit-ului |
| `%T` | Hash-ul obiectului tree |
| `%t` | Hash-ul prescurtat al obiectului tree |
| `%P` | Hash-urile părinților |
| `%p` | Hash-urile prescurtate ale părinților |
| `%an` | Numele autorului |
| `%ae` | Emailul autorului |
| `%ad` | Data autorului (formatul respectă `--date=option`) |
| `%ar` | Data autorului, relativă |
| `%cn` | Numele celui care a făcut commit-ul (committer) |
| `%ce` | Emailul celui care a făcut commit-ul |
| `%cd` | Data commit-ului |
| `%cr` | Data commit-ului, relativă |
| `%s` | Subiectul |

Poate te întrebi care e diferența dintre *autor* (author) și *committer*.
Autorul e persoana care a scris inițial munca, în timp ce committer-ul e persoana care a aplicat-o ultima.
Așa că, dacă trimiți un patch la un proiect și unul dintre membrii de bază aplică patch-ul, amândoi primiți credit, tu ca autor și membrul de bază ca committer.
Vom vorbi puțin mai mult despre această distincție în [Git distribuit](distributed-git.md).

Valorile `oneline` și `format` sunt deosebit de utile împreună cu altă opțiune a lui `log`, numită `--graph`.
Opțiunea adaugă un mic grafic ASCII drăguț, care îți arată istoricul branch-urilor și al merge-urilor:

```console
$ git log --pretty=format:"%h %s" --graph
* 2d3acf9 Ignore errors from SIGCHLD on trap
*  5e3ee11 Merge branch 'master' of https://github.com/dustin/grit.git
|\
| * 420eac9 Add method for getting the current branch
* | 30e367c Timeout code and tests
* | 5a09431 Add timeout protection to grit
* | e1193f8 Support for heads with slashes in them
|/
* d6016bc Require time for xmlschema
*  11d191e Merge branch 'defunkt' into local
```

Un astfel de rezultat va deveni mai interesant când vom trece prin lucrul cu branch-uri și prin merge, în capitolul următor.

Acestea sunt doar câteva opțiuni simple de formatare pentru `git log`. Mai sunt multe altele.
[Opțiuni frecvente pentru `git log`](#23-viewing-the-commit-history) listează opțiunile pe care le-am acoperit până acum, plus alte câteva opțiuni frecvente de formatare care pot fi utile, împreună cu felul în care schimbă rezultatul comenzii `log`.

Tabelul 2. Opțiuni frecvente pentru `git log`

| Opțiune | Descriere |
| --- | --- |
| `-p` | Arată patch-ul adus de fiecare commit. |
| `--stat` | Arată statistici pentru fișierele modificate în fiecare commit. |
| `--shortstat` | Afișează doar linia cu fișierele schimbate/inserările/ștergerile din comanda `--stat`. |
| `--name-only` | Arată lista fișierelor modificate după informațiile despre commit. |
| `--name-status` | Arată lista fișierelor afectate, împreună cu informația adăugat/modificat/șters. |
| `--abbrev-commit` | Arată doar primele câteva caractere ale checksum-ului SHA-1, în loc de toate cele 40. |
| `--relative-date` | Afișează data într-un format relativ (de exemplu, „2 weeks ago”, adică acum 2 săptămâni) în loc de formatul complet al datei. |
| `--graph` | Afișează lângă log un grafic ASCII al istoricului branch-urilor și al merge-urilor. |
| `--pretty` | Arată commit-urile într-un format alternativ. Valorile posibile sunt `oneline`, `short`, `full`, `fuller` și `format` (unde îți specifici propriul format). |
| `--oneline` | Prescurtare pentru `--pretty=oneline --abbrev-commit` folosite împreună. |

### Cum limitezi ce afișează log-ul {#limiting-log-output}

Pe lângă opțiunile de formatare, `git log` acceptă mai multe opțiuni utile de limitare; adică opțiuni care îți arată doar o parte din commit-uri.
Ai văzut deja o astfel de opțiune, `-2`, care afișează doar ultimele două commit-uri.
De fapt, poți scrie `-<n>`, unde `n` e orice număr întreg, ca să vezi ultimele `n` commit-uri.
În realitate, puțin probabil s-o folosești des, pentru că Git trece implicit tot ce afișează printr-un pager, așa că vezi doar câte o pagină de log o dată.

În schimb, opțiunile care limitează în timp, cum ar fi `--since` și `--until`, sunt foarte utile.
De exemplu, comanda asta îți dă lista commit-urilor făcute în ultimele două săptămâni:

```console
$ git log --since=2.weeks
```

Comanda merge cu o mulțime de formate. Poți specifica o dată anume, ca `"2008-01-15"`, sau o dată relativă, ca `"2 years 1 day 3 minutes ago"`.

Poți și filtra lista, ca să rămână doar commit-urile care se potrivesc unor criterii de căutare.
Opțiunea `--author` îți permite să filtrezi după un anumit autor, iar opțiunea `--grep` te lasă să cauți cuvinte cheie în mesajele commit-urilor.

> [!NOTE]
> Poți da de mai multe ori atât criteriul `--author`, cât și `--grep`, iar rezultatul va fi limitat la commit-urile care se potrivesc cu *oricare* dintre tiparele `--author` și cu *oricare* dintre tiparele `--grep`; totuși, dacă adaugi opțiunea `--all-match`, rezultatul e limitat și mai mult, doar la commit-urile care se potrivesc cu *toate* tiparele `--grep`.

Alt filtru foarte util e opțiunea `-S` (numită colocvial opțiunea „pickaxe”, adică „târnăcopul” lui Git), care primește un șir de caractere și arată doar acele commit-uri care au schimbat numărul de apariții ale acelui șir.
De exemplu, dacă ai vrea să găsești ultimul commit care a adăugat sau a șters o referință la o anumită funcție, ai putea rula:

```console
$ git log -S function_name
```

Ultima opțiune cu adevărat utilă pe care i-o poți da lui `git log` ca filtru e o cale.
Dacă specifici un folder sau un nume de fișier, poți limita log-ul la commit-urile care au adus o schimbare în acele fișiere.
Aceasta e mereu ultima opțiune și, în general, e precedată de două cratime (`--`), ca să despartă căile de opțiuni:

```console
$ git log -- path/to/file
```

În [Opțiuni care limitează ce afișează `git log`](#limiting-log-output) listăm aceste opțiuni și alte câteva frecvente, ca să le ai la îndemână.

Tabelul 3. Opțiuni care limitează ce afișează `git log`

| Opțiune | Descriere |
| --- | --- |
| `-<n>` | Arată doar ultimele n commit-uri. |
| `--since`, `--after` | Limitează commit-urile la cele făcute după data specificată. |
| `--until`, `--before` | Limitează commit-urile la cele făcute înainte de data specificată. |
| `--author` | Arată doar commit-urile la care autorul se potrivește cu șirul specificat. |
| `--committer` | Arată doar commit-urile la care committer-ul se potrivește cu șirul specificat. |
| `--grep` | Arată doar commit-urile al căror mesaj conține șirul. |
| `-S` | Arată doar commit-urile care adaugă sau șterg cod ce se potrivește cu șirul. |

De exemplu, dacă vrei să vezi care commit-uri ce modifică fișiere de test din istoricul codului sursă al lui Git au fost făcute de Junio Hamano în luna octombrie 2008 și nu sunt commit-uri de merge, poți rula ceva de genul:

```console
$ git log --pretty="%h - %s" --author='Junio C Hamano' --since="2008-10-01" \
   --before="2008-11-01" --no-merges -- t/
5610e3b - Fix testcase failure when extended attributes are in use
acd3b9e - Enhance hold_lock_file_for_{update,append}() API
f563754 - demonstrate breakage of detached checkout with symbolic link HEAD
d1a43f2 - reset --hard/read-tree --reset -u: remove unmerged new paths
51a94af - Fix "checkout --track -b newbranch" on detached HEAD
b0ad11e - pull: allow "git pull origin $something:$current_branch" into an unborn branch
```

Din aproape 40.000 de commit-uri din istoricul codului sursă al lui Git, comanda le arată pe cele 6 care se potrivesc acestor criterii.

> [!TIP] Cum ascunzi commit-urile de merge
> În funcție de fluxul de lucru folosit în repository-ul tău, se poate ca un procent destul de mare din commit-urile din istoric să fie doar commit-uri de merge, care de obicei nu spun mare lucru.
> Ca să nu-ți aglomereze istoricul din log commit-urile de merge, adaugă pur și simplu opțiunea `--no-merges` a lui `log`.

## 2.4 Cum anulezi lucruri {#24-undoing-things}

În orice moment, s-ar putea să vrei să anulezi ceva.
Aici trecem prin câteva unelte de bază pentru a anula schimbările pe care le-ai făcut.
Ai grijă, pentru că nu poți anula mereu unele dintre aceste anulări.
E una dintre puținele zone din Git în care poți pierde muncă dacă greșești.

Una dintre anulările frecvente are loc când faci commit prea devreme și poate uiți să adaugi niște fișiere, sau îți încurci mesajul commit-ului.
Dacă vrei să refaci acel commit, fă schimbările în plus pe care le-ai uitat, pune-le în staging și fă din nou commit, folosind opțiunea `--amend`:

```console
$ git commit --amend
```

Comanda ia zona ta de staging și o folosește pentru commit.
Dacă n-ai făcut nicio schimbare de la ultimul commit (de exemplu, rulezi comanda imediat după commit-ul anterior), atunci snapshot-ul va arăta exact la fel și tot ce vei schimba va fi mesajul commit-ului.

Se deschide același editor pentru mesajul commit-ului, dar conține deja mesajul commit-ului anterior.
Poți edita mesajul ca de obicei, dar el îl suprascrie pe commit-ul anterior.

De exemplu, dacă faci commit și apoi îți dai seama că ai uitat să pui în staging schimbările dintr-un fișier pe care voiai să-l adaugi în acest commit, poți face ceva de genul:

```console
$ git commit -m 'Initial commit'
$ git add forgotten_file
$ git commit --amend
```

Ajungi cu un singur commit. Al doilea commit înlocuiește rezultatul primului.

> [!NOTE]
> E important să înțelegi că, atunci când faci amend la ultimul commit, nu-l repari atât cât îl *înlocuiești* complet cu un commit nou, îmbunătățit, care dă commit-ul vechi la o parte și pune commit-ul nou în locul lui.
> Practic, e ca și cum commit-ul anterior nu s-ar fi întâmplat niciodată, și nu va apărea în istoricul repository-ului.
>
> Folosul evident al lui amend e să faci mici îmbunătățiri la ultimul commit, fără să-ți aglomerezi istoricul repository-ului cu mesaje de commit de genul „Hopa, am uitat să adaug un fișier” sau „Fir-ar, repar o greșeală de scriere din ultimul commit”.

> [!NOTE]
> Fă amend doar la commit-urile care sunt încă locale și n-au fost trimise prin push nicăieri.
> Dacă faci amend la commit-uri trimise deja prin push și forțezi push-ul branch-ului, le vei crea probleme colaboratorilor tăi.
> Ca să afli mai multe despre ce se întâmplă când faci asta și cum îți revii dacă ești cel care le primește, citește [Pericolele rebase-ului](git-branching.md#the-perils-of-rebasing).

### Cum scoți din staging un fișier {#unstaging-a-staged-file}

Următoarele două secțiuni arată cum lucrezi cu schimbările din zona de staging și din folderul de lucru.
Partea frumoasă e că însăși comanda cu care afli starea celor două zone îți amintește și cum să anulezi schimbările din ele.
De exemplu, să zicem că ai schimbat două fișiere și vrei să le faci commit ca două schimbări separate, dar scrii din greșeală `git add *` și le pui pe amândouă în staging.
Cum îl scoți din staging pe unul dintre ele?
Comanda `git status` îți amintește:

```console
$ git add *
$ git status
On branch master
Changes to be committed:
  (use "git reset HEAD <file>..." to unstage)

    renamed:    README.md -> README
    modified:   CONTRIBUTING.md
```

Chiar sub textul „Changes to be committed”, scrie să folosești `git reset HEAD <file>...` ca să scoți din staging.
Așa că hai să urmăm sfatul și să scoatem din staging fișierul `CONTRIBUTING.md`:

```console
$ git reset HEAD CONTRIBUTING.md
Unstaged changes after reset:
M	CONTRIBUTING.md
$ git status
On branch master
Changes to be committed:
  (use "git reset HEAD <file>..." to unstage)

    renamed:    README.md -> README

Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git checkout -- <file>..." to discard changes in working directory)

    modified:   CONTRIBUTING.md
```

Comanda e puțin ciudată, dar merge.
Fișierul `CONTRIBUTING.md` e modificat, dar din nou în afara zonei de staging.

> [!NOTE]
> E adevărat că `git reset` poate fi o comandă periculoasă, mai ales dacă îi dai opțiunea `--hard`.
> Totuși, în scenariul de mai sus, fișierul din folderul de lucru nu e atins, așa că e relativ sigur.

Deocamdată, această invocare magică e tot ce trebuie să știi despre comanda `git reset`.
Vom intra în mult mai multe detalii despre ce face `reset` și cum s-o stăpânești ca să faci lucruri cu adevărat interesante în [Reset pe înțelesul tuturor](git-tools.md#77-reset-demystified).

### Cum anulezi modificările unui fișier {#unmodifying-a-modified-file}

Ce faci dacă îți dai seama că nu vrei să păstrezi schimbările din fișierul `CONTRIBUTING.md`?
Cum îi anulezi ușor modificările, cum îl aduci înapoi la cum arăta la ultimul commit (sau când l-ai clonat inițial, sau oricum l-ai adus în folderul de lucru)?
Din fericire, `git status` îți spune și cum să faci asta.
În ultimul exemplu, zona din afara staging-ului arată așa:

```console
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git checkout -- <file>..." to discard changes in working directory)

    modified:   CONTRIBUTING.md
```

Îți spune destul de explicit cum să renunți la schimbările pe care le-ai făcut.
Hai să facem ce spune:

```console
$ git checkout -- CONTRIBUTING.md
$ git status
On branch master
Changes to be committed:
  (use "git reset HEAD <file>..." to unstage)

    renamed:    README.md -> README
```

Vezi că schimbările au fost anulate.

> [!IMPORTANT]
> E important să înțelegi că `git checkout -- <file>` e o comandă periculoasă.
> Orice schimbări locale ai făcut în acel fișier dispar. Git tocmai a înlocuit fișierul cu ultima versiune din staging sau din ultimul commit.
> Nu folosi niciodată comanda asta decât dacă știi sigur că nu vrei acele schimbări locale nesalvate.

Dacă ai vrea să păstrezi schimbările făcute în acel fișier, dar tot trebuie să-l dai la o parte deocamdată, vom trece prin stash și lucrul cu branch-uri în [Lucrul cu branch-uri în Git](git-branching.md); în general, astea sunt căi mai bune.

Ține minte, aproape orice e *salvat într-un commit* în Git poate fi recuperat.
Chiar și commit-urile care erau pe branch-uri șterse sau commit-urile suprascrise cu un commit `--amend` pot fi recuperate (vezi [Recuperarea datelor](git-internals.md#data-recovery) despre recuperarea datelor).
Totuși, orice pierzi și n-a fost niciodată salvat într-un commit probabil nu vei mai vedea vreodată.

### Cum anulezi lucruri cu git restore {#undoing-things-with-git-restore}

Git, versiunea 2.23.0, a introdus o comandă nouă: `git restore`.
E, practic, o alternativă la `git reset`, pe care tocmai am acoperit-o.
Începând cu versiunea 2.23.0, Git va folosi `git restore` în loc de `git reset` pentru multe operații de anulare.

Hai să refacem drumul și să anulăm lucrurile cu `git restore` în loc de `git reset`.

#### Cum scoți din staging un fișier cu git restore {#unstaging-a-staged-file-with-git-restore}

Următoarele două secțiuni arată cum lucrezi cu schimbările din zona de staging și din folderul de lucru folosind `git restore`.
Partea frumoasă e că însăși comanda cu care afli starea celor două zone îți amintește și cum să anulezi schimbările din ele.
De exemplu, să zicem că ai schimbat două fișiere și vrei să le faci commit ca două schimbări separate, dar scrii din greșeală `git add *` și le pui pe amândouă în staging.
Cum îl scoți din staging pe unul dintre ele?
Comanda `git status` îți amintește:

```console
$ git add *
$ git status
On branch master
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
	modified:   CONTRIBUTING.md
	renamed:    README.md -> README
```

Chiar sub textul „Changes to be committed”, scrie să folosești `git restore --staged <file>...` ca să scoți din staging.
Așa că hai să urmăm sfatul și să scoatem din staging fișierul `CONTRIBUTING.md`:

```console
$ git restore --staged CONTRIBUTING.md
$ git status
On branch master
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
	renamed:    README.md -> README

Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
	modified:   CONTRIBUTING.md
```

Fișierul `CONTRIBUTING.md` e modificat, dar din nou în afara zonei de staging.

#### Cum anulezi modificările unui fișier cu git restore {#unmodifying-a-modified-file-with-git-restore}

Ce faci dacă îți dai seama că nu vrei să păstrezi schimbările din fișierul `CONTRIBUTING.md`?
Cum îi anulezi ușor modificările, cum îl aduci înapoi la cum arăta la ultimul commit (sau când l-ai clonat inițial, sau oricum l-ai adus în folderul de lucru)?
Din fericire, `git status` îți spune și cum să faci asta.
În ultimul exemplu, zona din afara staging-ului arată așa:

```console
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git restore <file>..." to discard changes in working directory)
	modified:   CONTRIBUTING.md
```

Îți spune destul de explicit cum să renunți la schimbările pe care le-ai făcut.
Hai să facem ce spune:

```console
$ git restore CONTRIBUTING.md
$ git status
On branch master
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
	renamed:    README.md -> README
```

> [!IMPORTANT]
> E important să înțelegi că `git restore <file>` e o comandă periculoasă.
> Orice schimbări locale ai făcut în acel fișier dispar. Git tocmai a înlocuit fișierul cu ultima versiune din staging sau din ultimul commit.
> Nu folosi niciodată comanda asta decât dacă știi sigur că nu vrei acele schimbări locale nesalvate.

## 2.5 Cum lucrezi cu remote-uri {#25-working-with-remotes}

Ca să poți colabora la orice proiect Git, trebuie să știi cum să-ți gestionezi repository-urile remote.
Repository-urile remote sunt versiuni ale proiectului tău găzduite undeva pe Internet sau în rețea.
Poți avea mai multe, iar fiecare e, în general, fie doar de citit, fie de citit și de scris pentru tine.
Colaborarea cu alții înseamnă să gestionezi aceste repository-uri remote și să trimiți date spre ele și să aduci date de la ele, prin push și pull, când trebuie să împarți munca.
Gestionarea repository-urilor remote include să știi cum să adaugi repository-uri remote, cum să ștergi remote-urile care nu mai sunt valide, cum să gestionezi diverse branch-uri remote și să le definești ca urmărite sau nu, și altele.
În această secțiune vom acoperi câteva dintre aceste abilități de gestionare a remote-urilor.

> [!NOTE] Repository-urile remote pot fi pe calculatorul tău.
> E cât se poate de posibil să lucrezi cu un repository „remote” care, de fapt, e pe același calculator ca tine.
> Cuvântul „remote” (la distanță) nu înseamnă neapărat că repository-ul e în altă parte în rețea sau pe Internet, ci doar că e în altă parte.
> Lucrul cu un astfel de repository remote ar include toate operațiile obișnuite de push, pull și fetch, ca la orice alt remote.

### Cum îți vezi remote-urile {#showing-your-remotes}

Ca să vezi ce servere remote ai configurate, poți rula comanda `git remote`.
Ea listează numele scurte ale fiecărui remote pe care l-ai specificat.
Dacă ți-ai clonat repository-ul, ar trebui să vezi măcar `origin`. Acesta e numele implicit pe care Git îl dă serverului de pe care ai clonat:

```console
$ git clone https://github.com/schacon/ticgit
Cloning into 'ticgit'...
remote: Reusing existing pack: 1857, done.
remote: Total 1857 (delta 0), reused 0 (delta 0)
Receiving objects: 100% (1857/1857), 374.35 KiB | 268.00 KiB/s, done.
Resolving deltas: 100% (772/772), done.
Checking connectivity... done.
$ cd ticgit
$ git remote
origin
```

Poți specifica și `-v`, care îți arată URL-urile pe care Git le-a salvat pentru acel nume scurt, folosite când citești din acel remote și când scrii în el:

```console
$ git remote -v
origin	https://github.com/schacon/ticgit (fetch)
origin	https://github.com/schacon/ticgit (push)
```

Dacă ai mai multe remote-uri, comanda le listează pe toate.
De exemplu, un repository cu mai multe remote-uri, pentru lucrul cu mai mulți colaboratori, ar putea arăta cam așa.

```console
$ cd grit
$ git remote -v
bakkdoor  https://github.com/bakkdoor/grit (fetch)
bakkdoor  https://github.com/bakkdoor/grit (push)
cho45     https://github.com/cho45/grit (fetch)
cho45     https://github.com/cho45/grit (push)
defunkt   https://github.com/defunkt/grit (fetch)
defunkt   https://github.com/defunkt/grit (push)
koke      git://github.com/koke/grit.git (fetch)
koke      git://github.com/koke/grit.git (push)
origin    git@github.com:mojombo/grit.git (fetch)
origin    git@github.com:mojombo/grit.git (push)
```

Asta înseamnă că putem aduce prin pull contribuțiile oricăruia dintre acești utilizatori destul de ușor.
În plus, s-ar putea să avem permisiunea să facem push în unul sau mai multe dintre ele, deși nu ne putem da seama de asta de aici.

Observă că aceste remote-uri folosesc diverse protocoale; vom vorbi mai mult despre asta în [Cum pui Git pe un server](git-on-the-server.md#42-getting-git-on-a-server).

### Cum adaugi repository-uri remote {#adding-remote-repositories}

Am pomenit și am arătat în câteva demonstrații cum comanda `git clone` adaugă implicit remote-ul `origin` pentru tine.
Iată cum adaugi explicit un remote nou.
Ca să adaugi un repository Git remote nou sub un nume scurt la care să te poți referi ușor, rulează `git remote add <shortname> <url>`:

```console
$ git remote
origin
$ git remote add pb https://github.com/paulboone/ticgit
$ git remote -v
origin	https://github.com/schacon/ticgit (fetch)
origin	https://github.com/schacon/ticgit (push)
pb	https://github.com/paulboone/ticgit (fetch)
pb	https://github.com/paulboone/ticgit (push)
```

Acum poți folosi șirul `pb` în linia de comandă în loc de tot URL-ul.
De exemplu, dacă vrei să aduci prin fetch toate informațiile pe care le are Paul, dar pe care tu încă nu le ai în repository, poți rula `git fetch pb`:

```console
$ git fetch pb
remote: Counting objects: 43, done.
remote: Compressing objects: 100% (36/36), done.
remote: Total 43 (delta 10), reused 31 (delta 5)
Unpacking objects: 100% (43/43), done.
From https://github.com/paulboone/ticgit
 * [new branch]      master     -> pb/master
 * [new branch]      ticgit     -> pb/ticgit
```

Branch-ul `master` al lui Paul e acum accesibil local ca `pb/master`. Poți să-i faci merge într-unul dintre branch-urile tale, sau poți face checkout la un branch local în acel punct, dacă vrei să te uiți prin el.
Vom trece prin ce sunt branch-urile și cum le folosești mult mai în detaliu în [Lucrul cu branch-uri în Git](git-branching.md).

### Fetch și pull de la remote-uri {#fetching-and-pulling-from-your-remotes}

Cum tocmai ai văzut, ca să iei date din proiectele remote, poți rula:

```console
$ git fetch <remote>
```

Comanda merge la acel proiect remote și descarcă de acolo toate datele pe care încă nu le ai.
După ce faci asta, ar trebui să ai referințe la toate branch-urile din acel remote, cărora le poți face merge sau prin care te poți uita oricând.

Dacă clonezi un repository, comanda adaugă automat acel repository remote sub numele „origin”.
Așa că `git fetch origin` aduce orice muncă nouă trimisă prin push pe acel server de când l-ai clonat (sau de la ultimul fetch).
E important de reținut că `git fetch` doar descarcă datele în repository-ul tău local. Nu le face automat merge cu munca ta și nici nu modifică ce lucrezi acum.
Trebuie să le faci merge manual în munca ta când ești gata.

Dacă branch-ul curent e configurat să urmărească un branch remote (vezi secțiunea următoare și [Lucrul cu branch-uri în Git](git-branching.md) pentru mai multe informații), poți folosi comanda `git pull` ca să aduci automat prin fetch acel branch remote și apoi să-i faci merge în branch-ul curent.
Poate fi un flux de lucru mai ușor sau mai comod pentru tine; iar implicit, comanda `git clone` configurează automat branch-ul tău local `master` să urmărească branch-ul remote `master` (sau cum se numește branch-ul implicit) de pe serverul de pe care ai clonat.
Când rulezi `git pull`, în general se aduc date de pe serverul de pe care ai clonat inițial și se încearcă automat un merge al lor în codul la care lucrezi acum.

> [!NOTE]
> Începând cu versiunea 2.27 a lui Git, `git pull` va da un avertisment dacă variabila `pull.rebase` nu e setată.
> Git te va tot avertiza până setezi variabila.
>
> Dacă vrei comportamentul implicit al lui Git (fast-forward dacă se poate, altfel creează un commit de merge):
> `git config --global pull.rebase "false"`
>
> Dacă vrei să faci rebase când faci pull:
> `git config --global pull.rebase "true"`

### Cum faci push la remote-uri {#pushing-to-your-remotes}

Când proiectul tău a ajuns într-un punct pe care vrei să-l împarți cu alții, trebuie să-l trimiți upstream prin push.
Comanda pentru asta e simplă: `git push <remote> <branch>`.
Dacă vrei să trimiți branch-ul `master` pe serverul `origin` (din nou, clonarea configurează în general automat ambele nume pentru tine), poți rula asta ca să trimiți înapoi pe server, prin push, orice commit-uri ai făcut:

```console
$ git push origin master
```

Comanda merge doar dacă ai clonat de pe un server la care ai drept de scriere și dacă nimeni n-a făcut push între timp.
Dacă tu și altcineva clonați în același timp, iar el face push upstream și apoi faci și tu push upstream, push-ul tău va fi refuzat, pe bună dreptate.
Va trebui să aduci mai întâi prin fetch munca lui și s-o incluzi în a ta, înainte să ai voie să faci push.
Vezi [Lucrul cu branch-uri în Git](git-branching.md) pentru informații mai detaliate despre cum faci push pe servere remote.

### Cum cercetezi un remote {#inspecting-a-remote}

Dacă vrei să vezi mai multe informații despre un anumit remote, poți folosi comanda `git remote show <remote>`.
Dacă rulezi comanda cu un anumit nume scurt, cum ar fi `origin`, obții ceva de genul:

```console
$ git remote show origin
* remote origin
  Fetch URL: https://github.com/schacon/ticgit
  Push  URL: https://github.com/schacon/ticgit
  HEAD branch: master
  Remote branches:
    master                               tracked
    dev-branch                           tracked
  Local branch configured for 'git pull':
    master merges with remote master
  Local ref configured for 'git push':
    master pushes to master (up to date)
```

Ea listează URL-ul repository-ului remote, precum și informațiile despre branch-urile urmărite.
Comanda îți spune, util, că dacă ești pe branch-ul `master` și rulezi `git pull`, va face automat merge la branch-ul `master` al remote-ului în cel local, după ce l-a adus prin fetch.
Listează și toate referințele remote pe care le-a descărcat.

E un exemplu simplu, pe care probabil îl vei întâlni.
Când folosești Git mai intens, totuși, s-ar putea să vezi mult mai multe informații de la `git remote show`:

```console
$ git remote show origin
* remote origin
  URL: https://github.com/my-org/complex-project
  Fetch URL: https://github.com/my-org/complex-project
  Push  URL: https://github.com/my-org/complex-project
  HEAD branch: master
  Remote branches:
    master                           tracked
    dev-branch                       tracked
    markdown-strip                   tracked
    issue-43                         new (next fetch will store in remotes/origin)
    issue-45                         new (next fetch will store in remotes/origin)
    refs/remotes/origin/issue-11     stale (use 'git remote prune' to remove)
  Local branches configured for 'git pull':
    dev-branch merges with remote dev-branch
    master     merges with remote master
  Local refs configured for 'git push':
    dev-branch                     pushes to dev-branch                     (up to date)
    markdown-strip                 pushes to markdown-strip                 (up to date)
    master                         pushes to master                         (up to date)
```

Comanda arată în ce branch se face automat push când rulezi `git push` de pe anumite branch-uri.
Îți mai arată ce branch-uri remote de pe server încă nu ai, ce branch-uri remote ai care au fost șterse de pe server și mai multe branch-uri locale care pot face automat merge cu branch-ul lor de urmărire (remote-tracking) când rulezi `git pull`.

### Cum redenumești și ștergi remote-uri {#renaming-and-removing-remotes}

Poți rula `git remote rename` ca să schimbi numele scurt al unui remote.
De exemplu, dacă vrei să redenumești `pb` în `paul`, poți face asta cu `git remote rename`:

```console
$ git remote rename pb paul
$ git remote
origin
paul
```

Merită spus că asta schimbă și numele tuturor branch-urilor tale de urmărire (remote-tracking).
Ce înainte se găsea la `pb/master` e acum la `paul/master`.

Dacă vrei să ștergi un remote dintr-un motiv oarecare (ai mutat serverul, nu mai folosești o anumită oglindă sau poate un contributor nu mai contribuie), poți folosi fie `git remote remove`, fie `git remote rm`:

```console
$ git remote remove paul
$ git remote
origin
```

După ce ștergi astfel referința la un remote, se șterg și toate branch-urile de urmărire (remote-tracking) și setările de configurare asociate cu acel remote.

## 2.6 Tag-uri {#26-tagging}

Ca majoritatea VCS-urilor, Git poate marca prin tag-uri anumite puncte din istoricul unui repository ca fiind importante.
De obicei, oamenii folosesc această funcție ca să marcheze punctele de lansare (`v1.0`, `v2.0` și așa mai departe).
În această secțiune vei învăța cum să listezi tag-urile existente, cum să creezi și să ștergi tag-uri și care sunt tipurile de tag-uri.

### Cum îți listezi tag-urile {#listing-your-tags}

Listarea tag-urilor existente în Git e simplă.
Scrie doar `git tag` (cu `-l` sau `--list`, opțional):

```console
$ git tag
v1.0
v2.0
```

Comanda listează tag-urile în ordine alfabetică; ordinea în care sunt afișate n-are o importanță reală.

Poți și să cauți tag-uri care se potrivesc cu un anumit tipar.
Repo-ul cu sursele lui Git, de exemplu, conține peste 500 de tag-uri.
Dacă te interesează doar seria 1.8.5, poți rula asta:

```console
$ git tag -l "v1.8.5*"
v1.8.5
v1.8.5-rc0
v1.8.5-rc1
v1.8.5-rc2
v1.8.5-rc3
v1.8.5.1
v1.8.5.2
v1.8.5.3
v1.8.5.4
v1.8.5.5
```

> [!NOTE] Listarea tag-urilor după un tipar cu wildcard cere opțiunea `-l` sau `--list`
> Dacă vrei doar lista completă de tag-uri, comanda `git tag` presupune implicit că vrei o listă și ți-o dă; folosirea lui `-l` sau `--list` e opțională în acest caz.
>
> Dacă, în schimb, dai un tipar cu wildcard care să se potrivească cu numele tag-urilor, folosirea lui `-l` sau `--list` e obligatorie.

### Cum creezi tag-uri {#creating-tags}

Git are două tipuri de tag-uri: *lightweight* (ușoare) și *adnotate* (annotated).

Un tag lightweight seamănă foarte mult cu un branch care nu se schimbă. E doar un pointer spre un anumit commit.

Tag-urile adnotate, în schimb, sunt salvate ca obiecte complete în baza de date a lui Git.
Au checksum; conțin numele, emailul celui care a pus tag-ul și data; au un mesaj al tag-ului; și pot fi semnate și verificate cu GNU Privacy Guard (GPG).
În general e recomandat să creezi tag-uri adnotate, ca să ai toate aceste informații; dar dacă vrei un tag temporar sau, dintr-un motiv oarecare, nu vrei să păstrezi celelalte informații, există și tag-urile lightweight.

### Tag-uri adnotate {#annotated-tags}

Să creezi un tag adnotat în Git e simplu.
Cel mai ușor e să specifici `-a` când rulezi comanda `tag`:

```console
$ git tag -a v1.4 -m "my version 1.4"
$ git tag
v0.1
v1.3
v1.4
```

`-m` specifică un mesaj al tag-ului, care e salvat împreună cu tag-ul.
Dacă nu specifici un mesaj pentru un tag adnotat, Git îți pornește editorul ca să-l poți scrie.

Poți vedea datele tag-ului, împreună cu commit-ul marcat, folosind comanda `git show`:

```console
$ git show v1.4
tag v1.4
Tagger: Ben Straub <ben@straub.cc>
Date:   Sat May 3 20:19:12 2014 -0700

my version 1.4

commit ca82a6dff817ec66f44342007202690a93763949
Author: Scott Chacon <schacon@gee-mail.com>
Date:   Mon Mar 17 21:52:11 2008 -0700

    Change version number
```

Asta arată informațiile despre cel care a pus tag-ul, data la care commit-ul a primit tag-ul și mesajul adnotării, înainte de informațiile despre commit.

### Tag-uri lightweight {#lightweight-tags}

Alt mod de a pune tag-uri pe commit-uri e cu un tag lightweight.
E, practic, checksum-ul commit-ului salvat într-un fișier. Nu se păstrează nicio altă informație.
Ca să creezi un tag lightweight, nu da niciuna dintre opțiunile `-a`, `-s` sau `-m`, dă doar un nume de tag:

```console
$ git tag v1.4-lw
$ git tag
v0.1
v1.3
v1.4
v1.4-lw
v1.5
```

De data asta, dacă rulezi `git show` pe tag, nu vezi informațiile în plus ale tag-ului.
Comanda arată doar commit-ul:

```console
$ git show v1.4-lw
commit ca82a6dff817ec66f44342007202690a93763949
Author: Scott Chacon <schacon@gee-mail.com>
Date:   Mon Mar 17 21:52:11 2008 -0700

    Change version number
```

### Tag-uri puse mai târziu {#tagging-later}

Poți pune tag-uri și pe commit-uri pe lângă care ai trecut deja.
Să presupunem că istoricul commit-urilor tale arată așa:

```console
$ git log --pretty=oneline
15027957951b64cf874c3557a0f3547bd83b3ff6 Merge branch 'experiment'
a6b4c97498bd301d84096da251c98a07c7723e65 Create write support
0d52aaab4479697da7686c15f77a3d64d9165190 One more thing
6d52a271eda8725415634dd79daabbc4d9b6008e Merge branch 'experiment'
0b7434d86859cc7b8c3d5e1dddfed66ff742fcbc Add commit function
4682c3261057305bdd616e23b64b0857d832627b Add todo file
166ae0c4d3f420721acbb115cc33848dfcc2121a Create write support
9fceb02d0ae598e95dc970b74767f19372d61af8 Update rakefile
964f16d36dfccde844893cac5b347e7b3d44abbc Commit the todo
8a5cbc430f1a9c3d00faaeffd07798508422908a Update readme
```

Acum, să presupunem că ai uitat să pui tag-ul v1.2 pe proiect, care era la commit-ul „Update rakefile”.
Îl poți adăuga după aceea.
Ca să pui tag pe acel commit, specifici checksum-ul commit-ului (sau o parte din el) la sfârșitul comenzii:

```console
$ git tag -a v1.2 9fceb02
```

Vezi că ai pus tag pe commit:

```console
$ git tag
v0.1
v1.2
v1.3
v1.4
v1.4-lw
v1.5

$ git show v1.2
tag v1.2
Tagger: Scott Chacon <schacon@gee-mail.com>
Date:   Mon Feb 9 15:32:16 2009 -0800

version 1.2
commit 9fceb02d0ae598e95dc970b74767f19372d61af8
Author: Magnus Chacon <mchacon@gee-mail.com>
Date:   Sun Apr 27 20:43:35 2008 -0700

    Update rakefile
...
```

### Cum împarți tag-urile cu alții {#sharing-tags}

Implicit, comanda `git push` nu transferă tag-urile pe serverele remote.
Va trebui să trimiți explicit tag-urile prin push pe un server comun, după ce le-ai creat.
Procesul e exact ca la împărțirea branch-urilor remote. Poți rula `git push origin <tagname>`.

```console
$ git push origin v1.5
Counting objects: 14, done.
Delta compression using up to 8 threads.
Compressing objects: 100% (12/12), done.
Writing objects: 100% (14/14), 2.05 KiB | 0 bytes/s, done.
Total 14 (delta 3), reused 0 (delta 0)
To git@github.com:schacon/simplegit.git
 * [new tag]         v1.5 -> v1.5
```

Dacă ai multe tag-uri pe care vrei să le trimiți prin push deodată, poți folosi și opțiunea `--tags` a comenzii `git push`.
Asta va transfera pe serverul remote toate tag-urile tale care nu sunt deja acolo.

```console
$ git push origin --tags
Counting objects: 1, done.
Writing objects: 100% (1/1), 160 bytes | 0 bytes/s, done.
Total 1 (delta 0), reused 0 (delta 0)
To git@github.com:schacon/simplegit.git
 * [new tag]         v1.4 -> v1.4
 * [new tag]         v1.4-lw -> v1.4-lw
```

Acum, când altcineva clonează sau face pull din repository-ul tău, va primi și toate tag-urile tale.

> [!NOTE] `git push` trimite ambele tipuri de tag-uri
> `git push <remote> --tags` va trimite prin push atât tag-urile lightweight, cât și pe cele adnotate.
> Momentan nu există nicio opțiune care să trimită doar tag-urile lightweight, dar dacă folosești `git push <remote> --follow-tags`, pe remote vor fi trimise doar tag-urile adnotate.

### Cum ștergi tag-uri {#deleting-tags}

Ca să ștergi un tag din repository-ul local, poți folosi `git tag -d <tagname>`.
De exemplu, am putea șterge tag-ul nostru lightweight de mai sus așa:

```console
$ git tag -d v1.4-lw
Deleted tag 'v1.4-lw' (was e7d5add)
```

Observă că asta nu șterge tag-ul de pe niciun server remote.
Există două variante frecvente pentru a șterge un tag de pe un server remote.

Prima variantă e `git push <remote> :refs/tags/<tagname>`:

```console
$ git push origin :refs/tags/v1.4-lw
To /git@github.com:schacon/simplegit.git
 - [deleted]         v1.4-lw
```

Comanda de mai sus se interpretează așa: valoarea nulă dinaintea celor două puncte e trimisă prin push spre numele tag-ului de pe remote, ceea ce practic îl șterge.

A doua cale (și mai intuitivă) de a șterge un tag de pe remote e cu:

```console
$ git push origin --delete <tagname>
```

### Checkout la tag-uri {#checking-out-tags}

Dacă vrei să vezi versiunile fișierelor spre care arată un tag, poți face `git checkout` la acel tag, deși asta îți pune repository-ul în starea „detached HEAD” (HEAD detașat), care are niște efecte secundare neplăcute:

```console
$ git checkout v2.0.0
Note: switching to 'v2.0.0'.

You are in 'detached HEAD' state. You can look around, make experimental
changes and commit them, and you can discard any commits you make in this
state without impacting any branches by performing another checkout.

If you want to create a new branch to retain commits you create, you may
do so (now or later) by using -c with the switch command. Example:

  git switch -c <new-branch-name>

Or undo this operation with:

  git switch -

Turn off this advice by setting config variable advice.detachedHead to false

HEAD is now at 99ada87... Merge pull request #89 from schacon/appendix-final

$ git checkout v2.0-beta-0.1
Previous HEAD position was 99ada87... Merge pull request #89 from schacon/appendix-final
HEAD is now at df3f601... Add atlas.json and cover image
```

În starea „detached HEAD”, dacă faci schimbări și apoi creezi un commit, tag-ul va rămâne la fel, dar noul tău commit nu va aparține niciunui branch și nu va putea fi atins decât prin hash-ul exact al commit-ului.
Așa că, dacă trebuie să faci schimbări (să zicem că repari un bug într-o versiune mai veche, de exemplu), în general vei vrea să creezi un branch:

```console
$ git checkout -b version2 v2.0.0
Switched to a new branch 'version2'
```

Dacă faci asta și faci un commit, branch-ul tău `version2` va fi puțin diferit de tag-ul `v2.0.0`, pentru că va merge înainte cu noile schimbări, așa că ai mare grijă.

## 2.7 Alias-uri în Git {#27-git-aliases}

Înainte să trecem la capitolul următor, vrem să-ți prezentăm o funcție care îți poate face experiența cu Git mai simplă, mai ușoară și mai familiară: alias-urile.
Ca să fie lucrurile clare, nu le vom folosi nicăieri altundeva în carte, dar dacă ajungi să folosești Git cu o oarecare regularitate, alias-urile sunt ceva ce ar trebui să cunoști.

Git nu ghicește automat comanda dacă o scrii doar pe jumătate.
Dacă nu vrei să scrii tot textul fiecărei comenzi Git, poți configura ușor un alias pentru fiecare comandă folosind `git config`.
Iată câteva exemple pe care poate vrei să le configurezi:

```console
$ git config --global alias.co checkout
$ git config --global alias.br branch
$ git config --global alias.ci commit
$ git config --global alias.st status
```

Asta înseamnă că, de exemplu, în loc să scrii `git commit`, trebuie să scrii doar `git ci`.
Pe măsură ce folosești Git, probabil vei folosi des și alte comenzi; nu ezita să creezi alias-uri noi.

Tehnica poate fi foarte utilă și ca să creezi comenzi care crezi că ar trebui să existe.
De exemplu, ca să corectezi problema de utilizare pe care ai întâlnit-o la scoaterea unui fișier din staging, poți adăuga în Git propriul tău alias unstage:

```console
$ git config --global alias.unstage 'reset HEAD --'
```

Astfel, următoarele două comenzi devin echivalente:

```console
$ git unstage fileA
$ git reset HEAD -- fileA
```

Pare ceva mai clar.
E frecvent să adaugi și o comandă `last`, așa:

```console
$ git config --global alias.last 'log -1 HEAD'
```

Așa poți vedea ușor ultimul commit:

```console
$ git last
commit 66938dae3329c7aebe598c2246a8e6af90d04646
Author: Josh Goebel <dreamer3@example.com>
Date:   Tue Aug 26 19:48:51 2008 +0800

    Test for current head

    Signed-off-by: Scott Chacon <schacon@example.com>
```

Cum îți dai seama, Git pur și simplu înlocuiește noua comandă cu ce i-ai dat ca alias.
Totuși, poate vrei să rulezi o comandă externă, nu o subcomandă Git.
În acest caz, începi comanda cu caracterul `!`.
E util dacă îți scrii propriile unelte care lucrează cu un repository Git.
Putem demonstra asta făcând din `git visual` un alias care rulează `gitk`:

```console
$ git config --global alias.visual '!gitk'
```

## 2.8 Rezumat {#28-summary}

În acest moment poți face toate operațiile locale de bază din Git: să creezi sau să clonezi un repository, să faci schimbări, să pui în staging și să faci commit la aceste schimbări și să vezi istoricul tuturor schimbărilor prin care a trecut repository-ul.
În continuare vom acoperi funcția vedetă a lui Git (killer feature): modelul lui de branch-uri.
