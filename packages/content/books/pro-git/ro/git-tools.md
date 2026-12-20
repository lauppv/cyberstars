# Uneltele Git {#git-tools}

Până acum ai învățat majoritatea comenzilor și fluxurilor de lucru de zi cu zi de care ai nevoie ca să administrezi sau să întreții un repository Git pentru controlul codului sursă.
Te-ai descurcat cu sarcinile de bază, să urmărești fișiere și să le faci commit, și ai pus la treabă puterea zonei de staging și a lucrului ușor cu branch-uri tematice (topic branches) și cu merge-uri.

Acum vei explora o serie de lucruri foarte puternice pe care le poate face Git, pe care poate nu le folosești zi de zi, dar de care s-ar putea să ai nevoie la un moment dat.

## 7.1 Selecția reviziilor {#71-revision-selection}

Git îți permite să te referi la un singur commit, la un set de commit-uri sau la un interval de commit-uri în mai multe feluri.
Nu sunt neapărat evidente, dar e util să le știi.

### Revizii individuale {#single-revisions}

Evident, poți să te referi la orice commit după hash-ul SHA-1 complet, de 40 de caractere, dar există și moduri mai prietenoase pentru oameni de a te referi la commit-uri.
Secțiunea asta descrie diversele moduri în care te poți referi la orice commit.

### SHA-1 scurt {#short-sha-1}

Git e destul de deștept încât să-și dea seama la ce commit te referi dacă îi dai primele câteva caractere din hash-ul SHA-1, atâta timp cât hash-ul parțial are cel puțin patru caractere și nu e ambiguu; adică niciun alt obiect din baza de date de obiecte nu are un hash care începe cu același prefix.

De exemplu, ca să examinezi un anumit commit în care știi că ai adăugat o anumită funcționalitate, ai putea mai întâi să rulezi comanda `git log` ca să găsești commit-ul:

```console
$ git log
commit 734713bc047d87bf7eac9674765ae793478c50d3
Author: Scott Chacon <schacon@gmail.com>
Date:   Fri Jan 2 18:32:33 2009 -0800

    Fix refs handling, add gc auto, update tests

commit d921970aadf03b3cf0e71becdaab3147ba71cdef
Merge: 1c002dd... 35cfb2b...
Author: Scott Chacon <schacon@gmail.com>
Date:   Thu Dec 11 15:08:43 2008 -0800

    Merge commit 'phedders/rdocs'

commit 1c002dd4b536e7479fe34593e72e6c6c1819e53b
Author: Scott Chacon <schacon@gmail.com>
Date:   Thu Dec 11 14:58:32 2008 -0800

    Add some blame and merge stuff
```

În cazul ăsta, să zicem că te interesează commit-ul al cărui hash începe cu `1c002dd...`.
Poți inspecta commit-ul ăsta cu oricare dintre variantele următoare ale lui `git show` (presupunând că versiunile mai scurte nu sunt ambigue):

```console
$ git show 1c002dd4b536e7479fe34593e72e6c6c1819e53b
$ git show 1c002dd4b536e7479f
$ git show 1c002d
```

Git poate găsi o abreviere scurtă și unică pentru valorile tale SHA-1.
Dacă îi dai `--abbrev-commit` comenzii `git log`, ieșirea va folosi valori mai scurte, dar le va păstra unice; implicit folosește șapte caractere, dar le face mai lungi dacă e nevoie ca SHA-1-ul să rămână neambiguu:

```console
$ git log --abbrev-commit --pretty=oneline
ca82a6d Change the version number
085bb3b Remove unnecessary test code
a11bef0 Initial commit
```

În general, opt până la zece caractere sunt mai mult decât suficiente ca să fie unice într-un proiect.
De exemplu, în februarie 2019, kernelul Linux (care e un proiect destul de mare) avea peste 875.000 de commit-uri și aproape șapte milioane de obiecte în baza de date de obiecte, fără să existe două obiecte ale căror SHA-1 să fie identice în primele 12 caractere.

> [!NOTE] O scurtă notă despre SHA-1
> Multă lume se îngrijorează la un moment dat că, printr-o întâmplare, vor avea în repository două obiecte diferite care dau aceeași valoare SHA-1.
> Ce se întâmplă atunci?
>
> Dacă se întâmplă să faci commit la un obiect care dă aceeași valoare SHA-1 ca un obiect anterior *diferit* din repository, Git va vedea obiectul anterior deja în baza de date Git, va presupune că a fost deja scris și pur și simplu îl va refolosi.
> Dacă încerci să faci din nou checkout la acel obiect la un moment dat, vei primi mereu datele primului obiect.
>
> Totuși, ar trebui să știi cât de ridicol de puțin probabil e scenariul ăsta.
> Digest-ul SHA-1 are 20 de octeți, adică 160 de biți.
> Numărul de obiecte cu hash aleator necesar ca să ai o probabilitate de 50% pentru o singură coliziune e de aproximativ 2⁸⁰ (formula pentru probabilitatea unei coliziuni este `p = (n(n-1)/2) * (1/2^160)`).
> 2⁸⁰ înseamnă 1,2 x 10²⁴, adică un milion de miliarde de miliarde.
> Asta e de 1.200 de ori numărul firelor de nisip de pe Pământ.
>
> Iată un exemplu ca să-ți faci o idee ce ar fi nevoie ca să obții o coliziune SHA-1.
> Dacă toți cei 6,5 miliarde de oameni de pe Pământ ar programa și, în fiecare secundă, fiecare ar produce cod echivalent cu tot istoricul kernelului Linux (6,5 milioane de obiecte Git) și i-ar da push într-un singur repository Git uriaș, ar dura aproximativ 2 ani până când repository-ul ar conține destule obiecte ca să existe o probabilitate de 50% pentru o singură coliziune de obiecte SHA-1.
> Așadar, o coliziune SHA-1 apărută de la sine e mai puțin probabilă decât ca fiecare membru al echipei tale de programatori să fie atacat și ucis de lupi, în incidente fără legătură între ele, în aceeași noapte.
>
> Dacă dedici calculului putere de procesare de câteva mii de dolari, e posibil să sintetizezi două fișiere cu același hash, cum s-a demonstrat pe <https://shattered.io/> în februarie 2017.
> Git trece treptat la SHA256 ca algoritm de hash implicit, care e mult mai rezistent la atacuri prin coliziune, și are deja cod care ajută la atenuarea acestui atac (deși nu-l poate elimina complet).

### Referințe la branch-uri {#branch-references}

Un mod simplu de a te referi la un anumit commit e atunci când e commit-ul din vârful unui branch; în cazul ăsta, poți folosi pur și simplu numele branch-ului în orice comandă Git care așteaptă o referință la un commit.
De exemplu, dacă vrei să examinezi ultimul obiect commit de pe un branch, comenzile următoare sunt echivalente, presupunând că branch-ul `topic1` arată spre commit-ul `ca82a6d...`:

```console
$ git show ca82a6dff817ec66f44342007202690a93763949
$ git show topic1
```

Dacă vrei să vezi spre ce SHA-1 anume arată un branch, sau dacă vrei să vezi la ce se reduce oricare dintre exemplele astea în termeni de SHA-1, poți folosi o unealtă plumbing a lui Git numită `rev-parse`.
Poți citi [Git pe dinăuntru](git-internals.md) pentru mai multe informații despre uneltele plumbing (comenzile de nivel jos); practic, `rev-parse` există pentru operații de nivel jos și nu e gândit să fie folosit în operațiile de zi cu zi.
Totuși, poate fi util uneori, când ai nevoie să vezi ce se întâmplă de fapt.
Aici poți rula `rev-parse` pe branch-ul tău.

```console
$ git rev-parse topic1
ca82a6dff817ec66f44342007202690a93763949
```

### Nume scurte din reflog {#reflog-shortnames}

Unul dintre lucrurile pe care le face Git în fundal cât timp tu lucrezi e să țină un „reflog”, un jurnal cu locurile pe unde au fost HEAD-ul și referințele branch-urilor tale în ultimele câteva luni.

Îți poți vedea reflog-ul cu `git reflog`:

```console
$ git reflog
734713b HEAD@{0}: commit: Fix refs handling, add gc auto, update tests
d921970 HEAD@{1}: merge phedders/rdocs: Merge made by the 'recursive' strategy.
1c002dd HEAD@{2}: commit: Add some blame and merge stuff
1c36188 HEAD@{3}: rebase -i (squash): updating HEAD
95df984 HEAD@{4}: commit: # This is a combination of two commits.
1c36188 HEAD@{5}: rebase -i (squash): updating HEAD
7e05da5 HEAD@{6}: rebase -i (pick): updating HEAD
```

De fiecare dată când vârful branch-ului tău e actualizat, din orice motiv, Git păstrează informația asta pentru tine în acest istoric temporar.
Poți folosi și datele din reflog ca să te referi la commit-uri mai vechi.
De exemplu, dacă vrei să vezi a cincea valoare anterioară a HEAD-ului din repository-ul tău, poți folosi referința `@{5}` pe care o vezi în ieșirea reflog-ului:

```console
$ git show HEAD@{5}
```

Poți folosi sintaxa asta și ca să vezi unde era un branch acum o anumită perioadă de timp.
De exemplu, ca să vezi unde era branch-ul tău `master` ieri, poți scrie:

```console
$ git show master@{yesterday}
```

Asta ți-ar arăta unde era ieri vârful branch-ului tău `master`.
Tehnica asta funcționează doar pentru date care sunt încă în reflog, așa că n-o poți folosi ca să cauți commit-uri mai vechi de câteva luni.

Ca să vezi informațiile din reflog formatate ca ieșirea lui `git log`, poți rula `git log -g`:

```console
$ git log -g master
commit 734713bc047d87bf7eac9674765ae793478c50d3
Reflog: master@{0} (Scott Chacon <schacon@gmail.com>)
Reflog message: commit: Fix refs handling, add gc auto, update tests
Author: Scott Chacon <schacon@gmail.com>
Date:   Fri Jan 2 18:32:33 2009 -0800

    Fix refs handling, add gc auto, update tests

commit d921970aadf03b3cf0e71becdaab3147ba71cdef
Reflog: master@{1} (Scott Chacon <schacon@gmail.com>)
Reflog message: merge phedders/rdocs: Merge made by recursive.
Author: Scott Chacon <schacon@gmail.com>
Date:   Thu Dec 11 15:08:43 2008 -0800

    Merge commit 'phedders/rdocs'
```

E important de reținut că informațiile din reflog sunt strict locale. E un jurnal doar cu ce ai făcut *tu* în repository-ul *tău*.
Referințele nu vor fi aceleași în copia altcuiva a repository-ului; în plus, imediat după ce clonezi un repository, vei avea un reflog gol, pentru că încă nu s-a întâmplat nimic în repository-ul tău.
Dacă rulezi `git show HEAD@{2.months.ago}`, îți va arăta commit-ul potrivit doar dacă ai clonat proiectul acum cel puțin două luni. Dacă l-ai clonat mai recent de atât, vei vedea doar primul tău commit local.

> [!TIP] Gândește-te la reflog ca la versiunea Git a istoricului din shell
> Dacă vii din lumea UNIX sau Linux, te poți gândi la reflog ca la versiunea Git a istoricului din shell, ceea ce subliniază că ce e acolo contează doar pentru tine și pentru „sesiunea” ta și n-are nicio legătură cu altcineva care ar putea lucra pe aceeași mașină.

> [!NOTE] Acoladele în PowerShell
> În PowerShell, acoladele precum `{` și `}` sunt caractere speciale și trebuie scrise cu escape.
> Le poți scrie cu escape folosind un backtick \` sau poți pune referința la commit între ghilimele:
>
> ```console
> $ git show HEAD@{0}     # will NOT work
> $ git show HEAD@`{0`}   # OK
> $ git show "HEAD@{0}"   # OK
> ```

### Referințe prin strămoși {#ancestry-references}

Celălalt mod principal de a indica un commit e prin strămoșii lui.
Dacă pui un `^` (caret) la sfârșitul unei referințe, Git o interpretează ca părintele acelui commit.
Să zicem că te uiți la istoricul proiectului tău:

```console
$ git log --pretty=format:'%h %s' --graph
* 734713b Fix refs handling, add gc auto, update tests
*   d921970 Merge commit 'phedders/rdocs'
|\
| * 35cfb2b Some rdoc changes
* | 1c002dd Add some blame and merge stuff
|/
* 1c36188 Ignore *.gem
* 9b29157 Add open3_detach to gemspec file list
```

Atunci poți vedea commit-ul anterior scriind `HEAD^`, care înseamnă „părintele lui HEAD”:

```console
$ git show HEAD^
commit d921970aadf03b3cf0e71becdaab3147ba71cdef
Merge: 1c002dd... 35cfb2b...
Author: Scott Chacon <schacon@gmail.com>
Date:   Thu Dec 11 15:08:43 2008 -0800

    Merge commit 'phedders/rdocs'
```

> [!NOTE] Caret-ul în Windows
> În Windows, în `cmd.exe`, `^` e un caracter special și trebuie tratat altfel.
> Fie îl dublezi, fie pui referința la commit între ghilimele:
>
> ```console
> $ git show HEAD^     # will NOT work on Windows
> $ git show HEAD^^    # OK
> $ git show "HEAD^"   # OK
> ```

Poți pune și un număr după `^` ca să spui *care* părinte îl vrei; de exemplu, `d921970^2` înseamnă „al doilea părinte al lui d921970”.
Sintaxa asta e utilă doar pentru commit-urile de merge, care au mai mult de un părinte. *Primul* părinte al unui commit de merge vine din branch-ul pe care erai când ai făcut merge (de multe ori `master`), iar *al doilea* părinte al unui commit de merge vine din branch-ul la care s-a făcut merge (să zicem, `topic`):

```console
$ git show d921970^
commit 1c002dd4b536e7479fe34593e72e6c6c1819e53b
Author: Scott Chacon <schacon@gmail.com>
Date:   Thu Dec 11 14:58:32 2008 -0800

    Add some blame and merge stuff

$ git show d921970^2
commit 35cfb2b795a55793d7cc56a6cc2060b4bb732548
Author: Paul Hedderly <paul+git@mjr.org>
Date:   Wed Dec 10 22:22:03 2008 +0000

    Some rdoc changes
```

Cealaltă specificare principală prin strămoși e `~` (tilda).
Și ea se referă la primul părinte, deci `HEAD~` și `HEAD^` sunt echivalente.
Diferența devine evidentă când pui un număr.
`HEAD~2` înseamnă „primul părinte al primului părinte”, adică „bunicul”. Merge înapoi pe primii părinți de câte ori îi spui.
De exemplu, în istoricul de mai devreme, `HEAD~3` ar fi:

```console
$ git show HEAD~3
commit 1c3618887afb5fbcbea25b7c013f4e2114448b8d
Author: Tom Preston-Werner <tom@mojombo.com>
Date:   Fri Nov 7 13:47:59 2008 -0500

    Ignore *.gem
```

Asta se poate scrie și `HEAD~~~`, care e tot primul părinte al primului părinte al primului părinte:

```console
$ git show HEAD~~~
commit 1c3618887afb5fbcbea25b7c013f4e2114448b8d
Author: Tom Preston-Werner <tom@mojombo.com>
Date:   Fri Nov 7 13:47:59 2008 -0500

    Ignore *.gem
```

Poți și combina sintaxele astea. Poți obține al doilea părinte al referinței anterioare (presupunând că a fost un commit de merge) folosind `HEAD~3^2` și așa mai departe.

### Intervale de commit-uri {#commit-ranges}

Acum că poți indica commit-uri individuale, hai să vedem cum indici intervale de commit-uri.
Asta e foarte util ca să-ți gestionezi branch-urile. Dacă ai multe branch-uri, poți folosi intervalele ca să răspunzi la întrebări precum „Ce muncă e pe branch-ul ăsta și încă n-am adus-o prin merge în branch-ul meu principal?”

#### Două puncte {#double-dot}

Cel mai folosit mod de a indica un interval e sintaxa cu două puncte.
Practic, îi cere lui Git să găsească intervalul de commit-uri la care se poate ajunge dintr-un commit, dar la care nu se poate ajunge din altul.
De exemplu, să zicem că ai un istoric de commit-uri care arată ca în [Exemplu de istoric pentru selecția intervalelor](#double-dot-figure).

![Exemplu de istoric pentru selecția intervalelor](pictures/double-dot-figure.png "Figura 136. Exemplu de istoric pentru selecția intervalelor")

Să zicem că vrei să vezi ce e în branch-ul tău `experiment` și încă n-a ajuns prin merge în branch-ul tău `master`.
Îi poți cere lui Git să-ți arate un log doar cu acele commit-uri, cu `master..experiment`. Asta înseamnă „toate commit-urile la care se poate ajunge din `experiment` și la care nu se poate ajunge din `master`”.
Ca exemplele să fie scurte și clare, în locul ieșirii reale a log-ului sunt folosite literele obiectelor commit din diagramă, în ordinea în care ar apărea:

```console
$ git log master..experiment
D
C
```

Dacă, din contră, vrei să vezi opusul (toate commit-urile din `master` care nu sunt în `experiment`), poți inversa numele branch-urilor.
`experiment..master` îți arată tot ce e în `master` și nu se poate ajunge din `experiment`:

```console
$ git log experiment..master
F
E
```

Asta e util dacă vrei să ții branch-ul `experiment` la zi și să vezi dinainte la ce urmează să faci merge.
O altă utilizare frecventă a sintaxei e să vezi ce urmează să trimiți prin push la un remote:

```console
$ git log origin/master..HEAD
```

Comanda asta îți arată toate commit-urile din branch-ul curent care nu sunt în branch-ul `master` de pe remote-ul tău `origin`.
Dacă rulezi un `git push` și branch-ul curent urmărește `origin/master`, commit-urile listate de `git log origin/master..HEAD` sunt commit-urile care vor fi transferate pe server.
Poți să lași deoparte și una dintre părțile sintaxei, iar Git va presupune `HEAD`.
De exemplu, poți obține aceleași rezultate ca în exemplul anterior scriind `git log origin/master..`. Git pune `HEAD` dacă lipsește una dintre părți.

#### Mai multe puncte {#multiple-points}

Sintaxa cu două puncte e utilă ca prescurtare, dar poate vrei să indici mai mult de două branch-uri ca să-ți descrii revizia, de exemplu ca să vezi ce commit-uri sunt în oricare dintre mai multe branch-uri, dar nu sunt în branch-ul pe care ești acum.
Git îți permite asta dacă pui fie caracterul `^`, fie `--not` înaintea oricărei referințe din care nu vrei să vezi commit-urile la care se poate ajunge.
Așadar, următoarele trei comenzi sunt echivalente:

```console
$ git log refA..refB
$ git log ^refA refB
$ git log refB --not refA
```

E frumos, pentru că, cu sintaxa asta, poți pune mai mult de două referințe în interogare, ceea ce nu poți face cu sintaxa cu două puncte.
De exemplu, dacă vrei să vezi toate commit-urile la care se poate ajunge din `refA` sau din `refB`, dar nu din `refC`, poți folosi oricare dintre:

```console
$ git log refA refB ^refC
$ git log refA refB --not refC
```

Asta face un sistem foarte puternic de interogare a reviziilor, care ar trebui să te ajute să afli ce e în branch-urile tale.

#### Trei puncte {#triple-dot}

Ultima sintaxă importantă de selecție a intervalelor e sintaxa cu trei puncte, care indică toate commit-urile la care se poate ajunge din *oricare* dintre două referințe, dar nu din amândouă.
Uită-te din nou la istoricul de commit-uri din [Exemplu de istoric pentru selecția intervalelor](#double-dot-figure).
Dacă vrei să vezi ce e în `master` sau în `experiment`, dar nu și referințele comune, poți rula:

```console
$ git log master...experiment
F
E
D
C
```

Din nou, primești ieșirea obișnuită a lui `log`, dar îți arată informațiile doar pentru acele patru commit-uri, în ordinea tradițională după data commit-ului.

O opțiune folosită des cu comanda `log` în cazul ăsta e `--left-right`, care îți arată în ce parte a intervalului e fiecare commit.
Asta face ieșirea mai utilă:

```console
$ git log --left-right master...experiment
< F
< E
> D
> C
```

Cu uneltele astea, îi poți spune lui Git mult mai ușor ce commit sau ce commit-uri vrei să inspectezi.

## 7.2 Staging interactiv {#72-interactive-staging}

În secțiunea asta vei vedea câteva comenzi Git interactive care te pot ajuta să-ți construiești commit-urile astfel încât să conțină doar anumite combinații și părți din fișiere.
Uneltele astea sunt utile dacă modifici mult mai multe fișiere, apoi decizi că vrei ca schimbările să fie împărțite în mai multe commit-uri concentrate, în loc de un singur commit mare și dezordonat.
Așa poți să te asiguri că commit-urile tale sunt seturi de schimbări separate logic și că pot fi revizuite ușor de programatorii care lucrează cu tine.

Dacă rulezi `git add` cu opțiunea `-i` sau `--interactive`, Git intră într-un mod shell interactiv și afișează ceva de genul ăsta:

```console
$ git add -i
           staged     unstaged path
  1:    unchanged        +0/-1 TODO
  2:    unchanged        +1/-1 index.html
  3:    unchanged        +5/-1 lib/simplegit.rb

*** Commands ***
  1: [s]tatus     2: [u]pdate      3: [r]evert     4: [a]dd untracked
  5: [p]atch      6: [d]iff        7: [q]uit       8: [h]elp
What now>
```

Vezi că această comandă îți arată zona de staging cu totul altfel decât te-ai obișnuit probabil. Practic, aceleași informații pe care le primești cu `git status`, dar ceva mai concis și mai informativ.
Listează în stânga schimbările pe care le-ai pus în staging și în dreapta schimbările care nu sunt în staging.

După asta vine o secțiune „Commands” (comenzi), care îți permite să faci mai multe lucruri, cum ar fi să pui fișiere în staging și să le scoți din staging, să pui în staging părți din fișiere, să adaugi fișiere neurmărite și să afișezi diff-urile a ceea ce e în staging.

### Cum pui și cum scoți fișiere din staging {#staging-and-unstaging-files}

Dacă scrii `u` sau `2` (de la update, actualizare) la prompt-ul `What now>`, ești întrebat ce fișiere vrei să pui în staging:

```console
What now> u
           staged     unstaged path
  1:    unchanged        +0/-1 TODO
  2:    unchanged        +1/-1 index.html
  3:    unchanged        +5/-1 lib/simplegit.rb
Update>>
```

Ca să pui în staging fișierele `TODO` și `index.html`, poți scrie numerele lor:

```console
Update>> 1,2
           staged     unstaged path
* 1:    unchanged        +0/-1 TODO
* 2:    unchanged        +1/-1 index.html
  3:    unchanged        +5/-1 lib/simplegit.rb
Update>>
```

`*` de lângă fiecare fișier înseamnă că fișierul e selectat ca să fie pus în staging.
Dacă apeși Enter fără să scrii nimic la prompt-ul `Update>>`, Git ia tot ce e selectat și îl pune în staging pentru tine:

```console
Update>>
updated 2 paths

*** Commands ***
  1: [s]tatus     2: [u]pdate      3: [r]evert     4: [a]dd untracked
  5: [p]atch      6: [d]iff        7: [q]uit       8: [h]elp
What now> s
           staged     unstaged path
  1:        +0/-1      nothing TODO
  2:        +1/-1      nothing index.html
  3:    unchanged        +5/-1 lib/simplegit.rb
```

Acum vezi că fișierele `TODO` și `index.html` sunt în staging, iar fișierul `simplegit.rb` încă nu e.
Dacă vrei acum să scoți din staging fișierul `TODO`, folosești opțiunea `r` sau `3` (de la revert, a anula):

```console
*** Commands ***
  1: [s]tatus     2: [u]pdate      3: [r]evert     4: [a]dd untracked
  5: [p]atch      6: [d]iff        7: [q]uit       8: [h]elp
What now> r
           staged     unstaged path
  1:        +0/-1      nothing TODO
  2:        +1/-1      nothing index.html
  3:    unchanged        +5/-1 lib/simplegit.rb
Revert>> 1
           staged     unstaged path
* 1:        +0/-1      nothing TODO
  2:        +1/-1      nothing index.html
  3:    unchanged        +5/-1 lib/simplegit.rb
Revert>> [enter]
reverted one path
```

Dacă te uiți din nou la status-ul Git, vezi că ai scos din staging fișierul `TODO`:

```console
*** Commands ***
  1: [s]tatus     2: [u]pdate      3: [r]evert     4: [a]dd untracked
  5: [p]atch      6: [d]iff        7: [q]uit       8: [h]elp
What now> s
           staged     unstaged path
  1:    unchanged        +0/-1 TODO
  2:        +1/-1      nothing index.html
  3:    unchanged        +5/-1 lib/simplegit.rb
```

Ca să vezi diff-ul a ceea ce ai pus în staging, poți folosi comanda `d` sau `6` (de la diff).
Îți arată o listă cu fișierele din staging și le poți alege pe cele pentru care ai vrea să vezi diff-ul din staging.
E cam ca atunci când scrii `git diff --cached` în linia de comandă:

```console
*** Commands ***
  1: [s]tatus     2: [u]pdate      3: [r]evert     4: [a]dd untracked
  5: [p]atch      6: [d]iff        7: [q]uit       8: [h]elp
What now> d
           staged     unstaged path
  1:        +1/-1      nothing index.html
Review diff>> 1
diff --git a/index.html b/index.html
index 4d07108..4335f49 100644
--- a/index.html
+++ b/index.html
@@ -16,7 +16,7 @@ Date Finder

 <p id="out">...</p>

-<div id="footer">contact : support@github.com</div>
+<div id="footer">contact : email.support@github.com</div>

 <script type="text/javascript">
```

Cu aceste comenzi de bază, poți folosi modul interactiv de adăugare ca să te descurci ceva mai ușor cu zona de staging.

### Cum pui patch-uri în staging {#staging-patches}

Git poate să pună în staging și doar anumite *părți* din fișiere, fără restul.
De exemplu, dacă faci două schimbări în fișierul `simplegit.rb` și vrei să pui una dintre ele în staging, dar nu și pe cealaltă, în Git e foarte ușor.
La același prompt interactiv explicat în secțiunea anterioară, scrie `p` sau `5` (de la patch).
Git te va întreba ce fișiere ai vrea să pui parțial în staging; apoi, pentru fiecare secțiune a fișierelor alese, îți va afișa bucăți (hunks) din diff-ul fișierului și te va întreba, una câte una, dacă vrei să le pui în staging:

```console
diff --git a/lib/simplegit.rb b/lib/simplegit.rb
index dd5ecc4..57399e0 100644
--- a/lib/simplegit.rb
+++ b/lib/simplegit.rb
@@ -22,7 +22,7 @@ class SimpleGit
   end

   def log(treeish = 'master')
-    command("git log -n 25 #{treeish}")
+    command("git log -n 30 #{treeish}")
   end

   def blame(path)
Stage this hunk [y,n,a,d,/,j,J,g,e,?]?
```

În punctul ăsta ai o mulțime de opțiuni.
Dacă scrii `?`, vezi o listă cu ce poți face:

```console
Stage this hunk [y,n,a,d,/,j,J,g,e,?]? ?
y - stage this hunk
n - do not stage this hunk
a - stage this and all the remaining hunks in the file
d - do not stage this hunk nor any of the remaining hunks in the file
g - select a hunk to go to
/ - search for a hunk matching the given regex
j - leave this hunk undecided, see next undecided hunk
J - leave this hunk undecided, see next hunk
k - leave this hunk undecided, see previous undecided hunk
K - leave this hunk undecided, see previous hunk
s - split the current hunk into smaller hunks
e - manually edit the current hunk
? - print help
```

În general, vei scrie `y` sau `n` după cum vrei sau nu să pui în staging fiecare bucată, dar pot fi utile și punerea în staging a tuturor bucăților din anumite fișiere, sau amânarea deciziei pentru o bucată.
Dacă pui în staging o parte din fișier și lași altă parte în afara staging-ului, ieșirea lui status va arăta așa:

```console
What now> 1
           staged     unstaged path
  1:    unchanged        +0/-1 TODO
  2:        +1/-1      nothing index.html
  3:        +1/-1        +4/-0 lib/simplegit.rb
