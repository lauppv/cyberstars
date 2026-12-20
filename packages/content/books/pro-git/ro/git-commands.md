# Anexa C: Comenzi Git {#appendix-c-git-commands}

De-a lungul cărții am prezentat zeci de comenzi Git și ne-am străduit să le introducem într-un fel de poveste, adăugând încet tot mai multe comenzi.
Numai că așa, exemplele de folosire a comenzilor au ajuns cam împrăștiate prin toată cartea.

În anexa asta vom trece prin toate comenzile Git de care ne-am ocupat în carte, grupate aproximativ după la ce folosesc.
Vom spune foarte pe scurt ce face fiecare comandă și apoi îți vom arăta unde în carte ne poți găsi folosind-o.

> [!TIP]
> Poți prescurta opțiunile lungi.
> De exemplu, poți scrie `git commit --a`, care se comportă ca și cum ai fi scris `git commit --amend`.
> Asta merge doar când literele de după `--` se potrivesc unei singure opțiuni.
> În scripturi, folosește totuși opțiunea întreagă.

## A3.1 Pregătire și configurare {#a31-setup-and-config}

Sunt două comenzi pe care le folosești destul de mult, de la primele apeluri ale lui Git până la reglajele și căutările obișnuite de zi cu zi: comenzile `config` și `help`.

### git config {#git-config}

Git are un mod implicit de a face sute de lucruri.
Pentru multe dintre ele, îi poți spune lui Git să le facă implicit altfel sau îți poți seta preferințele.
Asta cuprinde orice, de la a-i spune lui Git cum te cheamă până la preferințe anume pentru culorile din terminal sau ce editor folosești.
Comanda asta citește și scrie în mai multe fișiere, așa că poți seta valori global sau doar pentru anumite repository-uri.

Comanda `git config` a fost folosită în aproape fiecare capitol al cărții.

