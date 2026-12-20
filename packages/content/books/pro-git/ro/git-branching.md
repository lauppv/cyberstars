# Lucrul cu branch-uri în Git {#git-branching}

Aproape orice VCS are o formă de suport pentru branch-uri.
Lucrul cu branch-uri înseamnă că te desprinzi de linia principală de dezvoltare și continui să lucrezi fără să încurci acea linie principală.
În multe unelte VCS, acesta e un proces destul de costisitor, care adesea îți cere să creezi o copie nouă a folderului cu codul sursă, ceea ce poate dura mult la proiectele mari.

Unii numesc modelul de branch-uri al lui Git „funcționalitatea-vedetă” („killer feature”), și cu siguranță îl face pe Git să iasă în evidență în comunitatea VCS.
De ce e atât de special?
Felul în care Git face branch-uri e incredibil de ușor, ceea ce face operațiile cu branch-uri aproape instantanee, iar trecerea de la un branch la altul și înapoi, în general, la fel de rapidă.
Spre deosebire de multe alte VCS-uri, Git încurajează fluxuri de lucru în care faci branch-uri și merge des, chiar de mai multe ori pe zi.
Dacă înțelegi și stăpânești această funcționalitate, ai o unealtă puternică și unică, care îți poate schimba complet felul în care dezvolți.

## 3.1 Branch-urile pe scurt {#31-branches-in-a-nutshell}

Ca să înțelegi cu adevărat felul în care Git lucrează cu branch-uri, trebuie să facem un pas înapoi și să vedem cum își stochează Git datele.