```

Status-ul fișierului `simplegit.rb` e interesant.
Îți arată că două-trei linii sunt în staging și două-trei nu sunt.
Ai pus parțial în staging fișierul ăsta.
Acum poți ieși din scriptul de adăugare interactivă și poți rula `git commit` ca să faci commit la fișierele puse parțial în staging.

Nici nu trebuie să fii în modul interactiv de adăugare ca să pui în staging părți din fișiere. Poți porni același script folosind `git add -p` sau `git add --patch` în linia de comandă.

Mai mult, poți folosi modul patch ca să faci reset parțial la fișiere cu comanda `git reset --patch`, ca să faci checkout la părți din fișiere cu comanda `git checkout --patch` și ca să pui în stash părți din fișiere cu comanda `git stash save --patch`.
Vom intra în mai multe detalii despre fiecare dintre ele când ajungem la utilizări mai avansate ale acestor comenzi.

## 7.3 Stash și curățenie {#73-stashing-and-cleaning}

De multe ori, când ai lucrat la o parte din proiect, lucrurile sunt în dezordine și vrei să schimbi branch-ul pentru puțin timp ca să lucrezi la altceva.
Problema e că nu vrei să faci commit la o muncă făcută pe jumătate doar ca să te poți întoarce mai târziu în punctul ăsta.
Răspunsul la problema asta e comanda `git stash`.

Stash-ul ia starea „murdară” a folderului de lucru (adică fișierele urmărite modificate și schimbările din staging) și o salvează pe o stivă de schimbări neterminate pe care le poți aplica din nou oricând (chiar și pe alt branch).

> [!NOTE] Trecerea la `git stash push`
> Din octombrie 2017, pe lista de email Git a avut loc o discuție amplă, în urma căreia comanda `git stash save` e scoasă treptat din uz în favoarea alternativei existente, `git stash push`.
> Motivul principal e că `git stash push` aduce opțiunea de a pune în stash doar anumite *pathspec-uri* (căi alese), lucru pe care `git stash save` nu-l suportă.
>
> `git stash save` nu va dispărea prea curând, așa că nu-ți face griji că va dispărea brusc.
> Dar poate vrei să începi să treci la alternativa `push`, pentru funcționalitatea nouă.

### Cum îți pui munca în stash {#stashing-your-work}

Ca să vezi cum merge stash-ul, intri în proiect și începi să lucrezi la două fișiere și poate pui una dintre schimbări în staging.
Dacă rulezi `git status`, vezi starea „murdară”:

```console
$ git status
Changes to be committed:
  (use "git reset HEAD <file>..." to unstage)

	modified:   index.html

Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git checkout -- <file>..." to discard changes in working directory)

	modified:   lib/simplegit.rb
```

Acum vrei să schimbi branch-ul, dar nu vrei încă să faci commit la ce ai lucrat, așa că pui schimbările în stash.
Ca să pui un stash nou pe stivă, rulează `git stash` sau `git stash push`:

```console
$ git stash
Saved working directory and index state \
  "WIP on master: 049d078 Create index file"
HEAD is now at 049d078 Create index file
(To restore them type "git stash apply")
```

Acum vezi că folderul de lucru e curat:

```console
$ git status
# On branch master
nothing to commit, working directory clean
```

În punctul ăsta poți schimba branch-ul și poți lucra în altă parte; schimbările tale sunt păstrate pe stivă.
Ca să vezi ce stash-uri ai păstrat, poți folosi `git stash list`:

```console
$ git stash list
stash@{0}: WIP on master: 049d078 Create index file
stash@{1}: WIP on master: c264051 Revert "Add file_size"
stash@{2}: WIP on master: 21d80a5 Add number to log
```

În cazul ăsta, două stash-uri fuseseră salvate mai devreme, așa că ai acces la trei munci diferite puse în stash.
Îl poți aplica din nou pe cel pe care tocmai l-ai pus în stash folosind comanda arătată în mesajul de ajutor al comenzii stash inițiale: `git stash apply`.
Dacă vrei să aplici unul dintre stash-urile mai vechi, îl poți indica după nume, așa: `git stash apply stash@{2}`.
Dacă nu indici un stash, Git presupune că e vorba de cel mai recent și încearcă să-l aplice:

```console
$ git stash apply
On branch master
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git checkout -- <file>..." to discard changes in working directory)

	modified:   index.html
	modified:   lib/simplegit.rb

no changes added to commit (use "git add" and/or "git commit -a")
```

Vezi că Git modifică din nou fișierele pe care le-ai readus la starea inițială când ai salvat stash-ul.
În cazul ăsta, aveai un folder de lucru curat când ai încercat să aplici stash-ul și ai încercat să-l aplici pe același branch de pe care l-ai salvat.
Nu e nevoie să ai un folder de lucru curat și nici să-l aplici pe același branch ca să aplici cu succes un stash.
Poți salva un stash pe un branch, să treci mai târziu pe alt branch și să încerci să aplici din nou schimbările.
Poți avea și fișiere modificate și fără commit în folderul de lucru când aplici un stash. Git îți dă conflicte de merge dacă ceva nu se mai aplică curat.

Schimbările din fișiere au fost aplicate din nou, dar fișierul pe care îl puseseși în staging n-a fost pus din nou în staging.
Ca să faci asta, trebuie să rulezi comanda `git stash apply` cu opțiunea `--index`, ca să-i spui comenzii să încerce să aplice din nou și schimbările din staging.
Dacă ai fi rulat asta, ai fi ajuns înapoi în poziția inițială:

```console
$ git stash apply --index
On branch master
Changes to be committed:
  (use "git reset HEAD <file>..." to unstage)

	modified:   index.html

Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git checkout -- <file>..." to discard changes in working directory)

	modified:   lib/simplegit.rb
```

Opțiunea `apply` doar încearcă să aplice munca pusă în stash. Ea rămâne în continuare pe stivă.
Ca s-o ștergi, poți rula `git stash drop` cu numele stash-ului de șters:

```console
$ git stash list
stash@{0}: WIP on master: 049d078 Create index file
stash@{1}: WIP on master: c264051 Revert "Add file_size"
stash@{2}: WIP on master: 21d80a5 Add number to log
$ git stash drop stash@{0}
Dropped stash@{0} (364e91f3f268f0900bc3ee613f9f733e82aaed43)
```

Poți rula și `git stash pop`, ca să aplici stash-ul și apoi să-l ștergi imediat de pe stivă.

### Stash creativ {#creative-stashing}

Există câteva variante de stash care pot fi și ele utile.
Prima opțiune, destul de populară, e opțiunea `--keep-index` a comenzii `git stash`.
Ea îi spune lui Git nu doar să includă tot conținutul din staging în stash-ul creat, ci și să-l lase în același timp în index.

```console
$ git status -s
M  index.html
 M lib/simplegit.rb

$ git stash --keep-index
Saved working directory and index state WIP on master: 1b65b17 added the index file
HEAD is now at 1b65b17 added the index file

$ git status -s
M  index.html
```

Un alt lucru frecvent pe care ai putea să vrei să-l faci cu stash-ul e să pui în stash și fișierele neurmărite, pe lângă cele urmărite.
Implicit, `git stash` pune în stash doar fișierele *urmărite* modificate și cele din staging.
Dacă dai `--include-untracked` sau `-u`, Git va include fișierele neurmărite în stash-ul creat.
Totuși, nici cu fișierele neurmărite incluse, stash-ul nu va conține fișierele *ignorate* explicit; ca să incluzi și fișierele ignorate, folosește `--all` (sau doar `-a`).

```console
$ git status -s
M  index.html
 M lib/simplegit.rb
?? new-file.txt

$ git stash -u
Saved working directory and index state WIP on master: 1b65b17 added the index file
HEAD is now at 1b65b17 added the index file

$ git status -s
$
```

În sfârșit, dacă dai opțiunea `--patch`, Git nu va pune în stash tot ce e modificat, ci te va întreba interactiv care dintre schimbări ai vrea să le pui în stash și pe care ai vrea să le păstrezi în folderul de lucru.

```console
$ git stash --patch
diff --git a/lib/simplegit.rb b/lib/simplegit.rb
index 66d332e..8bb5674 100644
--- a/lib/simplegit.rb
+++ b/lib/simplegit.rb
@@ -16,6 +16,10 @@ class SimpleGit
         return `#{git_cmd} 2>&1`.chomp
       end
     end
+
+    def show(treeish = 'master')
+      command("git show #{treeish}")
+    end

 end
 test
Stash this hunk [y,n,q,a,d,/,e,?]? y

Saved working directory and index state WIP on master: 1b65b17 added the index file
```

### Cum creezi un branch dintr-un stash {#creating-a-branch-from-a-stash}

Dacă pui ceva muncă în stash, o lași acolo o vreme și continui pe branch-ul de pe care ai pus-o în stash, s-ar putea să ai probleme când o aplici din nou.
Dacă aplicarea încearcă să modifice un fișier pe care l-ai modificat între timp, vei primi un conflict de merge și va trebui să încerci să-l rezolvi.
Dacă vrei o cale mai ușoară să testezi din nou schimbările din stash, poți rula `git stash branch <new branchname>`, care îți creează un branch nou cu numele ales, face checkout la commit-ul pe care erai când ai pus munca în stash, îți aplică din nou munca acolo, apoi șterge stash-ul dacă s-a aplicat cu succes:

```console
$ git stash branch testchanges
M	index.html
M	lib/simplegit.rb
Switched to a new branch 'testchanges'
On branch testchanges
Changes to be committed:
  (use "git reset HEAD <file>..." to unstage)

	modified:   index.html

Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git checkout -- <file>..." to discard changes in working directory)

	modified:   lib/simplegit.rb

Dropped refs/stash@{0} (29d385a81d163dfd45a452a2ce816487a6b8b014)
```

E o scurtătură drăguță ca să recuperezi ușor munca din stash și să lucrezi la ea pe un branch nou.

### Curățarea folderului de lucru {#cleaning-your-working-directory}

În sfârșit, s-ar putea să nu vrei să pui în stash o anumită muncă sau anumite fișiere din folderul de lucru, ci pur și simplu să scapi de ele; pentru asta e comanda `git clean`.

Câteva motive obișnuite pentru care ai curăța folderul de lucru ar fi să ștergi gunoaiele generate de merge-uri sau de unelte externe, sau să ștergi rezultatele build-ului ca să faci un build curat.

Ar fi bine să fii destul de atent cu comanda asta, pentru că e făcută să șteargă din folderul de lucru fișierele care nu sunt urmărite.
Dacă te răzgândești, de multe ori conținutul acelor fișiere nu mai poate fi recuperat.
O opțiune mai sigură e să rulezi `git stash --all`, ca să ștergi tot, dar să salvezi totul într-un stash.

Presupunând că chiar vrei să ștergi gunoaiele sau să cureți folderul de lucru, poți face asta cu `git clean`.
Ca să ștergi toate fișierele neurmărite din folderul de lucru, poți rula `git clean -f -d`, care șterge toate fișierele și, în plus, subfolderele care rămân goale din cauza asta.
`-f` înseamnă „force” (forțat), adică „chiar fă asta”, și e obligatoriu dacă variabila de configurare Git `clean.requireForce` nu e setată explicit pe false.

Dacă vrei vreodată să vezi ce ar face, poți rula comanda cu opțiunea `--dry-run` (sau `-n`), care înseamnă „fă o repetiție și spune-mi ce *ai fi* șters”.

```console
$ git clean -d -n
Would remove test.o
Would remove tmp/
```

Implicit, comanda `git clean` șterge doar fișierele neurmărite care nu sunt ignorate.
Orice fișier care se potrivește cu un tipar din `.gitignore` sau din alte fișiere de ignorare nu va fi șters.
Dacă vrei să ștergi și fișierele astea, de exemplu ca să ștergi toate fișierele `.o` generate de un build ca să poți face un build complet curat, poți adăuga un `-x` la comanda `clean`.

```console
$ git status -s
 M lib/simplegit.rb
?? build.TMP
?? tmp/

$ git clean -n -d
Would remove build.TMP
Would remove tmp/

$ git clean -n -d -x
Would remove build.TMP
Would remove test.o
Would remove tmp/
```

Dacă nu știi ce va face comanda `git clean`, rulează-o întâi mereu cu un `-n`, ca să verifici, înainte să schimbi `-n` în `-f` și s-o faci pe bune.
Celălalt mod în care poți fi atent la proces e s-o rulezi cu opțiunea `-i`, adică „interactive” (interactiv).

Asta va rula comanda `clean` într-un mod interactiv.

```console
$ git clean -x -i
Would remove the following items:
  build.TMP  test.o
*** Commands ***
    1: clean                2: filter by pattern    3: select by numbers    4: ask each             5: quit
    6: help
What now>
```

Așa poți trece prin fiecare fișier în parte sau poți da interactiv tipare pentru ștergere.

> [!NOTE]
> Există o situație ciudată în care s-ar putea să trebuiască să insiști și mai tare când îi ceri lui Git să-ți curețe folderul de lucru.
> Dacă se întâmplă să fii într-un folder de lucru în care ai copiat sau ai clonat alte repository-uri Git (poate ca submodule), nici măcar `git clean -fd` nu va accepta să șteargă acele foldere.
> În cazuri ca ăsta, trebuie să adaugi o a doua opțiune `-f`, pentru accent.

## 7.4 Cum îți semnezi munca {#74-signing-your-work}

Git e sigur din punct de vedere criptografic, dar nu e infailibil.
Dacă iei muncă de la alții de pe internet și vrei să verifici că commit-urile vin cu adevărat dintr-o sursă de încredere, Git are câteva moduri de a semna și de a verifica munca folosind GPG.

### Introducere în GPG {#gpg-introduction}

În primul rând, dacă vrei să semnezi ceva, trebuie să ai GPG configurat și cheia ta personală instalată.

```console
$ gpg --list-keys
/Users/schacon/.gnupg/pubring.gpg
---------------------------------
pub   2048R/0A46826A 2014-06-04
uid                  Scott Chacon (Git signing key) <schacon@gmail.com>
sub   2048R/874529A9 2014-06-04
```

Dacă nu ai o cheie instalată, poți genera una cu `gpg --gen-key`.

```console
$ gpg --gen-key
```

Odată ce ai o cheie privată cu care să semnezi, poți configura Git s-o folosească pentru semnături setând opțiunea de configurare `user.signingkey`.

```console
$ git config --global user.signingkey 0A46826A!
```

Acum Git va folosi implicit cheia ta ca să semneze tag-uri și commit-uri, dacă vrei.

### Semnarea tag-urilor {#signing-tags}

Dacă ai configurată o cheie privată GPG, acum o poți folosi ca să semnezi tag-uri noi.
Tot ce trebuie să faci e să folosești `-s` în loc de `-a`:

```console
$ git tag -s v1.5 -m 'my signed 1.5 tag'

You need a passphrase to unlock the secret key for
user: "Ben Straub <ben@straub.cc>"
2048-bit RSA key, ID 800430EB, created 2014-05-04
```

Dacă rulezi `git show` pe acel tag, vezi semnătura ta GPG atașată:

```console
$ git show v1.5
tag v1.5
Tagger: Ben Straub <ben@straub.cc>
Date:   Sat May 3 20:29:41 2014 -0700

my signed 1.5 tag
-----BEGIN PGP SIGNATURE-----
Version: GnuPG v1

iQEcBAABAgAGBQJTZbQlAAoJEF0+sviABDDrZbQH/09PfE51KPVPlanr6q1v4/Ut
LQxfojUWiLQdg2ESJItkcuweYg+kc3HCyFejeDIBw9dpXt00rY26p05qrpnG+85b
hM1/PswpPLuBSr+oCIDj5GMC2r2iEKsfv2fJbNW8iWAXVLoWZRF8B0MfqX/YTMbm
ecorc4iXzQu7tupRihslbNkfvfciMnSDeSvzCpWAHl7h8Wj6hhqePmLm9lAYqnKp
8S5B/1SSQuEAjRZgI4IexpZoeKGVDptPHxLLS38fozsyi0QyDyzEgJxcJQVMXxVi
RUysgqjcpT8+iQM1PblGfHR4XAhuOqN5Fx06PSaFZhqvWFezJ28/CLyX5q+oIVk=
=EFTF
-----END PGP SIGNATURE-----

commit ca82a6dff817ec66f44342007202690a93763949
Author: Scott Chacon <schacon@gee-mail.com>
Date:   Mon Mar 17 21:52:11 2008 -0700

    Change version number
```

### Verificarea tag-urilor {#verifying-tags}

Ca să verifici un tag semnat, folosești `git tag -v <tag-name>`.
Comanda asta folosește GPG ca să verifice semnătura.
Ca să meargă cum trebuie, ai nevoie de cheia publică a celui care a semnat în keyring-ul (inelul de chei al) tău:

```console
$ git tag -v v1.4.2.1
object 883653babd8ee7ea23e6a5c392bb739348b1eb61
type commit
tag v1.4.2.1
tagger Junio C Hamano <junkio@cox.net> 1158138501 -0700

GIT 1.4.2.1

Minor fixes since 1.4.2, including git-mv and git-http with alternates.
gpg: Signature made Wed Sep 13 02:08:25 2006 PDT using DSA key ID F3119B9A
gpg: Good signature from "Junio C Hamano <junkio@cox.net>"
gpg:                 aka "[jpeg image of size 1513]"
Primary key fingerprint: 3565 2A26 2040 E066 C9A7  4A7D C0C6 D9A4 F311 9B9A
```

Dacă nu ai cheia publică a celui care a semnat, primești în schimb ceva de genul ăsta:

```console
gpg: Signature made Wed Sep 13 02:08:25 2006 PDT using DSA key ID F3119B9A
gpg: Can't check signature: public key not found
error: could not verify the tag 'v1.4.2.1'
```

### Semnarea commit-urilor {#signing-commits}

În versiunile mai recente de Git (v1.7.9 și mai noi), poți semna acum și commit-uri individuale.
Dacă te interesează să semnezi direct commit-urile, nu doar tag-urile, tot ce trebuie să faci e să adaugi un `-S` la comanda `git commit`.

```console
$ git commit -a -S -m 'Signed commit'

You need a passphrase to unlock the secret key for
user: "Scott Chacon (Git signing key) <schacon@gmail.com>"
2048-bit RSA key, ID 0A46826A, created 2014-06-04

[master 5c3386c] Signed commit
 4 files changed, 4 insertions(+), 24 deletions(-)
 rewrite Rakefile (100%)
 create mode 100644 lib/git.rb
```

Ca să vezi și să verifici aceste semnături, există și o opțiune `--show-signature` pentru `git log`.

```console
$ git log --show-signature -1
commit 5c3386cf54bba0a33a32da706aa52bc0155503c2
gpg: Signature made Wed Jun  4 19:49:17 2014 PDT using RSA key ID 0A46826A
gpg: Good signature from "Scott Chacon (Git signing key) <schacon@gmail.com>"
Author: Scott Chacon <schacon@gmail.com>
Date:   Wed Jun 4 19:49:17 2014 -0700

    Signed commit
```

În plus, poți configura `git log` să verifice orice semnături găsește și să le listeze în ieșire cu formatul `%G?`.

```console
$ git log --pretty="format:%h %G? %aN  %s"

5c3386c G Scott Chacon  Signed commit
ca82a6d N Scott Chacon  Change the version number
085bb3b N Scott Chacon  Remove unnecessary test code
a11bef0 N Scott Chacon  Initial commit
```

Aici vedem că doar cel mai recent commit e semnat și valid, iar commit-urile anterioare nu sunt.

În Git 1.8.3 și mai noi, lui `git merge` și lui `git pull` li se poate spune, cu comanda `--verify-signatures`, să inspecteze și să refuze merge-ul unui commit care nu are o semnătură GPG de încredere.

Dacă folosești opțiunea asta când faci merge la un branch și branch-ul conține commit-uri care nu sunt semnate și valide, merge-ul nu va funcționa.

```console
$ git merge --verify-signatures non-verify
fatal: Commit ab06180 does not have a GPG signature.
```

Dacă merge-ul conține doar commit-uri semnate valid, comanda merge îți va arăta toate semnăturile pe care le-a verificat și apoi va continua cu merge-ul.

```console
$ git merge --verify-signatures signed-branch
Commit 13ad65e has a good GPG signature by Scott Chacon (Git signing key) <schacon@gmail.com>
Updating 5c3386c..13ad65e
Fast-forward
 README | 2 ++
 1 file changed, 2 insertions(+)
```

Poți folosi și opțiunea `-S` cu comanda `git merge` ca să semnezi chiar commit-ul de merge rezultat.
Exemplul următor verifică atât că fiecare commit din branch-ul la care se face merge e semnat, cât și semnează commit-ul de merge rezultat.

```console
$ git merge --verify-signatures -S  signed-branch
Commit 13ad65e has a good GPG signature by Scott Chacon (Git signing key) <schacon@gmail.com>

You need a passphrase to unlock the secret key for
user: "Scott Chacon (Git signing key) <schacon@gmail.com>"
2048-bit RSA key, ID 0A46826A, created 2014-06-04

Merge made by the 'recursive' strategy.
 README | 2 ++
 1 file changed, 2 insertions(+)