În [Prima configurare a lui Git](getting-started.md#16-first-time-git-setup) am folosit-o ca să ne setăm numele, adresa de email și editorul preferat, înainte chiar să începem să folosim Git.

În [Alias-uri în Git](git-basics.md#27-git-aliases) am arătat cum o poți folosi ca să creezi comenzi prescurtate care se extind în șiruri lungi de opțiuni, ca să nu trebuiască să le tastezi de fiecare dată.

În [Rebase](git-branching.md#36-rebasing) am folosit-o ca să facem din `--rebase` comportamentul implicit când rulezi `git pull`.

În [Stocarea credențialelor](git-tools.md#714-credential-storage) am folosit-o ca să setăm un loc implicit de stocare pentru parolele HTTP.

În [Expandarea cuvintelor cheie](customizing-git.md#keyword-expansion) am arătat cum setezi filtre smudge și clean pentru conținutul care intră și iese din Git.

În sfârșit, practic toată secțiunea [Configurarea Git](customizing-git.md#81-git-configuration) e dedicată acestei comenzi.

### Comenzile git config core.editor {#git-config-coreeditor-commands}

Pe lângă instrucțiunile de configurare din [Editorul tău](getting-started.md#your-editor), multe editoare se pot seta așa:

Tabelul 4. Lista completă a comenzilor de configurare pentru `core.editor`

| Editor | Comanda de configurare |
| --- | --- |
| Atom | `git config --global core.editor "atom --wait"` |
| BBEdit (macOS, cu uneltele din linia de comandă) | `git config --global core.editor "bbedit -w"` |
| Emacs | `git config --global core.editor emacs` |
| Gedit (Linux) | `git config --global core.editor "gedit --wait --new-window"` |
| Gvim (Windows pe 64 de biți) | `git config --global core.editor "'C:\Program Files\Vim\vim72\gvim.exe' --nofork '%*'"` (vezi și nota de mai jos) |
| Helix | `git config --global core.editor "hx"` |
| Kate (Linux) | `git config --global core.editor "kate --block"` |
| nano | `git config --global core.editor "nano -w"` |
| Notepad (Windows pe 64 de biți) | `git config core.editor notepad` |
| Notepad++ (Windows pe 64 de biți) | `git config --global core.editor "'C:\Program Files\Notepad++\notepad++.exe' -multiInst -notabbar -nosession -noPlugin"` (vezi și nota de mai jos) |
| Scratch (Linux) | `git config --global core.editor "scratch-text-editor"` |
| Sublime Text (macOS) | `git config --global core.editor "/Applications/Sublime\ Text.app/Contents/SharedSupport/bin/subl --new-window --wait"` |
| Sublime Text (Windows pe 64 de biți) | `git config --global core.editor "'C:\Program Files\Sublime Text 3\sublime_text.exe' -w"` (vezi și nota de mai jos) |
| TextEdit (macOS) | `git config --global core.editor "open --wait-apps --new -e"` |
| Textmate | `git config --global core.editor "mate -w"` |
| Textpad (Windows pe 64 de biți) | `git config --global core.editor "'C:\Program Files\TextPad 5\TextPad.exe' -m"` (vezi și nota de mai jos) |
| UltraEdit (Windows pe 64 de biți) | `git config --global core.editor Uedit32` |
| Vim | `git config --global core.editor "vim --nofork"` |
| Visual Studio Code | `git config --global core.editor "code --wait"` |
| VSCodium (binarele libere, open source, ale lui VSCode) | `git config --global core.editor "codium --wait"` |
| WordPad | `git config --global core.editor "'C:\Program Files\Windows NT\Accessories\wordpad.exe'"` |
| Xi | `git config --global core.editor "xi --wait"` |

> [!NOTE]
> Dacă ai un editor pe 32 de biți pe un sistem Windows pe 64 de biți, programul va fi instalat în `C:\Program Files (x86)\` și nu în `C:\Program Files\`, ca în tabelul de mai sus.

### git help {#git-help}

Comanda `git help` îți arată toată documentația care vine cu Git despre orice comandă.
Deși în anexa asta facem o trecere în revistă aproximativă a celor mai populare comenzi, pentru lista completă a tuturor opțiunilor și flag-urilor posibile ale fiecărei comenzi poți rula oricând `git help <command>`.

Am prezentat comanda `git help` în [Cum primești ajutor](getting-started.md#17-getting-help) și ți-am arătat cum s-o folosești ca să afli mai multe despre `git shell` în [Cum pui la punct serverul](git-on-the-server.md#44-setting-up-the-server).

## A3.2 Cum obții și cum creezi proiecte {#a32-getting-and-creating-projects}

Sunt două feluri în care obții un repository Git.
Unul e să-l copiezi dintr-un repository existent din rețea sau de altundeva, iar celălalt e să creezi unul nou într-un folder existent.

### git init {#git-init}

Ca să iei un folder și să-l transformi într-un repository Git nou, ca să poți începe să-i controlezi versiunile, rulezi pur și simplu `git init`.

Prima dată o prezentăm în [Cum obții un repository Git](git-basics.md#21-getting-a-git-repository), unde arătăm cum creezi un repository complet nou cu care să începi să lucrezi.

Vorbim pe scurt despre cum poți schimba numele implicit al branch-ului, „master”, în [Branch-uri remote](git-branching.md#35-remote-branches).

Folosim comanda asta ca să creăm un repository bare (fără folder de lucru) gol pentru un server în [Cum pui bare repository-ul pe un server](git-on-the-server.md#putting-the-bare-repository-on-a-server).

În sfârșit, trecem prin câteva detalii despre ce face ea de fapt în culise în [Plumbing și porcelain](git-internals.md#101-plumbing-and-porcelain).

### git clone {#git-clone}

Comanda `git clone` e de fapt un fel de înveliș peste câteva alte comenzi.
Creează un folder nou, intră în el și rulează `git init` ca să-l facă un repository Git gol, adaugă un remote (`git remote add`) spre URL-ul pe care i-l dai (numit implicit `origin`), rulează un `git fetch` din acel repository remote și apoi face checkout la cel mai recent commit în folderul tău de lucru cu `git checkout`.

Comanda `git clone` e folosită în zeci de locuri din carte, dar vom enumera doar câteva locuri interesante.

E prezentată și explicată în esență în [Clonarea unui repository existent](git-basics.md#cloning-an-existing-repository), unde trecem prin câteva exemple.

În [Cum pui Git pe un server](git-on-the-server.md#42-getting-git-on-a-server) ne uităm la opțiunea `--bare`, cu care creezi o copie a unui repository Git fără folder de lucru.

În [Bundle-uri](git-tools.md#712-bundling) o folosim ca să despachetăm un repository Git împachetat într-un bundle.

În sfârșit, în [Clonarea unui proiect cu submodule](git-tools.md#cloning-a-project-with-submodules) învățăm opțiunea `--recurse-submodules`, care face ceva mai simplă clonarea unui repository cu submodule.

Deși e folosită în multe alte locuri din carte, acestea sunt cele oarecum unice sau unde e folosită în feluri puțin diferite.

## A3.3 Snapshot-uri de bază {#a33-basic-snapshotting}

Pentru fluxul de lucru de bază, în care pui conținut în staging și îi faci commit în istoric, sunt doar câteva comenzi de bază.

### git add {#git-add}

Comanda `git add` adaugă conținut din folderul de lucru în zona de staging (sau „index”) pentru următorul commit.
Când rulezi comanda `git commit`, ea se uită implicit doar la zona asta de staging, așa că `git add` e folosită ca să modelezi cum vrei să arate exact snapshot-ul următorului commit.

Comanda asta e incredibil de importantă în Git și e pomenită sau folosită de zeci de ori în carte.
Vom trece repede prin câteva dintre folosirile ei mai deosebite.

Prima dată prezentăm și explicăm în detaliu `git add` în [Cum urmărești fișiere noi](git-basics.md#tracking-new-files).

Pomenim cum o folosești ca să rezolvi conflictele de merge în [Conflicte de merge simple](git-branching.md#basic-merge-conflicts).

Trecem prin felul în care o folosești ca să pui interactiv în staging doar anumite părți dintr-un fișier modificat în [Staging interactiv](git-tools.md#72-interactive-staging).

În sfârșit, o imităm la nivel jos în [Obiecte tree](git-internals.md#tree-objects), ca să-ți faci o idee despre ce face în culise.

### git status {#git-status}

Comanda `git status` îți arată diferitele stări ale fișierelor din folderul de lucru și din zona de staging.
Ce fișiere sunt modificate și nu sunt în staging și ce fișiere sunt în staging, dar încă fără commit.
În forma ei normală, îți arată și câteva indicii de bază despre cum muți fișierele între aceste stadii.

Prima dată ne ocupăm de `status` în [Cum verifici starea fișierelor](git-basics.md#checking-the-status-of-your-files), atât în forma de bază, cât și în cea simplificată.
Deși o folosim în toată cartea, cam tot ce poți face cu comanda `git status` e acoperit acolo.

### git diff {#git-diff}

Comanda `git diff` se folosește când vrei să vezi diferențele dintre oricare două tree-uri.
Asta poate fi diferența dintre mediul tău de lucru și zona de staging (`git diff` simplu), dintre zona de staging și ultimul commit (`git diff --staged`), sau dintre două commit-uri (`git diff master branchB`).

Prima dată ne uităm la folosirile de bază ale lui `git diff` în [Cum vezi schimbările din staging și din afara lui](git-basics.md#viewing-your-staged-and-unstaged-changes), unde arătăm cum vezi ce schimbări sunt în staging și care nu sunt încă.

O folosim ca să căutăm posibile probleme de spații albe (whitespace) înainte de commit, cu opțiunea `--check`, în [Reguli pentru commit-uri](distributed-git.md#commit-guidelines).

Vedem cum verifici mai eficient diferențele dintre branch-uri cu sintaxa `git diff A...B` în [Cum afli ce aduce nou un branch](distributed-git.md#determining-what-is-introduced).

O folosim ca să ignorăm diferențele de spații albe cu `-b` și vedem cum compari diferitele stadii ale fișierelor cu conflicte cu `--theirs`, `--ours` și `--base` în [Merge avansat](git-tools.md#78-advanced-merging).

În sfârșit, o folosim ca să comparăm eficient schimbările din submodule cu `--submodule` în [Primii pași cu submodulele](git-tools.md#starting-with-submodules).

### git difftool {#git-difftool}

Comanda `git difftool` pornește pur și simplu o unealtă externă care îți arată diferența dintre două tree-uri, în caz că vrei să folosești altceva decât comanda `git diff` inclusă.

O pomenim doar pe scurt în [Cum vezi schimbările din staging și din afara lui](git-basics.md#viewing-your-staged-and-unstaged-changes).

### git commit {#git-commit}

Comanda `git commit` ia tot conținutul fișierelor pus în staging cu `git add`, înregistrează în baza de date un snapshot nou, permanent, și apoi mută pointerul branch-ului curent până la el.

Prima dată ne ocupăm de bazele commit-ului în [Cum faci commit la schimbări](git-basics.md#committing-your-changes).
Acolo arătăm și cum folosești flag-ul `-a` ca să sari peste pasul `git add` în lucrul de zi cu zi și cum folosești flag-ul `-m` ca să dai mesajul commit-ului direct în linia de comandă, în loc să pornești un editor.

În [Cum anulezi lucruri](git-basics.md#24-undoing-things) ne ocupăm de opțiunea `--amend`, cu care refaci cel mai recent commit.

În [Branch-urile pe scurt](git-branching.md#31-branches-in-a-nutshell) intrăm în mult mai multe detalii despre ce face `git commit` și de ce o face așa.

Ne-am uitat la cum semnezi criptografic commit-urile cu flag-ul `-S` în [Semnarea commit-urilor](git-tools.md#signing-commits).

În sfârșit, ne uităm la ce face comanda `git commit` în fundal și la cum e implementată de fapt în [Obiecte commit](git-internals.md#commit-objects).

### git reset {#git-reset}

Comanda `git reset` se folosește în primul rând ca să anulezi lucruri, cum probabil îți dai seama din verb.
Mută pointerul `HEAD` și, opțional, schimbă `index`-ul, adică zona de staging, și poate schimba opțional și folderul de lucru dacă folosești `--hard`.
Opțiunea asta din urmă face posibil ca această comandă să-ți piardă munca dacă e folosită greșit, așa că asigură-te că o înțelegi înainte s-o folosești.

Prima dată ne ocupăm efectiv de cea mai simplă folosire a lui `git reset` în [Cum scoți din staging un fișier](git-basics.md#unstaging-a-staged-file), unde o folosim ca să scoatem din staging un fișier pe care rulasem `git add`.

Apoi ne ocupăm de ea destul de în detaliu în [Reset pe înțelesul tuturor](git-tools.md#77-reset-demystified), care e dedicată în întregime explicării acestei comenzi.

Folosim `git reset --hard` ca să anulăm un merge în [Cum abandonezi un merge](git-tools.md#aborting-a-merge), unde folosim și `git merge --abort`, care e un fel de înveliș peste comanda `git reset`.

### git rm {#git-rm}

Comanda `git rm` se folosește ca să ștergi fișiere din zona de staging și din folderul de lucru pentru Git.
Seamănă cu `git add` prin faptul că pune în staging ștergerea unui fișier pentru următorul commit.

Ne ocupăm destul de în detaliu de comanda `git rm` în [Cum ștergi fișiere](git-basics.md#removing-files), inclusiv de ștergerea recursivă a fișierelor și de ștergerea fișierelor doar din zona de staging, lăsându-le în folderul de lucru, cu `--cached`.

Singura altă folosire diferită a lui `git rm` din carte e în [Ștergerea obiectelor](git-internals.md#removing-objects), unde folosim și explicăm pe scurt `--ignore-unmatch` când rulăm `git filter-branch`, care pur și simplu o face să nu dea eroare când fișierul pe care încercăm să-l ștergem nu există.
Asta poate fi util în scripturi.

### git mv {#git-mv}

Comanda `git mv` e o mică comandă de comoditate care mută un fișier și apoi rulează `git add` pe fișierul nou și `git rm` pe cel vechi.

O pomenim doar pe scurt în [Cum muți fișiere](git-basics.md#moving-files).

### git clean {#git-clean}

Comanda `git clean` se folosește ca să ștergi fișierele nedorite din folderul de lucru.
Asta poate însemna ștergerea fișierelor temporare rămase de la build sau a fișierelor rămase de la conflictele de merge.

Ne ocupăm de multe dintre opțiunile și situațiile în care ai putea folosi comanda clean în [Curățarea folderului de lucru](git-tools.md#cleaning-your-working-directory).

## A3.4 Branch-uri și merge {#a34-branching-and-merging}

Sunt doar câteva comenzi care implementează cea mai mare parte din lucrul cu branch-uri și cu merge-uri în Git.

### git branch {#git-branch}

Comanda `git branch` e de fapt un fel de unealtă de gestionare a branch-urilor.
Poate lista branch-urile pe care le ai, poate crea un branch nou, poate șterge branch-uri și le poate redenumi.

Cea mai mare parte din [Lucrul cu branch-uri în Git](git-branching.md) e dedicată comenzii `branch`, care e folosită în tot capitolul.
Prima dată o prezentăm în [Crearea unui branch nou](git-branching.md#creating-a-new-branch) și trecem prin cele mai multe dintre celelalte funcții ale ei (listarea și ștergerea) în [Gestionarea branch-urilor](git-branching.md#33-branch-management).

În [Branch-uri urmăritoare](git-branching.md#tracking-branches) folosim opțiunea `git branch -u` ca să setăm un branch urmăritor.

În sfârșit, trecem printr-o parte din ce face ea în fundal în [Referințele Git](git-internals.md#103-git-references).

### git checkout {#git-checkout}

Comanda `git checkout` se folosește ca să treci de la un branch la altul și ca să aduci conținut în folderul de lucru.

Prima dată dăm de comandă în [Trecerea de la un branch la altul](git-branching.md#switching-branches), împreună cu comanda `git branch`.

Vedem cum o folosești ca să începi să urmărești branch-uri cu flag-ul `--track` în [Branch-uri urmăritoare](git-branching.md#tracking-branches).

O folosim ca să readucem conflictele din fișiere cu `--conflict=diff3` în [Checkout la conflicte](git-tools.md#checking-out-conflicts).

Intrăm în mai multe detalii despre legătura ei cu `git reset` în [Reset pe înțelesul tuturor](git-tools.md#77-reset-demystified).

În sfârșit, intrăm în câteva detalii de implementare în [HEAD-ul](git-internals.md#the-head).

### git merge {#git-merge}

Unealta `git merge` se folosește ca să faci merge la unul sau mai multe branch-uri în branch-ul pe care ai făcut checkout.
Apoi mută branch-ul curent înainte, la rezultatul merge-ului.

Comanda `git merge` a fost prezentată prima dată în [Bazele lucrului cu branch-uri](git-branching.md#basic-branching).
Deși e folosită în diverse locuri din carte, comanda `merge` apare în foarte puține variante, în general doar `git merge <branch>`, cu numele singurului branch la care vrei să faci merge.

Am arătat cum faci un merge squash (în care Git face merge la muncă, dar se preface că e doar un commit nou, fără să înregistreze istoricul branch-ului la care faci merge) chiar la finalul secțiunii [Proiect public cu fork](distributed-git.md#forked-public-project).

Am trecut prin multe despre procesul și comanda de merge, inclusiv comanda `-Xignore-space-change` și flag-ul `--abort`, cu care anulezi un merge cu probleme, în [Merge avansat](git-tools.md#78-advanced-merging).

Am învățat cum verifici semnăturile înainte de merge, dacă proiectul tău folosește semnături GPG, în [Semnarea commit-urilor](git-tools.md#signing-commits).

În sfârșit, am învățat despre merge-ul cu subtree în [Merge cu subtree](git-tools.md#subtree-merging).

### git mergetool {#git-mergetool}

Comanda `git mergetool` pornește pur și simplu un ajutor extern pentru merge, în caz că ai probleme cu un merge în Git.

O pomenim repede în [Conflicte de merge simple](git-branching.md#basic-merge-conflicts) și intrăm în detalii despre cum îți implementezi propria unealtă externă de merge în [Unelte externe de merge și diff](customizing-git.md#external-merge-and-diff-tools).

### git log {#git-log}

Comanda `git log` se folosește ca să arate istoricul înregistrat al unui proiect, cel la care se poate ajunge, de la cel mai recent snapshot de commit înapoi.
Implicit arată doar istoricul branch-ului pe care ești acum, dar îi poți da alte head-uri sau branch-uri, chiar mai multe, de la care să pornească.
E folosită des și ca să arate diferențele dintre două sau mai multe branch-uri la nivel de commit.

Comanda asta e folosită în aproape fiecare capitol al cărții, ca să arate istoricul unui proiect.

Prezentăm comanda și ne ocupăm de ea destul de în profunzime în [Cum vezi istoricul commit-urilor](git-basics.md#23-viewing-the-commit-history).
Acolo ne uităm la opțiunile `-p` și `--stat`, ca să-ți faci o idee despre ce a adus fiecare commit, și la opțiunile `--pretty` și `--oneline`, ca să vezi istoricul mai concis, împreună cu câteva opțiuni simple de filtrare după dată și autor.

În [Crearea unui branch nou](git-branching.md#creating-a-new-branch) o folosim cu opțiunea `--decorate` ca să vedem ușor unde se află pointerii branch-urilor noastre și folosim și opțiunea `--graph` ca să vedem cum arată istoricele care s-au despărțit.

În [Echipă mică privată](distributed-git.md#private-small-team) și [Intervale de commit-uri](git-tools.md#commit-ranges) ne ocupăm de sintaxa `branchA..branchB`, cu care folosești comanda `git log` ca să vezi ce commit-uri are doar un branch față de alt branch.
În [Intervale de commit-uri](git-tools.md#commit-ranges) trecem prin asta destul de pe larg.

În [Log-ul de merge](git-tools.md#merge-log) și [Trei puncte](git-tools.md#triple-dot) ne ocupăm de formatul `branchA...branchB` și de sintaxa `--left-right`, ca să vedem ce e într-un branch sau în celălalt, dar nu în amândouă.
În [Log-ul de merge](git-tools.md#merge-log) ne uităm și la cum folosești opțiunea `--merge` ca să te ajute la depanarea conflictelor de merge, precum și opțiunea `--cc`, ca să te uiți la conflictele din commit-urile de merge din istoric.

În [Nume scurte din reflog](git-tools.md#reflog-shortnames) folosim opțiunea `-g` ca să vedem reflog-ul Git prin unealta asta, în loc să parcurgem branch-urile.

În [Căutarea](git-tools.md#75-searching) ne uităm la cum folosești opțiunile `-S` și `-L` ca să faci căutări destul de sofisticate după ceva ce s-a întâmplat cândva în cod, de exemplu ca să vezi istoricul unei funcții.

În [Semnarea commit-urilor](git-tools.md#signing-commits) vedem cum folosești `--show-signature` ca să adaugi, la fiecare commit din ieșirea lui `git log`, un șir de validare, după cum a fost semnat valid sau nu.

### git stash {#git-stash}

Comanda `git stash` se folosește ca să pui temporar deoparte munca fără commit, ca să-ți faci curat în folderul de lucru fără să fie nevoie să faci commit pe un branch la o muncă neterminată.

De asta ne ocupăm practic în întregime în [Stash și curățenie](git-tools.md#73-stashing-and-cleaning).

### git tag {#git-tag}

Comanda `git tag` se folosește ca să pui un semn de carte permanent într-un anumit punct din istoricul codului.
În general se folosește pentru lucruri precum versiunile lansate.

Comanda e prezentată și explicată în detaliu în [Tag-uri](git-basics.md#26-tagging) și o folosim în practică în [Cum pui tag-uri pe versiunile tale](distributed-git.md#tagging-your-releases).

Ne ocupăm și de cum creezi un tag semnat cu GPG, cu flag-ul `-s`, și cum verifici unul, cu flag-ul `-v`, în [Cum îți semnezi munca](git-tools.md#74-signing-your-work).

## A3.5 Cum împarți și cum actualizezi proiecte {#a35-sharing-and-updating-projects}

Nu sunt foarte multe comenzile din Git care accesează rețeaua; aproape toate comenzile lucrează pe baza de date locală.
Când ești gata să-ți împarți munca cu alții sau să aduci schimbări de altundeva, există câteva comenzi care se ocupă de repository-urile remote.

### git fetch {#git-fetch}

Comanda `git fetch` comunică cu un repository remote, aduce de acolo toate informațiile care sunt în acel repository și nu sunt în al tău și le stochează în baza ta de date locală.

Prima dată ne uităm la comanda asta în [Fetch și pull de la remote-uri](git-basics.md#fetching-and-pulling-from-your-remotes) și continuăm să vedem exemple de folosire în [Branch-uri remote](git-branching.md#35-remote-branches).

O folosim și în câteva dintre exemplele din [Cum contribui la un proiect](distributed-git.md#52-contributing-to-a-project).

O folosim ca să aducem o singură referință anume, care e în afara spațiului implicit, în [Ref-urile pull request-urilor](github.md#pull-request-refs) și vedem cum faci fetch dintr-un bundle în [Bundle-uri](git-tools.md#712-bundling).

Setăm refspec-uri foarte personalizate ca să-l facem pe `git fetch` să facă ceva puțin diferit de comportamentul implicit în [Refspec-ul](git-internals.md#105-the-refspec).

### git pull {#git-pull}

Comanda `git pull` e în esență o combinație între comenzile `git fetch` și `git merge`: Git face fetch de la remote-ul pe care îl indici și apoi încearcă imediat să facă merge în branch-ul pe care ești.

O prezentăm repede în [Fetch și pull de la remote-uri](git-basics.md#fetching-and-pulling-from-your-remotes) și arătăm cum vezi la ce va face merge dacă o rulezi în [Cum cercetezi un remote](git-basics.md#inspecting-a-remote).

Vedem și cum o folosești ca să te ajute cu încurcăturile de la rebase în [Rebase peste rebase](git-branching.md#rebase-when-you-rebase).

Arătăm cum o folosești cu un URL ca să aduci schimbări o singură dată, ad-hoc, în [Checkout pe branch-uri remote](distributed-git.md#checking-out-remote-branches).

În sfârșit, pomenim foarte pe scurt că îi poți da opțiunea `--verify-signatures` ca să verifici că commit-urile pe care le aduci cu pull au fost semnate cu GPG, în [Semnarea commit-urilor](git-tools.md#signing-commits).

### git push {#git-push}

Comanda `git push` se folosește ca să comunici cu alt repository, să calculezi ce are baza ta de date locală și nu are cea remote, și apoi să trimiți diferența în celălalt repository.
Are nevoie de drept de scriere în celălalt repository, așa că, în mod normal, e autentificată cumva.

Prima dată ne uităm la comanda `git push` în [Cum faci push la remote-uri](git-basics.md#pushing-to-your-remotes).
Acolo ne ocupăm de bazele push-ului unui branch către un repository remote.
În [Push](git-branching.md#pushing) intrăm puțin mai adânc în push-ul unor branch-uri anume, iar în [Branch-uri urmăritoare](git-branching.md#tracking-branches) vedem cum setezi branch-uri urmăritoare către care să se dea push automat.
În [Ștergerea branch-urilor remote](git-branching.md#deleting-remote-branches) folosim flag-ul `--delete` ca să ștergem un branch de pe server cu `git push`.

În toată secțiunea [Cum contribui la un proiect](distributed-git.md#52-contributing-to-a-project) vedem mai multe exemple în care folosim `git push` ca să împărțim munca de pe branch-uri prin mai multe remote-uri.

Vedem cum o folosești ca să împarți cu alții tag-urile pe care le-ai făcut, cu opțiunea `--tags`, în [Cum împarți tag-urile cu alții](git-basics.md#sharing-tags).

În [Cum publici schimbările din submodule](git-tools.md#publishing-submodule-changes) folosim opțiunea `--recurse-submodules` ca să verificăm că toată munca din submodulele noastre a fost publicată înainte să dăm push la superproiect, ceea ce te poate ajuta mult când folosești submodule.

În [Alte hook-uri pe client](customizing-git.md#other-client-hooks) vorbim pe scurt despre hook-ul `pre-push`, un script pe care îl putem seta să ruleze înainte să se termine un push, ca să verifice dacă push-ul ar trebui permis.

În sfârșit, în [Push cu refspec-uri](git-internals.md#pushing-refspecs) ne uităm la cum dai push cu un refspec complet în loc de scurtăturile generale folosite de obicei.
Asta te poate ajuta să fii foarte precis în privința muncii pe care vrei s-o împarți.

### git remote {#git-remote}

Comanda `git remote` e o unealtă de gestionare a evidenței tale de repository-uri remote.
Îți permite să salvezi URL-uri lungi sub nume scurte, precum „origin”, ca să nu trebuiască să le tastezi întregi de fiecare dată.
Poți avea mai multe, iar comanda `git remote` se folosește ca să le adaugi, să le schimbi și să le ștergi.

Comanda e explicată în detaliu în [Cum lucrezi cu remote-uri](git-basics.md#25-working-with-remotes), inclusiv listarea, adăugarea, ștergerea și redenumirea lor.

E folosită și în aproape fiecare capitol care urmează din carte, dar mereu în formatul standard `git remote add <name> <url>`.

### git archive {#git-archive}

Comanda `git archive` se folosește ca să creezi un fișier arhivă dintr-un anumit snapshot al proiectului.

Folosim `git archive` ca să creăm un tarball al unui proiect, ca să-l împărțim cu alții, în [Cum pregătești o versiune](distributed-git.md#preparing-a-release).

### git submodule {#git-submodule}

Comanda `git submodule` se folosește ca să gestionezi repository-uri externe în interiorul unui repository obișnuit.
Asta poate fi pentru biblioteci sau alte tipuri de resurse comune.
Comanda `submodule` are mai multe subcomenzi (`add`, `update`, `sync` etc.) pentru gestionarea acestor resurse.

Comanda e pomenită și explicată în întregime doar în [Submodule](git-tools.md#711-submodules).

## A3.6 Inspectare și comparare {#a36-inspection-and-comparison}

### git show {#git-show}

Comanda `git show` poate arăta un obiect Git într-un fel simplu, ușor de citit de un om.
În mod normal o folosești ca să arăți informațiile despre un tag sau un commit.

Prima dată o folosim ca să arătăm informațiile unui tag adnotat în [Tag-uri adnotate](git-basics.md#annotated-tags).

Mai târziu o folosim destul de mult în [Selecția reviziilor](git-tools.md#71-revision-selection), ca să arătăm commit-urile la care duc diversele noastre selecții de revizii.

Unul dintre lucrurile mai interesante pe care le facem cu `git show` e în [Refacerea manuală a merge-ului unui fișier](git-tools.md#manual-file-re-merging), unde extragem conținutul unui fișier din diverse stadii în timpul unui conflict de merge.

### git shortlog {#git-shortlog}

Comanda `git shortlog` se folosește ca să rezumi ieșirea lui `git log`.
Acceptă multe dintre opțiunile pe care le acceptă comanda `git log`, dar, în loc să listeze toate commit-urile, prezintă un rezumat al commit-urilor grupate după autor.

Am arătat cum o folosești ca să creezi un changelog frumos în [Shortlog-ul](distributed-git.md#the-shortlog).

### git describe {#git-describe}

Comanda `git describe` ia orice duce la un commit și produce un șir de caractere oarecum ușor de citit de un om, care nu se va schimba.
E un mod de a obține o descriere a unui commit care e la fel de neambiguă ca SHA-1-ul commit-ului, dar mai ușor de înțeles.

Folosim `git describe` în [Cum generezi un număr de build](distributed-git.md#generating-a-build-number) și în [Cum pregătești o versiune](distributed-git.md#preparing-a-release) ca să obținem un șir după care să numim fișierul versiunii.

## A3.7 Depanare {#a37-debugging}

Git are câteva comenzi care te ajută să depanezi o problemă din cod.
Asta merge de la a afla unde a apărut ceva până la a afla cine l-a introdus.

### git bisect {#git-bisect}

Unealta `git bisect` e o unealtă de depanare incredibil de utilă, cu care afli care commit anume a fost primul care a introdus un bug sau o problemă, printr-o căutare binară automată.

E explicată pe deplin în [Căutarea binară](git-tools.md#binary-search) și e pomenită doar în acea secțiune.

### git blame {#git-blame}

Comanda `git blame` adnotează liniile oricărui fișier cu commit-ul care a fost ultimul ce a introdus o schimbare pe fiecare linie a fișierului și cu persoana care a scris acel commit.
Asta te ajută să găsești persoana pe care s-o întrebi pentru mai multe informații despre o anumită porțiune din codul tău.

E explicată în [Adnotarea fișierelor](git-tools.md#file-annotation) și e pomenită doar în acea secțiune.

### git grep {#git-grep}

Comanda `git grep` te poate ajuta să găsești orice șir de caractere sau expresie regulată în oricare dintre fișierele codului tău sursă, chiar și în versiuni mai vechi ale proiectului.

E explicată în [Git Grep](git-tools.md#git-grep) și e pomenită doar în acea secțiune.

## A3.8 Patch-uri {#a38-patching}

Câteva comenzi din Git pornesc de la ideea de a privi commit-urile prin schimbările pe care le aduc, ca și cum șirul de commit-uri ar fi un șir de patch-uri.
Comenzile astea te ajută să-ți gestionezi branch-urile în felul ăsta.

### git cherry-pick {#git-cherry-pick}

Comanda `git cherry-pick` se folosește ca să iei schimbarea adusă de un singur commit Git și să încerci s-o aduci din nou, ca un commit nou, pe branch-ul pe care ești acum.
Asta poate fi util ca să iei de pe un branch doar unul sau două commit-uri, separat, în loc să faci merge la branch, ceea ce aduce toate schimbările.

Cherry-pick-ul e descris și demonstrat în [Fluxuri de lucru cu rebase și cherry-pick](distributed-git.md#rebasing-and-cherry-picking-workflows).

### git rebase {#git-rebase}

Comanda `git rebase` e în esență un `cherry-pick` automatizat.
Stabilește un șir de commit-uri și apoi le face cherry-pick unul câte unul, în aceeași ordine, în altă parte.

Rebase-ul e explicat în detaliu în [Rebase](git-branching.md#36-rebasing), inclusiv problemele de colaborare care apar când faci rebase la branch-uri care sunt deja publice.

O folosim în practică într-un exemplu în care îți împarți istoricul în două repository-uri separate, în [Replace](git-tools.md#713-replace), folosind și flag-ul `--onto`.

Trecem printr-un conflict de merge apărut în timpul unui rebase în [Rerere](git-tools.md#79-rerere).

O folosim și într-un mod interactiv, scriptat, cu opțiunea `-i`, în [Cum schimbi mesajele mai multor commit-uri](git-tools.md#changing-multiple-commit-messages).

### git revert {#git-revert}

Comanda `git revert` e în esență un `git cherry-pick` invers.
Creează un commit nou care aplică exact opusul schimbării aduse de commit-ul vizat, practic anulându-l, adică făcându-i revert.

O folosim în [Inversarea commit-ului](git-tools.md#reverse-the-commit) ca să anulăm un commit de merge.

## A3.9 Email {#a39-email}

Multe proiecte Git, inclusiv Git însuși, sunt întreținute în întregime prin liste de email.
Git are o serie de unelte incluse care fac procesul ăsta mai ușor, de la generarea de patch-uri pe care le poți trimite ușor pe email până la aplicarea acelor patch-uri direct dintr-o căsuță de email.

### git apply {#git-apply}

Comanda `git apply` aplică un patch creat cu comanda `git diff` sau chiar cu comanda diff de la GNU.
Seamănă cu ce ar face comanda `patch`, cu câteva mici diferențe.

Arătăm cum o folosești și în ce situații ai putea s-o faci în [Aplicarea patch-urilor primite pe email](distributed-git.md#applying-patches-from-email).

### git am {#git-am}

Comanda `git am` se folosește ca să aplici patch-uri dintr-o căsuță de email, mai precis una în format mbox.
E utilă ca să primești patch-uri pe email și să le aplici ușor în proiectul tău.

Ne-am ocupat de folosirea lui `git am` și de fluxul de lucru din jurul ei în [Aplicarea unui patch cu `am`](distributed-git.md#applying-a-patch-with-am), inclusiv de opțiunile `--resolved`, `-i` și `-3`.

Există și o serie de hook-uri pe care le poți folosi ca să te ajute în fluxul de lucru din jurul lui `git am`, și toate sunt explicate în [Hook-uri pentru fluxul de lucru prin email](customizing-git.md#email-workflow-hooks).

O folosim și ca să aplicăm schimbările dintr-un pull request de pe GitHub, formatate ca patch, în [Notificări pe email](github.md#email-notifications).

### git format-patch {#git-format-patch}

Comanda `git format-patch` se folosește ca să generezi un șir de patch-uri în format mbox, pe care le poți trimite, formatate cum trebuie, unei liste de email.

Trecem printr-un exemplu de contribuție la un proiect cu unealta `git format-patch` în [Proiect public prin email](distributed-git.md#public-project-over-email).

### git imap-send {#git-imap-send}

Comanda `git imap-send` încarcă o căsuță de email generată cu `git format-patch` într-un folder de ciorne IMAP.

Trecem printr-un exemplu de contribuție la un proiect trimițând patch-uri cu unealta `git imap-send` în [Proiect public prin email](distributed-git.md#public-project-over-email).

### git send-email {#git-send-email}

Comanda `git send-email` se folosește ca să trimiți pe email patch-uri generate cu `git format-patch`.

Trecem printr-un exemplu de contribuție la un proiect trimițând patch-uri cu unealta `git send-email` în [Proiect public prin email](distributed-git.md#public-project-over-email).

### git request-pull {#git-request-pull}

Comanda `git request-pull` se folosește pur și simplu ca să generezi un exemplu de corp de mesaj pe care să-l trimiți cuiva pe email.
Dacă ai un branch pe un server public și vrei să-i spui cuiva cum să integreze acele schimbări fără să trimiți patch-urile pe email, poți rula comanda asta și să trimiți ieșirea persoanei care vrei să aducă schimbările cu pull.

Arătăm cum folosești `git request-pull` ca să generezi un mesaj de pull în [Proiect public cu fork](distributed-git.md#forked-public-project).

## A3.10 Sisteme externe {#a310-external-systems}

Git vine cu câteva comenzi pentru integrarea cu alte sisteme de control al versiunilor.

### git svn {#git-svn}

Comanda `git svn` se folosește ca să comunici, ca un client, cu sistemul de control al versiunilor Subversion.
Asta înseamnă că poți folosi Git ca să faci checkout de pe un server Subversion și commit pe el.

Comanda e explicată în profunzime în [Git și Subversion](git-and-other-systems.md#git-and-subversion).

### git fast-import {#git-fast-import}

Pentru alte sisteme de control al versiunilor sau pentru import din aproape orice format, poți folosi `git fast-import` ca să transpui rapid celălalt format în ceva ce Git poate înregistra ușor.

Comanda e explicată în profunzime în [Un importator personalizat](git-and-other-systems.md#a-custom-importer).

## A3.11 Administrare {#a311-administration}

Dacă administrezi un repository Git sau trebuie să repari ceva serios, Git îți oferă o serie de comenzi de administrare care te ajută.

### git gc {#git-gc}

Comanda `git gc` rulează „garbage collection” (curățenie) pe repository-ul tău, ștergând fișierele inutile din baza de date și împachetând fișierele rămase într-un format mai eficient.

Comanda asta rulează de obicei în fundal, fără să faci nimic, deși o poți rula și de mână, dacă vrei.
Trecem prin câteva exemple în [Întreținerea](git-internals.md#maintenance).

### git fsck {#git-fsck}

Comanda `git fsck` se folosește ca să verifici baza de date internă de probleme sau inconsecvențe.

O folosim doar o dată, repede, în [Recuperarea datelor](git-internals.md#data-recovery), ca să căutăm obiecte rămase fără nimic care să arate spre ele (dangling).

### git reflog {#git-reflog}

Comanda `git reflog` trece printr-un jurnal cu toate locurile pe unde au fost head-urile branch-urilor tale în timp ce lucrai, ca să găsești commit-uri pe care s-ar putea să le fi pierdut rescriind istoricul.

Ne ocupăm de comanda asta mai ales în [Nume scurte din reflog](git-tools.md#reflog-shortnames), unde arătăm folosirea obișnuită și cum folosești `git log -g` ca să vezi aceleași informații în formatul de ieșire al lui `git log`.

Trecem și printr-un exemplu practic de recuperare a unui astfel de branch pierdut în [Recuperarea datelor](git-internals.md#data-recovery).

### git filter-branch {#git-filter-branch}

Comanda `git filter-branch` se folosește ca să rescrii o grămadă de commit-uri după anumite tipare, de exemplu ca să ștergi un fișier de peste tot sau ca să filtrezi tot repository-ul până la un singur subfolder, ca să extragi un proiect.

În [Cum ștergi un fișier din fiecare commit](git-tools.md#removing-a-file-from-every-commit) explicăm comanda și cercetăm mai multe opțiuni diferite, precum `--commit-filter`, `--subdirectory-filter` și `--tree-filter`.

În [Git-p4](git-and-other-systems.md#git-p4-1) o folosim ca să reparăm repository-uri externe importate.

## A3.12 Comenzi plumbing {#a312-plumbing-commands}

Am mai întâlnit în carte și destul de multe comenzi plumbing, de nivel mai jos.

Prima pe care o întâlnim e `ls-remote`, în [Ref-urile pull request-urilor](github.md#pull-request-refs), pe care o folosim ca să ne uităm la referințele brute de pe server.

Folosim `ls-files` în [Refacerea manuală a merge-ului unui fișier](git-tools.md#manual-file-re-merging), [Rerere](git-tools.md#79-rerere) și [Indexul](git-tools.md#the-index) ca să ne uităm mai direct la cum arată zona de staging.

Pomenim și `rev-parse` în [Referințe la branch-uri](git-tools.md#branch-references), care ia aproape orice șir de caractere și îl transformă în SHA-1-ul unui obiect.

Totuși, cele mai multe dintre comenzile plumbing de nivel jos de care ne ocupăm sunt în [Git pe dinăuntru](git-internals.md), capitol care se concentrează mai mult sau mai puțin pe ele.
Am încercat să evităm folosirea lor în cea mai mare parte din restul cărții.