Poate îți amintești din [Ce este Git?](getting-started.md#13-what-is-git) că Git nu stochează datele ca o serie de seturi de modificări sau diferențe, ci ca o serie de *snapshot-uri*.

Când faci un commit, Git stochează un obiect commit care conține un pointer către snapshot-ul conținutului pe care l-ai pus în staging.
Obiectul acesta mai conține numele și adresa de email a autorului, mesajul pe care l-ai scris și pointeri către commit-ul sau commit-urile care au venit direct înaintea acestui commit (părintele sau părinții lui): zero părinți pentru commit-ul inițial, un părinte pentru un commit obișnuit și mai mulți părinți pentru un commit care rezultă dintr-un merge a două sau mai multe branch-uri.

Ca să-ți faci o imagine, să presupunem că ai un folder cu trei fișiere, le pui pe toate în staging și le faci commit.
Când pui fișierele în staging, Git calculează un checksum pentru fiecare (hash-ul SHA-1 pe care l-am pomenit în [Ce este Git?](getting-started.md#13-what-is-git)), stochează versiunea aceea a fișierului în repository-ul Git (Git le numește *blob-uri*) și adaugă checksum-ul în zona de staging:

```console
$ git add README test.rb LICENSE
$ git commit -m 'Initial commit'
```

Când creezi commit-ul rulând `git commit`, Git calculează checksum-ul fiecărui subfolder (în cazul ăsta, doar folderul rădăcină al proiectului) și le stochează ca obiect tree în repository-ul Git.
Apoi Git creează un obiect commit care are metadatele și un pointer către tree-ul rădăcină al proiectului, ca să poată recrea snapshot-ul acela când e nevoie.

Repository-ul tău Git conține acum cinci obiecte: trei *blob-uri* (fiecare reprezintă conținutul unuia dintre cele trei fișiere), un *tree* care listează conținutul folderului și spune ce nume de fișier e stocat ca ce blob, și un *commit* cu pointerul către acel tree rădăcină și toate metadatele commit-ului.

![Un commit și tree-ul lui](pictures/commit-and-tree.png "Figura 9. Un commit și tree-ul lui")

Dacă faci niște modificări și dai iar commit, următorul commit stochează un pointer către commit-ul care a venit imediat înaintea lui.

![Commit-uri și părinții lor](pictures/commits-and-parents.png "Figura 10. Commit-uri și părinții lor")

Un branch în Git e pur și simplu un pointer ușor, care se poate muta, către unul dintre aceste commit-uri.
Numele implicit al branch-ului în Git este `master`.
Când începi să faci commit-uri, primești un branch `master` care arată spre ultimul commit pe care l-ai făcut.
De fiecare dată când faci commit, pointerul branch-ului `master` se mută automat înainte.

> [!NOTE]
> Branch-ul „master” din Git nu e un branch special.
> E exact ca orice alt branch.
> Singurul motiv pentru care aproape orice repository are unul este că comanda `git init` îl creează implicit și majoritatea oamenilor nu se obosesc să-l schimbe.

![Un branch și istoricul lui de commit-uri](pictures/branch-and-history.png "Figura 11. Un branch și istoricul lui de commit-uri")

### Crearea unui branch nou {#creating-a-new-branch}

Ce se întâmplă când creezi un branch nou?
Ei bine, asta creează un pointer nou pe care îl poți muta.
Să zicem că vrei să creezi un branch nou numit `testing`.
Faci asta cu comanda `git branch`:

```console
$ git branch testing
```

Asta creează un pointer nou către același commit pe care ești acum.

![Două branch-uri care arată spre aceeași serie de commit-uri](pictures/two-branches.png "Figura 12. Două branch-uri care arată spre aceeași serie de commit-uri")

De unde știe Git pe ce branch ești acum?
Ține un pointer special numit `HEAD`.
Reține că asta e mult diferit de conceptul de `HEAD` din alte VCS-uri cu care poate ești obișnuit, cum ar fi Subversion sau CVS.
În Git, ăsta e un pointer către branch-ul local pe care ești acum.
În cazul de față, ești încă pe `master`.
Comanda `git branch` doar a *creat* un branch nou. Nu a trecut pe acel branch.

![HEAD arătând spre un branch](pictures/head-to-master.png "Figura 13. HEAD arătând spre un branch")

Poți vedea ușor asta rulând o simplă comandă `git log` care îți arată unde arată pointerii branch-urilor.
Opțiunea se numește `--decorate`.

```console
$ git log --oneline --decorate
f30ab (HEAD -> master, testing) Add feature #32 - ability to add new formats to the central interface
34ac2 Fix bug #1328 - stack overflow under certain conditions
98ca9 Initial commit
```

Poți vedea branch-urile `master` și `testing`, chiar acolo, lângă commit-ul `f30ab`.

### Trecerea de la un branch la altul {#switching-branches}

Ca să treci pe un branch care există deja, rulezi comanda `git checkout`.
Hai să trecem pe noul branch `testing`:

```console
$ git checkout testing
```

Asta mută `HEAD` ca să arate spre branch-ul `testing`.

![HEAD arată spre branch-ul curent](pictures/head-to-testing.png "Figura 14. HEAD arată spre branch-ul curent")

Și ce înseamnă asta?
Ei bine, hai să mai facem un commit:

```console
$ vim test.rb
$ git commit -a -m 'Make a change'
```

![Branch-ul spre care arată HEAD se mută înainte când faci un commit](pictures/advance-testing.png "Figura 15. Branch-ul spre care arată HEAD se mută înainte când faci un commit")

E interesant, pentru că acum branch-ul tău `testing` s-a mutat înainte, dar branch-ul tău `master` încă arată spre commit-ul pe care erai când ai rulat `git checkout` ca să schimbi branch-ul.
Hai să ne întoarcem pe branch-ul `master`:

```console
$ git checkout master
```

> [!NOTE] `git log` nu arată *toate* branch-urile *tot* timpul
> Dacă ai rula `git log` chiar acum, te-ai putea întreba unde a dispărut branch-ul „testing” pe care tocmai l-ai creat, pentru că n-ar apărea în ce afișează comanda.
>
> Branch-ul n-a dispărut; doar că Git nu știe că te interesează branch-ul acela și încearcă să-ți arate ce crede el că te interesează.
> Cu alte cuvinte, implicit, `git log` îți arată doar istoricul de commit-uri de sub branch-ul pe care ai făcut checkout.
>
> Ca să vezi istoricul de commit-uri al branch-ului dorit, trebuie să-l numești explicit: `git log testing`.
> Ca să vezi toate branch-urile, adaugă `--all` la comanda `git log`.

![HEAD se mută când faci checkout](pictures/checkout-master.png "Figura 16. HEAD se mută când faci checkout")

Comanda aceea a făcut două lucruri.
A mutat pointerul HEAD înapoi, ca să arate spre branch-ul `master`, și a readus fișierele din folderul tău de lucru la snapshot-ul spre care arată `master`.
Asta mai înseamnă și că modificările pe care le faci de acum înainte se vor desprinde dintr-o versiune mai veche a proiectului.
În esență, dă înapoi munca pe care ai făcut-o pe branch-ul `testing`, ca să poți o lua în altă direcție.

> [!NOTE] Când schimbi branch-ul, se schimbă fișierele din folderul de lucru
> E important de reținut că atunci când schimbi branch-ul în Git, fișierele din folderul tău de lucru se vor schimba.
> Dacă treci pe un branch mai vechi, folderul de lucru va fi readus la cum arăta ultima dată când ai făcut commit pe branch-ul acela.
> Dacă Git nu poate face asta curat, nu te va lăsa deloc să schimbi branch-ul.

Hai să facem câteva modificări și să dăm iar commit:

```console
$ vim test.rb
$ git commit -a -m 'Make other changes'
```

Acum istoricul proiectului tău s-a ramificat (vezi [Istoric ramificat](#advance-master)).
Ai creat un branch și ai trecut pe el, ai lucrat puțin pe el, apoi te-ai întors pe branch-ul principal și ai lucrat altceva.
Ambele seturi de modificări sunt izolate în branch-uri separate: poți trece de pe un branch pe altul și înapoi și le poți face merge când ești gata.
Și ai făcut toate astea cu simplele comenzi `branch`, `checkout` și `commit`.

![Istoric ramificat](pictures/advance-master.png "Figura 17. Istoric ramificat")

Poți vedea ușor asta și cu comanda `git log`.
Dacă rulezi `git log --oneline --decorate --graph --all`, îți va afișa istoricul commit-urilor tale, arătând unde sunt pointerii branch-urilor și cum s-a ramificat istoricul.

```console
$ git log --oneline --decorate --graph --all
* c2b9e (HEAD, master) Make other changes
| * 87ab2 (testing) Make a change
|/
* f30ab Add feature #32 - ability to add new formats to the central interface
* 34ac2 Fix bug #1328 - stack overflow under certain conditions
* 98ca9 Initial commit of my project
```

Pentru că un branch în Git e de fapt un simplu fișier care conține checksum-ul SHA-1 de 40 de caractere al commit-ului spre care arată, branch-urile sunt ieftin de creat și de șters.
Să creezi un branch nou e la fel de rapid și de simplu ca să scrii 41 de octeți într-un fișier (40 de caractere și un caracter de linie nouă).

Asta e în contrast puternic cu felul în care fac branch-uri majoritatea uneltelor VCS mai vechi, care presupune copierea tuturor fișierelor proiectului într-un al doilea folder.
Asta poate dura câteva secunde sau chiar minute, în funcție de mărimea proiectului, pe când în Git procesul e mereu instantaneu.
Și, pentru că înregistrăm părinții când facem commit, găsirea unei baze potrivite pentru merge se face automat pentru noi și e, în general, foarte ușoară.
Aceste funcționalități îi încurajează pe programatori să creeze și să folosească des branch-uri.

Hai să vedem de ce ar trebui să faci asta.

> [!NOTE] Crearea unui branch nou și trecerea pe el în același timp
> De obicei creezi un branch nou și vrei să treci pe el în același timp. Asta se poate face într-o singură operație cu `git checkout -b <newbranchname>`.

> [!NOTE]
> Începând cu versiunea 2.23 a lui Git, poți folosi `git switch` în loc de `git checkout` ca să:
>
> - Treci pe un branch care există deja: `git switch testing-branch`.
> - Creezi un branch nou și treci pe el: `git switch -c new-branch`.
>   Opțiunea `-c` vine de la create (creează); poți folosi și opțiunea întreagă: `--create`.
> - Te întorci pe branch-ul pe care ai făcut checkout înainte: `git switch -`.

## 3.2 Bazele lucrului cu branch-uri și ale merge-ului {#32-basic-branching-and-merging}

Hai să trecem printr-un exemplu simplu de lucru cu branch-uri și merge, cu un flux de lucru pe care l-ai putea folosi în lumea reală.
Vei urma acești pași:

1. Lucrezi la un site web.
2. Creezi un branch pentru un nou user story la care lucrezi.
3. Lucrezi pe acel branch.

În acest moment, primești un telefon că altă problemă e critică și ai nevoie de un hotfix.
Vei face următoarele:

1. Treci pe branch-ul tău de producție.
2. Creezi un branch ca să adaugi hotfix-ul.
3. După ce e testat, faci merge la branch-ul cu hotfix-ul și dai push în producție.
4. Te întorci la user story-ul tău de la început și continui să lucrezi.

### Bazele lucrului cu branch-uri {#basic-branching}

Mai întâi, să zicem că lucrezi la proiectul tău și ai deja câteva commit-uri pe branch-ul `master`.

![Un istoric simplu de commit-uri](pictures/basic-branching-1.png "Figura 18. Un istoric simplu de commit-uri")

Ai hotărât că vei lucra la problema #53 din sistemul de urmărire a problemelor (issue-tracking) pe care îl folosește firma ta, oricare ar fi el.
Ca să creezi un branch nou și să treci pe el în același timp, poți rula comanda `git checkout` cu opțiunea `-b`:

```console
$ git checkout -b iss53
Switched to a new branch "iss53"
```

Asta e prescurtarea pentru:

```console
$ git branch iss53
$ git checkout iss53
```

![Crearea unui pointer nou de branch](pictures/basic-branching-2.png "Figura 19. Crearea unui pointer nou de branch")

Lucrezi la site și faci câteva commit-uri.
Asta mută branch-ul `iss53` înainte, pentru că ai făcut checkout pe el (adică `HEAD` arată spre el):

```console
$ vim index.html
$ git commit -a -m 'Create new footer [issue 53]'
```

![Branch-ul \`iss53\` s-a mutat înainte odată cu munca ta](pictures/basic-branching-3.png "Figura 20. Branch-ul iss53 s-a mutat înainte odată cu munca ta")

Acum primești telefonul că e o problemă cu site-ul și trebuie s-o rezolvi imediat.
Cu Git, nu trebuie să pui reparația în producție împreună cu modificările din `iss53` pe care le-ai făcut și nu trebuie să te chinui să anulezi acele modificări înainte să te poți apuca să aplici reparația pe ce e în producție.
Tot ce trebuie să faci e să te întorci pe branch-ul `master`.

Totuși, înainte să faci asta, reține că dacă folderul de lucru sau zona de staging au modificări fără commit care intră în conflict cu branch-ul pe care faci checkout, Git nu te va lăsa să schimbi branch-ul.
E cel mai bine să ai o stare de lucru curată când schimbi branch-ul.
Există moduri de a ocoli asta (și anume stash-ul și modificarea commit-ului cu amend), pe care le vom vedea mai târziu, în [Stash și curățenie](git-tools.md#73-stashing-and-cleaning).
Deocamdată, să presupunem că ai făcut commit la toate modificările, așa că poți să te întorci pe branch-ul `master`:

```console
$ git checkout master
Switched to branch 'master'
```

În acest moment, folderul de lucru al proiectului e exact cum era înainte să te apuci de problema #53 și te poți concentra pe hotfix.
Acesta e un lucru important de ținut minte: când schimbi branch-ul, Git îți readuce folderul de lucru la cum arăta ultima dată când ai făcut commit pe branch-ul acela.
Adaugă, șterge și modifică fișiere automat, ca să se asigure că copia ta de lucru e cum arăta branch-ul la ultimul tău commit pe el.

Mai departe, ai de făcut un hotfix.
Hai să creăm un branch `hotfix` pe care să lucrăm până e gata:

```console
$ git checkout -b hotfix
Switched to a new branch 'hotfix'
$ vim index.html
$ git commit -a -m 'Fix broken email address'
[hotfix 1fb7853] Fix broken email address
 1 file changed, 2 insertions(+)
```

![Branch-ul hotfix pornit din \`master\`](pictures/basic-branching-4.png "Figura 21. Branch-ul hotfix pornit din master")

Poți să rulezi testele, să te asiguri că hotfix-ul e cum vrei și, în final, să faci merge la branch-ul `hotfix` înapoi în branch-ul `master`, ca să-l pui în producție.
Faci asta cu comanda `git merge`:

```console
$ git checkout master
$ git merge hotfix
Updating f42c576..3a0874c
Fast-forward
 index.html | 2 ++
 1 file changed, 2 insertions(+)
```

Vei observa expresia „fast-forward” în acel merge.
Pentru că commit-ul `C4`, spre care arată branch-ul `hotfix` la care ai făcut merge, era direct înaintea commit-ului `C2` pe care ești, Git pur și simplu mută pointerul înainte.
Altfel spus, când încerci să faci merge la un commit cu un commit la care se poate ajunge urmând istoricul primului commit, Git simplifică lucrurile mutând pointerul înainte, pentru că nu există muncă ramificată care să trebuiască unită prin merge. Asta se numește „fast-forward”.

Modificarea ta e acum în snapshot-ul commit-ului spre care arată branch-ul `master` și poți pune reparația în producție.

![\`master\` a avansat prin fast-forward până la \`hotfix\`](pictures/basic-branching-5.png "Figura 22. master a avansat prin fast-forward până la hotfix")

După ce reparația ta super-importantă e în producție, ești gata să te întorci la ce lucrai înainte să fii întrerupt.
Totuși, mai întâi vei șterge branch-ul `hotfix`, pentru că nu mai ai nevoie de el. Branch-ul `master` arată spre același loc.
Îl poți șterge cu opțiunea `-d` a comenzii `git branch`:

```console
$ git branch -d hotfix
Deleted branch hotfix (3a0874c).
```

Acum te poți întoarce pe branch-ul cu munca în desfășurare la problema #53 și poți continua să lucrezi la ea.

```console
$ git checkout iss53
Switched to branch "iss53"
$ vim index.html
$ git commit -a -m 'Finish the new footer [issue 53]'
[iss53 ad82d7a] Finish the new footer [issue 53]
1 file changed, 1 insertion(+)
```

![Munca continuă pe \`iss53\`](pictures/basic-branching-6.png "Figura 23. Munca continuă pe iss53")

Merită spus aici că munca pe care ai făcut-o pe branch-ul `hotfix` nu se află în fișierele de pe branch-ul `iss53`.
Dacă ai nevoie s-o aduci, poți face merge la branch-ul `master` în branch-ul `iss53` rulând `git merge master`, sau poți aștepta cu integrarea acelor modificări până când te hotărăști să aduci branch-ul `iss53` înapoi în `master`, mai târziu.

### Bazele merge-ului {#basic-merging}

Să presupunem că ai hotărât că munca la problema #53 e gata și poate intra prin merge în branch-ul `master`.
Ca să faci asta, vei face merge la branch-ul `iss53` în `master`, cam cum ai făcut mai devreme merge la branch-ul `hotfix`.
Tot ce trebuie să faci e să faci checkout pe branch-ul în care vrei să faci merge, apoi să rulezi comanda `git merge`:

```console
$ git checkout master
Switched to branch 'master'
$ git merge iss53
Merge made by the 'recursive' strategy.
index.html |    1 +
1 file changed, 1 insertion(+)
```

Asta arată puțin diferit față de merge-ul de la `hotfix` pe care l-ai făcut mai devreme.
În cazul ăsta, istoricul dezvoltării s-a ramificat dintr-un punct mai vechi.
Pentru că commit-ul de pe branch-ul pe care ești nu e strămoș direct al branch-ului la care faci merge, Git are ceva de lucru.
În cazul ăsta, Git face un simplu merge în trei direcții (three-way merge), folosind cele două snapshot-uri spre care arată vârfurile branch-urilor și strămoșul comun al celor două.

![Trei snapshot-uri folosite într-un merge obișnuit](pictures/basic-merging-1.png "Figura 24. Trei snapshot-uri folosite într-un merge obișnuit")

În loc să mute doar pointerul branch-ului înainte, Git creează un snapshot nou, care rezultă din acest merge în trei direcții, și creează automat un commit nou care arată spre el.
Acesta se numește commit de merge și e special prin faptul că are mai mult de un părinte.

![Un commit de merge](pictures/basic-merging-2.png "Figura 25. Un commit de merge")

Acum că munca ta a intrat prin merge, nu mai ai nevoie de branch-ul `iss53`.
Poți închide problema în sistemul de urmărire a problemelor și poți șterge branch-ul:

```console
$ git branch -d iss53
```

### Conflicte de merge simple {#basic-merge-conflicts}

Uneori, procesul ăsta nu merge lin.
Dacă ai modificat diferit aceeași parte a aceluiași fișier în cele două branch-uri la care faci merge, Git nu va putea să le unească curat.
Dacă reparația ta pentru problema #53 a modificat aceeași parte a unui fișier ca branch-ul `hotfix`, vei primi un conflict de merge care arată cam așa:

```console
$ git merge iss53
Auto-merging index.html
CONFLICT (content): Merge conflict in index.html
Automatic merge failed; fix conflicts and then commit the result.
```

Git nu a creat automat un commit de merge nou.
A pus procesul pe pauză cât timp rezolvi conflictul.
Dacă vrei să vezi în orice moment, după un conflict de merge, ce fișiere n-au trecut prin merge (unmerged), poți rula `git status`:

```console
$ git status
On branch master
You have unmerged paths.
  (fix conflicts and run "git commit")

Unmerged paths:
  (use "git add <file>..." to mark resolution)

    both modified:      index.html

no changes added to commit (use "git add" and/or "git commit -a")
```

Tot ce are conflicte de merge și n-a fost rezolvat apare ca unmerged.
Git adaugă marcaje standard de rezolvare a conflictelor în fișierele care au conflicte, ca să le poți deschide de mână și să rezolvi acele conflicte.
Fișierul tău conține o secțiune care arată cam așa:

```html
<<<<<<< HEAD:index.html
<div id="footer">contact : email.support@github.com</div>
=======
<div id="footer">
 please contact us at support@github.com
</div>
>>>>>>> iss53:index.html
```

Asta înseamnă că versiunea din `HEAD` (branch-ul tău `master`, pentru că pe el făcuseși checkout când ai rulat comanda de merge) e partea de sus a acelui bloc (tot ce e deasupra lui `=======`), iar versiunea de pe branch-ul `iss53` arată ca tot ce e în partea de jos.
Ca să rezolvi conflictul, trebuie fie să alegi una dintre părți, fie să combini tu conținutul.
De exemplu, ai putea rezolva conflictul ăsta înlocuind tot blocul cu asta:

```html
<div id="footer">
please contact us at email.support@github.com
</div>
```

Rezolvarea asta are câte puțin din fiecare secțiune, iar liniile `<<<<<<<`, `=======` și `>>>>>>>` au fost șterse complet.
După ce ai rezolvat fiecare dintre aceste secțiuni în fiecare fișier cu conflicte, rulează `git add` pe fiecare fișier ca să-l marchezi ca rezolvat.
Când pui fișierul în staging, Git îl marchează ca rezolvat.

Dacă vrei să folosești o unealtă grafică pentru a rezolva aceste probleme, poți rula `git mergetool`, care pornește o unealtă vizuală de merge potrivită și te ghidează prin conflicte:

```console
$ git mergetool

This message is displayed because 'merge.tool' is not configured.
See 'git mergetool --tool-help' or 'git help config' for more details.
'git mergetool' will now attempt to use one of the following tools:
opendiff kdiff3 tkdiff xxdiff meld tortoisemerge gvimdiff diffuse diffmerge ecmerge p4merge araxis bc3 codecompare vimdiff emerge
Merging:
index.html

Normal merge conflict for 'index.html':
  {local}: modified file
  {remote}: modified file
Hit return to start merge resolution tool (opendiff):
```

Dacă vrei să folosești altă unealtă de merge decât cea implicită (Git a ales `opendiff` în cazul ăsta pentru că am rulat comanda pe macOS), poți vedea toate uneltele suportate listate sus, după „one of the following tools” („una dintre următoarele unelte”).
Scrie doar numele uneltei pe care ai prefera s-o folosești.

> [!NOTE]
> Dacă ai nevoie de unelte mai avansate pentru a rezolva conflicte de merge mai încâlcite, vorbim mai mult despre merge în [Merge avansat](git-tools.md#78-advanced-merging).

După ce ieși din unealta de merge, Git te întreabă dacă merge-ul a reușit.
Dacă îi spui scriptului că da, pune el fișierul în staging ca să-l marcheze ca rezolvat.
Poți rula din nou `git status` ca să verifici că toate conflictele au fost rezolvate:

```console
$ git status
On branch master
All conflicts fixed but you are still merging.
  (use "git commit" to conclude merge)

Changes to be committed:

    modified:   index.html
```

Dacă ești mulțumit și verifici că tot ce avea conflicte a fost pus în staging, poți scrie `git commit` ca să finalizezi commit-ul de merge.
Mesajul implicit al commit-ului arată cam așa:

```console
Merge branch 'iss53'

Conflicts:
    index.html
#
# It looks like you may be committing a merge.
# If this is not correct, please remove the file
#	.git/MERGE_HEAD
# and try again.


# Please enter the commit message for your changes. Lines starting
# with '#' will be ignored, and an empty message aborts the commit.
# On branch master
# All conflicts fixed but you are still merging.
#
# Changes to be committed:
#	modified:   index.html
#
```

Dacă crezi că ar fi de folos altora care se vor uita în viitor la acest merge, poți modifica mesajul commit-ului cu detalii despre cum ai rezolvat merge-ul și să explici de ce ai făcut modificările, dacă motivele nu sunt evidente.

## 3.3 Gestionarea branch-urilor {#33-branch-management}

Acum că ai creat, ai unit prin merge și ai șters câteva branch-uri, hai să ne uităm la câteva unelte de gestionare a branch-urilor care îți vor prinde bine când începi să folosești branch-uri tot timpul.

Comanda `git branch` face mai mult decât să creeze și să șteargă branch-uri.
Dacă o rulezi fără argumente, primești o listă simplă cu branch-urile tale de acum:

```console
$ git branch
  iss53
* master
  testing
```

Observă caracterul `*` din fața branch-ului `master`: el arată branch-ul pe care ai făcut checkout acum (adică branch-ul spre care arată `HEAD`).
Asta înseamnă că dacă faci commit în acest moment, branch-ul `master` se va muta înainte cu munca ta nouă.
Ca să vezi ultimul commit de pe fiecare branch, poți rula `git branch -v`:

```console
$ git branch -v
  iss53   93b412c Fix javascript issue
* master  7a98805 Merge branch 'iss53'
  testing 782fd34 Add scott to the author list in the readme
```

Opțiunile utile `--merged` și `--no-merged` pot filtra lista asta la branch-urile la care ai făcut sau nu ai făcut încă merge în branch-ul pe care ești acum.
Ca să vezi ce branch-uri au intrat deja prin merge în branch-ul pe care ești, poți rula `git branch --merged`:

```console
$ git branch --merged
  iss53
* master
```

Pentru că ai făcut deja merge la `iss53` mai devreme, îl vezi în listă.
Branch-urile din lista asta care nu au `*` în față se pot șterge, în general, fără grijă cu `git branch -d`; ai inclus deja munca lor în alt branch, așa că nu vei pierde nimic.

Ca să vezi toate branch-urile care conțin muncă la care nu ai făcut încă merge, poți rula `git branch --no-merged`:

```console
$ git branch --no-merged
  testing
```

Asta îți arată celălalt branch.
Pentru că acesta conține muncă la care nu s-a făcut încă merge, dacă încerci să-l ștergi cu `git branch -d`, vei da greș:

```console
$ git branch -d testing
error: The branch 'testing' is not fully merged.
If you are sure you want to delete it, run 'git branch -D testing'.
```

Dacă chiar vrei să ștergi branch-ul și să pierzi munca aceea, poți forța ștergerea cu `-D`, cum îți spune și mesajul de ajutor.

> [!TIP]
> Opțiunile descrise mai sus, `--merged` și `--no-merged`, dacă nu primesc ca argument un commit sau un nume de branch, îți arată ce a intrat, respectiv ce nu a intrat prin merge în branch-ul tău *curent*.
>
> Poți oricând să dai un argument în plus ca să întrebi de starea merge-ului față de alt branch, fără să faci mai întâi checkout pe acel branch, de exemplu: ce nu a intrat prin merge în branch-ul `master`?
>
> ```console
> $ git checkout testing
> $ git branch --no-merged master
>   topicA
>   featureB
> ```

### Schimbarea numelui unui branch {#changing-a-branch-name}

> [!CAUTION]
> Nu redenumi branch-uri pe care încă le folosesc alți colaboratori.
> Nu redenumi un branch ca master/main/mainline fără să fi citit secțiunea [Schimbarea numelui branch-ului master](#changing-the-master-branch-name).

Să presupunem că ai un branch numit `bad-branch-name` și vrei să-i schimbi numele în `corrected-branch-name`, păstrând tot istoricul.
Vrei să schimbi numele branch-ului și pe remote (GitHub, GitLab, alt server).
Cum faci asta?

Redenumește branch-ul local cu comanda `git branch --move`:

```console
$ git branch --move bad-branch-name corrected-branch-name
```

Asta înlocuiește `bad-branch-name` cu `corrected-branch-name`, dar deocamdată schimbarea e doar locală.
Ca să-i lași pe ceilalți să vadă branch-ul corectat pe remote, dă-i push:

```console
$ git push --set-upstream origin corrected-branch-name
```

Acum hai să aruncăm o privire rapidă la unde suntem:

```console
$ git branch --all
* corrected-branch-name
  main
  remotes/origin/bad-branch-name
  remotes/origin/corrected-branch-name
  remotes/origin/main
```

Observă că ești pe branch-ul `corrected-branch-name` și că e disponibil pe remote.
Totuși, branch-ul cu numele greșit e încă acolo, dar îl poți șterge rulând comanda următoare:

```console
$ git push origin --delete bad-branch-name
```

Acum numele greșit al branch-ului e înlocuit complet cu numele corectat.

#### Schimbarea numelui branch-ului master {#changing-the-master-branch-name}

> [!WARNING]
> Dacă schimbi numele unui branch ca master/main/mainline/default, vei strica integrările, serviciile, utilitarele ajutătoare și scripturile de build/release pe care le folosește repository-ul tău.
> Înainte să faci asta, asigură-te că te consulți cu colaboratorii tăi.
> De asemenea, asigură-te că faci o căutare amănunțită prin repo și actualizezi orice referință la vechiul nume al branch-ului în codul și scripturile tale.

Redenumește branch-ul local `master` în `main` cu comanda următoare:

```console
$ git branch --move master main
```

Nu mai există un branch local `master`, pentru că a fost redenumit în branch-ul `main`.

Ca să-i lași pe ceilalți să vadă noul branch `main`, trebuie să-i dai push pe remote.
Asta face branch-ul redenumit disponibil pe remote.

```console
$ git push --set-upstream origin main
```

Acum ajungem la starea următoare:

```console
$ git branch --all
* main
  remotes/origin/HEAD -> origin/master
  remotes/origin/main
  remotes/origin/master
```

Branch-ul tău local `master` a dispărut, pentru că a fost înlocuit de branch-ul `main`.
Branch-ul `main` există pe remote.
Totuși, vechiul branch `master` încă există pe remote.
Ceilalți colaboratori vor continua să folosească branch-ul `master` ca bază pentru munca lor, până când mai faci niște schimbări.

Acum mai ai câteva sarcini în față ca să termini tranziția:

- Toate proiectele care depind de acesta vor trebui să-și actualizeze codul și/sau configurarea.
- Actualizează toate fișierele de configurare ale programelor care rulează testele.
- Ajustează scripturile de build și release.
- Schimbă setările de pe gazda repo-ului pentru lucruri ca branch-ul implicit al repo-ului, regulile de merge și alte lucruri care se potrivesc cu nume de branch-uri.
- Actualizează referințele la vechiul branch din documentație.
- Închide sau fă merge la toate pull request-urile care țintesc vechiul branch.

După ce ai făcut toate aceste sarcini și ești sigur că branch-ul `main` funcționează exact ca branch-ul `master`, poți șterge branch-ul `master`:

```console
$ git push origin --delete master
```

## 3.4 Fluxuri de lucru cu branch-uri {#34-branching-workflows}

Acum că ai prins bazele lucrului cu branch-uri și ale merge-ului, ce poți sau ce ar trebui să faci cu ele?
În secțiunea asta vom vedea câteva fluxuri de lucru obișnuite pe care le face posibile acest mod ușor de a lucra cu branch-uri, ca să poți decide dacă vrei să le incluzi în propriul tău ciclu de dezvoltare.

### Branch-uri de lungă durată {#long-running-branches}

Pentru că Git folosește un simplu merge în trei direcții, e în general ușor să faci de mai multe ori merge dintr-un branch în altul, pe o perioadă lungă.
Asta înseamnă că poți avea mai multe branch-uri care sunt mereu deschise și pe care le folosești pentru diferite etape ale ciclului tău de dezvoltare; poți face regulat merge din unele în altele.

Mulți programatori Git au un flux de lucru care adoptă această abordare, de exemplu să aibă pe branch-ul `master` doar cod complet stabil, poate doar cod care a fost sau va fi lansat.
Mai au un branch paralel, numit `develop` sau `next`, pe care lucrează sau pe care îl folosesc ca să testeze stabilitatea. Nu e neapărat mereu stabil, dar ori de câte ori ajunge într-o stare stabilă, se poate face merge la el în `master`.
E folosit ca să aducă branch-urile de subiect (topic branches: branch-uri de scurtă durată, ca branch-ul tău `iss53` de mai devreme) când sunt gata, ca să se asigure că trec toate testele și nu introduc bug-uri.

În realitate, vorbim despre pointeri care urcă pe linia de commit-uri pe care le faci.
Branch-urile stabile sunt mai jos pe linie în istoricul commit-urilor, iar branch-urile de ultimă oră (bleeding-edge) sunt mai sus în istoric.

![O vedere liniară a branch-urilor cu stabilitate progresivă](pictures/lr-branches-1.png "Figura 26. O vedere liniară a branch-urilor cu stabilitate progresivă")

În general e mai ușor să te gândești la ele ca la niște silozuri de lucru, în care seturi de commit-uri „absolvă” și trec într-un siloz mai stabil când sunt complet testate.

![O vedere „pe silozuri” a branch-urilor cu stabilitate progresivă](pictures/lr-branches-2.png "Figura 27. O vedere „pe silozuri” a branch-urilor cu stabilitate progresivă")

Poți continua așa pe mai multe niveluri de stabilitate.
Unele proiecte mai mari au și un branch `proposed` sau `pu` (proposed updates, adică actualizări propuse) care conține branch-uri integrate ce s-ar putea să nu fie gata să intre în branch-ul `next` sau `master`.
Ideea e că branch-urile tale sunt la diferite niveluri de stabilitate; când ajung la un nivel mai stabil, li se face merge în branch-ul de deasupra lor.
Încă o dată, nu e necesar să ai mai multe branch-uri de lungă durată, dar adesea ajută, mai ales când ai de-a face cu proiecte foarte mari sau complexe.

### Branch-uri de subiect {#topic-branches}

Branch-urile de subiect (topic branches), în schimb, sunt utile în proiecte de orice mărime.
Un branch de subiect e un branch de scurtă durată pe care îl creezi și îl folosești pentru o singură funcționalitate anume sau pentru muncă legată de ea.
Probabil n-ai mai făcut asta până acum cu un VCS, pentru că, în general, e prea costisitor să creezi branch-uri și să le faci merge.
Dar în Git e ceva obișnuit să creezi branch-uri, să lucrezi pe ele, să le faci merge și să le ștergi de mai multe ori pe zi.

Ai văzut asta în secțiunea trecută, cu branch-urile `iss53` și `hotfix` pe care le-ai creat.
Ai făcut câteva commit-uri pe ele și le-ai șters imediat după ce le-ai făcut merge în branch-ul principal.
Tehnica asta îți permite să schimbi contextul repede și complet. Pentru că munca ta e separată în silozuri, în care toate modificările de pe un branch țin de subiectul lui, e mai ușor să vezi ce s-a întâmplat la code review și altele de genul ăsta.
Poți ține modificările acolo minute, zile sau luni și le poți face merge când sunt gata, indiferent în ce ordine au fost create sau ai lucrat la ele.

Ia un exemplu în care lucrezi ceva (pe `master`), faci un branch pentru o problemă (`iss91`), lucrezi puțin la ea, faci din al doilea branch încă un branch ca să încerci alt mod de a rezolva același lucru (`iss91v2`), te întorci pe branch-ul `master` și lucrezi acolo o vreme, apoi faci de acolo un branch ca să lucrezi la ceva despre care nu ești sigur că e o idee bună (branch-ul `dumbidea`).
Istoricul tău de commit-uri va arăta cam așa:

![Mai multe branch-uri de subiect](pictures/topic-branches-1.png "Figura 28. Mai multe branch-uri de subiect")

Acum, să zicem că hotărăști că îți place cel mai mult a doua soluție pentru problema ta (`iss91v2`); și i-ai arătat colegilor branch-ul `dumbidea` și s-a dovedit genial.
Poți arunca branch-ul `iss91` original (pierzând commit-urile `C5` și `C6`) și poți face merge la celelalte două.
Istoricul tău arată atunci așa:

![Istoricul după merge-ul lui \`dumbidea\` și \`iss91v2\`](pictures/topic-branches-2.png "Figura 29. Istoricul după merge-ul lui dumbidea și iss91v2")

Vom intra în mai multe detalii despre diferitele fluxuri de lucru posibile pentru proiectul tău Git în [Git distribuit](distributed-git.md), așa că, înainte să decizi ce schemă de branch-uri va folosi următorul tău proiect, citește neapărat acel capitol.

Când faci toate astea, e important să-ți amintești că aceste branch-uri sunt complet locale.
Când creezi branch-uri și faci merge, totul se face doar în repository-ul tău Git. Nu există nicio comunicare cu serverul.

## 3.5 Branch-uri remote {#35-remote-branches}

Referințele remote sunt referințe (pointeri) din repository-urile tale remote, inclusiv branch-uri, tag-uri și așa mai departe.
Poți obține explicit lista completă a referințelor remote cu `git ls-remote <remote>`, sau cu `git remote show <remote>` pentru branch-urile remote și alte informații.
Totuși, un mod mai obișnuit e să folosești branch-urile de urmărire (remote-tracking).

Branch-urile de urmărire (remote-tracking branches) sunt referințe la starea branch-urilor remote.
Sunt referințe locale pe care nu le poți muta tu; Git le mută pentru tine ori de câte ori comunici prin rețea, ca să se asigure că reprezintă exact starea repository-ului remote.
Gândește-te la ele ca la niște semne de carte, care îți amintesc unde erau branch-urile din repository-urile tale remote ultima dată când te-ai conectat la ele.

Numele branch-urilor de urmărire au forma `<remote>/<branch>`.
De exemplu, dacă ai vrea să vezi cum arăta branch-ul `master` de pe remote-ul `origin` ultima dată când ai comunicat cu el, te-ai uita la branch-ul `origin/master`.
Dacă ai lucra la o problemă cu un partener și el ar fi dat push la un branch `iss53`, ai putea avea propriul tău branch local `iss53`, dar branch-ul de pe server ar fi reprezentat de branch-ul de urmărire `origin/iss53`.

Poate fi cam încurcat, așa că hai să ne uităm la un exemplu.
Să zicem că ai un server Git în rețeaua ta, la `git.ourcompany.com`.
Dacă clonezi de acolo, comanda `clone` a lui Git îl numește automat `origin`, îi aduce toate datele, creează un pointer către locul unde e branch-ul lui `master` și îl numește local `origin/master`.
Git îți dă și propriul tău branch local `master`, care pornește din același loc cu branch-ul `master` de pe origin, ca să ai de unde începe lucrul.

> [!NOTE] „origin” nu e special
> La fel cum numele de branch „master” nu are nicio semnificație specială în Git, nici „origin” nu are.
> „master” e numele implicit al branch-ului de pornire când rulezi `git init`, și ăsta e singurul motiv pentru care e atât de folosit, iar „origin” e numele implicit al unui remote când rulezi `git clone`.
> Dacă rulezi în schimb `git clone -o booyah`, vei avea `booyah/master` ca branch remote implicit.

![Repository-ul de pe server și cel local după clonare](pictures/remote-branches-1.png "Figura 30. Repository-ul de pe server și cel local după clonare")

Dacă lucrezi ceva pe branch-ul tău local `master` și, între timp, altcineva dă push pe `git.ourcompany.com` și îi actualizează branch-ul `master`, atunci istoricele voastre avansează diferit.
Și, cât timp nu iei legătura cu serverul `origin`, pointerul tău `origin/master` nu se mișcă.

![Munca locală și cea de pe remote se pot ramifica](pictures/remote-branches-2.png "Figura 31. Munca locală și cea de pe remote se pot ramifica")

Ca să-ți sincronizezi munca cu un anumit remote, rulezi o comandă `git fetch <remote>` (în cazul nostru, `git fetch origin`).
Comanda asta caută ce server e „origin” (în cazul ăsta, `git.ourcompany.com`), aduce de pe el toate datele pe care încă nu le ai și îți actualizează baza de date locală, mutând pointerul `origin/master` în noua lui poziție, mai la zi.

![\`git fetch\` îți actualizează branch-urile de urmărire](pictures/remote-branches-3.png "Figura 32. git fetch îți actualizează branch-urile de urmărire")

Ca să arătăm cum e când ai mai multe servere remote și cum arată branch-urile remote ale acelor proiecte remote, să presupunem că mai ai un server Git intern, folosit doar pentru dezvoltare de una dintre echipele tale de sprint.
Serverul ăsta e la `git.team1.ourcompany.com`.
Îl poți adăuga ca referință remote nouă la proiectul la care lucrezi acum, rulând comanda `git remote add`, cum am văzut în [Bazele Git](git-basics.md).
Numește acest remote `teamone`, care va fi numele tău scurt pentru tot URL-ul acela.

![Adăugarea altui server ca remote](pictures/remote-branches-4.png "Figura 33. Adăugarea altui server ca remote")

Acum poți rula `git fetch teamone` ca să aduci tot ce are serverul remote `teamone` și încă nu ai tu.
Pentru că serverul acela are o parte din datele pe care le are acum serverul tău `origin`, Git nu aduce nicio dată, dar setează un branch de urmărire numit `teamone/master`, care să arate spre commit-ul pe care `teamone` îl are ca branch `master`.

![Branch-ul de urmărire pentru \`teamone/master\`](pictures/remote-branches-5.png "Figura 34. Branch-ul de urmărire pentru teamone/master")

### Push {#pushing}

Când vrei să împarți un branch cu lumea, trebuie să-i dai push pe un remote la care ai drept de scriere.
Branch-urile tale locale nu se sincronizează automat cu remote-urile pe care scrii. Trebuie să dai explicit push la branch-urile pe care vrei să le împarți.
Așa poți folosi branch-uri private pentru munca pe care nu vrei s-o împarți și poți da push doar la branch-urile de subiect la care vrei să colaborezi.

Dacă ai un branch numit `serverfix` la care vrei să lucrezi cu alții, îi poți da push la fel cum i-ai dat push primului tău branch.
Rulează `git push <remote> <branch>`:

```console
$ git push origin serverfix
Counting objects: 24, done.
Delta compression using up to 8 threads.
Compressing objects: 100% (15/15), done.
Writing objects: 100% (24/24), 1.91 KiB | 0 bytes/s, done.
Total 24 (delta 2), reused 0 (delta 0)
To https://github.com/schacon/simplegit
 * [new branch]      serverfix -> serverfix
```

Asta e un fel de scurtătură.
Git extinde automat numele de branch `serverfix` la `refs/heads/serverfix:refs/heads/serverfix`, ceea ce înseamnă „Ia branch-ul meu local `serverfix` și dă-i push ca să actualizezi branch-ul `serverfix` de pe remote”.
Vom vedea în detaliu partea cu `refs/heads/` în [Git pe dinăuntru](git-internals.md), dar în general o poți lăsa deoparte.
Poți face și `git push origin serverfix:serverfix`, care face același lucru. Spune „Ia serverfix-ul meu și fă-l serverfix-ul de pe remote”.
Poți folosi forma asta ca să dai push unui branch local într-un branch remote care are alt nume.
Dacă n-ai vrea să se numească `serverfix` pe remote, ai putea rula în schimb `git push origin serverfix:awesomebranch`, ca să dai push branch-ului tău local `serverfix` în branch-ul `awesomebranch` din proiectul remote.

> [!NOTE] Nu-ți scrie parola de fiecare dată
> Dacă folosești un URL HTTPS ca să dai push, serverul Git îți va cere numele de utilizator și parola pentru autentificare.
> Implicit, ți le va cere în terminal, ca serverul să-și dea seama dacă ai voie să dai push.
>
> Dacă nu vrei să le scrii de fiecare dată când dai push, poți configura un „cache de credențiale” („credential cache”).
> Cel mai simplu e să le ții în memorie câteva minute, lucru pe care îl configurezi ușor rulând `git config --global credential.helper cache`.
>
> Pentru mai multe informații despre diferitele opțiuni de păstrare a credențialelor, vezi [Stocarea credențialelor](git-tools.md#714-credential-storage).

Data viitoare când unul dintre colaboratorii tăi face fetch de pe server, va primi o referință la locul unde e versiunea de pe server a lui `serverfix`, sub branch-ul remote `origin/serverfix`:

```console
$ git fetch origin
remote: Counting objects: 7, done.
remote: Compressing objects: 100% (2/2), done.
remote: Total 3 (delta 0), reused 3 (delta 0)
Unpacking objects: 100% (3/3), done.
From https://github.com/schacon/simplegit
 * [new branch]      serverfix    -> origin/serverfix
```

E important de reținut că atunci când faci un fetch care aduce branch-uri de urmărire noi, nu primești automat copii locale ale lor, pe care să le poți modifica.
Cu alte cuvinte, în cazul ăsta nu ai un branch `serverfix` nou. Ai doar un pointer `origin/serverfix`, pe care nu-l poți modifica.

Ca să faci merge la această muncă în branch-ul pe care lucrezi acum, poți rula `git merge origin/serverfix`.
Dacă vrei propriul tău branch `serverfix` pe care să lucrezi, îl poți porni din branch-ul de urmărire:

```console
$ git checkout -b serverfix origin/serverfix
Branch serverfix set up to track remote branch serverfix from origin.
Switched to a new branch 'serverfix'
```

Asta îți dă un branch local pe care poți lucra și care pornește de unde e `origin/serverfix`.

### Branch-uri urmăritoare {#tracking-branches}

Când faci checkout pe un branch local pornit dintr-un branch de urmărire, se creează automat ceea ce se numește un „branch urmăritor” („tracking branch”), iar branch-ul pe care îl urmărește se numește „branch upstream” („upstream branch”).
Branch-urile urmăritoare sunt branch-uri locale care au o legătură directă cu un branch remote.
Dacă ești pe un branch urmăritor și scrii `git pull`, Git știe automat de pe ce server să facă fetch și la ce branch să facă merge.

Când clonezi un repository, de obicei se creează automat un branch `master` care urmărește `origin/master`.
Totuși, poți configura și alte branch-uri urmăritoare dacă vrei, unele care urmăresc branch-uri de pe alte remote-uri sau care nu urmăresc branch-ul `master`.
Cazul simplu e exemplul pe care tocmai l-ai văzut, rularea lui `git checkout -b <branch> <remote>/<branch>`.
E o operație destul de obișnuită încât Git îți dă prescurtarea `--track`:

```console
$ git checkout --track origin/serverfix
Branch serverfix set up to track remote branch serverfix from origin.
Switched to a new branch 'serverfix'
```

De fapt, e atât de obișnuită încât există chiar și o scurtătură pentru scurtătura asta.
Dacă numele branch-ului pe care încerci să faci checkout (a) nu există și (b) se potrivește exact cu un nume de pe un singur remote, Git îți va crea un branch urmăritor:

```console
$ git checkout serverfix
Branch serverfix set up to track remote branch serverfix from origin.
Switched to a new branch 'serverfix'
```

Ca să configurezi un branch local cu alt nume decât branch-ul remote, poți folosi ușor prima variantă, cu alt nume pentru branch-ul local:

```console
$ git checkout -b sf origin/serverfix
Branch sf set up to track remote branch serverfix from origin.
Switched to a new branch 'sf'
```

Acum branch-ul tău local `sf` va face automat pull din `origin/serverfix`.

Dacă ai deja un branch local și vrei să-l legi de un branch remote pe care tocmai l-ai adus, sau vrei să schimbi branch-ul upstream pe care îl urmărești, poți folosi oricând opțiunea `-u` sau `--set-upstream-to` a comenzii `git branch` ca să-l setezi explicit.

```console
$ git branch -u origin/serverfix
Branch serverfix set up to track remote branch serverfix from origin.
```

> [!NOTE] Prescurtarea pentru upstream
> Când ai configurat un branch urmăritor, te poți referi la branch-ul lui upstream cu prescurtarea `@{upstream}` sau `@{u}`.
> Așa că, dacă ești pe branch-ul `master` și el urmărește `origin/master`, poți scrie ceva de genul `git merge @{u}` în loc de `git merge origin/master`, dacă vrei.

Dacă vrei să vezi ce branch-uri urmăritoare ai configurat, poți folosi opțiunea `-vv` a comenzii `git branch`.
Asta îți va lista branch-urile locale cu mai multe informații, printre care ce urmărește fiecare branch și dacă branch-ul tău local e înainte, în urmă sau ambele.

```console
$ git branch -vv
  iss53     7e424c3 [origin/iss53: ahead 2] Add forgotten brackets
  master    1ae2a45 [origin/master] Deploy index fix
* serverfix f8674d9 [teamone/server-fix-good: ahead 3, behind 1] This should do it
  testing   5ea463a Try something new
```

Deci aici vedem că branch-ul nostru `iss53` urmărește `origin/iss53` și e „înainte” („ahead”) cu două, adică avem local două commit-uri cărora nu le-am dat push pe server.
Mai vedem că branch-ul nostru `master` urmărește `origin/master` și e la zi.
Apoi vedem că branch-ul nostru `serverfix` urmărește branch-ul `server-fix-good` de pe serverul nostru `teamone` și e înainte cu trei și în urmă cu unul, adică pe server e un commit la care încă n-am făcut merge, iar local sunt trei commit-uri cărora nu le-am dat push.
În sfârșit, vedem că branch-ul nostru `testing` nu urmărește niciun branch remote.

E important de reținut că aceste numere sunt doar de la ultimul fetch de pe fiecare server.
Comanda asta nu contactează serverele, ci îți spune ce a păstrat local, în cache, de pe aceste servere.
Dacă vrei numere complet la zi pentru „înainte” și „în urmă”, va trebui să faci fetch de pe toate remote-urile chiar înainte s-o rulezi.
Ai putea face asta așa:

```console
$ git fetch --all; git branch -vv
```

### Pull {#pulling}

Comanda `git fetch` aduce toate modificările de pe server pe care încă nu le ai, dar nu-ți modifică deloc folderul de lucru.
Doar îți aduce datele și te lasă pe tine să le faci merge.
Totuși, există o comandă numită `git pull`, care în cele mai multe cazuri e, în esență, un `git fetch` urmat imediat de un `git merge`.
Dacă ai configurat un branch urmăritor, cum am arătat în secțiunea trecută, fie setându-l explicit, fie lăsând comenzile `clone` sau `checkout` să ți-l creeze, `git pull` va căuta ce server și ce branch urmărește branch-ul tău curent, va face fetch de pe acel server și apoi va încerca să facă merge la acel branch remote.

### Ștergerea branch-urilor remote {#deleting-remote-branches}

Să presupunem că ai terminat cu un branch remote. Să zicem că tu și colaboratorii tăi ați terminat o funcționalitate și i-ați făcut merge în branch-ul `master` de pe remote (sau în orice branch e linia voastră de cod stabilă).
Poți șterge un branch remote cu opțiunea `--delete` a comenzii `git push`.
Dacă vrei să ștergi branch-ul `serverfix` de pe server, rulezi următoarele:

```console
$ git push origin --delete serverfix
To https://github.com/schacon/simplegit
 - [deleted]         serverfix
```

Practic, tot ce face asta e să șteargă pointerul de pe server.
Serverul Git va păstra în general datele acolo o vreme, până rulează un garbage collection (curățenie), așa că, dacă a fost șters din greșeală, e adesea ușor de recuperat.

## 3.6 Rebase {#36-rebasing}

În Git există două moduri principale de a integra modificările dintr-un branch în altul: `merge` și `rebase`.
În secțiunea asta vei învăța ce e rebase-ul, cum îl faci, de ce e o unealtă destul de grozavă și în ce cazuri n-o să vrei să-l folosești.

### Rebase-ul de bază {#the-basic-rebase}

Dacă te întorci la un exemplu de mai devreme din [Bazele merge-ului](#basic-merging), poți vedea că munca ta s-a ramificat și că ai făcut commit-uri pe două branch-uri diferite.

![Istoric ramificat simplu](pictures/basic-rebase-1.png "Figura 35. Istoric ramificat simplu")

Cel mai ușor mod de a integra branch-urile, cum am văzut deja, e comanda `merge`.
Ea face un merge în trei direcții între cele mai noi două snapshot-uri ale branch-urilor (`C3` și `C4`) și cel mai recent strămoș comun al lor (`C2`), creând un snapshot (și un commit) nou.

![Merge ca să integrezi istoricul de muncă ramificat](pictures/basic-rebase-2.png "Figura 36. Merge ca să integrezi istoricul de muncă ramificat")

Totuși, există și altă cale: poți lua patch-ul modificării introduse în `C4` și să-l aplici din nou peste `C3`.
În Git, asta se numește *rebase*.
Cu comanda `rebase`, poți lua toate modificările salvate în commit-uri pe un branch și să le reiei pe un alt branch.

Pentru exemplul ăsta, ai face checkout pe branch-ul `experiment` și apoi i-ai face rebase pe branch-ul `master`, așa:

```console
$ git checkout experiment
$ git rebase master
First, rewinding head to replay your work on top of it...
Applying: added staged command
```

Operația asta funcționează astfel: se duce la strămoșul comun al celor două branch-uri (cel pe care ești și cel pe care faci rebase), ia diff-ul introdus de fiecare commit al branch-ului pe care ești, salvează acele diff-uri în fișiere temporare, readuce branch-ul curent la același commit ca branch-ul pe care faci rebase și, la final, aplică pe rând fiecare modificare.

![Rebase cu modificarea introdusă în \`C4\` pe \`C3\`](pictures/basic-rebase-3.png "Figura 37. Rebase cu modificarea introdusă în C4 pe C3")

În acest moment, te poți întoarce pe branch-ul `master` și poți face un merge fast-forward.

```console
$ git checkout master
$ git merge experiment
```

![Fast-forward pentru branch-ul \`master\`](pictures/basic-rebase-4.png "Figura 38. Fast-forward pentru branch-ul master")

Acum, snapshot-ul spre care arată `C4'` e exact același cu cel spre care arăta `C5` în [exemplul cu merge](#basic-rebase-2).
Nu e nicio diferență în rezultatul final al integrării, dar rebase-ul îți dă un istoric mai curat.
Dacă te uiți în log-ul unui branch căruia i s-a făcut rebase, arată ca un istoric liniar: pare că toată munca s-a făcut în serie, chiar dacă la început s-a făcut în paralel.

Adesea vei face asta ca să te asiguri că commit-urile tale se aplică curat pe un branch remote, poate într-un proiect la care încerci să contribui, dar pe care nu-l întreții tu.
În cazul ăsta, ți-ai face munca pe un branch și apoi i-ai face rebase pe `origin/master` când ești gata să trimiți patch-urile la proiectul principal.
Așa, maintainer-ul nu mai are nimic de integrat, doar un fast-forward sau o aplicare curată.

Reține că snapshot-ul spre care arată commit-ul final la care ajungi, fie că e ultimul dintre commit-urile reluate la un rebase, fie commit-ul de merge final după un merge, e același snapshot. Doar istoricul e diferit.
Rebase-ul reia modificările de pe o linie de lucru pe alta în ordinea în care au fost introduse, pe când merge-ul ia capetele și le unește.

### Rebase-uri mai interesante {#more-interesting-rebases}

Poți să faci și ca rebase-ul să reia modificările pe altceva decât branch-ul țintă al rebase-ului.
Ia, de exemplu, un istoric ca cel din [Un istoric cu un branch de subiect pornit din alt branch de subiect](#interesting-rebase-1).
Ai făcut un branch de subiect (`server`) ca să adaugi niște funcționalități pe partea de server a proiectului și ai făcut un commit.
Apoi ai făcut din el un branch ca să faci modificările pe partea de client (`client`) și ai dat commit de câteva ori.
În final, te-ai întors pe branch-ul `server` și ai mai făcut câteva commit-uri.

![Un istoric cu un branch de subiect pornit din alt branch de subiect](pictures/interesting-rebase-1.png "Figura 39. Un istoric cu un branch de subiect pornit din alt branch de subiect")

Să presupunem că hotărăști că vrei să faci merge la modificările de pe partea de client în linia principală pentru o lansare, dar vrei să mai aștepți cu modificările de pe partea de server până sunt testate mai bine.
Poți lua modificările de pe `client` care nu sunt pe `server` (`C8` și `C9`) și să le reiei pe branch-ul `master` folosind opțiunea `--onto` a comenzii `git rebase`:

```console
$ git rebase --onto master server client
```

Asta spune, practic: „Ia branch-ul `client`, află patch-urile de când s-a desprins din branch-ul `server` și reia aceste patch-uri pe branch-ul `client`, ca și cum ar fi pornit direct din branch-ul `master`”.
E puțin complicat, dar rezultatul e destul de tare.

![Rebase pentru un branch de subiect pornit din alt branch de subiect](pictures/interesting-rebase-2.png "Figura 40. Rebase pentru un branch de subiect pornit din alt branch de subiect")

Acum poți face fast-forward la branch-ul `master` (vezi [Fast-forward pentru branch-ul `master` ca să includă modificările de pe branch-ul `client`](#interesting-rebase-3)):

```console
$ git checkout master
$ git merge client
```

![Fast-forward pentru branch-ul \`master\` ca să includă modificările de pe branch-ul \`client\`](pictures/interesting-rebase-3.png "Figura 41. Fast-forward pentru branch-ul master ca să includă modificările de pe branch-ul client")

Să zicem că hotărăști să aduci și branch-ul `server`.
Poți face rebase la branch-ul `server` pe branch-ul `master` fără să faci mai întâi checkout pe el, rulând `git rebase <basebranch> <topicbranch>`, care face checkout în locul tău pe branch-ul de subiect (în cazul ăsta, `server`) și îl reia pe branch-ul de bază (`master`):

```console
$ git rebase master server
```

Asta îți reia munca de pe `server` peste munca de pe `master`, cum se vede în [Rebase cu branch-ul `server` peste branch-ul `master`](#interesting-rebase-4).

![Rebase cu branch-ul \`server\` peste branch-ul \`master\`](pictures/interesting-rebase-4.png "Figura 42. Rebase cu branch-ul server peste branch-ul master")

Apoi poți face fast-forward la branch-ul de bază (`master`):

```console
$ git checkout master
$ git merge server
```

Poți șterge branch-urile `client` și `server`, pentru că toată munca e integrată și nu mai ai nevoie de ele, iar istoricul tău pentru tot procesul ăsta arată ca în [Istoricul final de commit-uri](#interesting-rebase-5):

```console
$ git branch -d client
$ git branch -d server
```

![Istoricul final de commit-uri](pictures/interesting-rebase-5.png "Figura 43. Istoricul final de commit-uri")

### Pericolele rebase-ului {#the-perils-of-rebasing}

Ah, dar fericirea rebase-ului nu vine fără neajunsuri, care pot fi rezumate într-un singur rând:

**Nu face rebase la commit-uri care există în afara repository-ului tău și pe care alții s-ar putea să-și fi bazat munca.**

Dacă respecți regula asta, o să fie bine.
Dacă n-o respecți, oamenii te vor urî, iar prietenii și familia te vor disprețui.

Când faci rebase, abandonezi commit-uri existente și creezi altele noi, care seamănă cu ele, dar sunt diferite.
Dacă dai push la commit-uri undeva și alții le aduc la ei și își bazează munca pe ele, iar apoi tu rescrii acele commit-uri cu `git rebase` și le dai iar push, colaboratorii tăi vor trebui să-și refacă merge-ul la munca lor, iar lucrurile se vor încurca atunci când vei încerca să aduci munca lor înapoi în a ta.

Hai să ne uităm la un exemplu de cum un rebase la muncă pe care ai făcut-o publică poate crea probleme.
Să presupunem că clonezi de pe un server central și apoi lucrezi ceva pornind de acolo.
Istoricul tău de commit-uri arată așa:

![Clonezi un repository și îți bazezi munca pe el](pictures/perils-of-rebasing-1.png "Figura 44. Clonezi un repository și îți bazezi munca pe el")

Acum, altcineva mai lucrează ceva, inclusiv un merge, și dă push la munca asta pe serverul central.
Tu o aduci cu fetch și faci merge la noul branch remote în munca ta, iar istoricul tău ajunge să arate cam așa:

![Aduci mai multe commit-uri cu fetch și le faci merge în munca ta](pictures/perils-of-rebasing-2.png "Figura 45. Aduci mai multe commit-uri cu fetch și le faci merge în munca ta")

Apoi, persoana care a dat push la munca unită prin merge hotărăște să se întoarcă și să-și facă rebase la muncă în loc de merge; dă un `git push --force` ca să suprascrie istoricul de pe server.
Tu faci apoi fetch de pe acel server și aduci commit-urile noi.

![Cineva dă push la commit-uri cu rebase, abandonând commit-uri pe care ți-ai bazat munca](pictures/perils-of-rebasing-3.png "Figura 46. Cineva dă push la commit-uri cu rebase, abandonând commit-uri pe care ți-ai bazat munca")

Acum sunteți amândoi într-o situație încurcată.
Dacă dai un `git pull`, vei crea un commit de merge care include ambele linii de istoric, iar repository-ul tău va arăta așa:

![Faci din nou merge la aceeași muncă, într-un commit de merge nou](pictures/perils-of-rebasing-4.png "Figura 47. Faci din nou merge la aceeași muncă, într-un commit de merge nou")

Dacă rulezi un `git log` când istoricul tău arată așa, vei vedea două commit-uri care au același autor, aceeași dată și același mesaj, ceea ce va fi derutant.
Mai mult, dacă dai push la istoricul ăsta înapoi pe server, vei reintroduce pe serverul central toate acele commit-uri cu rebase, ceea ce îi poate deruta și mai tare pe oameni.
E destul de sigur să presupui că celălalt programator nu vrea ca `C4` și `C6` să fie în istoric; tocmai de aceea a făcut rebase.

### Rebase peste rebase {#rebase-when-you-rebase}

Dacă **chiar** ajungi într-o situație ca asta, Git mai are niște magie care te-ar putea ajuta.
Dacă cineva din echipa ta dă force push la modificări care suprascriu munca pe care ți-ai bazat-o pe a ta, provocarea ta e să-ți dai seama ce e al tău și ce a rescris el.

Se pare că, pe lângă checksum-ul SHA-1 al commit-ului, Git calculează și un checksum bazat doar pe patch-ul introdus de commit.
Acesta se numește „patch-id”.

Dacă aduci muncă ce a fost rescrisă și îi faci rebase peste commit-urile noi ale partenerului tău, Git își poate da seama adesea ce e doar al tău și poate aplica la loc aceste modificări peste noul branch.

De exemplu, în scenariul de mai devreme, dacă în loc să facem un merge când suntem la [Cineva dă push la commit-uri cu rebase, abandonând commit-uri pe care ți-ai bazat munca](#perils-of-rebasing-3) rulăm `git rebase teamone/master`, Git va:

- Determina ce muncă există doar pe branch-ul nostru (`C2`, `C3`, `C4`, `C6`, `C7`)
- Determina care dintre ele nu sunt commit-uri de merge (`C2`, `C3`, `C4`)
- Determina care n-au fost rescrise în branch-ul țintă (doar `C2` și `C3`, pentru că `C4` e același patch ca `C4'`)
- Aplica acele commit-uri peste `teamone/master`

Așa că, în loc de rezultatul pe care îl vedem în [Faci din nou merge la aceeași muncă, într-un commit de merge nou](#perils-of-rebasing-4), am ajunge la ceva mai apropiat de [Rebase peste munca cu rebase căreia i s-a dat force push](#perils-of-rebasing-5).

![Rebase peste munca cu rebase căreia i s-a dat force push](pictures/perils-of-rebasing-5.png "Figura 48. Rebase peste munca cu rebase căreia i s-a dat force push")

Asta merge doar dacă `C4` și `C4'`, pe care le-a făcut partenerul tău, sunt aproape exact același patch.
Altfel, rebase-ul nu-și va putea da seama că e un duplicat și va adăuga încă un patch asemănător cu `C4` (care probabil nu se va aplica curat, pentru că modificările ar fi deja acolo, măcar în parte).

Poți să simplifici asta și rulând `git pull --rebase` în loc de un `git pull` obișnuit.
Sau, în cazul ăsta, ai putea s-o faci de mână, cu un `git fetch` urmat de un `git rebase teamone/master`.

Dacă folosești `git pull` și vrei ca `--rebase` să fie implicit, poți seta valoarea de configurare `pull.rebase` cu ceva de genul `git config --global pull.rebase true`.

Dacă faci rebase doar la commit-uri care n-au plecat niciodată de pe calculatorul tău, o să fie totul în regulă.
Dacă faci rebase la commit-uri cărora le-ai dat push, dar pe care nimeni altcineva nu și-a bazat commit-uri, o să fie tot în regulă.
Dacă faci rebase la commit-uri cărora li s-a dat deja push public și pe care alții s-ar putea să-și fi bazat munca, s-ar putea să te aștepte niște probleme frustrante și disprețul colegilor de echipă.

Dacă tu sau un partener ajungeți la un moment dat să fie nevoie de așa ceva, asigură-te că toată lumea știe să ruleze `git pull --rebase`, ca să facă durerea de după ceva mai ușor de suportat.

### Rebase vs. merge {#rebase-vs-merge}

Acum că ai văzut rebase-ul și merge-ul la lucru, poate te întrebi care dintre ele e mai bun.
Înainte să putem răspunde, hai să facem un pas înapoi și să vorbim puțin despre ce înseamnă istoricul.

Un punct de vedere e că istoricul de commit-uri al repository-ului tău e o **consemnare a ce s-a întâmplat de fapt.**
E un document istoric, valoros prin el însuși, și nu trebuie măsluit.
Din unghiul ăsta, să schimbi istoricul de commit-uri e aproape o blasfemie; *minți* despre ce s-a petrecut de fapt.
Și ce dacă a fost o serie dezordonată de commit-uri de merge?
Așa s-a întâmplat, iar repository-ul ar trebui să păstreze asta pentru posteritate.

Punctul de vedere opus e că istoricul de commit-uri e **povestea felului în care a fost făcut proiectul tău.**
N-ai publica prima ciornă a unei cărți, așa că de ce să-ți arăți munca dezordonată?
Când lucrezi la un proiect, s-ar putea să ai nevoie de o evidență a tuturor pașilor greșiți și a drumurilor fără ieșire, dar când vine momentul să-ți arăți munca lumii, poate vrei să spui o poveste mai coerentă despre cum ajungi din A în B.
Cei din tabăra asta folosesc unelte ca `rebase` și `filter-branch` ca să-și rescrie commit-urile înainte să li se facă merge în branch-ul principal.
Folosesc unelte ca `rebase` și `filter-branch` ca să spună povestea în felul cel mai bun pentru cei care o vor citi mai târziu.

Acum, la întrebarea dacă e mai bun merge-ul sau rebase-ul: sper că vezi că nu e chiar atât de simplu.
Git e o unealtă puternică și îți permite să faci multe lucruri cu istoricul tău, dar fiecare echipă și fiecare proiect e diferit.
Acum că știi cum funcționează amândouă, rămâne la latitudinea ta să decizi care e cel mai bun pentru situația ta.

Poți avea ce e mai bun din ambele lumi: faci rebase la modificările locale înainte de push, ca să-ți faci curat în muncă, dar nu faci niciodată rebase la ceva căruia i-ai dat deja push undeva.

## 3.7 Rezumat {#37-summary}

Am trecut prin lucrul de bază cu branch-uri și merge-uri în Git.
Ar trebui să te simți în largul tău când creezi branch-uri noi și treci pe ele, când treci de la un branch la altul și când faci merge între branch-uri locale.
Ar trebui să poți și să-ți împarți branch-urile cu alții dându-le push pe un server comun, să lucrezi cu alții pe branch-uri comune și să faci rebase la branch-urile tale înainte să le împarți.
Mai departe, vom vedea de ce ai nevoie ca să-ți rulezi propriul server care găzduiește repository-uri Git.