```

### Toată lumea trebuie să semneze {#everyone-must-sign}

E grozav să semnezi tag-uri și commit-uri, dar dacă decizi să folosești asta în fluxul tău de lucru obișnuit, va trebui să te asiguri că toată lumea din echipă înțelege cum se face.
Asta se poate obține dacă le ceri tuturor celor care lucrează cu repository-ul să ruleze `git config --local commit.gpgsign true`, ca toate commit-urile lor din repository să fie semnate automat, implicit.
Dacă n-o faci, vei ajunge să petreci mult timp ajutându-i pe oameni să-și dea seama cum să-și rescrie commit-urile cu versiuni semnate.
Asigură-te că înțelegi GPG și avantajele semnăturilor înainte să adopți asta ca parte din fluxul tău de lucru standard.

## 7.5 Căutarea {#75-searching}

Cam la orice mărime a codului, vei avea des nevoie să găsești unde e apelată sau definită o funcție, sau să afișezi istoricul unei metode.
Git îți dă câteva unelte utile ca să cauți rapid și ușor prin codul și commit-urile păstrate în baza lui de date.
Le vom lua pe câteva pe rând.

### Git Grep {#git-grep}

Git vine cu o comandă numită `grep`, care îți permite să cauți ușor un șir de caractere sau o expresie regulată în orice tree cu commit, în folderul de lucru sau chiar în index.
În exemplele următoare, vom căuta prin codul sursă al lui Git însuși.

Implicit, `git grep` caută prin fișierele din folderul de lucru.
Ca primă variantă, poți folosi oricare dintre opțiunile `-n` sau `--line-number` ca să afișezi numerele liniilor în care Git a găsit potriviri:

```console
$ git grep -n gmtime_r
compat/gmtime.c:3:#undef gmtime_r
compat/gmtime.c:8:      return git_gmtime_r(timep, &result);
compat/gmtime.c:11:struct tm *git_gmtime_r(const time_t *timep, struct tm *result)
compat/gmtime.c:16:     ret = gmtime_r(timep, result);
compat/mingw.c:826:struct tm *gmtime_r(const time_t *timep, struct tm *result)
compat/mingw.h:206:struct tm *gmtime_r(const time_t *timep, struct tm *result);
date.c:482:             if (gmtime_r(&now, &now_tm))
date.c:545:             if (gmtime_r(&time, tm)) {
date.c:758:             /* gmtime_r() in match_digit() may have clobbered it */
git-compat-util.h:1138:struct tm *git_gmtime_r(const time_t *, struct tm *);
git-compat-util.h:1140:#define gmtime_r git_gmtime_r
```

Pe lângă căutarea de bază arătată mai sus, `git grep` suportă o mulțime de alte opțiuni interesante.

De exemplu, în loc să afișeze toate potrivirile, îi poți cere lui `git grep` să rezume ieșirea și să-ți arate doar ce fișiere conțin șirul căutat și câte potriviri sunt în fiecare fișier, cu opțiunea `-c` sau `--count`:

```console
$ git grep --count gmtime_r
compat/gmtime.c:4
compat/mingw.c:1
compat/mingw.h:1
date.c:3
git-compat-util.h:2
```

Dacă te interesează *contextul* unui șir căutat, poți afișa metoda sau funcția care conține fiecare șir găsit, cu oricare dintre opțiunile `-p` sau `--show-function`:

```console
$ git grep -p gmtime_r *.c
date.c=static int match_multi_number(timestamp_t num, char c, const char *date,
date.c:         if (gmtime_r(&now, &now_tm))
date.c=static int match_digit(const char *date, struct tm *tm, int *offset, int *tm_gmt)
date.c:         if (gmtime_r(&time, tm)) {
date.c=int parse_date_basic(const char *date, timestamp_t *timestamp, int *offset)
date.c:         /* gmtime_r() in match_digit() may have clobbered it */
```

După cum vezi, rutina `gmtime_r` e apelată atât din funcția `match_multi_number`, cât și din funcția `match_digit` din fișierul `date.c` (a treia potrivire afișată e doar șirul care apare într-un comentariu).

Poți căuta și combinații complexe de șiruri cu opțiunea `--and`, care cere ca mai multe potriviri să apară pe aceeași linie de text.
De exemplu, hai să căutăm orice linii care definesc o constantă al cărei nume conține *oricare* dintre subșirurile „LINK” sau „BUF\_MAX”, anume într-o versiune mai veche a codului Git, reprezentată de tag-ul `v1.8.0` (vom adăuga și opțiunile `--break` și `--heading`, care ajută la împărțirea ieșirii într-un format mai ușor de citit):

```console
$ git grep --break --heading \
    -n -e '#define' --and \( -e LINK -e BUF_MAX \) v1.8.0
v1.8.0:builtin/index-pack.c
62:#define FLAG_LINK (1u<<20)

v1.8.0:cache.h
73:#define S_IFGITLINK  0160000
74:#define S_ISGITLINK(m)       (((m) & S_IFMT) == S_IFGITLINK)

v1.8.0:environment.c
54:#define OBJECT_CREATION_MODE OBJECT_CREATION_USES_HARDLINKS

v1.8.0:strbuf.c
326:#define STRBUF_MAXLINK (2*PATH_MAX)

v1.8.0:symlinks.c
53:#define FL_SYMLINK  (1 << 2)

v1.8.0:zlib.c
30:/* #define ZLIB_BUF_MAX ((uInt)-1) */
31:#define ZLIB_BUF_MAX ((uInt) 1024 * 1024 * 1024) /* 1GB */
```

Comanda `git grep` are câteva avantaje față de comenzile obișnuite de căutare, ca `grep` și `ack`.
Primul e că e foarte rapidă, al doilea e că poți căuta prin orice tree din Git, nu doar prin folderul de lucru.
Cum am văzut în exemplul de mai sus, am căutat termeni într-o versiune mai veche a codului sursă Git, nu în versiunea la care se făcuse checkout atunci.

### Căutarea în log-ul Git {#git-log-searching}

Poate că nu cauți *unde* există un termen, ci *când* a existat sau a fost introdus.
Comanda `git log` are o serie de unelte puternice ca să găsești anumite commit-uri după conținutul mesajelor lor sau chiar după conținutul diff-ului pe care îl introduc.

Dacă, de exemplu, vrem să aflăm când a fost introdusă la început constanta `ZLIB_BUF_MAX`, putem folosi opțiunea `-S` (numită în mod colocvial opțiunea „pickaxe”, târnăcopul, a lui Git), ca să-i spunem lui Git să ne arate doar acele commit-uri care au schimbat numărul de apariții ale acelui șir.

```console
$ git log -S ZLIB_BUF_MAX --oneline
e01503b zlib: allow feeding more than 4GB in one go
ef49a7a zlib: zlib can only process 4GB at a time
```

Dacă ne uităm la diff-ul acelor commit-uri, vedem că în `ef49a7a` constanta a fost introdusă, iar în `e01503b` a fost modificată.

Dacă trebuie să fii mai precis, poți da o expresie regulată de căutat cu opțiunea `-G`.

#### Căutarea istoricului unei linii {#line-log-search}

O altă căutare în log, destul de avansată și nebunește de utilă, e căutarea în istoricul liniilor.
Rulează pur și simplu `git log` cu opțiunea `-L` și îți va arăta istoricul unei funcții sau al unei linii de cod din proiect.

De exemplu, dacă am vrea să vedem fiecare schimbare făcută funcției `git_deflate_bound` din fișierul `zlib.c`, am putea rula `git log -L :git_deflate_bound:zlib.c`.
Asta va încerca să afle care sunt limitele acelei funcții, apoi va căuta prin istoric și ne va arăta fiecare schimbare făcută funcției, ca o serie de patch-uri, până înapoi la momentul în care a fost creată funcția.

```console
$ git log -L :git_deflate_bound:zlib.c
commit ef49a7a0126d64359c974b4b3b71d7ad42ee3bca
Author: Junio C Hamano <gitster@pobox.com>
Date:   Fri Jun 10 11:52:15 2011 -0700

    zlib: zlib can only process 4GB at a time

diff --git a/zlib.c b/zlib.c
--- a/zlib.c
+++ b/zlib.c
@@ -85,5 +130,5 @@
-unsigned long git_deflate_bound(z_streamp strm, unsigned long size)
+unsigned long git_deflate_bound(git_zstream *strm, unsigned long size)
 {
-       return deflateBound(strm, size);
+       return deflateBound(&strm->z, size);
 }


commit 225a6f1068f71723a910e8565db4e252b3ca21fa
Author: Junio C Hamano <gitster@pobox.com>
Date:   Fri Jun 10 11:18:17 2011 -0700

    zlib: wrap deflateBound() too

diff --git a/zlib.c b/zlib.c
--- a/zlib.c
+++ b/zlib.c
@@ -81,0 +85,5 @@
+unsigned long git_deflate_bound(z_streamp strm, unsigned long size)
+{
+       return deflateBound(strm, size);
+}
+
```

Dacă Git nu-și poate da seama cum să găsească o funcție sau o metodă în limbajul tău de programare, îi poți da și o expresie regulată (sau *regex*).
De exemplu, asta ar fi făcut același lucru ca exemplul de mai sus: `git log -L '/unsigned long git_deflate_bound/',/^}/:zlib.c`.
I-ai putea da și un interval de linii sau un singur număr de linie și vei primi același tip de ieșire.

## 7.6 Rescrierea istoricului {#76-rewriting-history}

De multe ori, când lucrezi cu Git, s-ar putea să vrei să-ți revizuiești istoricul local de commit-uri.
Unul dintre lucrurile grozave la Git e că îți permite să iei decizii în ultimul moment posibil.
Poți decide ce fișiere intră în ce commit-uri chiar înainte să faci commit, cu zona de staging, poți decide cu `git stash` că de fapt nu voiai încă să lucrezi la ceva și poți rescrie commit-uri care s-au întâmplat deja, ca să pară că s-au întâmplat altfel.
Asta poate însemna să schimbi ordinea commit-urilor, să schimbi mesaje sau să modifici fișiere dintr-un commit, să comprimi (squash) mai multe commit-uri într-unul sau să spargi un commit în mai multe, ori să ștergi complet commit-uri, totul înainte să-ți împarți munca cu alții.

În secțiunea asta vei vedea cum faci aceste lucruri, ca istoricul tău de commit-uri să arate cum vrei tu înainte să-l împarți cu alții.

> [!NOTE] Nu da push la muncă până nu ești mulțumit de ea
> Una dintre regulile de căpătâi ale lui Git e că, din moment ce atâta muncă e locală, în clona ta, ai o mare libertate să-ți rescrii istoricul *local*.
> Totuși, odată ce ai dat push, e cu totul altă poveste și ar trebui să consideri munca trimisă prin push ca finală, dacă nu ai un motiv bun s-o schimbi.
> Pe scurt, ar trebui să eviți să dai push la muncă până nu ești mulțumit de ea și gata s-o împarți cu restul lumii.

### Cum schimbi ultimul commit {#changing-the-last-commit}

Schimbarea celui mai recent commit e probabil rescrierea de istoric pe care o vei face cel mai des.
De multe ori vei vrea să faci două lucruri de bază cu ultimul commit: fie doar să schimbi mesajul commit-ului, fie să schimbi conținutul propriu-zis al commit-ului, adăugând, ștergând și modificând fișiere.

Dacă vrei doar să modifici mesajul ultimului commit, e ușor:

```console
$ git commit --amend
```

Comanda de mai sus încarcă mesajul commit-ului anterior într-o sesiune de editor, unde poți face schimbări în mesaj, le poți salva și poți ieși.
Când salvezi și închizi editorul, se scrie un commit nou care conține mesajul actualizat și devine noul tău ultim commit.

Dacă, pe de altă parte, vrei să schimbi *conținutul* propriu-zis al ultimului commit, procesul merge practic la fel. Întâi faci schimbările pe care crezi că le-ai uitat, le pui în staging, iar `git commit --amend` care urmează *înlocuiește* ultimul commit cu noul tău commit, îmbunătățit.

Trebuie să fii atent cu tehnica asta, pentru că amend-ul schimbă SHA-1-ul commit-ului.
E ca un rebase foarte mic. Nu face amend la ultimul commit dacă i-ai dat deja push.

> [!TIP] Un commit cu amend poate (sau nu) să aibă nevoie de un mesaj modificat
> Când faci amend la un commit, ai ocazia să schimbi atât mesajul commit-ului, cât și conținutul lui.
> Dacă modifici substanțial conținutul commit-ului, aproape sigur ar trebui să actualizezi și mesajul commit-ului, ca să reflecte conținutul modificat.
>
> Pe de altă parte, dacă modificările sunt destul de banale (repari o greșeală de tipar prostească sau adaugi un fișier pe care ai uitat să-l pui în staging), încât mesajul anterior e perfect bun, poți pur și simplu să faci schimbările, să le pui în staging și să eviți complet sesiunea inutilă de editor cu:
>
> ```console
> $ git commit --amend --no-edit
> ```

### Cum schimbi mesajele mai multor commit-uri {#changing-multiple-commit-messages}

Ca să modifici un commit care e mai în urmă în istoric, trebuie să treci la unelte mai complexe.
Git nu are o unealtă de modificat istoricul, dar poți folosi unealta de rebase ca să faci rebase la o serie de commit-uri pe HEAD-ul pe care se bazau inițial, în loc să le muți pe altul.
Cu unealta de rebase interactiv, poți apoi să te oprești după fiecare commit pe care vrei să-l modifici și să schimbi mesajul, să adaugi fișiere sau să faci ce vrei.
Poți rula rebase interactiv adăugând opțiunea `-i` la `git rebase`.
Trebuie să spui cât de departe în urmă vrei să rescrii commit-uri, spunându-i comenzii pe ce commit să facă rebase.

De exemplu, dacă vrei să schimbi mesajele ultimelor trei commit-uri, sau oricare dintre mesajele din grupul ăsta, îi dai ca argument lui `git rebase -i` părintele ultimului commit pe care vrei să-l editezi, adică `HEAD~2^` sau `HEAD~3`.
Poate fi mai ușor să ții minte `~3`, pentru că încerci să editezi ultimele trei commit-uri, dar ține minte că de fapt indici commit-ul de acum patru commit-uri, părintele ultimului commit pe care vrei să-l editezi:

```console
$ git rebase -i HEAD~3
```

Ține minte din nou că asta e o comandă de rebase. Fiecare commit din intervalul `HEAD~3..HEAD` cu mesaj schimbat *și toți descendenții lui* vor fi rescriși.
Nu include niciun commit căruia i-ai dat deja push pe un server central. Dacă faci asta, îi vei încurca pe ceilalți programatori, dându-le o versiune alternativă a aceleiași schimbări.

Când rulezi comanda asta, primești în editorul de text o listă de commit-uri care arată cam așa:

```console
pick f7f3f6d Change my name a bit
pick 310154e Update README formatting and add blame
pick a5f4a0d Add cat-file

# Rebase 710f0f8..a5f4a0d onto 710f0f8
#
# Commands:
# p, pick <commit> = use commit
# r, reword <commit> = use commit, but edit the commit message
# e, edit <commit> = use commit, but stop for amending
# s, squash <commit> = use commit, but meld into previous commit
# f, fixup <commit> = like "squash", but discard this commit's log message
# x, exec <command> = run command (the rest of the line) using shell
# b, break = stop here (continue rebase later with 'git rebase --continue')
# d, drop <commit> = remove commit
# l, label <label> = label current HEAD with a name
# t, reset <label> = reset HEAD to a label
# m, merge [-C <commit> | -c <commit>] <label> [# <oneline>]
# .       create a merge commit using the original merge commit's
# .       message (or the oneline, if no original merge commit was
# .       specified). Use -c <commit> to reword the commit message.
#
# These lines can be re-ordered; they are executed from top to bottom.
#
# If you remove a line here THAT COMMIT WILL BE LOST.
#
# However, if you remove everything, the rebase will be aborted.
#
# Note that empty commits are commented out
```

E important de observat că aceste commit-uri sunt listate în ordinea inversă față de cum le vezi de obicei cu comanda `log`.
Dacă rulezi un `log`, vezi ceva de genul ăsta:

```console
$ git log --pretty=format:"%h %s" HEAD~3..HEAD
a5f4a0d Add cat-file
310154e Update README formatting and add blame
f7f3f6d Change my name a bit
```

Observă ordinea inversă.
Rebase-ul interactiv îți dă un script pe care urmează să-l ruleze.
Va porni de la commit-ul pe care îl indici în linia de comandă (`HEAD~3`) și va relua schimbările introduse de fiecare dintre aceste commit-uri, de sus în jos.
Îl listează sus pe cel mai vechi, nu pe cel mai nou, pentru că e primul pe care îl va relua.

Trebuie să editezi scriptul astfel încât să se oprească la commit-ul pe care vrei să-l editezi.
Ca să faci asta, schimbă cuvântul „pick” în cuvântul „edit” pentru fiecare dintre commit-urile după care vrei să se oprească scriptul.
De exemplu, ca să modifici doar mesajul celui de-al treilea commit, schimbi fișierul ca să arate așa:

```console
edit f7f3f6d Change my name a bit
pick 310154e Update README formatting and add blame
pick a5f4a0d Add cat-file
```

Când salvezi și ieși din editor, Git te duce înapoi la ultimul commit din listă și te lasă în linia de comandă cu mesajul următor:

```console
$ git rebase -i HEAD~3
Stopped at f7f3f6d... Change my name a bit
You can amend the commit now, with

       git commit --amend

Once you're satisfied with your changes, run

       git rebase --continue
```

Instrucțiunile astea îți spun exact ce să faci.
Scrie:

```console
$ git commit --amend
```

Schimbă mesajul commit-ului și ieși din editor.
Apoi rulează:

```console
$ git rebase --continue
```

Comanda asta va aplica automat celelalte două commit-uri și gata, ai terminat.
Dacă schimbi `pick` în `edit` pe mai multe linii, poți repeta pașii ăștia pentru fiecare commit pe care îl schimbi în `edit`.
De fiecare dată, Git se va opri, te va lăsa să faci amend la commit și va continua când termini.

### Cum schimbi ordinea commit-urilor {#reordering-commits}

Poți folosi rebase-ul interactiv și ca să schimbi ordinea commit-urilor sau să le ștergi complet.
Dacă vrei să ștergi commit-ul „Add cat-file” și să schimbi ordinea în care sunt introduse celelalte două commit-uri, poți schimba scriptul de rebase din asta:

```console
pick f7f3f6d Change my name a bit
pick 310154e Update README formatting and add blame
pick a5f4a0d Add cat-file
```

în asta:

```console
pick 310154e Update README formatting and add blame
pick f7f3f6d Change my name a bit
```

Când salvezi și ieși din editor, Git îți duce branch-ul înapoi la părintele acestor commit-uri, aplică `310154e`, apoi `f7f3f6d`, apoi se oprește.
Practic, schimbi ordinea acelor commit-uri și ștergi complet commit-ul „Add cat-file”.

### Cum comprimi commit-uri (squash) {#squashing-commits}

Cu unealta de rebase interactiv poți lua și o serie de commit-uri și le poți comprima (squash) într-un singur commit.
Scriptul pune instrucțiuni utile în mesajul de rebase:

```console
#
# Commands:
# p, pick <commit> = use commit
# r, reword <commit> = use commit, but edit the commit message
# e, edit <commit> = use commit, but stop for amending
# s, squash <commit> = use commit, but meld into previous commit
# f, fixup <commit> = like "squash", but discard this commit's log message
# x, exec <command> = run command (the rest of the line) using shell
# b, break = stop here (continue rebase later with 'git rebase --continue')
# d, drop <commit> = remove commit
# l, label <label> = label current HEAD with a name
# t, reset <label> = reset HEAD to a label
# m, merge [-C <commit> | -c <commit>] <label> [# <oneline>]
# .       create a merge commit using the original merge commit's
# .       message (or the oneline, if no original merge commit was
# .       specified). Use -c <commit> to reword the commit message.
#
# These lines can be re-ordered; they are executed from top to bottom.
#
# If you remove a line here THAT COMMIT WILL BE LOST.
#
# However, if you remove everything, the rebase will be aborted.
#
# Note that empty commits are commented out
```

Dacă, în loc de „pick” sau „edit”, scrii „squash”, Git aplică atât schimbarea respectivă, cât și schimbarea de imediat dinaintea ei și te pune să combini mesajele commit-urilor.
Deci, dacă vrei să faci un singur commit din aceste trei commit-uri, faci scriptul să arate așa:

```console
pick f7f3f6d Change my name a bit
squash 310154e Update README formatting and add blame
squash a5f4a0d Add cat-file
```

Când salvezi și ieși din editor, Git aplică toate cele trei schimbări și apoi te pune înapoi în editor ca să combini cele trei mesaje de commit:

```console
# This is a combination of 3 commits.
# The first commit's message is:
Change my name a bit

# This is the 2nd commit message:

Update README formatting and add blame

# This is the 3rd commit message:

Add cat-file
```

Când salvezi asta, ai un singur commit care introduce schimbările din toate cele trei commit-uri anterioare.

### Cum spargi un commit {#splitting-a-commit}

Ca să spargi un commit, anulezi un commit și apoi pui parțial în staging și faci commit de atâtea ori câte commit-uri vrei să ai la final.
De exemplu, să zicem că vrei să spargi commit-ul din mijloc dintre cele trei commit-uri.
În loc de „Update README formatting and add blame”, vrei să-l spargi în două commit-uri: „Update README formatting” pentru primul și „Add blame” pentru al doilea.
Poți face asta în scriptul `rebase -i`, schimbând în „edit” instrucțiunea de la commit-ul pe care vrei să-l spargi:

```console
pick f7f3f6d Change my name a bit
edit 310154e Update README formatting and add blame
pick a5f4a0d Add cat-file
```

Apoi, când scriptul te lasă în linia de comandă, faci reset la acel commit, iei schimbările care au fost resetate și creezi din ele mai multe commit-uri.
Când salvezi și ieși din editor, Git se întoarce la părintele primului commit din listă, aplică primul commit (`f7f3f6d`), aplică al doilea (`310154e`) și te lasă în consolă.
Acolo poți face un reset mixt al acelui commit cu `git reset HEAD^`, care practic anulează commit-ul și lasă fișierele modificate în afara staging-ului.
Acum poți pune fișiere în staging și le poți face commit până ai mai multe commit-uri, iar când termini rulezi `git rebase --continue`:

```console
$ git reset HEAD^
$ git add README
$ git commit -m 'Update README formatting'
$ git add lib/simplegit.rb
$ git commit -m 'Add blame'
$ git rebase --continue
```

Git aplică ultimul commit din script (`a5f4a0d`), iar istoricul tău arată așa:

```console
$ git log -4 --pretty=format:"%h %s"
1c002dd Add cat-file
9b29157 Add blame
35cfb2b Update README formatting
f7f3f6d Change my name a bit
```

Asta schimbă SHA-1-urile celor mai recente trei commit-uri din listă, așa că asigură-te că în lista aceea nu apare niciun commit schimbat căruia i-ai dat deja push într-un repository comun.
Observă că ultimul commit din listă (`f7f3f6d`) e neschimbat.
Deși commit-ul ăsta apare în script, pentru că a fost marcat cu „pick” și a fost aplicat înaintea oricăror schimbări din rebase, Git lasă commit-ul nemodificat.

### Cum ștergi un commit {#deleting-a-commit}

Dacă vrei să scapi de un commit, îl poți șterge folosind scriptul `rebase -i`.
În lista de commit-uri, pune cuvântul „drop” înaintea commit-ului pe care vrei să-l ștergi (sau pur și simplu șterge linia respectivă din scriptul de rebase):

```console
pick 461cb2a This commit is OK
drop 5aecc10 This commit is broken
```

Din cauza felului în care Git construiește obiectele commit, ștergerea sau modificarea unui commit duce la rescrierea tuturor commit-urilor care urmează după el.
Cu cât mergi mai departe în urmă în istoricul repo-ului, cu atât mai multe commit-uri vor trebui recreate.
Asta poate provoca multe conflicte de merge dacă ai multe commit-uri mai târziu în secvență care depind de cel pe care tocmai l-ai șters.

Dacă ajungi la jumătatea unui astfel de rebase și decizi că nu e o idee bună, te poți opri oricând.
Scrie `git rebase --abort`, iar repo-ul tău va fi readus la starea în care era înainte să începi rebase-ul.

Dacă termini un rebase și decizi că nu e ce voiai, poți folosi `git reflog` ca să recuperezi o versiune anterioară a branch-ului.
Vezi [Recuperarea datelor](git-internals.md#data-recovery) pentru mai multe informații despre comanda `reflog`.

> [!NOTE]
> Drew DeVault a făcut un ghid practic, cu exerciții, ca să înveți cum să folosești `git rebase`.
> Îl găsești la: <https://git-rebase.io/>

### Opțiunea nucleară: filter-branch {#the-nuclear-option-filter-branch}

Mai există o opțiune de rescriere a istoricului pe care o poți folosi dacă trebuie să rescrii un număr mai mare de commit-uri într-un mod care se poate scripta, de exemplu să-ți schimbi adresa de email peste tot sau să ștergi un fișier din fiecare commit.
Comanda e `filter-branch` și poate rescrie bucăți uriașe din istoric, așa că probabil n-ar trebui s-o folosești decât dacă proiectul tău nu e încă public și alți oameni nu și-au bazat munca pe commit-urile pe care urmează să le rescrii.
Totuși, poate fi foarte utilă.
Vei învăța câteva dintre utilizările obișnuite, ca să-ți faci o idee despre lucrurile de care e în stare.

> [!CAUTION]
> `git filter-branch` are multe capcane și nu mai e modul recomandat de a rescrie istoricul.
> În schimb, ia în calcul `git-filter-repo`, un script Python care face o treabă mai bună în majoritatea situațiilor în care în mod normal ai apela la `filter-branch`.
> Documentația și codul sursă se găsesc la <https://github.com/newren/git-filter-repo>.

#### Cum ștergi un fișier din fiecare commit {#removing-a-file-from-every-commit}

Asta se întâmplă destul de des.
Cineva face din greșeală commit la un fișier binar uriaș cu un `git add .` dat fără să se gândească, iar tu vrei să-l ștergi de peste tot.
Poate că ai făcut din greșeală commit la un fișier care conținea o parolă și vrei să faci proiectul open source.
`filter-branch` e probabil unealta pe care vrei s-o folosești ca să-ți cureți tot istoricul.
Ca să ștergi un fișier numit `passwords.txt` din tot istoricul, poți folosi opțiunea `--tree-filter` a lui `filter-branch`:

```console
$ git filter-branch --tree-filter 'rm -f passwords.txt' HEAD
Rewrite 6b9b3cf04e7c5686a9cb838c3f36a8cb6a0fc2bd (21/21)
Ref 'refs/heads/master' was rewritten
```

Opțiunea `--tree-filter` rulează comanda dată după fiecare checkout al proiectului și apoi face din nou commit la rezultate.
În cazul ăsta, ștergi un fișier numit `passwords.txt` din fiecare snapshot, fie că există, fie că nu.
Dacă vrei să ștergi toate fișierele de backup ale editorului cărora le-ai făcut commit din greșeală, poți rula ceva de genul `git filter-branch --tree-filter 'rm -f *~' HEAD`.

Vei putea urmări cum Git rescrie tree-uri și commit-uri și apoi, la final, mută pointerul branch-ului.
În general, e o idee bună să faci asta pe un branch de test și apoi să faci hard reset la branch-ul `master` după ce ai stabilit că rezultatul e chiar ce vrei.
Ca să rulezi `filter-branch` pe toate branch-urile, poți da comenzii `--all`.

#### Cum faci dintr-un subfolder noua rădăcină {#making-a-subdirectory-the-new-root}

Să zicem că ai făcut un import dintr-un alt sistem de control al surselor și ai subfoldere care n-au niciun sens (`trunk`, `tags` și așa mai departe).
Dacă vrei ca subfolderul `trunk` să devină noua rădăcină a proiectului în fiecare commit, `filter-branch` te poate ajuta și cu asta:

```console
$ git filter-branch --subdirectory-filter trunk HEAD
Rewrite 856f0bf61e41a27326cdae8f09fe708d679f596f (12/12)
Ref 'refs/heads/master' was rewritten
```

Acum noua rădăcină a proiectului e ce era de fiecare dată în subfolderul `trunk`.
Git va șterge automat și commit-urile care nu au afectat subfolderul.

#### Cum schimbi adresele de email peste tot {#changing-email-addresses-globally}

Un alt caz obișnuit e că ai uitat să rulezi `git config` ca să-ți setezi numele și adresa de email înainte să începi să lucrezi, sau poate vrei să faci open source un proiect de la serviciu și să schimbi toate adresele de email de serviciu în adresa ta personală.
În orice caz, poți schimba adresele de email din mai multe commit-uri dintr-o dată tot cu `filter-branch`.
Trebuie să ai grijă să schimbi doar adresele de email care sunt ale tale, așa că folosești `--commit-filter`:

```console
$ git filter-branch --commit-filter '
        if [ "$GIT_AUTHOR_EMAIL" = "schacon@localhost" ];
        then
                GIT_AUTHOR_NAME="Scott Chacon";
                GIT_AUTHOR_EMAIL="schacon@example.com";
                git commit-tree "$@";
        else
                git commit-tree "$@";
        fi' HEAD
```

Asta trece prin fiecare commit și îl rescrie ca să aibă noua ta adresă.
Pentru că fiecare commit conține valorile SHA-1 ale părinților lui, comanda asta schimbă SHA-1-ul fiecărui commit din istoric, nu doar al celor care au adresa de email potrivită.

## 7.7 Reset pe înțelesul tuturor {#77-reset-demystified}

Înainte să trecem la unelte mai specializate, hai să vorbim despre comenzile Git `reset` și `checkout`.
Comenzile astea sunt două dintre cele mai confuze părți din Git când le întâlnești prima dată.
Fac atât de multe lucruri, încât pare fără speranță să le înțelegi cu adevărat și să le folosești cum trebuie.
Pentru asta, îți recomandăm o metaforă simplă.

### Cele trei tree-uri {#the-three-trees}

Un mod mai ușor de a te gândi la `reset` și `checkout` e să-ți imaginezi Git ca pe un manager de conținut pentru trei tree-uri diferite.
Prin „tree” înțelegem aici de fapt „colecție de fișiere”, nu neapărat structura de date.
Există câteva cazuri în care indexul nu se comportă exact ca un tree, dar pentru ce ne trebuie nouă e mai ușor deocamdată să ne gândim așa.

Ca sistem, Git gestionează și manipulează trei tree-uri în funcționarea lui normală:

| Tree | Rol |
| --- | --- |
| HEAD | Snapshot-ul ultimului commit, următorul părinte |
| Index | Snapshot-ul propus pentru următorul commit |
| Folderul de lucru | Cutia cu nisip (sandbox) |

#### HEAD-ul {#the-head}

HEAD e pointerul către referința branch-ului curent, care la rândul ei e un pointer către ultimul commit făcut pe acel branch.
Asta înseamnă că HEAD va fi părintele următorului commit creat.
În general, cel mai simplu e să te gândești la HEAD ca la snapshot-ul **ultimului tău commit de pe acel branch**.

De fapt, e destul de ușor să vezi cum arată acel snapshot.
Iată un exemplu în care obții lista propriu-zisă a folderului și checksum-urile SHA-1 pentru fiecare fișier din snapshot-ul HEAD:

```console
$ git cat-file -p HEAD
tree cfda3bf379e4f8dba8717dee55aab78aef7f4daf
author Scott Chacon  1301511835 -0700
committer Scott Chacon  1301511835 -0700

initial commit

$ git ls-tree -r HEAD
100644 blob a906cb2a4a904a152...   README
100644 blob 8f94139338f9404f2...   Rakefile
040000 tree 99f1a6d12cb4b6f19...   lib
```

Comenzile Git `cat-file` și `ls-tree` sunt comenzi „plumbing”, folosite pentru lucruri de nivel mai jos și nu prea folosite în munca de zi cu zi, dar ne ajută să vedem ce se întâmplă aici.

#### Indexul {#the-index}

*Indexul* e **următorul commit propus**.
Ne-am referit la acest concept și ca „zona de staging” a lui Git, pentru că la ea se uită Git când rulezi `git commit`.

Git umple indexul cu o listă cu conținutul tuturor fișierelor la care s-a făcut ultima dată checkout în folderul de lucru și cu cum arătau ele când s-a făcut checkout la ele inițial.
Apoi tu înlocuiești unele dintre aceste fișiere cu versiuni noi ale lor, iar `git commit` transformă asta în tree-ul unui commit nou.

```console
$ git ls-files -s
100644 a906cb2a4a904a152e80877d4088654daad0c859 0	README
100644 8f94139338f9404f26296befa88755fc2598c289 0	Rakefile
100644 47c6340d6459e05787f644c2447d2595f5d3a54b 0	lib/simplegit.rb
```

Din nou, aici folosim `git ls-files`, care e mai mult o comandă din culise, care îți arată cum arată acum indexul.

Tehnic, indexul nu e o structură de tree (de fapt e implementat ca un manifest aplatizat), dar pentru ce ne trebuie nouă e destul de aproape.

#### Folderul de lucru {#the-working-directory}

În sfârșit, ai *folderul de lucru* (numit des și „working tree”).
Celelalte două tree-uri își păstrează conținutul într-un mod eficient, dar incomod, în folderul `.git`.
Folderul de lucru le despachetează în fișiere propriu-zise, ceea ce îți face mult mai ușor să le editezi.
Gândește-te la folderul de lucru ca la o **cutie cu nisip** (sandbox), în care poți încerca schimbări înainte să le faci commit în zona de staging (index) și apoi în istoric.

```console
$ tree
.
├── README
├── Rakefile
└── lib
    └── simplegit.rb

1 directory, 3 files
```

### Fluxul de lucru {#the-workflow}

Fluxul de lucru tipic al lui Git e să înregistreze snapshot-uri ale proiectului tău în stări din ce în ce mai bune, manipulând aceste trei tree-uri.

![Fluxul de lucru tipic al lui Git](pictures/reset-workflow.png "Figura 137. Fluxul de lucru tipic al lui Git")

Hai să ne imaginăm procesul: să zicem că intri într-un folder nou cu un singur fișier în el.
O să numim asta **v1** a fișierului și o să o marcăm cu albastru.
Acum rulăm `git init`, care va crea un repository Git cu o referință HEAD care arată spre branch-ul `master`, încă nenăscut.

![Repository Git abia inițializat, cu un fișier care nu e în staging în folderul de lucru](pictures/reset-ex1.png "Figura 138. Repository Git abia inițializat, cu un fișier care nu e în staging în folderul de lucru")

În punctul ăsta, doar tree-ul folderului de lucru are ceva conținut.

Acum vrem să facem commit la fișierul ăsta, așa că folosim `git add` ca să luăm conținutul din folderul de lucru și să-l copiem în index.

![Fișierul e copiat în index la \`git add\`](pictures/reset-ex2.png "Figura 139. Fișierul e copiat în index la git add")

Apoi rulăm `git commit`, care ia conținutul indexului și îl salvează ca snapshot permanent, creează un obiect commit care arată spre acel snapshot și actualizează `master` ca să arate spre acel commit.

![Pasul \`git commit\`](pictures/reset-ex3.png "Figura 140. Pasul git commit")

Dacă rulăm `git status`, nu vom vedea nicio schimbare, pentru că toate cele trei tree-uri sunt la fel.

Acum vrem să facem o schimbare în fișier și să-i facem commit.
Trecem prin același proces; întâi schimbăm fișierul din folderul de lucru.
Să numim asta **v2** a fișierului și s-o marcăm cu roșu.

![Repository Git cu un fișier schimbat în folderul de lucru](pictures/reset-ex4.png "Figura 141. Repository Git cu un fișier schimbat în folderul de lucru")

Dacă rulăm `git status` chiar acum, vom vedea fișierul cu roșu, sub „Changes not staged for commit” (schimbări care nu sunt în staging pentru commit), pentru că intrarea respectivă diferă între index și folderul de lucru.
Apoi rulăm `git add` pe el, ca să-l punem în staging, în index.

![Schimbarea e pusă în staging, în index](pictures/reset-ex5.png "Figura 142. Schimbarea e pusă în staging, în index")

Acum, dacă rulăm `git status`, vom vedea fișierul cu verde, sub „Changes to be committed” (schimbări pentru commit), pentru că indexul și HEAD diferă, adică următorul commit propus e acum diferit de ultimul commit.
În sfârșit, rulăm `git commit` ca să finalizăm commit-ul.

![Pasul \`git commit\` cu fișierul schimbat](pictures/reset-ex6.png "Figura 143. Pasul git commit cu fișierul schimbat")

Acum `git status` nu ne va afișa nimic, pentru că toate cele trei tree-uri sunt din nou la fel.

Schimbarea branch-urilor sau clonarea trec printr-un proces asemănător.
Când faci checkout la un branch, **HEAD** e schimbat să arate spre ref-ul noului branch, **indexul** e umplut cu snapshot-ul acelui commit, apoi conținutul **indexului** e copiat în **folderul de lucru**.

### Rolul lui reset {#the-role-of-reset}

Comanda `reset` are mai mult sens când o privești în acest context.

Pentru exemplele astea, să zicem că am modificat din nou `file.txt` și i-am făcut commit a treia oară.
Deci acum istoricul nostru arată așa:

![Repository Git cu trei commit-uri](pictures/reset-start.png "Figura 144. Repository Git cu trei commit-uri")

Hai să vedem acum exact ce face `reset` când o apelezi.
Manipulează direct aceste trei tree-uri, într-un mod simplu și previzibil.
Face până la trei operații de bază.

#### Pasul 1: mută HEAD {#step-1-move-head}

Primul lucru pe care îl face `reset` e să mute ceea ce indică HEAD.
Nu e același lucru cu schimbarea lui HEAD însuși (asta face `checkout`); `reset` mută branch-ul spre care arată HEAD.
Asta înseamnă că, dacă HEAD e setat pe branch-ul `master` (adică acum ești pe branch-ul `master`), rularea lui `git reset 9e5e6a4` va începe prin a face `master` să arate spre `9e5e6a4`.

![Reset soft](pictures/reset-soft.png "Figura 145. Reset soft")

Indiferent ce formă de `reset` cu un commit apelezi, ăsta e primul lucru pe care va încerca mereu să-l facă.
Cu `reset --soft`, pur și simplu se va opri aici.

Acum ia-ți o secundă să te uiți la diagrama de mai sus și să-ți dai seama ce s-a întâmplat: practic, a anulat ultima comandă `git commit`.
Când rulezi `git commit`, Git creează un commit nou și mută până la el branch-ul spre care arată HEAD.
Când faci `reset` înapoi la `HEAD~` (părintele lui HEAD), muți branch-ul înapoi unde era, fără să schimbi indexul sau folderul de lucru.
Acum ai putea actualiza indexul și rula din nou `git commit` ca să obții ce ar fi făcut `git commit --amend` (vezi [Cum schimbi ultimul commit](#changing-the-last-commit)).

#### Pasul 2: actualizează indexul (`--mixed`) {#step-2-updating-the-index---mixed}

Observă că, dacă rulezi acum `git status`, vei vedea cu verde diferența dintre index și noul HEAD.

Următorul lucru pe care îl face `reset` e să actualizeze indexul cu conținutul snapshot-ului spre care arată acum HEAD.

![Reset mixt](pictures/reset-mixed.png "Figura 146. Reset mixt")

Dacă dai opțiunea `--mixed`, `reset` se va opri aici.
Asta e și varianta implicită, așa că, dacă nu dai nicio opțiune (doar `git reset HEAD~` în cazul ăsta), aici se va opri comanda.

Acum ia-ți încă o secundă să te uiți la diagrama de mai sus și să-ți dai seama ce s-a întâmplat: tot a anulat ultimul `commit`, dar a și *scos din staging* totul.
Te-ai întors la momentul dinainte să rulezi toate comenzile `git add` și `git commit`.

#### Pasul 3: actualizează folderul de lucru (`--hard`) {#step-3-updating-the-working-directory---hard}

Al treilea lucru pe care îl face `reset` e să facă folderul de lucru să arate ca indexul.
Dacă folosești opțiunea `--hard`, va merge mai departe până la etapa asta.

![Reset hard](pictures/reset-hard.png "Figura 147. Reset hard")

Hai să ne gândim ce tocmai s-a întâmplat.
Ai anulat ultimul commit, comenzile `git add` și `git commit` **și** toată munca pe care ai făcut-o în folderul de lucru.

E important de observat că această opțiune (`--hard`) e singurul mod de a face comanda `reset` periculoasă și unul dintre foarte puținele cazuri în care Git chiar distruge date.
Orice altă apelare a lui `reset` poate fi anulată destul de ușor, dar opțiunea `--hard` nu, pentru că suprascrie forțat fișierele din folderul de lucru.
În cazul ăsta anume, încă avem versiunea **v3** a fișierului într-un commit din baza de date Git și am putea s-o recuperăm uitându-ne în `reflog`, dar dacă nu i-am fi făcut commit, Git tot ar fi suprascris fișierul și n-ar mai fi putut fi recuperat.

#### Recapitulare {#recap}

Comanda `reset` suprascrie aceste trei tree-uri într-o anumită ordine și se oprește când îi spui tu:

1. Mută branch-ul spre care arată HEAD *(se oprește aici dacă e `--soft`)*.
2. Face indexul să arate ca HEAD *(se oprește aici dacă nu e `--hard`)*.
3. Face folderul de lucru să arate ca indexul.

### Reset cu o cale {#reset-with-a-path}

Asta acoperă comportamentul lui `reset` în forma lui de bază, dar îi poți da și o cale pe care să lucreze.
Dacă dai o cale, `reset` va sări peste pasul 1 și își va limita restul acțiunilor la un anumit fișier sau set de fișiere.
De fapt, asta are oarecum sens. HEAD e doar un pointer și nu poți arăta spre o parte dintr-un commit și o parte din altul.
Dar indexul și folderul de lucru *pot* fi actualizate parțial, așa că reset continuă cu pașii 2 și 3.

Deci, să zicem că rulăm `git reset file.txt`.
Forma asta (pentru că n-ai dat un SHA-1 de commit sau un branch și n-ai dat `--soft` sau `--hard`) e o prescurtare pentru `git reset --mixed HEAD file.txt`, care va:

1. Muta branch-ul spre care arată HEAD *(sărit)*.
2. Face indexul să arate ca HEAD *(se oprește aici)*.

Deci, practic, doar copiază `file.txt` din HEAD în index.

![Reset mixt cu o cale](pictures/reset-path1.png "Figura 148. Reset mixt cu o cale")

Efectul practic e că fișierul e *scos din staging*.
Dacă ne uităm la diagrama pentru comanda asta și ne gândim ce face `git add`, sunt exact opuse.

![Fișierul e pus în staging, în index](pictures/reset-path2.png "Figura 149. Fișierul e pus în staging, în index")

De asta ieșirea comenzii `git status` îți sugerează să rulezi asta ca să scoți un fișier din staging (vezi [Cum scoți din staging un fișier](git-basics.md#unstaging-a-staged-file) pentru mai multe despre asta).

La fel de ușor am putea să nu-l lăsăm pe Git să presupună că voiam „ia datele din HEAD”, dând un anumit commit din care să ia acea versiune a fișierului.
Am rula pur și simplu ceva de genul `git reset eb43bf file.txt`.

![Reset soft cu o cale, către un anumit commit](pictures/reset-path3.png "Figura 150. Reset soft cu o cale, către un anumit commit")

Practic, asta face același lucru ca și cum am fi readus conținutul fișierului la **v1** în folderul de lucru, am fi rulat `git add` pe el, apoi l-am fi readus înapoi la **v3** (fără să trecem efectiv prin toți pașii ăștia).
Dacă rulăm acum `git commit`, va înregistra o schimbare care readuce fișierul la **v1**, deși nu l-am mai avut niciodată de fapt în folderul de lucru.

E interesant de observat și că, la fel ca `git add`, comanda `reset` acceptă o opțiune `--patch`, ca să scoți conținut din staging bucată cu bucată.
Așa poți scoate din staging sau poți readuce conținut selectiv.

### Comprimarea (squash) {#squashing}

Hai să vedem cum facem ceva interesant cu această putere nou descoperită: comprimarea commit-urilor.

Să zicem că ai o serie de commit-uri cu mesaje ca „oops.”, „WIP” și „forgot this file” (am uitat fișierul ăsta).
Poți folosi `reset` ca să le comprimi rapid și ușor într-un singur commit, care te face să pari foarte deștept.
[Cum comprimi commit-uri (squash)](#squashing-commits) arată un alt mod de a face asta, dar în exemplul ăsta e mai simplu să folosești `reset`.

Să zicem că ai un proiect în care primul commit are un fișier, al doilea commit a adăugat un fișier nou și l-a schimbat pe primul, iar al treilea commit a schimbat din nou primul fișier.
Al doilea commit era o muncă în desfășurare și vrei să-l comprimi.

![Repository Git](pictures/reset-squash-r1.png "Figura 151. Repository Git")

Poți rula `git reset --soft HEAD~2` ca să muți branch-ul HEAD înapoi la un commit mai vechi (cel mai recent commit pe care vrei să-l păstrezi):

![Mutarea lui HEAD cu reset soft](pictures/reset-squash-r2.png "Figura 152. Mutarea lui HEAD cu reset soft")

Și apoi pur și simplu rulezi din nou `git commit`:

![Repository Git cu commit-ul comprimat](pictures/reset-squash-r3.png "Figura 153. Repository Git cu commit-ul comprimat")

Acum vezi că istoricul la care se poate ajunge, istoricul căruia i-ai da push, arată ca și cum ai fi avut un commit cu `file-a.txt` **v1**, apoi un al doilea care a modificat `file-a.txt` la **v3** și a adăugat `file-b.txt`.
Commit-ul cu versiunea **v2** a fișierului nu mai e în istoric.

### Fă-i checkout (Check It Out) {#check-it-out}

În sfârșit, poate te întrebi care e diferența dintre `checkout` și `reset`.
Ca și `reset`, `checkout` manipulează cele trei tree-uri și se comportă puțin diferit după cum îi dai sau nu comenzii calea unui fișier.

#### Fără căi {#without-paths}

Rularea lui `git checkout [branch]` seamănă destul de mult cu rularea lui `git reset --hard [branch]`, în sensul că îți actualizează toate cele trei tree-uri ca să arate ca `[branch]`, dar există două diferențe importante.

În primul rând, spre deosebire de `reset --hard`, `checkout` e sigur pentru folderul de lucru; verifică să nu distrugă fișiere care au schimbări.
De fapt, e puțin mai deștept de atât. Încearcă să facă un merge banal în folderul de lucru, așa că toate fișierele pe care *nu* le-ai schimbat vor fi actualizate.
`reset --hard`, pe de altă parte, va înlocui pur și simplu totul, peste tot, fără să verifice.

A doua diferență importantă e cum actualizează `checkout` HEAD-ul.
În timp ce `reset` mută branch-ul spre care arată HEAD, `checkout` îl mută pe HEAD însuși, ca să arate spre alt branch.

De exemplu, să zicem că avem branch-urile `master` și `develop`, care arată spre commit-uri diferite, și acum suntem pe `develop` (deci HEAD arată spre el).
Dacă rulăm `git reset master`, `develop` însuși va arăta acum spre același commit ca `master`.
Dacă în schimb rulăm `git checkout master`, `develop` nu se mută, se mută HEAD însuși.
HEAD va arăta acum spre `master`.

Deci în ambele cazuri îl mutăm pe HEAD ca să arate spre commit-ul A, dar *felul* în care o facem e foarte diferit.
`reset` mută branch-ul spre care arată HEAD, `checkout` îl mută pe HEAD însuși.

![\`git checkout\` și \`git reset\`](pictures/reset-checkout.png "Figura 154. git checkout și git reset")

#### Cu căi {#with-paths}

Celălalt mod de a rula `checkout` e cu calea unui fișier, care, ca și `reset`, nu mută HEAD.
E exact ca `git reset [branch] file`, în sensul că actualizează indexul cu acel fișier din acel commit, dar suprascrie și fișierul din folderul de lucru.
Ar fi exact ca `git reset --hard [branch] file` (dacă `reset` te-ar lăsa să rulezi asta). Nu e sigur pentru folderul de lucru și nu mută HEAD.

În plus, ca `git reset` și `git add`, `checkout` acceptă o opțiune `--patch`, ca să poți readuce selectiv conținutul fișierelor, bucată cu bucată.

### Rezumat {#summary}

Sperăm că acum înțelegi comanda `reset` și te simți mai în largul tău cu ea, dar probabil încă ești puțin confuz cu privire la cum anume diferă de `checkout` și n-ai cum să ții minte toate regulile diferitelor apelări.

Iată o fițuică cu ce comenzi afectează ce tree-uri.
Coloana „HEAD” spune „REF” dacă acea comandă mută referința (branch-ul) spre care arată HEAD și „HEAD” dacă îl mută pe HEAD însuși.
Fii foarte atent la coloana „Sigur pentru folderul de lucru?”. Dacă scrie **Nu**, ia-ți o secundă să te gândești înainte să rulezi acea comandă.

|  | HEAD | Index | Folder de lucru | Sigur pentru folderul de lucru? |
| --- | --- | --- | --- | --- |
| **La nivel de commit** |  |  |  |  |
| `reset --soft [commit]` | REF | Nu | Nu | Da |
| `reset [commit]` | REF | Da | Nu | Da |
| `reset --hard [commit]` | REF | Da | Da | **Nu** |
| `checkout <commit>` | HEAD | Da | Da | Da |
| **La nivel de fișier** |  |  |  |  |
| `reset [commit] <paths>` | Nu | Da | Nu | Da |
| `checkout [commit] <paths>` | Nu | Da | Da | **Nu** |

## 7.8 Merge avansat {#78-advanced-merging}

În Git, merge-ul e de obicei destul de ușor.
Pentru că Git te lasă să faci ușor merge la alt branch de mai multe ori, poți avea un branch care trăiește foarte mult timp, dar pe care îl ții la zi pe parcurs, rezolvând des conflicte mici, în loc să ai surpriza unui singur conflict uriaș la sfârșitul seriei.

Totuși, uneori apar și conflicte greu de rezolvat.
Spre deosebire de alte sisteme de control al versiunilor, Git nu încearcă să fie prea isteț când rezolvă conflictele de merge.
Filozofia lui Git e să fie deștept când stabilește dacă rezolvarea unui merge e lipsită de ambiguitate, dar dacă există un conflict, nu încearcă să fie isteț și să-l rezolve automat.
De aceea, dacă aștepți prea mult până să faci merge între două branch-uri care se despart repede, poți da de niște probleme.

În secțiunea asta vom trece prin câteva dintre problemele astea și prin uneltele pe care ți le dă Git ca să te descurci în situațiile mai delicate.
Vom vedea și câteva tipuri diferite, nestandard, de merge pe care le poți face, precum și cum dai înapoi un merge pe care l-ai făcut deja.

### Conflicte de merge {#merge-conflicts}

Am trecut prin câteva noțiuni de bază despre rezolvarea conflictelor de merge în [Conflicte de merge simple](git-branching.md#basic-merge-conflicts), dar pentru conflicte mai complicate Git îți dă câteva unelte care te ajută să-ți dai seama ce se întâmplă și cum să te descurci mai bine cu conflictul.

În primul rând, dacă se poate, încearcă să te asiguri că folderul de lucru e curat înainte să faci un merge care ar putea avea conflicte.
Dacă ai lucru în desfășurare, fie îi faci commit pe un branch temporar, fie îl pui în stash.
Așa poți anula **orice** încerci aici.
Dacă ai modificări nesalvate în folderul de lucru când încerci un merge, unele dintre sfaturile de aici te pot ajuta să păstrezi munca aia.

Hai să trecem printr-un exemplu foarte simplu.
Avem un fișier Ruby super simplu care afișează 'hello world'.

```ruby
#! /usr/bin/env ruby

def hello
  puts 'hello world'
end

hello()
```

În repository-ul nostru creăm un branch nou numit `whitespace` și ne apucăm să schimbăm toate sfârșiturile de linie Unix în sfârșituri de linie DOS, practic modificând fiecare linie din fișier, dar doar la spațiile albe.
Apoi schimbăm linia „hello world” în „hello mundo”.

```console
$ git checkout -b whitespace
Switched to a new branch 'whitespace'

$ unix2dos hello.rb
unix2dos: converting file hello.rb to DOS format ...
$ git commit -am 'Convert hello.rb to DOS'
[whitespace 3270f76] Convert hello.rb to DOS
 1 file changed, 7 insertions(+), 7 deletions(-)

$ vim hello.rb
$ git diff -b
diff --git a/hello.rb b/hello.rb
index ac51efd..e85207e 100755
--- a/hello.rb
+++ b/hello.rb
@@ -1,7 +1,7 @@
 #! /usr/bin/env ruby

 def hello
-  puts 'hello world'
+  puts 'hello mundo'^M
 end

 hello()

$ git commit -am 'Use Spanish instead of English'
[whitespace 6d338d2] Use Spanish instead of English
 1 file changed, 1 insertion(+), 1 deletion(-)
```

Acum ne întoarcem pe branch-ul `master` și adăugăm niște documentație pentru funcție.

```console
$ git checkout master
Switched to branch 'master'

$ vim hello.rb
$ git diff
diff --git a/hello.rb b/hello.rb
index ac51efd..36c06c8 100755
--- a/hello.rb
+++ b/hello.rb
@@ -1,5 +1,6 @@
 #! /usr/bin/env ruby

+# prints out a greeting
 def hello
   puts 'hello world'
 end

$ git commit -am 'Add comment documenting the function'
[master bec6336] Add comment documenting the function
 1 file changed, 1 insertion(+)
```

Acum încercăm să facem merge la branch-ul `whitespace` și vom primi conflicte din cauza modificărilor de spații albe.

```console
$ git merge whitespace
Auto-merging hello.rb
CONFLICT (content): Merge conflict in hello.rb
Automatic merge failed; fix conflicts and then commit the result.
```

#### Cum abandonezi un merge {#aborting-a-merge}

Acum avem câteva opțiuni.
Mai întâi, să vedem cum ieșim din situația asta.
Dacă poate nu te așteptai la conflicte și nu vrei încă să te ocupi de ele, poți pur și simplu să dai înapoi merge-ul cu `git merge --abort`.

```console
$ git status -sb
## master
UU hello.rb

$ git merge --abort

$ git status -sb
## master
```

Opțiunea `git merge --abort` încearcă să te readucă la starea de dinainte să rulezi merge-ul.
Singurele cazuri în care s-ar putea să nu reușească perfect ar fi dacă aveai în folderul de lucru, când ai rulat-o, modificări care nu erau nici în stash, nici într-un commit; altfel ar trebui să meargă bine.

Dacă din vreun motiv vrei pur și simplu s-o iei de la capăt, poți rula și `git reset --hard HEAD`, iar repository-ul tău va reveni la ultima stare salvată într-un commit.
Ține minte că orice muncă fără commit se va pierde, așa că asigură-te că nu vrei niciuna dintre modificări.

#### Cum ignori spațiile albe {#ignoring-whitespace}

În cazul ăsta anume, conflictele țin de spațiile albe.
Știm asta pentru că exemplul e simplu, dar e destul de ușor de văzut și în cazuri reale când te uiți la conflict, pentru că fiecare linie e ștearsă pe o parte și adăugată din nou pe cealaltă.
Implicit, Git vede toate liniile astea ca modificate, așa că nu poate face merge la fișiere.

Strategia de merge implicită poate primi totuși argumente, iar câteva dintre ele sunt despre ignorarea corectă a modificărilor de spații albe.
Dacă vezi că ai multe probleme cu spațiile albe într-un merge, poți pur și simplu să-l abandonezi și să-l faci din nou, de data asta cu `-Xignore-all-space` sau `-Xignore-space-change`.
Prima opțiune ignoră spațiile albe **complet** când compară liniile, a doua tratează orice șir de unul sau mai multe caractere de spațiu alb ca fiind echivalente.

```console
$ git merge -Xignore-space-change whitespace
Auto-merging hello.rb
Merge made by the 'recursive' strategy.
 hello.rb | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
```

Pentru că în cazul ăsta modificările reale din fișier nu intrau în conflict, odată ce ignorăm modificările de spații albe, merge-ul trece fără nicio problemă.

Asta te salvează dacă ai în echipă pe cineva căruia îi place din când în când să reformateze tot, din spații în tab-uri sau invers.

#### Refacerea manuală a merge-ului unui fișier {#manual-file-re-merging}

Deși Git se descurcă destul de bine cu preprocesarea spațiilor albe, există alte tipuri de modificări pe care poate Git nu le poate rezolva automat, dar care se pot repara cu un script.
De exemplu, hai să ne prefacem că Git nu se poate descurca cu modificarea de spații albe și că trebuie s-o rezolvăm de mână.

Ce trebuie de fapt să facem e să trecem fișierul la care încercăm să facem merge printr-un program `dos2unix` înainte să încercăm merge-ul propriu-zis al fișierului.
Deci cum facem asta?

Mai întâi intrăm în starea de conflict de merge.
Apoi vrem să luăm copii ale versiunii noastre a fișierului, ale versiunii lor (de pe branch-ul la care facem merge) și ale versiunii comune (de unde s-au despărțit cele două părți).
Apoi vrem să reparăm fie partea lor, fie partea noastră și să încercăm din nou merge-ul doar pentru fișierul ăsta.

Să iei cele trei versiuni ale fișierului e de fapt destul de ușor.
Git ține toate versiunile astea în index, sub niște „stagii” (stages), fiecare cu un număr asociat.
Stagiul 1 e strămoșul comun, stagiul 2 e versiunea ta, iar stagiul 3 vine din `MERGE_HEAD`, versiunea la care faci merge („theirs”, a lor).

Poți extrage o copie a fiecăreia dintre versiunile astea ale fișierului în conflict cu comanda `git show` și o sintaxă specială.

```console
$ git show :1:hello.rb > hello.common.rb
$ git show :2:hello.rb > hello.ours.rb
$ git show :3:hello.rb > hello.theirs.rb
```

Dacă vrei să mergi un pic mai în profunzime, poți folosi și comanda plumbing `ls-files -u` ca să afli SHA-1-urile reale ale blob-urilor Git pentru fiecare dintre fișierele astea.

```console
$ git ls-files -u
100755 ac51efdc3df4f4fd328d1a02ad05331d8e2c9111 1	hello.rb
100755 36c06c8752c78d2aff89571132f3bf7841a7b5c3 2	hello.rb
100755 e85207e04dfdd5eb0a1e9febbc67fd837c44a1cd 3	hello.rb
```

`:1:hello.rb` e doar o prescurtare pentru căutarea SHA-1-ului acelui blob.

Acum că avem conținutul tuturor celor trei stagii în folderul de lucru, putem repara de mână versiunea lor ca să rezolvăm problema cu spațiile albe și să refacem merge-ul fișierului cu puțin cunoscuta comandă `git merge-file`, care face exact asta.

```console
$ dos2unix hello.theirs.rb
dos2unix: converting file hello.theirs.rb to Unix format ...

$ git merge-file -p \
    hello.ours.rb hello.common.rb hello.theirs.rb > hello.rb

$ git diff -b
diff --cc hello.rb
index 36c06c8,e85207e..0000000
--- a/hello.rb
+++ b/hello.rb
@@@ -1,8 -1,7 +1,8 @@@
  #! /usr/bin/env ruby

 +# prints out a greeting
  def hello
-   puts 'hello world'
+   puts 'hello mundo'
  end

  hello()
```

În punctul ăsta am făcut merge frumos la fișier.
De fapt, asta merge chiar mai bine decât opțiunea `ignore-space-change`, pentru că repară efectiv modificările de spații albe înainte de merge, în loc să le ignore pur și simplu.
În merge-ul cu `ignore-space-change` am rămas de fapt cu câteva linii cu sfârșituri de linie DOS, deci un amestec.

Dacă vrei să-ți faci o idee, înainte să finalizezi commit-ul ăsta, despre ce s-a schimbat de fapt între o parte sau alta, poți să-i ceri lui `git diff` să compare ce ai în folderul de lucru, ce urmează să salvezi în commit ca rezultat al merge-ului, cu oricare dintre stagiile astea.
Hai să le luăm pe toate pe rând.

Ca să compari rezultatul cu ce aveai pe branch-ul tău înainte de merge, cu alte cuvinte ca să vezi ce a adus merge-ul, poți rula `git diff --ours`:

```console
$ git diff --ours
* Unmerged path hello.rb
diff --git a/hello.rb b/hello.rb
index 36c06c8..44d0a25 100755
--- a/hello.rb
+++ b/hello.rb
@@ -2,7 +2,7 @@

 # prints out a greeting
 def hello
-  puts 'hello world'
+  puts 'hello mundo'
 end

 hello()
```

Deci aici vedem ușor ce s-a întâmplat pe branch-ul nostru, adică ce aducem de fapt în fișierul ăsta cu merge-ul ăsta: modificarea acelei singure linii.

Dacă vrem să vedem cum diferă rezultatul merge-ului de ce era pe partea lor, poți rula `git diff --theirs`.
În exemplul ăsta și în următorul trebuie să folosim `-b` ca să scoatem spațiile albe, pentru că îl comparăm cu ce e în Git, nu cu fișierul nostru curățat `hello.theirs.rb`.

```console
$ git diff --theirs -b
* Unmerged path hello.rb
diff --git a/hello.rb b/hello.rb
index e85207e..44d0a25 100755
--- a/hello.rb
+++ b/hello.rb
@@ -1,5 +1,6 @@
 #! /usr/bin/env ruby

+# prints out a greeting
 def hello
   puts 'hello mundo'
 end
```

În sfârșit, poți vedea cum s-a schimbat fișierul față de ambele părți cu `git diff --base`.

```console
$ git diff --base -b
* Unmerged path hello.rb
diff --git a/hello.rb b/hello.rb
index ac51efd..44d0a25 100755
--- a/hello.rb
+++ b/hello.rb
@@ -1,7 +1,8 @@
 #! /usr/bin/env ruby

+# prints out a greeting
 def hello
-  puts 'hello world'
+  puts 'hello mundo'
 end

 hello()
```

Acum putem folosi comanda `git clean` ca să ștergem fișierele în plus pe care le-am creat ca să facem merge-ul manual, dar de care nu mai avem nevoie.

```console
$ git clean -f
Removing hello.common.rb
Removing hello.ours.rb
Removing hello.theirs.rb
```

#### Checkout la conflicte {#checking-out-conflicts}

Poate că, dintr-un motiv sau altul, nu suntem mulțumiți de rezolvare în punctul ăsta, sau poate editarea manuală a uneia sau a ambelor părți tot n-a mers bine și avem nevoie de mai mult context.

Hai să schimbăm puțin exemplul.
De data asta avem două branch-uri care trăiesc mai mult, fiecare cu câteva commit-uri, dar care creează un conflict real de conținut când le facem merge.

```console
$ git log --graph --oneline --decorate --all
* f1270f7 (HEAD, master) Update README
* 9af9d3b Create README
* 694971d Update phrase to 'hola world'
| * e3eb223 (mundo) Add more tests
| * 7cff591 Create initial testing script
| * c3ffff1 Change text to 'hello mundo'
|/
* b7dcc89 Initial hello world code
```

Acum avem trei commit-uri unice care există doar pe branch-ul `master` și alte trei care există pe branch-ul `mundo`.
Dacă încercăm să facem merge la branch-ul `mundo`, primim un conflict.

```console
$ git merge mundo
Auto-merging hello.rb
CONFLICT (content): Merge conflict in hello.rb
Automatic merge failed; fix conflicts and then commit the result.
```

Am vrea să vedem care e conflictul de merge.
Dacă deschidem fișierul, vom vedea ceva de genul ăsta:

```ruby
#! /usr/bin/env ruby

def hello
<<<<<<< HEAD
  puts 'hola world'
=======
  puts 'hello mundo'
>>>>>>> mundo
end

hello()
```

Ambele părți ale merge-ului au adăugat conținut în fișierul ăsta, dar unele dintre commit-uri au modificat fișierul în același loc, iar asta a cauzat conflictul.

Hai să explorăm câteva unelte pe care le ai acum la îndemână ca să afli cum a apărut conflictul ăsta.
Poate nu e evident cum anume ar trebui să-l rezolvi.
Ai nevoie de mai mult context.

O unealtă utilă e `git checkout` cu opțiunea `--conflict`.
Asta face din nou checkout la fișier și pune înapoi marcajele de conflict de merge.
Poate fi util dacă vrei să resetezi marcajele și să încerci din nou să rezolvi conflictele.

Îi poți da lui `--conflict` fie `diff3`, fie `merge` (care e implicit).
Dacă îi dai `diff3`, Git va folosi o versiune puțin diferită a marcajelor de conflict, care îți arată nu doar versiunile „ours” (a noastră) și „theirs” (a lor), ci și versiunea „base” (de bază), în text, ca să ai mai mult context.

```console
$ git checkout --conflict=diff3 hello.rb
```

După ce rulăm asta, fișierul va arăta în schimb așa:

```ruby
#! /usr/bin/env ruby

def hello
<<<<<<< ours
  puts 'hola world'
||||||| base
  puts 'hello world'
=======
  puts 'hello mundo'
>>>>>>> theirs
end

hello()
```

Dacă îți place formatul ăsta, îl poți face implicit pentru conflictele de merge viitoare punând setarea `merge.conflictstyle` pe `diff3`.

```console
$ git config --global merge.conflictstyle diff3
```

Comanda `git checkout` mai poate primi și opțiunile `--ours` și `--theirs`, care pot fi un mod foarte rapid de a alege pur și simplu o parte sau cealaltă, fără să faci deloc merge.

Asta poate fi deosebit de util la conflictele din fișiere binare, unde poți alege pur și simplu o parte, sau când vrei să faci merge doar la anumite fișiere de pe alt branch. Poți face merge-ul și apoi checkout la anumite fișiere de pe o parte sau de pe cealaltă înainte de commit.

#### Log-ul de merge {#merge-log}

O altă unealtă utilă când rezolvi conflicte de merge e `git log`.
Te poate ajuta să afli contextul a ce ar fi putut contribui la conflicte.
Uneori e foarte util să te uiți un pic prin istoric ca să-ți amintești de ce două linii de dezvoltare atingeau aceeași zonă din cod.

Ca să obținem lista completă a tuturor commit-urilor unice incluse în oricare dintre branch-urile implicate în merge-ul ăsta, putem folosi sintaxa „trei puncte” pe care am învățat-o în [Trei puncte](#triple-dot).

```console
$ git log --oneline --left-right HEAD...MERGE_HEAD
< f1270f7 Update README
< 9af9d3b Create README
< 694971d Update phrase to 'hola world'
> e3eb223 Add more tests
> 7cff591 Create initial testing script
> c3ffff1 Change text to 'hello mundo'
```

E o listă frumoasă cu toate cele șase commit-uri implicate, plus linia de dezvoltare pe care se afla fiecare commit.

Putem simplifica însă și mai mult, ca să avem un context mult mai precis.
Dacă adăugăm opțiunea `--merge` la `git log`, ne va arăta doar commit-urile de pe oricare parte a merge-ului care ating un fișier aflat acum în conflict.

```console
$ git log --oneline --left-right --merge
< 694971d Update phrase to 'hola world'
> c3ffff1 Change text to 'hello mundo'
```

Dacă rulezi asta în schimb cu opțiunea `-p`, primești doar diff-urile fișierului care a ajuns în conflict.
Asta te poate ajuta **foarte** mult, pentru că îți dă repede contextul de care ai nevoie ca să înțelegi de ce ceva intră în conflict și cum să-l rezolvi mai inteligent.

#### Formatul de diff combinat {#combined-diff-format}

Pentru că Git pune în staging toate rezultatele de merge reușite, când rulezi `git diff` în timp ce ești într-un merge cu conflicte, primești doar ce e încă în conflict.
Asta te poate ajuta să vezi ce mai ai de rezolvat.

Când rulezi `git diff` imediat după un conflict de merge, îți va da informațiile într-un format de diff destul de neobișnuit.

```console
$ git diff
diff --cc hello.rb
index 0399cd5,59727f0..0000000
--- a/hello.rb
+++ b/hello.rb
@@@ -1,7 -1,7 +1,11 @@@
  #! /usr/bin/env ruby

  def hello
++<<<<<<< HEAD
 +  puts 'hola world'
++=======
+   puts 'hello mundo'
++>>>>>>> mundo
  end

  hello()
```

Formatul se numește „Combined Diff” (diff combinat) și îți dă două coloane de date lângă fiecare linie.
Prima coloană îți arată dacă linia respectivă diferă (adăugată sau ștearsă) între branch-ul „ours” și fișierul din folderul tău de lucru, iar a doua coloană face același lucru între branch-ul „theirs” și copia din folderul tău de lucru.

Deci în exemplul ăla poți vedea că liniile `<<<<<<<` și `>>>>>>>` sunt în copia de lucru, dar nu erau pe niciuna dintre părțile merge-ului.
Are sens, pentru că unealta de merge le-a băgat acolo ca să avem context, dar se așteaptă de la noi să le ștergem.

Dacă rezolvăm conflictul și rulăm din nou `git diff`, vom vedea același lucru, dar puțin mai util.

```console
$ vim hello.rb
$ git diff
diff --cc hello.rb
index 0399cd5,59727f0..0000000
--- a/hello.rb
+++ b/hello.rb
@@@ -1,7 -1,7 +1,7 @@@
  #! /usr/bin/env ruby

  def hello
-   puts 'hola world'
 -  puts 'hello mundo'
++  puts 'hola mundo'
  end

  hello()
```

Asta ne arată că „hola world” era pe partea noastră, dar nu e în copia de lucru, că „hello mundo” era pe partea lor, dar nu e în copia de lucru, și, în sfârșit, că „hola mundo” nu era pe niciuna dintre părți, dar acum e în copia de lucru.
Poate fi util să verifici asta înainte să faci commit la rezolvare.

Poți obține asta și din `git log` pentru orice merge, ca să vezi după aceea cum a fost rezolvat ceva.
Git va afișa formatul ăsta dacă rulezi `git show` pe un commit de merge sau dacă adaugi opțiunea `--cc` la un `git log -p` (care implicit arată patch-uri doar pentru commit-urile care nu sunt de merge).

```console
$ git log --cc -p -1
commit 14f41939956d80b9e17bb8721354c33f8d5b5a79
Merge: f1270f7 e3eb223
Author: Scott Chacon <schacon@gmail.com>
Date:   Fri Sep 19 18:14:49 2014 +0200

    Merge branch 'mundo'

    Conflicts:
        hello.rb

diff --cc hello.rb
index 0399cd5,59727f0..e1d0799
--- a/hello.rb
+++ b/hello.rb
@@@ -1,7 -1,7 +1,7 @@@
  #! /usr/bin/env ruby

  def hello
-   puts 'hola world'
 -  puts 'hello mundo'
++  puts 'hola mundo'
  end

  hello()
```

### Cum anulezi un merge {#undoing-merges}

Acum că știi cum să creezi un commit de merge, probabil o să faci și câteva din greșeală.
Unul dintre lucrurile grozave când lucrezi cu Git e că e în regulă să greșești, pentru că se pot repara (și în multe cazuri ușor) greșelile.

Commit-urile de merge nu fac excepție.
Să zicem că ai început să lucrezi pe un branch tematic, i-ai făcut din greșeală merge în `master`, iar acum istoricul commit-urilor arată așa:

![Commit de merge accidental](pictures/undomerge-start.png "Figura 155. Commit de merge accidental")

Problema asta se poate aborda în două feluri, în funcție de ce rezultat vrei.

#### Repară referințele {#fix-the-references}

Dacă commit-ul de merge nedorit există doar în repository-ul tău local, cea mai simplă și cea mai bună soluție e să muți branch-urile astfel încât să arate unde vrei tu.
În cele mai multe cazuri, dacă după `git merge`-ul greșit rulezi `git reset --hard HEAD~`, pointerii branch-urilor vor fi resetați și vor arăta așa:

![Istoricul după \`git reset --hard HEAD\~\`](pictures/undomerge-reset.png "Figura 156. Istoricul după git reset --hard HEAD~")

Am vorbit despre `reset` mai devreme, în [Reset pe înțelesul tuturor](#77-reset-demystified), așa că n-ar trebui să fie prea greu să-ți dai seama ce se întâmplă aici.
O recapitulare rapidă: `reset --hard` trece de obicei prin trei pași:

1. Mută branch-ul spre care arată HEAD.
   În cazul ăsta, vrem să mutăm `master` unde era înainte de commit-ul de merge (`C6`).
2. Face indexul să arate ca HEAD.
3. Face folderul de lucru să arate ca indexul.

Dezavantajul abordării ăsteia e că rescrie istoricul, ceea ce poate fi o problemă într-un repository comun.
Vezi [Pericolele rebase-ului](git-branching.md#the-perils-of-rebasing) ca să afli mai multe despre ce se poate întâmpla; pe scurt, dacă alți oameni au commit-urile pe care le rescrii, probabil ar trebui să eviți `reset`.
Abordarea asta nu merge nici dacă s-au creat alte commit-uri de la merge încoace; dacă muți ref-urile, practic pierzi modificările alea.

#### Inversarea commit-ului {#reverse-the-commit}

Dacă nu te ajută să muți pointerii branch-urilor, Git îți dă opțiunea de a face un commit nou care anulează toate modificările unuia existent.
Git numește operația asta „revert” și, în scenariul ăsta anume, ai rula-o așa:

```console
$ git revert -m 1 HEAD
[master b1d8379] Revert "Merge branch 'topic'"
```

Flag-ul `-m 1` arată care părinte e „mainline” (linia principală) și trebuie păstrat.
Când faci un merge în `HEAD` (`git merge topic`), commit-ul nou are doi părinți: primul e `HEAD` (`C6`), iar al doilea e vârful branch-ului la care faci merge (`C4`).
În cazul ăsta, vrem să anulăm toate modificările aduse de merge-ul cu părintele #2 (`C4`), păstrând tot conținutul de la părintele #1 (`C6`).

Istoricul cu commit-ul de revert arată așa:

![Istoricul după \`git revert -m 1\`](pictures/undomerge-revert.png "Figura 157. Istoricul după git revert -m 1")

Commit-ul nou `^M` are exact același conținut ca `C6`, așa că de aici încolo e ca și cum merge-ul n-ar fi avut loc niciodată, doar că commit-urile scoase acum din merge sunt încă în istoricul lui `HEAD`.
Git se va încurca dacă încerci din nou să faci merge la `topic` în `master`:

```console
$ git merge topic
Already up-to-date.
```

Nu e nimic în `topic` care să nu fie deja accesibil din `master`.
Și mai rău, dacă adaugi muncă pe `topic` și faci din nou merge, Git va aduce doar modificările *de după* merge-ul inversat:

![Istoric cu un merge greșit](pictures/undomerge-revert2.png "Figura 158. Istoric cu un merge greșit")

Cel mai bun mod de a ocoli asta e să anulezi revert-ul merge-ului original, pentru că acum vrei să aduci modificările care au fost scoase prin revert, **apoi** să creezi un commit de merge nou:

```console
$ git revert ^M
[master 09f0126] Revert "Revert "Merge branch 'topic'""
$ git merge topic
```

![Istoricul după un nou merge al unui merge inversat](pictures/undomerge-revert3.png "Figura 159. Istoricul după un nou merge al unui merge inversat")

În exemplul ăsta, `M` și `^M` se anulează reciproc.
`^^M` aduce de fapt prin merge modificările din `C3` și `C4`, iar `C8` aduce modificările din `C7`, așa că acum `topic` a intrat complet prin merge.

### Alte tipuri de merge {#other-types-of-merges}

Până acum am vorbit despre merge-ul normal între două branch-uri, rezolvat de obicei cu ce se numește strategia de merge „recursive” (recursivă).
Există însă și alte moduri de a face merge între branch-uri.
Hai să trecem repede prin câteva.

#### Preferința pentru partea noastră sau a lor {#our-or-theirs-preference}

În primul rând, mai e un lucru util pe care îl putem face cu modul normal de merge, „recursive”.
Am văzut deja opțiunile `ignore-all-space` și `ignore-space-change`, care se dau cu `-X`, dar îi putem spune lui Git și să favorizeze o parte sau cealaltă când vede un conflict.

Implicit, când Git vede un conflict între două branch-uri la care face merge, adaugă marcaje de conflict în codul tău, marchează fișierul ca fiind în conflict și te lasă pe tine să-l rezolvi.
Dacă ai prefera ca Git să aleagă pur și simplu o anumită parte și s-o ignore pe cealaltă, în loc să te lase să rezolvi conflictul de mână, poți să-i dai comenzii `merge` fie `-Xours`, fie `-Xtheirs`.

Dacă Git vede asta, nu va adăuga marcaje de conflict.
La orice diferențe la care se poate face merge, face merge.
La orice diferențe care intră în conflict, va alege pur și simplu în întregime partea pe care ai specificat-o, inclusiv la fișierele binare.

Dacă ne întoarcem la exemplul „hello world” pe care îl foloseam înainte, vedem că merge-ul cu branch-ul nostru provoacă conflicte.

```console
$ git merge mundo
Auto-merging hello.rb
CONFLICT (content): Merge conflict in hello.rb
Resolved 'hello.rb' using previous resolution.
Automatic merge failed; fix conflicts and then commit the result.
```

Dacă îl rulăm însă cu `-Xours` sau `-Xtheirs`, nu mai provoacă.

```console
$ git merge -Xours mundo
Auto-merging hello.rb
Merge made by the 'recursive' strategy.
 hello.rb | 2 +-
 test.sh  | 2 ++
 2 files changed, 3 insertions(+), 1 deletion(-)
 create mode 100644 test.sh
```

În cazul ăsta, în loc să avem marcaje de conflict în fișier, cu „hello mundo” pe o parte și „hola world” pe cealaltă, va alege pur și simplu „hola world”.
Totuși, toate celelalte modificări de pe branch-ul ăla, care nu intră în conflict, sunt aduse cu succes prin merge.

Opțiunea asta i se poate da și comenzii `git merge-file` pe care am văzut-o mai devreme, rulând ceva de genul `git merge-file --ours`, pentru merge-ul unor fișiere individuale.

Dacă vrei să faci ceva de genul ăsta, dar fără ca Git măcar să încerce să aducă modificări de pe cealaltă parte, există o variantă mai drastică, și anume *strategia* de merge „ours”.
Asta e diferită de *opțiunea* „ours” a merge-ului recursiv.

Practic, asta face un merge fals.
Va înregistra un commit de merge nou, cu ambele branch-uri ca părinți, dar nici măcar nu se va uita la branch-ul la care faci merge.
Va înregistra pur și simplu ca rezultat al merge-ului exact codul de pe branch-ul tău curent.

```console
$ git merge -s ours mundo
Merge made by the 'ours' strategy.
$ git diff HEAD HEAD~
$
```

Poți vedea că nu există nicio diferență între branch-ul pe care eram și rezultatul merge-ului.

Asta poate fi deseori util ca să-l păcălești practic pe Git să creadă că un branch a intrat deja prin merge, atunci când faci un merge mai târziu.
De exemplu, să zicem că ai creat un branch `release` și ai lucrat pe el ceva ce vei vrea la un moment dat să aduci înapoi prin merge în branch-ul `master`.
Între timp, o reparație de bug de pe `master` trebuie adusă înapoi (backport) în branch-ul `release`.
Poți face merge la branch-ul cu reparația în branch-ul `release` și, tot așa, `merge -s ours` cu același branch în branch-ul `master` (chiar dacă reparația e deja acolo), așa că atunci când faci mai târziu din nou merge la branch-ul `release`, nu vor apărea conflicte din cauza reparației.

#### Merge cu subtree {#subtree-merging}

Ideea merge-ului cu subtree e că ai două proiecte, iar unul dintre ele corespunde unui subfolder al celuilalt.
Când ceri un merge cu subtree, Git e deseori destul de deștept să-și dea seama că unul e un subtree al celuilalt și să facă merge-ul cum trebuie.

Vom trece printr-un exemplu în care adăugăm un proiect separat într-un proiect existent și apoi facem merge la codul celui de-al doilea într-un subfolder al primului.

Mai întâi, adăugăm aplicația Rack în proiectul nostru.
Adăugăm proiectul Rack ca referință remote în proiectul nostru și apoi îi facem checkout pe un branch separat:

```console
$ git remote add rack_remote https://github.com/rack/rack
$ git fetch rack_remote --no-tags
warning: no common commits
remote: Counting objects: 3184, done.
remote: Compressing objects: 100% (1465/1465), done.
remote: Total 3184 (delta 1952), reused 2770 (delta 1675)
Receiving objects: 100% (3184/3184), 677.42 KiB | 4 KiB/s, done.
Resolving deltas: 100% (1952/1952), done.
From https://github.com/rack/rack
 * [new branch]      build      -> rack_remote/build
 * [new branch]      master     -> rack_remote/master
 * [new branch]      rack-0.4   -> rack_remote/rack-0.4
 * [new branch]      rack-0.9   -> rack_remote/rack-0.9
$ git checkout -b rack_branch rack_remote/master
Branch rack_branch set up to track remote branch refs/remotes/rack_remote/master.
Switched to a new branch "rack_branch"
```

Acum avem rădăcina proiectului Rack pe branch-ul `rack_branch` și propriul nostru proiect pe branch-ul `master`.
Dacă faci checkout la unul și apoi la celălalt, vezi că au rădăcini de proiect diferite:

```console
$ ls
AUTHORS         KNOWN-ISSUES   Rakefile      contrib         lib
COPYING         README         bin           example         test
$ git checkout master
Switched to branch "master"
$ ls
README
```

E un concept cam ciudat.
Nu toate branch-urile din repository-ul tău trebuie neapărat să fie branch-uri ale aceluiași proiect.
Nu e ceva obișnuit, pentru că rareori ajută, dar e destul de ușor ca branch-urile să conțină istorice complet diferite.

În cazul ăsta, vrem să aducem proiectul Rack în proiectul nostru `master`, ca subfolder.
În Git putem face asta cu `git read-tree`.
Vei afla mai multe despre `read-tree` și prietenii lui în [Git pe dinăuntru](git-internals.md), dar deocamdată ajunge să știi că citește tree-ul rădăcină al unui branch în zona ta de staging curentă și în folderul de lucru.
Tocmai ne-am întors pe branch-ul `master` și aducem branch-ul `rack_branch` în subfolderul `rack` al branch-ului `master` din proiectul nostru principal:

```console
$ git read-tree --prefix=rack/ -u rack_branch
```

Când facem commit, pare că avem toate fișierele Rack în subfolderul ăla, ca și cum le-am fi copiat dintr-o arhivă tar.
Partea interesantă e că putem face destul de ușor merge la modificări de pe un branch pe celălalt.
Deci, dacă proiectul Rack se actualizează, putem aduce modificările din upstream trecând pe branch-ul ăla și făcând pull:

```console
$ git checkout rack_branch
$ git pull
```

Apoi putem aduce modificările alea înapoi prin merge în branch-ul `master`.
Ca să aduci modificările și să ai mesajul de commit precompletat, folosește opțiunea `--squash`, plus opțiunea `-Xsubtree` a strategiei de merge recursive.
Strategia recursive e oricum cea implicită aici, dar o punem ca să fie clar.

```console
$ git checkout master
$ git merge --squash -s recursive -Xsubtree=rack rack_branch
Squash commit -- not updating HEAD
Automatic merge went well; stopped before committing as requested
```

Toate modificările din proiectul Rack au intrat prin merge și sunt gata să le faci commit local.
Poți face și invers: faci modificări în subfolderul `rack` de pe branch-ul `master` și apoi le aduci prin merge în branch-ul `rack_branch` mai târziu, ca să le trimiți maintainerilor sau să le dai push în upstream.

Asta ne dă o cale de a avea un flux de lucru oarecum asemănător cu cel cu submodule, fără să folosim submodule (despre care vom vorbi în [Submodule](#711-submodules)).
Putem ține în repository-ul nostru branch-uri cu alte proiecte înrudite și să le aducem din când în când în proiectul nostru printr-un merge cu subtree.
E frumos din anumite puncte de vedere, de exemplu tot codul e salvat într-un singur loc.
Are însă alte dezavantaje: e puțin mai complicat și e mai ușor să greșești când reintegrezi modificările sau să dai push din greșeală la un branch într-un repository care n-are legătură cu el.

Un alt lucru puțin ciudat e că, dacă vrei un diff între ce ai în subfolderul `rack` și codul de pe branch-ul `rack_branch` (ca să vezi dacă trebuie să faci merge între ele), nu poți folosi comanda `diff` obișnuită.
În schimb, trebuie să rulezi `git diff-tree` cu branch-ul cu care vrei să compari:

```console
$ git diff-tree -p rack_branch
```

Sau, ca să compari ce e în subfolderul `rack` cu ce era pe branch-ul `master` de pe server ultima dată când ai făcut fetch, poți rula:

```console
$ git diff-tree -p rack_remote/master
```

## 7.9 Rerere {#79-rerere}

Funcționalitatea `git rerere` e un fel de funcție ascunsă.
Numele vine de la „reuse recorded resolution” (refolosește rezolvarea înregistrată) și, cum sugerează numele, îți permite să-i ceri lui Git să țină minte cum ai rezolvat un conflict pe o bucată de cod (hunk), ca data viitoare când vede același conflict să-l rezolve automat în locul tău.

Sunt o mulțime de situații în care funcționalitatea asta poate fi foarte la îndemână.
Unul dintre exemplele pomenite în documentație e când vrei să te asiguri că un branch tematic care trăiește mult va intra până la urmă curat prin merge, dar nu vrei să ai o grămadă de commit-uri de merge intermediare care să-ți aglomereze istoricul commit-urilor.
Cu `rerere` activat, poți încerca din când în când un merge, rezolvi conflictele și apoi dai merge-ul înapoi.
Dacă faci asta în mod continuu, merge-ul final ar trebui să fie ușor, pentru că `rerere` poate face pur și simplu totul automat în locul tău.

Aceeași tactică se poate folosi dacă vrei să ții un branch mereu la zi prin rebase, ca să nu trebuiască să te lupți de fiecare dată cu aceleași conflicte de rebase.
Sau, dacă vrei să iei un branch la care ai făcut merge și ai rezolvat o grămadă de conflicte și apoi te hotărăști să-i faci rebase în schimb, probabil nu va trebui să rezolvi din nou toate aceleași conflicte.

O altă aplicație a lui `rerere` e când aduci din când în când prin merge o grămadă de branch-uri tematice aflate în evoluție într-un head care se poate testa, cum face des chiar proiectul Git.
Dacă testele pică, poți da înapoi merge-urile și le poți reface fără branch-ul tematic care a făcut testele să pice, fără să mai fie nevoie să rezolvi din nou conflictele.

Ca să activezi funcționalitatea `rerere`, trebuie doar să rulezi setarea asta de configurare:

```console
$ git config --global rerere.enabled true
```

O poți porni și creând folderul `.git/rr-cache` într-un anumit repository, dar setarea de configurare e mai clară și activează funcția global pentru tine.

Acum hai să vedem un exemplu simplu, asemănător cu cel de dinainte.
Să zicem că avem un fișier numit `hello.rb` care arată așa:

```ruby
#! /usr/bin/env ruby

def hello
  puts 'hello world'
end
```

Pe un branch schimbăm cuvântul „hello” în „hola”, apoi pe alt branch schimbăm „world” în „mundo”, exact ca înainte.

![Două branch-uri care modifică diferit aceeași parte a aceluiași fișier](pictures/rerere1.png "Figura 160. Două branch-uri care modifică diferit aceeași parte a aceluiași fișier")

Când facem merge între cele două branch-uri, vom primi un conflict de merge:

```console
$ git merge i18n-world
Auto-merging hello.rb
CONFLICT (content): Merge conflict in hello.rb
Recorded preimage for 'hello.rb'
Automatic merge failed; fix conflicts and then commit the result.
```

Ar trebui să observi acolo linia nouă `Recorded preimage for FILE`.
În rest, ar trebui să arate exact ca un conflict de merge obișnuit.
În punctul ăsta, `rerere` ne poate spune câteva lucruri.
De obicei, ai rula acum `git status` ca să vezi ce a intrat în conflict:

```console
$ git status
# On branch master
# Unmerged paths:
#   (use "git reset HEAD <file>..." to unstage)
#   (use "git add <file>..." to mark resolution)
#
#	both modified:      hello.rb
#
```

Însă `git rerere` îți va spune și pentru ce a înregistrat starea de dinainte de merge, cu `git rerere status`:

```console
$ git rerere status
hello.rb
```

Iar `git rerere diff` îți va arăta starea curentă a rezolvării: de la ce ai pornit și la ce ai ajuns după rezolvare.

```console
$ git rerere diff
--- a/hello.rb
+++ b/hello.rb
@@ -1,11 +1,11 @@
 #! /usr/bin/env ruby

 def hello
-<<<<<<<
-  puts 'hello mundo'
-=======
+<<<<<<< HEAD
   puts 'hola world'
->>>>>>>
+=======
+  puts 'hello mundo'
+>>>>>>> i18n-world
 end
```

De asemenea (și asta nu ține chiar de `rerere`), poți folosi `git ls-files -u` ca să vezi fișierele în conflict și versiunile de dinainte, din stânga și din dreapta:

```console
$ git ls-files -u
100644 39804c942a9c1f2c03dc7c5ebcd7f3e3a6b97519 1	hello.rb
100644 a440db6e8d1fd76ad438a49025a9ad9ce746f581 2	hello.rb
100644 54336ba847c3758ab604876419607e9443848474 3	hello.rb
```

Acum îl poți rezolva să fie doar `puts 'hola mundo'` și poți rula din nou `git rerere diff` ca să vezi ce va ține minte rerere:

```console
$ git rerere diff
--- a/hello.rb
+++ b/hello.rb
@@ -1,11 +1,7 @@
 #! /usr/bin/env ruby

 def hello
-<<<<<<<
-  puts 'hello mundo'
-=======
-  puts 'hola world'
->>>>>>>
+  puts 'hola mundo'
 end
```

Practic, asta spune că atunci când Git vede un conflict pe o bucată de cod dintr-un fișier `hello.rb` care are „hello mundo” pe o parte și „hola world” pe cealaltă, îl va rezolva ca „hola mundo”.

Acum îl putem marca drept rezolvat și îi putem face commit:

```console
$ git add hello.rb
$ git commit
Recorded resolution for 'hello.rb'.
[master 68e16e5] Merge branch 'i18n'
```

Poți vedea că a scris „Recorded resolution for FILE” (a înregistrat rezolvarea pentru FILE).

![Recorded resolution for FILE](pictures/rerere2.png "Figura 161. Recorded resolution for FILE")

Acum hai să anulăm merge-ul ăla și să-i facem în schimb rebase peste branch-ul `master`.
Putem muta branch-ul înapoi cu `git reset`, cum am văzut în [Reset pe înțelesul tuturor](#77-reset-demystified).

```console
$ git reset --hard HEAD^
HEAD is now at ad63f15 i18n the hello
```

Merge-ul nostru e anulat.
Acum hai să facem rebase la branch-ul tematic.

```console
$ git checkout i18n-world
Switched to branch 'i18n-world'

$ git rebase master
First, rewinding head to replay your work on top of it...
Applying: i18n one word
Using index info to reconstruct a base tree...
Falling back to patching base and 3-way merge...
Auto-merging hello.rb
CONFLICT (content): Merge conflict in hello.rb
Resolved 'hello.rb' using previous resolution.
Failed to merge in the changes.
Patch failed at 0001 i18n one word
```

Acum am primit același conflict de merge, cum ne așteptam, dar uită-te la linia `Resolved FILE using previous resolution`.
Dacă ne uităm în fișier, vom vedea că a fost deja rezolvat: nu mai are marcaje de conflict de merge.

```ruby
#! /usr/bin/env ruby

def hello
  puts 'hola mundo'
end
```

De asemenea, `git diff` îți va arăta cum a fost rezolvat din nou, automat:

```console
$ git diff
diff --cc hello.rb
index a440db6,54336ba..0000000
--- a/hello.rb
+++ b/hello.rb
@@@ -1,7 -1,7 +1,7 @@@
  #! /usr/bin/env ruby

  def hello
-   puts 'hola world'
 -  puts 'hello mundo'
++  puts 'hola mundo'
  end
```

![Conflict de merge rezolvat automat folosind rezolvarea anterioară](pictures/rerere3.png "Figura 162. Conflict de merge rezolvat automat folosind rezolvarea anterioară")

Poți să refaci și starea de conflict a fișierului cu `git checkout`:

```console
$ git checkout --conflict=merge hello.rb
$ cat hello.rb
#! /usr/bin/env ruby

def hello
<<<<<<< ours
  puts 'hola world'
=======
  puts 'hello mundo'
>>>>>>> theirs
end
```

Am văzut un exemplu de genul ăsta în [Merge avansat](#78-advanced-merging).
Deocamdată însă, hai să-l rezolvăm din nou, rulând pur și simplu încă o dată `git rerere`:

```console
$ git rerere
Resolved 'hello.rb' using previous resolution.
$ cat hello.rb
#! /usr/bin/env ruby

def hello
  puts 'hola mundo'
end
```

Am rezolvat din nou fișierul automat, folosind rezolvarea păstrată de `rerere`.
Acum poți să-l adaugi și să continui rebase-ul ca să-l termini.

```console
$ git add hello.rb
$ git rebase --continue
Applying: i18n one word
```

Deci, dacă refaci des merge-uri, vrei să ții un branch tematic la zi cu branch-ul `master` fără o tonă de merge-uri sau faci des rebase, poți porni `rerere` ca să-ți faci viața un pic mai ușoară.

## 7.10 Depanarea cu Git {#710-debugging-with-git}

Pe lângă faptul că e făcut în primul rând pentru controlul versiunilor, Git îți dă și câteva comenzi care te ajută să depanezi proiectele cu cod sursă.
Pentru că Git e gândit să se descurce cu aproape orice tip de conținut, uneltele astea sunt destul de generale, dar te pot ajuta deseori să vânezi un bug sau un vinovat când lucrurile merg prost.

### Adnotarea fișierelor {#file-annotation}

Dacă dai de un bug în cod și vrei să afli când a apărut și de ce, adnotarea fișierelor e deseori cea mai bună unealtă.
Îți arată care commit a modificat ultimul fiecare linie din orice fișier.
Deci dacă vezi că o metodă din codul tău are un bug, poți adnota fișierul cu `git blame` ca să afli care commit e responsabil pentru apariția liniei respective.

Exemplul următor folosește `git blame` ca să afle care commit și care committer (cel care a făcut commit-ul) sunt responsabili pentru liniile din `Makefile`-ul de pe nivelul de sus al kernelului Linux și, în plus, folosește opțiunea `-L` ca să limiteze rezultatul adnotării la liniile 69-82 din fișierul ăla:

```console
$ git blame -L 69,82 Makefile
b8b0618cf6fab (Cheng Renquan  2009-05-26 16:03:07 +0800 69) ifeq ("$(origin V)", "command line")
b8b0618cf6fab (Cheng Renquan  2009-05-26 16:03:07 +0800 70)   KBUILD_VERBOSE = $(V)
^1da177e4c3f4 (Linus Torvalds 2005-04-16 15:20:36 -0700 71) endif
^1da177e4c3f4 (Linus Torvalds 2005-04-16 15:20:36 -0700 72) ifndef KBUILD_VERBOSE
^1da177e4c3f4 (Linus Torvalds 2005-04-16 15:20:36 -0700 73)   KBUILD_VERBOSE = 0
^1da177e4c3f4 (Linus Torvalds 2005-04-16 15:20:36 -0700 74) endif
^1da177e4c3f4 (Linus Torvalds 2005-04-16 15:20:36 -0700 75)
066b7ed955808 (Michal Marek   2014-07-04 14:29:30 +0200 76) ifeq ($(KBUILD_VERBOSE),1)
066b7ed955808 (Michal Marek   2014-07-04 14:29:30 +0200 77)   quiet =
066b7ed955808 (Michal Marek   2014-07-04 14:29:30 +0200 78)   Q =
066b7ed955808 (Michal Marek   2014-07-04 14:29:30 +0200 79) else
066b7ed955808 (Michal Marek   2014-07-04 14:29:30 +0200 80)   quiet=quiet_
066b7ed955808 (Michal Marek   2014-07-04 14:29:30 +0200 81)   Q = @
066b7ed955808 (Michal Marek   2014-07-04 14:29:30 +0200 82) endif
```

Observă că primul câmp e SHA-1-ul parțial al commit-ului care a modificat ultimul linia respectivă.
Următoarele două câmpuri sunt valori extrase din commit-ul ăla (numele autorului și data la care l-a scris), așa că vezi ușor cine a modificat linia și când.
După ele vin numărul liniei și conținutul fișierului.
Observă și liniile cu commit-ul `^1da177e4c3f4`, unde prefixul `^` marchează liniile apărute în commit-ul inițial al repository-ului și care au rămas neschimbate de atunci.
E un pic derutant, pentru că deja ai văzut cel puțin trei moduri diferite în care Git folosește `^` ca să modifice SHA-1-ul unui commit, dar aici asta înseamnă.

Un alt lucru mișto la Git e că nu urmărește explicit redenumirile de fișiere.
Înregistrează snapshot-urile și apoi încearcă să-și dea seama implicit, după aceea, ce a fost redenumit.
Una dintre urmările interesante e că îi poți cere să-și dea seama și de tot felul de mutări de cod.
Dacă îi dai `-C` lui `git blame`, Git analizează fișierul pe care îl adnotezi și încearcă să afle de unde au venit inițial bucățile de cod din el, dacă au fost copiate din altă parte.
De exemplu, să zicem că refactorizezi un fișier numit `GITServerHandler.m` în mai multe fișiere, dintre care unul e `GITPackUpload.m`.
Dacă rulezi blame pe `GITPackUpload.m` cu opțiunea `-C`, poți vedea de unde au venit inițial secțiunile de cod:

```console
$ git blame -C -L 141,153 GITPackUpload.m
f344f58d GITServerHandler.m (Scott 2009-01-04 141)
f344f58d GITServerHandler.m (Scott 2009-01-04 142) - (void) gatherObjectShasFromC
f344f58d GITServerHandler.m (Scott 2009-01-04 143) {
70befddd GITServerHandler.m (Scott 2009-03-22 144)         //NSLog(@"GATHER COMMI
ad11ac80 GITPackUpload.m    (Scott 2009-03-24 145)
ad11ac80 GITPackUpload.m    (Scott 2009-03-24 146)         NSString *parentSha;
ad11ac80 GITPackUpload.m    (Scott 2009-03-24 147)         GITCommit *commit = [g
ad11ac80 GITPackUpload.m    (Scott 2009-03-24 148)
ad11ac80 GITPackUpload.m    (Scott 2009-03-24 149)         //NSLog(@"GATHER COMMI
ad11ac80 GITPackUpload.m    (Scott 2009-03-24 150)
56ef2caf GITServerHandler.m (Scott 2009-01-05 151)         if(commit) {
56ef2caf GITServerHandler.m (Scott 2009-01-05 152)                 [refDict setOb
56ef2caf GITServerHandler.m (Scott 2009-01-05 153)
```

Asta e foarte util.
În mod normal, primești drept commit original commit-ul în care ai copiat codul, pentru că atunci ai atins prima oară liniile alea în fișierul ăsta.
Git îți spune commit-ul original în care ai scris liniile, chiar dacă era în alt fișier.

### Căutarea binară {#binary-search}

Adnotarea unui fișier te ajută dacă știi de la început unde e problema.
Dacă nu știi ce se strică și au fost zeci sau sute de commit-uri de la ultima stare în care știi că mergea codul, probabil vei apela la `git bisect`.
Comanda `bisect` face o căutare binară prin istoricul commit-urilor, ca să te ajute să afli cât mai repede care commit a introdus o problemă.

Să zicem că tocmai ai dat drumul unei versiuni a codului tău în producție, primești rapoarte de bug despre ceva ce nu se întâmpla în mediul tău de dezvoltare și nu-ți poți imagina de ce face codul asta.
Te întorci la cod și se dovedește că poți reproduce problema, dar nu-ți dai seama ce merge prost.
Poți face *bisect* pe cod ca să afli.
Mai întâi rulezi `git bisect start` ca să pornești, apoi folosești `git bisect bad` ca să-i spui sistemului că commit-ul curent, pe care ești, e stricat.
Apoi trebuie să-i spui lui bisect care a fost ultima stare bună cunoscută, cu `git bisect good <good_commit>`:

```console
$ git bisect start
$ git bisect bad
$ git bisect good v1.0
Bisecting: 6 revisions left to test after this
[ecb6e1bc347ccecc5f9350d878ce677feb13d3b2] Error handling on repo
```

Git și-a dat seama că între commit-ul pe care l-ai marcat drept ultimul commit bun (v1.0) și versiunea stricată curentă sunt cam 12 commit-uri și ți-a făcut checkout la cel din mijloc.
În punctul ăsta poți rula testul ca să vezi dacă problema există la commit-ul ăsta.
Dacă există, atunci a apărut cândva înainte de commit-ul din mijloc; dacă nu, atunci problema a apărut cândva după commit-ul din mijloc.
Se dovedește că aici nu e nicio problemă, așa că îi spui asta lui Git tastând `git bisect good` și îți continui drumul:

```console
$ git bisect good
Bisecting: 3 revisions left to test after this
[b047b02ea83310a70fd603dc8cd7a6cd13d15c04] Secure this thing
```

Acum ești pe alt commit, la jumătatea drumului dintre cel pe care tocmai l-ai testat și commit-ul stricat.
Rulezi din nou testul și descoperi că commit-ul ăsta e stricat, așa că îi spui asta lui Git cu `git bisect bad`:

```console
$ git bisect bad
Bisecting: 1 revisions left to test after this
[f71ce38690acf49c1f3c9bea38e09d82a5ce6014] Drop exceptions table
```

Commit-ul ăsta e în regulă, iar acum Git are toate informațiile de care are nevoie ca să stabilească unde a apărut problema.
Îți spune SHA-1-ul primului commit stricat și îți arată câteva informații despre commit și ce fișiere au fost modificate în el, ca să-ți dai seama ce s-a întâmplat de a apărut bug-ul ăsta:

```console
$ git bisect good
b047b02ea83310a70fd603dc8cd7a6cd13d15c04 is first bad commit
commit b047b02ea83310a70fd603dc8cd7a6cd13d15c04
Author: PJ Hyett <pjhyett@example.com>
Date:   Tue Jan 27 14:48:32 2009 -0800

    Secure this thing

:040000 040000 40ee3e7821b895e52c1695092db9bdc4c61d1730
f24d3c6ebcfc639b1a3814550e62d60b8e68a8e4 M  config
```

Când ai terminat, ar trebui să rulezi `git bisect reset` ca să-ți resetezi HEAD-ul unde erai înainte să începi, altfel vei ajunge într-o stare ciudată:

```console
$ git bisect reset
```

E o unealtă puternică, ce te poate ajuta să verifici în câteva minute sute de commit-uri ca să găsești unde a apărut un bug.
De fapt, dacă ai un script care iese cu 0 dacă proiectul e bun sau cu altceva decât 0 dacă proiectul e stricat, poți automatiza complet `git bisect`.
Mai întâi îi spui din nou intervalul pentru bisect, dându-i commit-urile cunoscute ca stricat și ca bun.
Dacă vrei, poți face asta listându-le la comanda `bisect start`, întâi commit-ul cunoscut ca stricat și apoi pe cel cunoscut ca bun:

```console
$ git bisect start HEAD v1.0
$ git bisect run test-error.sh
```

Așa se rulează automat `test-error.sh` pe fiecare commit la care se face checkout, până când Git găsește primul commit stricat.
Poți rula și ceva de genul `make` sau `make tests`, sau orice ai care îți rulează teste automate.

## 7.11 Submodule {#711-submodules}

Se întâmplă des ca, în timp ce lucrezi la un proiect, să ai nevoie să folosești alt proiect din interiorul lui.
Poate e o bibliotecă dezvoltată de altcineva sau pe care o dezvolți tu separat și o folosești în mai multe proiecte părinte.
În situațiile astea apare o problemă des întâlnită: vrei să poți trata cele două proiecte ca separate, dar totuși să-l poți folosi pe unul din interiorul celuilalt.

Uite un exemplu.
Să zicem că dezvolți un site și creezi feed-uri Atom.
În loc să-ți scrii propriul cod care generează Atom, te hotărăști să folosești o bibliotecă.
Probabil va trebui fie să incluzi codul ăsta dintr-o bibliotecă comună, cum ar fi o instalare CPAN sau un gem Ruby, fie să copiezi codul sursă în arborele propriului proiect.
Problema cu includerea bibliotecii e că e greu s-o personalizezi în vreun fel și deseori și mai greu s-o pui în producție, pentru că trebuie să te asiguri că fiecare client are biblioteca respectivă.
Problema cu copierea codului în proiectul tău e că orice modificări proprii pe care le faci sunt greu de adus prin merge atunci când apar modificări în upstream.

Git rezolvă problema asta cu ajutorul submodulelor.
Submodulele îți permit să ții un repository Git ca subfolder al altui repository Git.
Astfel poți clona alt repository în proiectul tău și îți poți ține commit-urile separat.

### Primii pași cu submodulele {#starting-with-submodules}

Vom trece prin dezvoltarea unui proiect simplu, împărțit într-un proiect principal și câteva subproiecte.

Hai să începem prin a adăuga un repository Git existent ca submodul al repository-ului la care lucrăm.
Ca să adaugi un submodul nou, folosești comanda `git submodule add` cu URL-ul absolut sau relativ al proiectului pe care vrei să începi să-l urmărești.
În exemplul ăsta vom adăuga o bibliotecă numită „DbConnector”.

```console
$ git submodule add https://github.com/chaconinc/DbConnector
Cloning into 'DbConnector'...
remote: Counting objects: 11, done.
remote: Compressing objects: 100% (10/10), done.
remote: Total 11 (delta 0), reused 11 (delta 0)
Unpacking objects: 100% (11/11), done.
Checking connectivity... done.
```

Implicit, submodulele adaugă subproiectul într-un folder cu același nume ca repository-ul, în cazul ăsta „DbConnector”.
Poți adăuga o altă cale la sfârșitul comenzii dacă vrei să ajungă în altă parte.

Dacă rulezi `git status` în punctul ăsta, vei observa câteva lucruri.

```console
$ git status
On branch master
Your branch is up-to-date with 'origin/master'.

Changes to be committed:
  (use "git reset HEAD <file>..." to unstage)

	new file:   .gitmodules
	new file:   DbConnector
```

Mai întâi ar trebui să observi fișierul nou `.gitmodules`.
E un fișier de configurare care păstrează legătura dintre URL-ul proiectului și subfolderul local în care l-ai adus:

```ini
[submodule "DbConnector"]
	path = DbConnector
	url = https://github.com/chaconinc/DbConnector
```

Dacă ai mai multe submodule, vei avea mai multe intrări în fișierul ăsta.
E important de reținut că fișierul ăsta e sub controlul versiunilor, împreună cu celelalte fișiere, la fel ca fișierul `.gitignore`.
Îi dai push și pull împreună cu restul proiectului.
Așa știu ceilalți oameni care clonează proiectul de unde să ia proiectele submodulelor.

> [!NOTE]
> Pentru că URL-ul din fișierul .gitmodules e primul de unde vor încerca ceilalți să cloneze/facă fetch, asigură-te, dacă se poate, că folosești un URL la care au acces.
> De exemplu, dacă tu dai push la alt URL decât cel de unde ar face ceilalți pull, folosește-l pe cel la care au acces ceilalți.
> Poți suprascrie local valoarea asta cu `git config submodule.DbConnector.url PRIVATE_URL`, pentru uzul tău.
> Când se potrivește, un URL relativ poate fi de ajutor.

Cealaltă intrare din rezultatul lui `git status` e folderul proiectului.
Dacă rulezi `git diff` pe el, vezi ceva interesant:

```console
$ git diff --cached DbConnector
diff --git a/DbConnector b/DbConnector
new file mode 160000
index 0000000..c3f01dc
--- /dev/null
+++ b/DbConnector
@@ -0,0 +1 @@
+Subproject commit c3f01dc8862123d317dd46284b05b6892c7b29bc
```

Deși `DbConnector` e un subfolder în folderul tău de lucru, Git îl vede ca submodul și nu-i urmărește conținutul când nu ești în folderul ăla.
În schimb, Git îl vede ca pe un anumit commit din repository-ul respectiv.

Dacă vrei un diff ceva mai frumos, îi poți da opțiunea `--submodule` lui `git diff`.

```console
$ git diff --cached --submodule
diff --git a/.gitmodules b/.gitmodules
new file mode 100644
index 0000000..71fc376
--- /dev/null
+++ b/.gitmodules
@@ -0,0 +1,3 @@
+[submodule "DbConnector"]
+       path = DbConnector
+       url = https://github.com/chaconinc/DbConnector
Submodule DbConnector 0000000...c3f01dc (new submodule)
```

Când faci commit, vezi ceva de genul ăsta:

```console
$ git commit -am 'Add DbConnector module'
[master fb9093c] Add DbConnector module
 2 files changed, 4 insertions(+)
 create mode 100644 .gitmodules
 create mode 160000 DbConnector
```

Observă modul `160000` al intrării `DbConnector`.
E un mod special în Git, care înseamnă practic că înregistrezi un commit ca intrare de folder, nu ca subfolder sau ca fișier.

În sfârșit, dă push la modificările astea:

```console
$ git push origin master
```

### Clonarea unui proiect cu submodule {#cloning-a-project-with-submodules}

Acum vom clona un proiect care are un submodul în el.
Când clonezi un astfel de proiect, implicit primești folderele care conțin submodule, dar încă niciunul dintre fișierele din ele:

```console
$ git clone https://github.com/chaconinc/MainProject
Cloning into 'MainProject'...
remote: Counting objects: 14, done.
remote: Compressing objects: 100% (13/13), done.
remote: Total 14 (delta 1), reused 13 (delta 0)
Unpacking objects: 100% (14/14), done.
Checking connectivity... done.
$ cd MainProject
$ ls -la
total 16
drwxr-xr-x   9 schacon  staff  306 Sep 17 15:21 .
drwxr-xr-x   7 schacon  staff  238 Sep 17 15:21 ..
drwxr-xr-x  13 schacon  staff  442 Sep 17 15:21 .git
-rw-r--r--   1 schacon  staff   92 Sep 17 15:21 .gitmodules
drwxr-xr-x   2 schacon  staff   68 Sep 17 15:21 DbConnector
-rw-r--r--   1 schacon  staff  756 Sep 17 15:21 Makefile
drwxr-xr-x   3 schacon  staff  102 Sep 17 15:21 includes
drwxr-xr-x   4 schacon  staff  136 Sep 17 15:21 scripts
drwxr-xr-x   4 schacon  staff  136 Sep 17 15:21 src
$ cd DbConnector/
$ ls
$
```

Folderul `DbConnector` e acolo, dar e gol.
Trebuie să rulezi două comenzi din proiectul principal: `git submodule init`, ca să-ți inițializezi fișierul local de configurare, și `git submodule update`, ca să aduci toate datele din proiectul ăla și să faci checkout la commit-ul potrivit, cel trecut în superproiectul tău:

```console
$ git submodule init
Submodule 'DbConnector' (https://github.com/chaconinc/DbConnector) registered for path 'DbConnector'
$ git submodule update
Cloning into 'DbConnector'...
remote: Counting objects: 11, done.
remote: Compressing objects: 100% (10/10), done.
remote: Total 11 (delta 0), reused 11 (delta 0)
Unpacking objects: 100% (11/11), done.
Checking connectivity... done.
Submodule path 'DbConnector': checked out 'c3f01dc8862123d317dd46284b05b6892c7b29bc'
```

Acum subfolderul `DbConnector` e exact în starea în care era când i-ai făcut commit mai devreme.

Există însă și un alt mod de a face asta, puțin mai simplu.
Dacă îi dai `--recurse-submodules` comenzii `git clone`, va inițializa și va actualiza automat fiecare submodul din repository, inclusiv submodulele îmbricate, dacă vreunul dintre submodulele din repository are la rândul lui submodule.

```console
$ git clone --recurse-submodules https://github.com/chaconinc/MainProject
Cloning into 'MainProject'...
remote: Counting objects: 14, done.
remote: Compressing objects: 100% (13/13), done.
remote: Total 14 (delta 1), reused 13 (delta 0)
Unpacking objects: 100% (14/14), done.
Checking connectivity... done.
Submodule 'DbConnector' (https://github.com/chaconinc/DbConnector) registered for path 'DbConnector'
Cloning into 'DbConnector'...
remote: Counting objects: 11, done.
remote: Compressing objects: 100% (10/10), done.
remote: Total 11 (delta 0), reused 11 (delta 0)
Unpacking objects: 100% (11/11), done.
Checking connectivity... done.
Submodule path 'DbConnector': checked out 'c3f01dc8862123d317dd46284b05b6892c7b29bc'
```

Dacă ai clonat deja proiectul și ai uitat de `--recurse-submodules`, poți combina pașii `git submodule init` și `git submodule update` rulând `git submodule update --init`.
Ca să inițializezi, să aduci și să faci checkout și la eventualele submodule îmbricate, poți folosi varianta sigură `git submodule update --init --recursive`.

### Cum lucrezi la un proiect cu submodule {#working-on-a-project-with-submodules}

Acum avem o copie a unui proiect cu submodule și vom colabora cu colegii de echipă atât la proiectul principal, cât și la proiectul submodulului.

#### Cum aduci modificările din upstream de pe remote-ul submodulului {#pulling-in-upstream-changes-from-the-submodule-remote}

Cel mai simplu mod de a folosi submodule într-un proiect ar fi dacă doar ai consuma un subproiect și ai vrea să primești din când în când actualizări de la el, dar fără să modifici de fapt nimic în copia ta.
Hai să trecem printr-un exemplu simplu.

Dacă vrei să verifici dacă e muncă nouă într-un submodul, poți intra în folderul lui, rula `git fetch` și face `git merge` cu branch-ul din upstream, ca să actualizezi codul local.

```console
$ git fetch
From https://github.com/chaconinc/DbConnector
   c3f01dc..d0354fc  master     -> origin/master
$ git merge origin/master
Updating c3f01dc..d0354fc
Fast-forward
 scripts/connect.sh | 1 +
 src/db.c           | 1 +
 2 files changed, 2 insertions(+)
```

Acum, dacă te întorci în proiectul principal și rulezi `git diff --submodule`, poți vedea că submodulul a fost actualizat și primești o listă cu commit-urile adăugate în el.
Dacă nu vrei să tastezi `--submodule` de fiecare dată când rulezi `git diff`, îl poți face formatul implicit punând valoarea de configurare `diff.submodule` pe „log”.

```console
$ git config --global diff.submodule log
$ git diff
Submodule DbConnector c3f01dc..d0354fc:
  > more efficient db routine
  > better connection routine
```

Dacă faci commit în punctul ăsta, vei fixa submodulul pe codul nou atunci când ceilalți își actualizează proiectul.

Există și un mod mai ușor de a face asta, dacă preferi să nu faci de mână fetch și merge în subfolder.
Dacă rulezi `git submodule update --remote`, Git va intra în submodulele tale și va face fetch și actualizarea în locul tău.

```console
$ git submodule update --remote DbConnector
remote: Counting objects: 4, done.
remote: Compressing objects: 100% (2/2), done.
remote: Total 4 (delta 2), reused 4 (delta 2)
Unpacking objects: 100% (4/4), done.
From https://github.com/chaconinc/DbConnector
   3f19983..d0354fc  master     -> origin/master
Submodule path 'DbConnector': checked out 'd0354fc054692d3906c85c3af05ddce39a1c0644'
```

Implicit, comanda asta presupune că vrei să actualizezi copia la branch-ul implicit al repository-ului remote al submodulului (cel spre care arată `HEAD` pe remote).
Poți însă s-o setezi pe altceva, dacă vrei.
De exemplu, dacă vrei ca submodulul `DbConnector` să urmărească branch-ul „stable” al repository-ului respectiv, poți seta asta fie în fișierul `.gitmodules` (ca să-l urmărească și toți ceilalți), fie doar în fișierul tău local `.git/config`.
Hai s-o setăm în fișierul `.gitmodules`:

```console
$ git config -f .gitmodules submodule.DbConnector.branch stable

$ git submodule update --remote
remote: Counting objects: 4, done.
remote: Compressing objects: 100% (2/2), done.
remote: Total 4 (delta 2), reused 4 (delta 2)
Unpacking objects: 100% (4/4), done.
From https://github.com/chaconinc/DbConnector
   27cf5d3..c87d55d  stable -> origin/stable
Submodule path 'DbConnector': checked out 'c87d55d4c6d4b05ee34fbc8cb6f7bf4585ae6687'
```

Dacă lași deoparte `-f .gitmodules`, modificarea se va face doar pentru tine, dar probabil are mai mult sens să păstrezi informația asta în repository, ca s-o aibă și toți ceilalți.

Când rulăm `git status` acum, Git ne va arăta că avem „new commits” (commit-uri noi) în submodul.

```console
$ git status
On branch master
Your branch is up-to-date with 'origin/master'.

Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git checkout -- <file>..." to discard changes in working directory)

  modified:   .gitmodules
  modified:   DbConnector (new commits)

no changes added to commit (use "git add" and/or "git commit -a")
```

Dacă setezi opțiunea de configurare `status.submodulesummary`, Git îți va arăta și un scurt rezumat al modificărilor din submodule:

```console
$ git config status.submodulesummary 1

$ git status
On branch master
Your branch is up-to-date with 'origin/master'.

Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git checkout -- <file>..." to discard changes in working directory)

	modified:   .gitmodules
	modified:   DbConnector (new commits)

Submodules changed but not updated:

* DbConnector c3f01dc...c87d55d (4):
  > catch non-null terminated lines
```

Dacă rulezi acum `git diff`, putem vedea atât că am modificat fișierul `.gitmodules`, cât și că sunt mai multe commit-uri pe care le-am adus și care sunt gata să intre într-un commit în proiectul submodulului.

```console
$ git diff
diff --git a/.gitmodules b/.gitmodules
index 6fc0b3d..fd1cc29 100644
--- a/.gitmodules
+++ b/.gitmodules
@@ -1,3 +1,4 @@
 [submodule "DbConnector"]
        path = DbConnector
        url = https://github.com/chaconinc/DbConnector
+       branch = stable
 Submodule DbConnector c3f01dc..c87d55d:
  > catch non-null terminated lines
  > more robust error handling
  > more efficient db routine
  > better connection routine
```

E destul de mișto, pentru că putem vedea efectiv log-ul commit-urilor pe care urmează să le salvăm în submodul.
După commit, poți vedea informația asta și mai târziu, când rulezi `git log -p`.

```console
$ git log -p --submodule
commit 0a24cfc121a8a3c118e0105ae4ae4c00281cf7ae
Author: Scott Chacon <schacon@gmail.com>
Date:   Wed Sep 17 16:37:02 2014 +0200

    updating DbConnector for bug fixes

diff --git a/.gitmodules b/.gitmodules
index 6fc0b3d..fd1cc29 100644
--- a/.gitmodules
+++ b/.gitmodules
@@ -1,3 +1,4 @@
 [submodule "DbConnector"]
        path = DbConnector
        url = https://github.com/chaconinc/DbConnector
+       branch = stable
Submodule DbConnector c3f01dc..c87d55d:
  > catch non-null terminated lines
  > more robust error handling
  > more efficient db routine
  > better connection routine
```

Implicit, Git va încerca să actualizeze **toate** submodulele când rulezi `git submodule update --remote`.
Dacă ai multe, s-ar putea să vrei să dai doar numele submodulului pe care vrei să încerci să-l actualizezi.

#### Cum aduci modificările din upstream de pe remote-ul proiectului {#pulling-upstream-changes-from-the-project-remote}

Hai să ne punem acum în pielea colegului tău, care are propria clonă locală a repository-ului MainProject.
Nu ajunge să ruleze pur și simplu `git pull` ca să primească modificările pe care tocmai le-ai salvat într-un commit:

```console
$ git pull
From https://github.com/chaconinc/MainProject
   fb9093c..0a24cfc  master     -> origin/master
Fetching submodule DbConnector
From https://github.com/chaconinc/DbConnector
   c3f01dc..c87d55d  stable     -> origin/stable
Updating fb9093c..0a24cfc
Fast-forward
 .gitmodules         | 2 +-
 DbConnector         | 2 +-
 2 files changed, 2 insertions(+), 2 deletions(-)

$ git status
 On branch master
Your branch is up-to-date with 'origin/master'.
Changes not staged for commit:
  (use "git add <file>..." to update what will be committed)
  (use "git checkout -- <file>..." to discard changes in working directory)

	modified:   DbConnector (new commits)

Submodules changed but not updated:

* DbConnector c87d55d...c3f01dc (4):
  < catch non-null terminated lines
  < more robust error handling
  < more efficient db routine
  < better connection routine

no changes added to commit (use "git add" and/or "git commit -a")
```

Implicit, comanda `git pull` aduce recursiv modificările submodulelor, cum vedem în rezultatul primei comenzi de mai sus.
Totuși, nu **actualizează** submodulele.
Asta se vede din rezultatul comenzii `git status`, care arată că submodulul e „modified” (modificat) și are „new commits”.
Mai mult, parantezele care arată commit-urile noi sunt îndreptate spre stânga (\<), ceea ce înseamnă că acele commit-uri sunt înregistrate în MainProject, dar nu sunt în copia locală a lui `DbConnector`.
Ca să termini actualizarea, trebuie să rulezi `git submodule update`:

```console
$ git submodule update --init --recursive
Submodule path 'vendor/plugins/demo': checked out '48679c6302815f6c76f1fe30625d795d9e55fc56'

$ git status
 On branch master
Your branch is up-to-date with 'origin/master'.
nothing to commit, working tree clean
```

Reține că, pentru siguranță, ar trebui să rulezi `git submodule update` cu flag-ul `--init`, în caz că prin commit-urile din MainProject pe care tocmai le-ai adus s-au adăugat submodule noi, și cu flag-ul `--recursive`, dacă vreun submodul are submodule îmbricate.

Dacă vrei să automatizezi procesul ăsta, poți adăuga flag-ul `--recurse-submodules` la comanda `git pull` (de la Git 2.14).
Asta îl face pe Git să ruleze `git submodule update` imediat după pull, punând submodulele în starea corectă.
Mai mult, dacă vrei ca Git să facă pull mereu cu `--recurse-submodules`, poți pune opțiunea de configurare `submodule.recurse` pe `true` (asta merge pentru `git pull` de la Git 2.15).
Opțiunea asta îl face pe Git să folosească flag-ul `--recurse-submodules` la toate comenzile care îl suportă (în afară de `clone`).

Există o situație specială care poate apărea când aduci actualizările superproiectului: s-ar putea ca repository-ul din upstream să fi schimbat URL-ul submodulului în fișierul `.gitmodules`, într-unul dintre commit-urile pe care le aduci.
Asta se poate întâmpla, de exemplu, dacă proiectul submodulului își schimbă platforma de hosting.
În cazul ăsta, e posibil ca `git pull --recurse-submodules` sau `git submodule update` să eșueze, dacă superproiectul face referire la un commit al submodulului care nu se găsește pe remote-ul submodulului configurat local în repository-ul tău.
Ca să rezolvi situația asta, e nevoie de comanda `git submodule sync`:

```console
# copy the new URL to your local config
$ git submodule sync --recursive
# update the submodule from the new URL
$ git submodule update --init --recursive
```

#### Cum lucrezi într-un submodul {#working-on-a-submodule}

E foarte probabil ca, dacă folosești submodule, s-o faci pentru că vrei cu adevărat să lucrezi la codul din submodul în același timp în care lucrezi la codul din proiectul principal (sau în mai multe submodule).
Altfel, probabil ai folosi în schimb un sistem mai simplu de gestionare a dependențelor (cum ar fi Maven sau Rubygems).

Deci acum hai să trecem printr-un exemplu în care facem modificări în submodul în același timp cu proiectul principal și le salvăm în commit-uri și le publicăm tot în același timp.

Până acum, când am rulat comanda `git submodule update` ca să aducem modificări din repository-urile submodulelor, Git lua modificările și actualiza fișierele din subfolder, dar lăsa sub-repository-ul în ce se numește starea de „HEAD detașat” (detached HEAD).
Asta înseamnă că nu există niciun branch local de lucru (cum ar fi `master`, de exemplu) care să urmărească modificările.
Fără un branch de lucru care să urmărească modificările, chiar dacă faci commit la modificări în submodul, e destul de posibil ca ele să se piardă data viitoare când rulezi `git submodule update`.
Trebuie să faci niște pași în plus dacă vrei ca modificările dintr-un submodul să fie urmărite.

Ca să-ți configurezi submodulul astfel încât să intri și să meșterești mai ușor în el, trebuie să faci două lucruri.
Trebuie să intri în fiecare submodul și să faci checkout la un branch pe care să lucrezi.
Apoi trebuie să-i spui lui Git ce să facă dacă ai făcut modificări și mai târziu `git submodule update --remote` aduce muncă nouă din upstream.
Opțiunile sunt să le aduci prin merge în munca ta locală sau să încerci să faci rebase la munca ta locală peste modificările noi.

Mai întâi, hai să intrăm în folderul submodulului și să facem checkout la un branch.

```console
$ cd DbConnector/
$ git checkout stable
Switched to branch 'stable'
```

Hai să încercăm să actualizăm submodulul cu opțiunea „merge”.
Ca s-o specificăm de mână, putem pur și simplu să adăugăm opțiunea `--merge` la apelul `update`.
Aici vom vedea că pe server a fost o modificare pentru submodulul ăsta și că a intrat prin merge.

```console
$ cd ..
$ git submodule update --remote --merge
remote: Counting objects: 4, done.
remote: Compressing objects: 100% (2/2), done.
remote: Total 4 (delta 2), reused 4 (delta 2)
Unpacking objects: 100% (4/4), done.
From https://github.com/chaconinc/DbConnector
   c87d55d..92c7337  stable     -> origin/stable
Updating c87d55d..92c7337
Fast-forward
 src/main.c | 1 +
 1 file changed, 1 insertion(+)
Submodule path 'DbConnector': merged in '92c7337b30ef9e0893e758dac2459d07362ab5ea'
```

Dacă intrăm în folderul `DbConnector`, avem deja modificările noi aduse prin merge în branch-ul nostru local `stable`.
Acum hai să vedem ce se întâmplă când facem o modificare locală proprie în bibliotecă și, în același timp, altcineva dă push la altă modificare în upstream.

```console
$ cd DbConnector/
$ vim src/db.c
$ git commit -am 'Unicode support'
[stable f906e16] Unicode support
 1 file changed, 1 insertion(+)
```

Acum, dacă actualizăm submodulul, putem vedea ce se întâmplă când am făcut o modificare locală, iar upstream-ul are și el o modificare pe care trebuie s-o încorporăm.

```console
$ cd ..
$ git submodule update --remote --rebase
First, rewinding head to replay your work on top of it...
Applying: Unicode support
Submodule path 'DbConnector': rebased into '5d60ef9bbebf5a0c1c1050f242ceeb54ad58da94'
```

Dacă uiți de `--rebase` sau `--merge`, Git va actualiza pur și simplu submodulul la ce e pe server și îți va reseta proiectul la o stare de HEAD detașat.

```console
$ git submodule update --remote
Submodule path 'DbConnector': checked out '5d60ef9bbebf5a0c1c1050f242ceeb54ad58da94'
```

Dacă se întâmplă asta, nu-ți face griji: poți pur și simplu să intri înapoi în folder, să faci din nou checkout la branch-ul tău (care va conține în continuare munca ta) și să faci de mână merge sau rebase cu `origin/stable` (sau cu ce branch remote vrei).

Dacă nu ai făcut commit la modificările din submodul și rulezi un `submodule update` care ar cauza probleme, Git va aduce modificările, dar nu va suprascrie munca nesalvată din folderul submodulului.

```console
$ git submodule update --remote
remote: Counting objects: 4, done.
remote: Compressing objects: 100% (3/3), done.
remote: Total 4 (delta 0), reused 4 (delta 0)
Unpacking objects: 100% (4/4), done.
From https://github.com/chaconinc/DbConnector
   5d60ef9..c75e92a  stable     -> origin/stable
error: Your local changes to the following files would be overwritten by checkout:
	scripts/setup.sh
Please, commit your changes or stash them before you can switch branches.
Aborting
Unable to checkout 'c75e92a2b3855c9e5b66f915308390d9db204aca' in submodule path 'DbConnector'
```

Dacă ai făcut modificări care intră în conflict cu ceva modificat în upstream, Git te va anunța când rulezi actualizarea.

```console
$ git submodule update --remote --merge
Auto-merging scripts/setup.sh
CONFLICT (content): Merge conflict in scripts/setup.sh
Recorded preimage for 'scripts/setup.sh'
Automatic merge failed; fix conflicts and then commit the result.
Unable to merge 'c75e92a2b3855c9e5b66f915308390d9db204aca' in submodule path 'DbConnector'
```

Poți intra în folderul submodulului și rezolva conflictul exact cum ai face-o de obicei.

#### Cum publici schimbările din submodule {#publishing-submodule-changes}

Acum avem câteva modificări în folderul submodulului.
Unele au fost aduse din upstream prin actualizări, altele au fost făcute local și încă nu sunt disponibile nimănui altcuiva, pentru că nu le-am dat încă push.

```console
$ git diff
Submodule DbConnector c87d55d..82d2ad3:
  > Merge from origin/stable
  > Update setup script
  > Unicode support
  > Remove unnecessary method
  > Add new option for conn pooling
```

Dacă facem commit în proiectul principal și îi dăm push fără să dăm push și la modificările din submodul, ceilalți care încearcă să facă checkout la modificările noastre vor avea probleme, pentru că nu vor avea de unde să ia modificările din submodul de care depinde proiectul.
Modificările alea vor exista doar în copia noastră locală.

Ca să te asiguri că nu se întâmplă asta, îi poți cere lui Git să verifice că tuturor submodulelor li s-a dat push cum trebuie înainte să dea push la proiectul principal.
Comanda `git push` primește argumentul `--recurse-submodules`, care poate fi pus fie pe „check”, fie pe „on-demand”.
Opțiunea „check” va face ca `push` să eșueze pur și simplu dacă la vreuna dintre modificările din submodule salvate în commit-uri nu s-a dat push.

```console
$ git push --recurse-submodules=check
The following submodule paths contain changes that can
not be found on any remote:
  DbConnector

Please try

	git push --recurse-submodules=on-demand

or cd to the path and use

	git push

to push them to a remote.
```

După cum vezi, ne dă și niște sfaturi utile despre ce am putea vrea să facem mai departe.
Varianta simplă e să intri în fiecare submodul și să dai de mână push pe remote-uri, ca să te asiguri că sunt disponibile în exterior, și apoi să încerci din nou push-ul ăsta.
Dacă vrei comportamentul „check” la toate push-urile, îl poți face implicit cu `git config push.recurseSubmodules check`.

Cealaltă opțiune e să folosești valoarea „on-demand”, care va încerca să facă asta în locul tău.

```console
$ git push --recurse-submodules=on-demand
Pushing submodule 'DbConnector'
Counting objects: 9, done.
Delta compression using up to 8 threads.
Compressing objects: 100% (8/8), done.
Writing objects: 100% (9/9), 917 bytes | 0 bytes/s, done.
Total 9 (delta 3), reused 0 (delta 0)
To https://github.com/chaconinc/DbConnector
   c75e92a..82d2ad3  stable -> stable
Counting objects: 2, done.
Delta compression using up to 8 threads.
Compressing objects: 100% (2/2), done.
Writing objects: 100% (2/2), 266 bytes | 0 bytes/s, done.
Total 2 (delta 1), reused 0 (delta 0)
To https://github.com/chaconinc/MainProject
   3d6d338..9a377d1  master -> master
```

După cum vezi acolo, Git a intrat în modulul `DbConnector` și i-a dat push înainte să dea push la proiectul principal.
Dacă push-ul submodulului eșuează din vreun motiv, va eșua și push-ul proiectului principal.
Poți face comportamentul ăsta implicit cu `git config push.recurseSubmodules on-demand`.

#### Merge la modificările din submodule {#merging-submodule-changes}

Dacă schimbi referința unui submodul în același timp cu altcineva, s-ar putea să dai de niște probleme.
Adică, dacă istoricele submodulului s-au despărțit și sunt salvate în commit-uri pe branch-uri care s-au despărțit într-un superproiect, s-ar putea să-ți ia ceva muncă să repari.

Dacă unul dintre commit-uri e strămoș direct al celuilalt (un merge fast-forward), Git îl va alege pur și simplu pe cel mai nou pentru merge, deci totul merge bine.

Git nu va încerca însă pentru tine nici măcar un merge banal.
Dacă commit-urile din submodul s-au despărțit și trebuie să faci merge între ele, vei primi ceva care arată așa:

```console
$ git pull
remote: Counting objects: 2, done.
remote: Compressing objects: 100% (1/1), done.
remote: Total 2 (delta 1), reused 2 (delta 1)
Unpacking objects: 100% (2/2), done.
From https://github.com/chaconinc/MainProject
   9a377d1..eb974f8  master     -> origin/master
Fetching submodule DbConnector
warning: Failed to merge submodule DbConnector (merge following commits not found)
Auto-merging DbConnector
CONFLICT (submodule): Merge conflict in DbConnector
Automatic merge failed; fix conflicts and then commit the result.
```

Practic, ce s-a întâmplat aici e că Git și-a dat seama că cele două branch-uri înregistrează puncte din istoricul submodulului care s-au despărțit și la care trebuie făcut merge.
Explică asta prin „merge following commits not found” (nu am găsit un commit de merge care să le urmeze), ceea ce e derutant, dar vom explica imediat de ce e așa.

Ca să rezolvi problema, trebuie să-ți dai seama în ce stare ar trebui să fie submodulul.
Ciudat e că Git nu-ți dă prea multe informații care să te ajute aici, nici măcar SHA-1-urile commit-urilor de pe cele două părți ale istoricului.
Din fericire, e simplu de aflat.
Dacă rulezi `git diff`, poți afla SHA-1-urile commit-urilor înregistrate pe ambele branch-uri la care încercai să faci merge.

```console
$ git diff
diff --cc DbConnector
index eb41d76,c771610..0000000
--- a/DbConnector
+++ b/DbConnector
```

Deci, în cazul ăsta, `eb41d76` e commit-ul din submodul pe care îl aveam **noi**, iar `c771610` e commit-ul pe care îl avea upstream-ul.
Dacă intrăm în folderul submodulului, ar trebui să fie deja pe `eb41d76`, pentru că merge-ul nu l-ar fi atins.
Dacă dintr-un motiv sau altul nu e, poți pur și simplu să creezi un branch care arată spre el și să-i faci checkout.

Ce contează e SHA-1-ul commit-ului de pe cealaltă parte.
La el va trebui să faci merge și să-l rezolvi.
Poți fie să încerci direct merge-ul cu SHA-1-ul, fie să creezi un branch pentru el și apoi să încerci să faci merge la branch.
Noi îți sugerăm a doua variantă, chiar și numai ca să ai un mesaj mai frumos la commit-ul de merge.

Deci intrăm în folderul submodulului, creăm un branch numit „try-merge” pornind de la al doilea SHA-1 din `git diff` și facem merge de mână.

```console
$ cd DbConnector

$ git rev-parse HEAD
eb41d764bccf88be77aced643c13a7fa86714135

$ git branch try-merge c771610

$ git merge try-merge
Auto-merging src/main.c
CONFLICT (content): Merge conflict in src/main.c
Recorded preimage for 'src/main.c'
Automatic merge failed; fix conflicts and then commit the result.
```

Aici am primit un conflict de merge real, așa că, dacă îl rezolvăm și îi facem commit, putem pur și simplu să actualizăm proiectul principal cu rezultatul.

```console
$ vim src/main.c (1)
$ git add src/main.c
$ git commit -am 'merged our changes'
Recorded resolution for 'src/main.c'.
[master 9fd905e] merged our changes

$ cd .. (2)
$ git diff (3)
diff --cc DbConnector
index eb41d76,c771610..0000000
--- a/DbConnector
+++ b/DbConnector
@@@ -1,1 -1,1 +1,1 @@@
- Subproject commit eb41d764bccf88be77aced643c13a7fa86714135
 -Subproject commit c77161012afbbe1f58b5053316ead08f4b7e6d1d
++Subproject commit 9fd905e5d7f45a0d4cbc43d1ee550f16a30e825a
$ git add DbConnector (4)

$ git commit -m "Merge Tom's Changes" (5)
[master 10d2c60] Merge Tom's Changes
```

1. Mai întâi rezolvăm conflictul.
2. Apoi ne întoarcem în folderul proiectului principal.
3. Putem verifica din nou SHA-1-urile.
4. Rezolvăm intrarea submodulului aflată în conflict.
5. Facem commit la merge.

Poate fi puțin derutant, dar chiar nu e foarte greu.

Interesant e că mai există un caz de care Git se ocupă.
Dacă în folderul submodulului există un commit de merge care conține în istoricul lui **ambele** commit-uri, Git ți-l va sugera ca posibilă soluție.
Vede că, la un moment dat în proiectul submodulului, cineva a făcut merge între branch-uri care conțin cele două commit-uri, așa că poate îl vei vrea pe ăla.

De aceea mesajul de eroare de mai devreme era „merge following commits not found”: pentru că nu putea face **asta**.
E derutant, pentru că cine s-ar aștepta să **încerce** măcar să facă asta?

Dacă găsește un singur commit de merge acceptabil, vei vedea ceva de genul ăsta:

```console
$ git merge origin/master
warning: Failed to merge submodule DbConnector (not fast-forward)
Found a possible merge resolution for the submodule:
 9fd905e5d7f45a0d4cbc43d1ee550f16a30e825a: > merged our changes
If this is correct simply add it to the index for example
by using:

  git update-index --cacheinfo 160000 9fd905e5d7f45a0d4cbc43d1ee550f16a30e825a "DbConnector"

which will accept this suggestion.
Auto-merging DbConnector
CONFLICT (submodule): Merge conflict in DbConnector
Automatic merge failed; fix conflicts and then commit the result.
```

Comanda sugerată de Git va actualiza indexul ca și cum ai fi rulat `git add` (ceea ce șterge conflictul) și apoi va face commit.
Probabil însă n-ar trebui să faci asta.
Poți la fel de ușor să intri în folderul submodulului, să vezi care e diferența, să faci fast-forward la commit-ul ăsta, să-l testezi cum trebuie și apoi să-i faci commit.

```console
$ cd DbConnector/
$ git merge 9fd905e
Updating eb41d76..9fd905e
Fast-forward

$ cd ..
$ git add DbConnector
$ git commit -am 'Fast forward to a common submodule child'
```

Asta face același lucru, dar măcar așa poți verifica că funcționează și ai codul în folderul submodulului când termini.

### Sfaturi pentru submodule {#submodule-tips}

Sunt câteva lucruri pe care le poți face ca să-ți fie puțin mai ușor să lucrezi cu submodule.

#### Submodule foreach {#submodule-foreach}

Există o comandă de submodule, `foreach`, care rulează o comandă oarecare în fiecare submodul.
Poate fi foarte utilă dacă ai mai multe submodule în același proiect.

De exemplu, să zicem că vrem să începem o funcționalitate nouă sau să reparăm un bug și avem muncă în desfășurare în mai multe submodule.
Putem pune ușor în stash toată munca din toate submodulele.

```console
$ git submodule foreach 'git stash'
Entering 'CryptoLibrary'
No local changes to save
Entering 'DbConnector'
Saved working directory and index state WIP on stable: 82d2ad3 Merge from origin/stable
HEAD is now at 82d2ad3 Merge from origin/stable
```

Apoi putem crea un branch nou și putem trece pe el în toate submodulele.

```console
$ git submodule foreach 'git checkout -b featureA'
Entering 'CryptoLibrary'
Switched to a new branch 'featureA'
Entering 'DbConnector'
Switched to a new branch 'featureA'
```

Ai prins ideea.
Un lucru foarte util pe care îl poți face e să produci un diff unificat frumos cu ce s-a schimbat în proiectul principal și în toate subproiectele.

```console
$ git diff; git submodule foreach 'git diff'
Submodule DbConnector contains modified content
diff --git a/src/main.c b/src/main.c
index 210f1ae..1f0acdc 100644
--- a/src/main.c
+++ b/src/main.c
@@ -245,6 +245,8 @@ static int handle_alias(int *argcp, const char ***argv)

      commit_pager_choice();

+     url = url_decode(url_orig);
+
      /* build alias_argv */
      alias_argv = xmalloc(sizeof(*alias_argv) * (argc + 1));
      alias_argv[0] = alias_string + 1;
Entering 'DbConnector'
diff --git a/src/db.c b/src/db.c
index 1aaefb6..5297645 100644
--- a/src/db.c
+++ b/src/db.c
@@ -93,6 +93,11 @@ char *url_decode_mem(const char *url, int len)
        return url_decode_internal(&url, len, NULL, &out, 0);
 }

+char *url_decode(const char *url)
+{
+       return url_decode_mem(url, strlen(url));
+}
+
 char *url_decode_parameter_name(const char **query)
 {
        struct strbuf out = STRBUF_INIT;
```

Aici putem vedea că definim o funcție într-un submodul și o apelăm în proiectul principal.
Evident, e un exemplu simplificat, dar sperăm că îți dă o idee despre cât de util poate fi.

#### Alias-uri utile {#useful-aliases}

S-ar putea să vrei să-ți faci niște alias-uri pentru unele dintre comenzile astea, pentru că pot fi destul de lungi și, pentru cele mai multe, nu poți seta opțiuni de configurare care să le facă implicite.
Am vorbit despre cum îți faci alias-uri Git în [Alias-uri în Git](git-basics.md#27-git-aliases), dar uite un exemplu de ce ai putea vrea să-ți setezi dacă ai de gând să lucrezi mult cu submodule în Git.

```console
$ git config alias.sdiff '!'"git diff && git submodule foreach 'git diff'"
$ git config alias.spush 'push --recurse-submodules=on-demand'
$ git config alias.supdate 'submodule update --remote --merge'
```

Așa poți rula pur și simplu `git supdate` când vrei să-ți actualizezi submodulele sau `git spush` ca să dai push cu verificarea dependențelor din submodule.

### Probleme cu submodulele {#issues-with-submodules}

Folosirea submodulelor nu merge totuși fără mici sughițuri.

#### Cum schimbi branch-urile {#switching-branches}

De exemplu, trecerea de pe un branch pe altul când ai submodule în ele poate fi și ea delicată cu versiunile de Git mai vechi de Git 2.13.
Dacă creezi un branch nou, adaugi acolo un submodul și apoi te întorci pe un branch fără submodulul ăla, rămâi totuși cu folderul submodulului, ca folder neurmărit:

```console
$ git --version
git version 2.12.2

$ git checkout -b add-crypto
Switched to a new branch 'add-crypto'

$ git submodule add https://github.com/chaconinc/CryptoLibrary
Cloning into 'CryptoLibrary'...
...

$ git commit -am 'Add crypto library'
[add-crypto 4445836] Add crypto library
 2 files changed, 4 insertions(+)
 create mode 160000 CryptoLibrary

$ git checkout master
warning: unable to rmdir CryptoLibrary: Directory not empty
Switched to branch 'master'
Your branch is up-to-date with 'origin/master'.

$ git status
On branch master
Your branch is up-to-date with 'origin/master'.

Untracked files:
  (use "git add <file>..." to include in what will be committed)

	CryptoLibrary/

nothing added to commit but untracked files present (use "git add" to track)
```

Nu e greu să ștergi folderul, dar poate fi puțin derutant să-l ai acolo.
Dacă îl ștergi și apoi te întorci pe branch-ul care are submodulul ăla, va trebui să rulezi `submodule update --init` ca să-l repopulezi.

```console
$ git clean -ffdx
Removing CryptoLibrary/

$ git checkout add-crypto
Switched to branch 'add-crypto'

$ ls CryptoLibrary/

$ git submodule update --init
Submodule path 'CryptoLibrary': checked out 'b8dda6aa182ea4464f3f3264b11e0268545172af'

$ ls CryptoLibrary/
Makefile	includes	scripts		src
```

Din nou, nu e chiar greu, dar poate fi puțin derutant.

Versiunile mai noi de Git (Git >= 2.13) simplifică toate astea adăugând la comanda `git checkout` flag-ul `--recurse-submodules`, care se ocupă să pună submodulele în starea potrivită pentru branch-ul pe care trecem.

```console
$ git --version
git version 2.13.3

$ git checkout -b add-crypto
Switched to a new branch 'add-crypto'

$ git submodule add https://github.com/chaconinc/CryptoLibrary
Cloning into 'CryptoLibrary'...
...

$ git commit -am 'Add crypto library'
[add-crypto 4445836] Add crypto library
 2 files changed, 4 insertions(+)
 create mode 160000 CryptoLibrary

$ git checkout --recurse-submodules master
Switched to branch 'master'
Your branch is up-to-date with 'origin/master'.

$ git status
On branch master
Your branch is up-to-date with 'origin/master'.

nothing to commit, working tree clean
```

Flag-ul `--recurse-submodules` al lui `git checkout` poate fi util și când lucrezi pe mai multe branch-uri în superproiect, fiecare cu submodulul tău arătând spre alte commit-uri.
Într-adevăr, dacă treci între branch-uri care înregistrează submodulul la commit-uri diferite, când rulezi `git status` submodulul va apărea ca „modified” și va indica „new commits”.
Asta pentru că, implicit, starea submodulului nu e păstrată când schimbi branch-urile.

Poate fi foarte derutant, așa că e o idee bună să rulezi mereu `git checkout --recurse-submodules` când proiectul tău are submodule.
Pentru versiunile mai vechi de Git, care nu au flag-ul `--recurse-submodules`, după checkout poți folosi `git submodule update --init --recursive` ca să pui submodulele în starea potrivită.

Din fericire, îi poți spune lui Git (>=2.14) să folosească mereu flag-ul `--recurse-submodules` setând opțiunea de configurare `submodule.recurse`: `git config submodule.recurse true`.
Cum am spus mai sus, asta îl face pe Git să intre recursiv în submodule la fiecare comandă care are opțiunea `--recurse-submodules` (în afară de `git clone`).

#### Cum treci de la subfoldere la submodule {#switching-from-subdirectories-to-submodules}

Cealaltă capcană importantă în care cad mulți oameni ține de trecerea de la subfoldere la submodule.
Dacă ai urmărit fișiere în proiect și vrei să le muți într-un submodul, trebuie să fii atent, altfel Git se va supăra pe tine.
Să presupunem că ai fișiere într-un subfolder al proiectului și vrei să-l transformi în submodul.
Dacă ștergi subfolderul și apoi rulezi `submodule add`, Git țipă la tine:

```console
$ rm -Rf CryptoLibrary/
$ git submodule add https://github.com/chaconinc/CryptoLibrary
'CryptoLibrary' already exists in the index
```

Trebuie mai întâi să scoți din staging folderul `CryptoLibrary`.
Apoi poți adăuga submodulul:

```console
$ git rm -r CryptoLibrary
$ git submodule add https://github.com/chaconinc/CryptoLibrary
Cloning into 'CryptoLibrary'...
remote: Counting objects: 11, done.
remote: Compressing objects: 100% (10/10), done.
remote: Total 11 (delta 0), reused 11 (delta 0)
Unpacking objects: 100% (11/11), done.
Checking connectivity... done.
```

Acum să presupunem că ai făcut asta pe un branch.
Dacă încerci să te întorci pe un branch unde fișierele alea sunt încă în tree-ul propriu-zis, nu într-un submodul, primești eroarea asta:

```console
$ git checkout master
error: The following untracked working tree files would be overwritten by checkout:
  CryptoLibrary/Makefile
  CryptoLibrary/includes/crypto.h
  ...
Please move or remove them before you can switch branches.
Aborting
```

Îl poți forța să schimbe branch-ul cu `checkout -f`, dar ai grijă să nu ai acolo modificări nesalvate, pentru că ar putea fi suprascrise de comanda asta.

```console
$ git checkout -f master
warning: unable to rmdir CryptoLibrary: Directory not empty
Switched to branch 'master'
```

Apoi, când te întorci, primești dintr-un motiv sau altul un folder `CryptoLibrary` gol, iar `git submodule update` s-ar putea nici el să nu-l repare.
S-ar putea să trebuiască să intri în folderul submodulului și să rulezi un `git checkout .` ca să-ți recuperezi toate fișierele.
Poți rula asta într-un script `submodule foreach`, ca să-l rulezi pentru mai multe submodule.

E important de reținut că, în ziua de azi, submodulele își țin toate datele Git în folderul `.git` al proiectului de sus, așa că, spre deosebire de versiunile mult mai vechi de Git, dacă distrugi folderul unui submodul nu pierzi niciun commit sau branch pe care îl aveai.

Cu uneltele astea, submodulele pot fi o metodă destul de simplă și eficientă de a lucra în același timp la mai multe proiecte înrudite, dar totuși separate.

## 7.12 Bundle-uri {#712-bundling}

Deși am vorbit despre modurile obișnuite de a transfera date Git prin rețea (HTTP, SSH etc.), mai există de fapt un mod, care nu se folosește des, dar care poate fi chiar destul de util.

Git poate „împacheta” (bundle) datele lui într-un singur fișier.
Asta poate fi util în diverse situații.
Poate rețeaua ta e picată și vrei să trimiți modificări colegilor.
Poate lucrezi undeva în afara biroului și nu ai acces la rețeaua locală din motive de securitate.
Poate tocmai ți s-a stricat placa wireless/ethernet.
Poate nu ai acces deocamdată la un server comun, vrei să trimiți cuiva actualizări pe email și nu vrei să transferi 40 de commit-uri prin `format-patch`.

Aici îți poate fi de ajutor comanda `git bundle`.
Comanda `bundle` va împacheta tot ce s-ar trimite normal prin rețea cu o comandă `git push` într-un fișier binar pe care îl poți trimite cuiva pe email sau îl poți pune pe un stick, iar apoi îl poți despacheta în alt repository.

Hai să vedem un exemplu simplu.
Să zicem că ai un repository cu două commit-uri:

```console
$ git log
commit 9a466c572fe88b195efd356c3f2bbeccdb504102
Author: Scott Chacon <schacon@gmail.com>
Date:   Wed Mar 10 07:34:10 2010 -0800

    Second commit

commit b1ec3248f39900d2a406049d762aa68e9641be25
Author: Scott Chacon <schacon@gmail.com>
Date:   Wed Mar 10 07:34:01 2010 -0800

    First commit
```

Dacă vrei să trimiți repository-ul ăla cuiva și nu ai acces la un repository în care să dai push sau pur și simplu nu vrei să configurezi unul, îl poți împacheta cu `git bundle create`.

```console
$ git bundle create repo.bundle HEAD master
Counting objects: 6, done.
Delta compression using up to 2 threads.
Compressing objects: 100% (2/2), done.
Writing objects: 100% (6/6), 441 bytes, done.
Total 6 (delta 0), reused 0 (delta 0)
```

Acum ai un fișier numit `repo.bundle` care are toate datele necesare ca să recreezi branch-ul `master` al repository-ului.
Cu comanda `bundle` trebuie să listezi fiecare referință sau interval anume de commit-uri pe care vrei să-l incluzi.
Dacă vrei ca bundle-ul să fie clonat în altă parte, ar trebui să adaugi și HEAD ca referință, cum am făcut aici.

Poți trimite fișierul ăsta `repo.bundle` cuiva pe email sau îl poți pune pe un stick USB și i-l duci pe jos.

De partea cealaltă, să zicem că ți s-a trimis fișierul ăsta `repo.bundle` și vrei să lucrezi la proiect.
Poți clona din fișierul binar într-un folder, cam la fel cum ai face-o de la un URL.

```console
$ git clone repo.bundle repo
Cloning into 'repo'...
...
$ cd repo
$ git log --oneline
9a466c5 Second commit
b1ec324 First commit
```

Dacă nu incluzi HEAD în referințe, trebuie să specifici și `-b master` sau orice branch e inclus, pentru că altfel nu va ști la ce branch să facă checkout.

Acum să zicem că faci trei commit-uri pe el și vrei să trimiți înapoi commit-urile noi printr-un bundle, pe un stick USB sau pe email.

```console
$ git log --oneline
71b84da Last commit - second repo
c99cf5b Fourth commit - second repo
7011d3d Third commit - second repo
9a466c5 Second commit
b1ec324 First commit
```

Mai întâi trebuie să stabilim intervalul de commit-uri pe care vrem să-l includem în bundle.
Spre deosebire de protocoalele de rețea, care își dau seama în locul nostru de setul minim de date de transferat prin rețea, aici va trebui să ne dăm seama de mână.
Ai putea, desigur, să faci același lucru și să împachetezi tot repository-ul, ceea ce va merge, dar e mai bine să împachetezi doar diferența, adică doar cele trei commit-uri pe care tocmai le-am făcut local.

Ca să faci asta, va trebui să calculezi diferența.
Cum am descris în [Intervale de commit-uri](#commit-ranges), poți specifica un interval de commit-uri în mai multe feluri.
Ca să obținem cele trei commit-uri pe care le avem pe branch-ul `master` și care nu erau pe branch-ul pe care l-am clonat inițial, putem folosi ceva de genul `origin/master..master` sau `master ^origin/master`.
Poți testa asta cu comanda `log`.

```console
$ git log --oneline master ^origin/master
71b84da Last commit - second repo
c99cf5b Fourth commit - second repo
7011d3d Third commit - second repo
```

Deci, acum că avem lista commit-urilor pe care vrem să le includem în bundle, hai să le împachetăm.
Facem asta cu comanda `git bundle create`, căreia îi dăm numele de fișier pe care vrem să-l aibă bundle-ul și intervalul de commit-uri pe care vrem să-l punem în el.

```console
$ git bundle create commits.bundle master ^9a466c5
Counting objects: 11, done.
Delta compression using up to 2 threads.
Compressing objects: 100% (3/3), done.
Writing objects: 100% (9/9), 775 bytes, done.
Total 9 (delta 0), reused 0 (delta 0)
```

Acum avem în folder un fișier `commits.bundle`.
Dacă îl luăm și îl trimitem partenerei noastre, ea îl poate importa în repository-ul original, chiar dacă între timp s-a mai lucrat acolo.

Când primește bundle-ul, îl poate inspecta ca să vadă ce conține, înainte să-l importe în repository-ul ei.
Prima comandă e `bundle verify`, care se asigură că fișierul e într-adevăr un bundle Git valid și că ai toți strămoșii necesari ca să-l reconstitui cum trebuie.

```console
$ git bundle verify ../commits.bundle
The bundle contains 1 ref
71b84daaf49abed142a373b6e5c59a22dc6560dc refs/heads/master
The bundle requires these 1 ref
9a466c572fe88b195efd356c3f2bbeccdb504102 second commit
../commits.bundle is okay
```

Dacă cel care a făcut bundle-ul ar fi împachetat doar ultimele două commit-uri pe care le-a făcut, nu pe toate trei, repository-ul original n-ar putea să-l importe, pentru că îi lipsește istoricul necesar.
Comanda `verify` ar fi arătat în schimb așa:

```console
$ git bundle verify ../commits-bad.bundle
error: Repository lacks these prerequisite commits:
error: 7011d3d8fc200abe0ad561c011c3852a4b7bbe95 Third commit - second repo
```

Primul nostru bundle e însă valid, așa că putem aduce commit-uri din el cu fetch.
Dacă vrei să vezi ce branch-uri sunt în bundle și pot fi importate, există și o comandă care doar listează head-urile:

```console
$ git bundle list-heads ../commits.bundle
71b84daaf49abed142a373b6e5c59a22dc6560dc refs/heads/master
```

Subcomanda `verify` îți va spune și ea head-urile.
Ideea e să vezi ce poate fi adus, ca să poți folosi comenzile `fetch` sau `pull` pentru a importa commit-uri din bundle-ul ăsta.
Aici vom aduce cu fetch branch-ul `master` din bundle într-un branch numit `other-master` din repository-ul nostru:

```console
$ git fetch ../commits.bundle master:other-master
From ../commits.bundle
 * [new branch]      master     -> other-master
```

Acum putem vedea că avem commit-urile importate pe branch-ul `other-master`, precum și commit-urile pe care le-am făcut între timp pe propriul nostru branch `master`.

```console
$ git log --oneline --decorate --graph --all
* 8255d41 (HEAD, master) Third commit - first repo
| * 71b84da (other-master) Last commit - second repo
| * c99cf5b Fourth commit - second repo
| * 7011d3d Third commit - second repo
|/
* 9a466c5 Second commit
* b1ec324 First commit
```

Deci `git bundle` poate fi foarte util ca să partajezi sau să faci operații de tip rețea atunci când nu ai rețeaua potrivită sau un repository comun pentru asta.

## 7.13 Replace {#713-replace}

Cum am subliniat și înainte, obiectele din baza de date de obiecte a lui Git nu se pot schimba, dar Git îți dă un mod interesant de a te *preface* că înlocuiești obiecte din baza lui de date cu alte obiecte.

Comanda `replace` îți permite să alegi un obiect din Git și să spui „de fiecare dată când faci referire la *obiectul ăsta*, prefă-te că e *alt* obiect”.
De cele mai multe ori, asta e utilă ca să înlocuiești un commit din istoric cu altul, fără să fie nevoie să reconstruiești tot istoricul cu, să zicem, `git filter-branch`.

De exemplu, să zicem că ai un istoric de cod uriaș și vrei să-ți împarți repository-ul într-un istoric scurt pentru programatorii noi și unul mult mai lung și mai mare pentru cei interesați de data mining (analiza datelor).
Poți altoi un istoric pe celălalt „înlocuind” cel mai vechi commit din linia nouă cu cel mai recent commit din cea veche.
E frumos, pentru că înseamnă că nu trebuie de fapt să rescrii fiecare commit din istoricul nou, cum ar trebui în mod normal ca să le unești (pentru că părinții influențează SHA-1-urile).

Hai să încercăm.
Luăm un repository existent, îl împărțim în două repository-uri, unul recent și unul istoric, și apoi vedem cum le putem recombina cu `replace`, fără să modificăm valorile SHA-1 din repository-ul recent.

Vom folosi un repository simplu, cu cinci commit-uri simple:

```console
$ git log --oneline
ef989d8 Fifth commit
c6e1e95 Fourth commit
9c68fdc Third commit
945704c Second commit
c1822cf First commit
```

Vrem să-l împărțim în două linii de istoric.
O linie merge de la commit-ul unu la commit-ul patru: asta va fi cea istorică.
A doua linie va avea doar commit-urile patru și cinci: asta va fi istoricul recent.

![Exemplu de istoric Git](pictures/replace1.png "Figura 163. Exemplu de istoric Git")

Ei bine, să creăm istoricul istoric e ușor: putem pur și simplu să punem un branch în istoric și apoi să dăm push la branch-ul ăla în branch-ul `master` al unui repository remote nou.

```console
$ git branch history c6e1e95
$ git log --oneline --decorate
ef989d8 (HEAD, master) Fifth commit
c6e1e95 (history) Fourth commit
9c68fdc Third commit
945704c Second commit
c1822cf First commit
```

![Crearea unui branch nou \`history\`](pictures/replace2.png "Figura 164. Crearea unui branch nou history")

Acum putem da push la noul branch `history` în branch-ul `master` al noului nostru repository:

```console
$ git remote add project-history https://github.com/schacon/project-history
$ git push project-history history:master
Counting objects: 12, done.
Delta compression using up to 2 threads.
Compressing objects: 100% (4/4), done.
Writing objects: 100% (12/12), 907 bytes, done.
Total 12 (delta 0), reused 0 (delta 0)
Unpacking objects: 100% (12/12), done.
To git@github.com:schacon/project-history.git
 * [new branch]      history -> master
```

OK, deci istoricul nostru e publicat.
Acum partea mai grea e să tăiem istoricul recent ca să fie mai mic.
Avem nevoie de o suprapunere, ca să putem înlocui un commit din unul cu un commit echivalent din celălalt, așa că îl vom tăia doar la commit-urile patru și cinci (deci commit-ul patru se suprapune).

```console
$ git log --oneline --decorate
ef989d8 (HEAD, master) Fifth commit
c6e1e95 (history) Fourth commit
9c68fdc Third commit
945704c Second commit
c1822cf First commit
```

În cazul ăsta e util să creăm un commit de bază care să aibă instrucțiuni despre cum se extinde istoricul, ca ceilalți programatori să știe ce să facă dacă ajung la primul commit din istoricul tăiat și au nevoie de mai mult.
Deci ce vom face e să creăm un obiect commit inițial, ca punct de bază, cu instrucțiuni, iar apoi să facem rebase la commit-urile rămase (patru și cinci) peste el.

Ca să facem asta, trebuie să alegem un punct în care să tăiem, care pentru noi e al treilea commit, adică `9c68fdc` în limbajul SHA.
Deci commit-ul nostru de bază va porni de la tree-ul ăla.
Putem crea commit-ul de bază cu comanda `commit-tree`, care primește doar un tree și ne dă înapoi SHA-1-ul unui obiect commit nou-nouț, fără părinte.

```console
$ echo 'Get history from blah blah blah' | git commit-tree 9c68fdc^{tree}
622e88e9cbfbacfb75b5279245b9fb38dfea10cf
```

> [!NOTE]
> Comanda `commit-tree` face parte dintr-un set de comenzi cărora li se spune de obicei comenzi „plumbing”.
> Sunt comenzi care, în general, nu sunt făcute ca să fie folosite direct, ci sunt folosite de **alte** comenzi Git ca să facă treburi mai mici.
> În ocaziile în care facem lucruri mai ciudate, ca ăsta, ne permit să facem lucruri de foarte jos nivel, dar nu sunt făcute pentru folosirea de zi cu zi.
> Poți citi mai multe despre comenzile plumbing în [Plumbing și porcelain](git-internals.md#101-plumbing-and-porcelain).

![Crearea unui commit de bază cu \`commit-tree\`](pictures/replace3.png "Figura 165. Crearea unui commit de bază cu commit-tree")

OK, deci acum că avem un commit de bază, putem face rebase la restul istoricului peste el, cu `git rebase --onto`.
Argumentul `--onto` va fi SHA-1-ul pe care tocmai l-am primit de la `commit-tree`, iar punctul de rebase va fi al treilea commit (părintele primului commit pe care vrem să-l păstrăm, `9c68fdc`):

```console
$ git rebase --onto 622e88 9c68fdc
First, rewinding head to replay your work on top of it...
Applying: fourth commit
Applying: fifth commit
```

![Rebase-ul istoricului peste commit-ul de bază](pictures/replace4.png "Figura 166. Rebase-ul istoricului peste commit-ul de bază")

OK, deci acum am rescris istoricul recent peste un commit de bază de unică folosință, care are acum în el instrucțiuni despre cum să reconstitui tot istoricul, dacă vrei.
Putem da push la istoricul ăsta nou într-un proiect nou, iar acum, când oamenii clonează repository-ul ăla, vor vedea doar cele mai recente două commit-uri și apoi un commit de bază cu instrucțiuni.

Hai să schimbăm acum rolurile și să fim cineva care clonează proiectul pentru prima dată și vrea tot istoricul.
Ca să obțină datele istoricului după ce clonează repository-ul ăsta tăiat, ar trebui să adauge un al doilea remote pentru repository-ul istoric și să facă fetch:

```console
$ git clone https://github.com/schacon/project
$ cd project

$ git log --oneline master
e146b5f Fifth commit
81a708d Fourth commit
622e88e Get history from blah blah blah

$ git remote add project-history https://github.com/schacon/project-history
$ git fetch project-history
From https://github.com/schacon/project-history
 * [new branch]      master     -> project-history/master
```

Acum colaboratorul ar avea commit-urile recente pe branch-ul `master` și commit-urile istorice pe branch-ul `project-history/master`.

```console
$ git log --oneline master
e146b5f Fifth commit
81a708d Fourth commit
622e88e Get history from blah blah blah

$ git log --oneline project-history/master
c6e1e95 Fourth commit
9c68fdc Third commit
945704c Second commit
c1822cf First commit
```

Ca să le combini, poți apela pur și simplu `git replace` cu commit-ul pe care vrei să-l înlocuiești și apoi cu commit-ul cu care vrei să-l înlocuiești.
Deci vrem să înlocuim commit-ul „fourth” (al patrulea) de pe branch-ul `master` cu commit-ul „fourth” de pe branch-ul `project-history/master`:

```console
$ git replace 81a708d c6e1e95
```

Acum, dacă te uiți la istoricul branch-ului `master`, pare să arate așa:

```console
$ git log --oneline master
e146b5f Fifth commit
81a708d Fourth commit
9c68fdc Third commit
945704c Second commit
c1822cf First commit
```

Mișto, nu?  Fără să schimbăm toate SHA-1-urile din upstream, am putut înlocui un commit din istoric cu un commit complet diferit, iar toate uneltele obișnuite (`bisect`, `blame` etc.) vor merge cum ne-am aștepta.

![Combinarea commit-urilor cu \`git replace\`](pictures/replace5.png "Figura 167. Combinarea commit-urilor cu git replace")

Interesant e că încă arată `81a708d` ca SHA-1, deși folosește de fapt datele commit-ului `c6e1e95`, cu care l-am înlocuit.
Chiar dacă rulezi o comandă ca `cat-file`, îți va arăta datele înlocuite:

```console
$ git cat-file -p 81a708d
tree 7bc544cf438903b65ca9104a1e30345eee6c083d
parent 9c68fdceee073230f19ebb8b5e7fc71b479c0252
author Scott Chacon <schacon@gmail.com> 1268712581 -0700
committer Scott Chacon <schacon@gmail.com> 1268712581 -0700

fourth commit
```

Ține minte că părintele real al lui `81a708d` era commit-ul nostru de umplutură (`622e88e`), nu `9c68fdce`, cum scrie aici.

Un alt lucru interesant e că datele astea sunt păstrate în referințele noastre:

```console
$ git for-each-ref
e146b5f14e79d4935160c0e83fb9ebe526b8da0d commit	refs/heads/master
c6e1e95051d41771a649f3145423f8809d1a74d4 commit	refs/remotes/history/master
e146b5f14e79d4935160c0e83fb9ebe526b8da0d commit	refs/remotes/origin/HEAD
e146b5f14e79d4935160c0e83fb9ebe526b8da0d commit	refs/remotes/origin/master
c6e1e95051d41771a649f3145423f8809d1a74d4 commit	refs/replace/81a708dd0e167a3f691541c7a6463343bc457040
```

Asta înseamnă că e ușor să partajăm înlocuirea cu alții, pentru că putem da push la ea pe server, iar ceilalți o pot descărca ușor.
Nu ajută prea mult în scenariul de altoire a istoricului prin care am trecut aici (pentru că oricum toată lumea ar descărca ambele istorice, deci de ce să le mai separăm?), dar poate fi util în alte situații.

## 7.14 Stocarea credențialelor {#714-credential-storage}

Dacă folosești transportul SSH ca să te conectezi la remote-uri, poți avea o cheie fără passphrase (parolă pentru cheie), care îți permite să transferi date în siguranță fără să tastezi numele de utilizator și parola.
Cu protocoalele HTTP însă asta nu se poate. Fiecare conexiune are nevoie de un nume de utilizator și o parolă.
E și mai greu la sistemele cu autentificare în doi pași, unde token-ul pe care îl folosești drept parolă e generat aleatoriu și imposibil de pronunțat.

Din fericire, Git are un sistem de credențiale care te poate ajuta cu asta.
Git vine din cutie cu câteva opțiuni:

- Implicit, nu ține deloc minte nimic în cache.
  La fiecare conexiune ți se vor cere numele de utilizator și parola.
- Modul „cache” ține credențialele în memorie o anumită perioadă de timp.
  Nicio parolă nu e salvată vreodată pe disc, iar ele sunt șterse din cache după 15 minute.
- Modul „store” salvează credențialele într-un fișier text simplu pe disc și nu expiră niciodată.
  Asta înseamnă că, până nu-ți schimbi parola la gazda Git, nu va mai trebui niciodată să-ți tastezi din nou credențialele.
  Dezavantajul abordării ăsteia e că parolele îți sunt păstrate în clar, într-un fișier simplu din folderul tău home.
- Dacă folosești macOS, Git vine cu un mod „osxkeychain”, care ține credențialele în keychain-ul securizat legat de contul tău de sistem.
  Metoda asta salvează credențialele pe disc și nu expiră niciodată, dar sunt criptate cu același sistem care păstrează certificatele HTTPS și completările automate din Safari.
- Dacă folosești Windows, poți activa funcția **Git Credential Manager** când instalezi [Git for Windows](https://gitforwindows.org/) sau poți instala separat [cel mai nou GCM](https://github.com/git-ecosystem/git-credential-manager/releases/latest), ca serviciu de sine stătător.
  E asemănător cu helper-ul „osxkeychain” descris mai sus, dar folosește Windows Credential Store ca să gestioneze informațiile sensibile.
  Poate oferi credențiale și pentru WSL1 sau WSL2.
  Vezi [instrucțiunile de instalare GCM](https://github.com/git-ecosystem/git-credential-manager#readme) pentru mai multe informații.

Poți alege una dintre metodele astea setând o valoare de configurare Git:

```console
$ git config --global credential.helper cache
```

Unele dintre helper-ele astea au opțiuni.
Helper-ul „store” poate primi argumentul `--file <path>`, care stabilește unde e salvat fișierul text simplu (implicit e `~/.git-credentials`).
Helper-ul „cache” acceptă opțiunea `--timeout <seconds>`, care schimbă cât timp rămâne pornit daemonul lui (implicit e „900”, adică 15 minute).
Uite un exemplu de cum ai configura helper-ul „store” cu un nume de fișier personalizat:

```console
$ git config --global credential.helper 'store --file ~/.my-credentials'
```

Git îți permite chiar să configurezi mai multe helper-e.
Când caută credențiale pentru o anumită gazdă, Git le întreabă pe rând și se oprește după primul răspuns primit.
Când salvează credențiale, Git trimite numele de utilizator și parola la **toate** helper-ele din listă, iar ele pot alege ce fac cu ele.
Uite cum ar arăta un `.gitconfig` dacă ai avea un fișier de credențiale pe un stick, dar ai vrea să folosești cache-ul din memorie ca să mai scapi de tastat când stick-ul nu e băgat:

```ini
[credential]
    helper = store --file /mnt/thumbdrive/.git-credentials
    helper = cache --timeout 30000
```

### Sub capotă {#under-the-hood}

Cum merg toate astea?
Comanda de bază a lui Git pentru sistemul de helper-e de credențiale e `git credential`, care primește ca argument o comandă și apoi mai multe date de intrare prin stdin.

Poate e mai ușor de înțeles cu un exemplu.
Să zicem că a fost configurat un helper de credențiale, iar helper-ul a salvat credențiale pentru `mygithost`.
Uite o sesiune care folosește comanda „fill”, apelată când Git încearcă să găsească credențiale pentru o gazdă:

```console
$ git credential fill (1)
protocol=https (2)
host=mygithost
(3)
protocol=https (4)
host=mygithost
username=bob
password=s3cre7
$ git credential fill (5)
protocol=https
host=unknownhost

Username for 'https://unknownhost': bob
Password for 'https://bob@unknownhost':
protocol=https
host=unknownhost
username=bob
password=s3cre7
```

1. Asta e linia de comandă care pornește interacțiunea.
2. Git-credential așteaptă apoi date de intrare pe stdin.
   Îi dăm ce știm: protocolul și numele gazdei.
3. O linie goală arată că datele de intrare s-au terminat, iar sistemul de credențiale ar trebui să răspundă cu ce știe.
4. Apoi Git-credential preia controlul și scrie pe stdout informațiile pe care le-a găsit.
5. Dacă nu găsește credențiale, Git îi cere utilizatorului numele de utilizator și parola și le dă înapoi pe stdout-ul celui care l-a apelat (aici sunt legate de aceeași consolă).

Sistemul de credențiale apelează de fapt un program separat de Git; care anume și cum depinde de valoarea de configurare `credential.helper`.
Poate lua mai multe forme:

| Valoarea de configurare | Comportament |
| --- | --- |
| `foo` | Rulează `git-credential-foo` |
| `foo -a --opt=bcd` | Rulează `git-credential-foo -a --opt=bcd` |
| `/absolute/path/foo -xyz` | Rulează `/absolute/path/foo -xyz` |
| `!f() { echo "password=s3cre7"; }; f` | Codul de după `!` e evaluat în shell |

Deci helper-ele descrise mai sus se numesc de fapt `git-credential-cache`, `git-credential-store` și așa mai departe, iar noi le putem configura să primească argumente din linia de comandă.
Forma generală pentru asta e „git-credential-foo \[args\] \<action>.”
Protocolul stdin/stdout e același ca la git-credential, dar folosesc un set de acțiuni puțin diferit:

- `get` e o cerere pentru o pereche nume de utilizator/parolă.
- `store` e o cerere de a salva un set de credențiale în memoria helper-ului ăstuia.
- `erase` șterge din memoria helper-ului ăstuia credențialele pentru proprietățile date.

Pentru acțiunile `store` și `erase` nu e nevoie de niciun răspuns (Git îl ignoră oricum).
Pentru acțiunea `get` însă, pe Git îl interesează foarte mult ce are de spus helper-ul.
Dacă helper-ul nu știe nimic util, poate pur și simplu să iasă fără să afișeze nimic, dar dacă știe, ar trebui să completeze informațiile primite cu cele pe care le-a salvat.
Rezultatul e tratat ca o serie de atribuiri; orice dă helper-ul va înlocui ce știe deja Git.

Uite același exemplu de mai sus, dar sărind peste `git-credential` și mergând direct la `git-credential-store`:

```console
$ git credential-store --file ~/git.store store (1)
protocol=https
host=mygithost
username=bob
password=s3cre7
$ git credential-store --file ~/git.store get (2)
protocol=https
host=mygithost

username=bob (3)
password=s3cre7
```

1. Aici îi spunem lui `git-credential-store` să salveze niște credențiale: numele de utilizator „bob” și parola „s3cre7” trebuie folosite când se accesează `https://mygithost`.
2. Acum vom recupera credențialele alea.
   Dăm părțile conexiunii pe care le știm deja (`https://mygithost`) și o linie goală.
3. `git-credential-store` răspunde cu numele de utilizator și parola pe care le-am salvat mai sus.

Uite cum arată fișierul `~/git.store`:

```ini
https://bob:s3cre7@mygithost
```

E doar o serie de linii, fiecare conținând un URL cu credențialele puse în el.
Helper-ele `osxkeychain` și `wincred` folosesc formatul nativ al locului în care își țin datele, în timp ce `cache` folosește propriul format în memorie (pe care niciun alt proces nu-l poate citi).

### Un cache de credențiale personalizat {#a-custom-credential-cache}

Pentru că `git-credential-store` și prietenii lui sunt programe separate de Git, nu e un salt prea mare să-ți dai seama că *orice* program poate fi un helper de credențiale Git.
Helper-ele care vin cu Git acoperă multe situații obișnuite, dar nu pe toate.
De exemplu, să zicem că echipa ta are niște credențiale comune pentru toată echipa, poate pentru deploy.
Sunt păstrate într-un folder comun, dar nu vrei să le copiezi în propriul loc de stocare a credențialelor, pentru că se schimbă des.
Niciunul dintre helper-ele existente nu acoperă cazul ăsta; hai să vedem ce ar trebui ca să ne scriem propriul helper.
Sunt câteva funcții cheie pe care trebuie să le aibă programul ăsta:

1. Singura acțiune la care trebuie să fim atenți e `get`; `store` și `erase` sunt operații de scriere, așa că, atunci când le primim, doar ieșim curat.
2. Formatul fișierului cu credențialele comune e același cu cel folosit de `git-credential-store`.
3. Locul în care stă fișierul ăla e destul de standard, dar ar trebui să-i permitem utilizatorului să dea o cale personalizată, pentru orice eventualitate.

Încă o dată, vom scrie extensia asta în Ruby, dar orice limbaj merge, atâta timp cât Git poate rula produsul final.
Uite codul sursă complet al noului nostru helper de credențiale:

```ruby
#!/usr/bin/env ruby

require 'optparse'

path = File.expand_path '~/.git-credentials' (1)
OptionParser.new do |opts|
    opts.banner = 'USAGE: git-credential-read-only [options] <action>'
    opts.on('-f', '--file PATH', 'Specify path for backing store') do |argpath|
        path = File.expand_path argpath
    end
end.parse!

exit(0) unless ARGV[0].downcase == 'get' (2)
exit(0) unless File.exist? path

known = {} (3)
while line = STDIN.gets
    break if line.strip == ''
    k,v = line.strip.split '=', 2
    known[k] = v
end

File.readlines(path).each do |fileline| (4)
    prot,user,pass,host = fileline.scan(/^(.*?):\/\/(.*?):(.*?)@(.*)$/).first
    if prot == known['protocol'] and host == known['host'] and user == known['username'] then
        puts "protocol=#{prot}"
        puts "host=#{host}"
        puts "username=#{user}"
        puts "password=#{pass}"
        exit(0)
    end
end
```

1. Aici citim opțiunile din linia de comandă, permițându-i utilizatorului să specifice fișierul de intrare.
   Implicit e `~/.git-credentials`.
2. Programul ăsta răspunde doar dacă acțiunea e `get` și fișierul de stocare există.
3. Bucla asta citește din stdin până ajunge la prima linie goală.
   Datele de intrare sunt păstrate în hash-ul `known`, ca să le folosim mai târziu.
4. Bucla asta citește conținutul fișierului de stocare, căutând potriviri.
   Dacă protocolul, gazda și numele de utilizator din `known` se potrivesc cu linia asta, programul afișează rezultatele pe stdout și iese.

Vom salva helper-ul ca `git-credential-read-only`, îl vom pune undeva în `PATH` și îl vom marca drept executabil.
Uite cum arată o sesiune interactivă:

```console
$ git credential-read-only --file=/mnt/shared/creds get
protocol=https
host=mygithost
username=bob

protocol=https
host=mygithost
username=bob
password=s3cre7
```

Pentru că numele lui începe cu „git-”, putem folosi sintaxa simplă pentru valoarea de configurare:

```console
$ git config --global credential.helper 'read-only --file /mnt/shared/creds'
```

După cum vezi, e destul de simplu să extinzi sistemul ăsta, iar asta poate rezolva câteva probleme obișnuite pentru tine și echipa ta.

## 7.15 Rezumat {#715-summary}

Ai văzut mai multe unelte avansate care îți permit să lucrezi mai precis cu commit-urile și cu zona de staging.
Când observi probleme, ar trebui să poți afla ușor ce commit le-a introdus, când și cine.
Dacă vrei să folosești subproiecte în proiectul tău, ai învățat cum să te descurci cu asta.
În punctul ăsta ar trebui să poți face în linia de comandă cele mai multe lucruri de care vei avea nevoie zi de zi în Git și să te simți în largul tău făcându-le.
