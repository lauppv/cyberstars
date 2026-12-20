# Cum îți personalizezi Git {#customizing-git}

Până acum am trecut prin bazele felului în care funcționează Git și cum să-l folosești, și ți-am prezentat o serie de unelte pe care ți le oferă Git ca să-l folosești ușor și eficient.
În capitolul ăsta vom vedea cum poți face Git să funcționeze într-un fel mai personalizat, prezentând câteva setări de configurare importante și sistemul de hook-uri.
Cu uneltele astea, e ușor să faci Git să lucreze exact cum ai nevoie tu, compania ta sau echipa ta.

## 8.1 Configurarea Git {#81-git-configuration}

Cum ai citit pe scurt în [Primii pași](getting-started.md), poți stabili setările de configurare Git cu comanda `git config`.
Unul dintre primele lucruri pe care le-ai făcut a fost să-ți setezi numele și adresa de email:

```console
$ git config --global user.name "John Doe"
$ git config --global user.email johndoe@example.com
```

Acum o să înveți câteva dintre opțiunile mai interesante pe care le poți seta în felul ăsta ca să-ți personalizezi folosirea lui Git.

Mai întâi, o recapitulare rapidă: Git folosește o serie de fișiere de configurare ca să stabilească comportamentul diferit de cel implicit pe care s-ar putea să-l vrei.
Primul loc în care Git caută valorile astea este fișierul `[path]/etc/gitconfig`, valabil pentru tot sistemul, care conține setări aplicate fiecărui utilizator din sistem și tuturor repository-urilor lor.
Dacă îi dai lui `git config` opțiunea `--system`, citește și scrie exact în fișierul ăsta.

Următorul loc în care se uită Git este fișierul `~/.gitconfig` (sau `~/.config/git/config`), care e specific fiecărui utilizator.
Poți face Git să citească și să scrie în fișierul ăsta dându-i opțiunea `--global`.

În sfârșit, Git caută valori de configurare în fișierul de configurare din folderul Git (`.git/config`) al repository-ului pe care îl folosești acum.
Valorile astea sunt specifice acelui singur repository și corespund opțiunii `--local` dată lui `git config`.
Dacă nu spui cu ce nivel vrei să lucrezi, ăsta e cel implicit.

Fiecare dintre aceste „niveluri” (sistem, global, local) suprascrie valorile din nivelul anterior, așa că valorile din `.git/config` bat, de exemplu, valorile din `[path]/etc/gitconfig`.

> [!NOTE]
> Fișierele de configurare ale lui Git sunt text simplu, așa că poți seta valorile astea și editând de mână fișierul și scriind sintaxa corectă.
> Totuși, în general e mai ușor să rulezi comanda `git config`.

### Configurarea de bază a clientului {#basic-client-configuration}

Opțiunile de configurare pe care le recunoaște Git se împart în două categorii: pe client și pe server.
Majoritatea opțiunilor sunt pe client și îți configurează preferințele personale de lucru.
Sunt suportate multe, *foarte multe* opțiuni de configurare, dar o mare parte dintre ele sunt utile doar în anumite cazuri limită; aici vom trece doar prin opțiunile cele mai comune și mai utile.
Dacă vrei să vezi o listă cu toate opțiunile pe care le recunoaște versiunea ta de Git, poți rula:

```console
$ man git-config
```

Comanda asta listează toate opțiunile disponibile, destul de în detaliu.
Găsești materialul ăsta de referință și la <https://git-scm.com/docs/git-config>.

> [!NOTE]
> Pentru cazuri de folosire avansate, s-ar putea să vrei să cauți „Conditional includes” (includeri condiționate) în documentația pomenită mai sus.

#### `core.editor` {#coreeditor}

Implicit, Git folosește ce ai setat ca editor de text implicit prin una dintre variabilele de mediu ale shell-ului, `VISUAL` sau `EDITOR`, iar altfel se întoarce la editorul `vi` ca să creeze și să editeze mesajele commit-urilor și ale tag-urilor.
Ca să schimbi valoarea asta implicită cu altceva, poți folosi setarea `core.editor`:

```console
$ git config --global core.editor emacs
```

Acum, indiferent ce e setat ca editor implicit al shell-ului, Git va porni Emacs ca să editezi mesajele.

#### `commit.template` {#committemplate}

Dacă setezi asta la calea unui fișier din sistem, Git va folosi fișierul ăla ca mesaj inițial implicit când faci commit.
Avantajul unui șablon de commit personalizat e că îl poți folosi ca să-ți amintești ție (sau altora) formatul și stilul potrivite când scrii un mesaj de commit.

De exemplu, ia un fișier șablon `~/.gitmessage.txt` care arată așa:

```text
Subject line (try to keep under 50 characters)

Multi-line description of commit,
feel free to be detailed.

[Ticket: X]
```

Observă cum șablonul ăsta de commit îi amintește celui care face commit-ul (committer-ul) să țină scurtă linia de subiect (de dragul ieșirii lui `git log --oneline`), să adauge mai multe detalii sub ea și să facă referire la un issue sau la numărul unui tichet din bug tracker, dacă există.

Ca să-i spui lui Git să-l folosească drept mesaj implicit care apare în editor când rulezi `git commit`, setează valoarea de configurare `commit.template`:

```console
$ git config --global commit.template ~/.gitmessage.txt
$ git commit
```

Apoi, când faci commit, editorul se va deschide cu ceva de genul ăsta ca mesaj de commit provizoriu:

```text
Subject line (try to keep under 50 characters)

Multi-line description of commit,
feel free to be detailed.

[Ticket: X]
# Please enter the commit message for your changes. Lines starting
# with '#' will be ignored, and an empty message aborts the commit.
# On branch master
# Changes to be committed:
#   (use "git reset HEAD <file>..." to unstage)
#
# modified:   lib/test.rb
#
~
~
".git/COMMIT_EDITMSG" 14L, 297C
```

Dacă echipa ta are o regulă pentru mesajele de commit, atunci să pui în sistem un șablon pentru regula aia și să configurezi Git să-l folosească implicit poate crește șansele ca regula să fie respectată constant.

#### `core.pager` {#corepager}

Setarea asta stabilește ce pager se folosește când Git afișează pe pagini ieșiri precum `log` și `diff`.
O poți seta la `more` sau la pager-ul tău preferat (implicit e `less`), ori îl poți dezactiva setând-o la un șir gol:

```console
$ git config --global core.pager ''
```

Dacă rulezi asta, Git va afișa toată ieșirea tuturor comenzilor, oricât de lungă ar fi.

#### `user.signingkey` {#usersigningkey}

Dacă faci tag-uri adnotate semnate (cum am discutat în [Cum îți semnezi munca](git-tools.md#74-signing-your-work)), îți e mai ușor dacă îți pui cheia GPG de semnare ca setare de configurare.
Setează-ți ID-ul cheii așa:

```console
$ git config --global user.signingkey <gpg-key-id>
```

Acum poți semna tag-uri cu comanda `git tag` fără să-ți specifici cheia de fiecare dată:

```console
$ git tag -s <tag-name>
```

#### `core.excludesfile` {#coreexcludesfile}

Poți pune tipare în fișierul `.gitignore` al proiectului ca Git să nu le vadă ca fișiere neurmărite și să nu încerce să le pună în staging când rulezi `git add` pe ele, cum am discutat în [Cum ignori fișiere](git-basics.md#ignoring-files).

Dar uneori vrei să ignori anumite fișiere în toate repository-urile cu care lucrezi.
Dacă pe calculatorul tău rulează macOS, probabil știi fișierele `.DS_Store`.
Dacă editorul tău preferat e Emacs sau Vim, știi de fișierele al căror nume se termină cu `~` sau `.swp`.

Setarea asta te lasă să scrii un fel de fișier `.gitignore` global.
Dacă faci un fișier `~/.gitignore_global` cu conținutul ăsta:

```ini
*~
.*.swp
.DS_Store
```

…și rulezi `git config --global core.excludesfile ~/.gitignore_global`, Git nu te va mai bate niciodată la cap cu fișierele alea.

#### `help.autocorrect` {#helpautocorrect}

Dacă greșești o comandă când o scrii, îți arată ceva de genul ăsta:

```console
$ git chekcout master
git: 'chekcout' is not a git command. See 'git --help'.

The most similar command is
    checkout
```

Git încearcă, săritor, să-și dea seama ce ai vrut să zici, dar tot refuză s-o facă.
Dacă setezi `help.autocorrect` la 1, Git chiar va rula comanda asta pentru tine:

```console
$ git chekcout master
WARNING: You called a Git command named 'chekcout', which does not exist.
Continuing under the assumption that you meant 'checkout'
in 0.1 seconds automatically...
```

Observă povestea aia cu „0.1 seconds”.
`help.autocorrect` e de fapt un număr întreg care reprezintă zecimi de secundă.
Deci dacă îl setezi la 50, Git îți dă 5 secunde să te răzgândești înainte să execute comanda corectată automat.

### Culorile în Git {#colors-in-git}

Git suportă pe deplin ieșirea colorată în terminal, care te ajută mult să citești cu ochiul repede și ușor ce afișează comenzile.
O serie de opțiuni te pot ajuta să setezi culorile cum îți plac.

#### `color.ui` {#colorui}

Git colorează automat majoritatea ieșirii sale, dar există un comutator principal dacă nu-ți place comportamentul ăsta.
Ca să oprești toată ieșirea colorată a lui Git în terminal, fă așa:

```console
$ git config --global color.ui false
```

Setarea implicită e `auto`, care colorează ieșirea când merge direct într-un terminal, dar lasă deoparte codurile de control al culorii când ieșirea e redirecționată într-un pipe sau într-un fișier.

O poți seta și la `always`, ca să ignore diferența dintre terminale și pipe-uri.
Rar o să vrei asta; în majoritatea situațiilor, dacă vrei coduri de culoare în ieșirea redirecționată, poți în schimb să-i dai comenzii Git opțiunea `--color` ca s-o forțezi să folosească coduri de culoare.
Setarea implicită e aproape mereu cea pe care o vrei.

#### `color.*` {#color}

Dacă vrei să fii mai precis despre ce comenzi sunt colorate și cum, Git îți dă setări de culoare pentru fiecare comandă în parte.
Fiecare dintre ele poate fi setată la `true`, `false` sau `always`:

```text
color.branch
color.diff
color.interactive
color.status
```

În plus, fiecare dintre ele are subsetări pe care le poți folosi ca să setezi culori anume pentru părți ale ieșirii, dacă vrei să suprascrii fiecare culoare.
De exemplu, ca să afișezi meta-informațiile din ieșirea diff cu text albastru, fundal negru și litere îngroșate, poți rula:

```console
$ git config --global color.diff.meta "blue black bold"
```

Poți seta culoarea la oricare dintre valorile următoare: `normal`, `black`, `red`, `green`, `yellow`, `blue`, `magenta`, `cyan` sau `white`.
Dacă vrei un atribut ca îngroșarea din exemplul anterior, poți alege dintre `bold`, `dim`, `ul` (subliniat), `blink` și `reverse` (inversează culoarea textului cu cea a fundalului).

### Unelte externe de merge și diff {#external-merge-and-diff-tools}

Deși Git are o implementare internă de diff, pe care am tot arătat-o în cartea asta, poți configura în locul ei o unealtă externă.
Poți configura și o unealtă grafică de rezolvare a conflictelor de merge, în loc să rezolvi conflictele de mână.
Îți vom arăta cum configurezi Perforce Visual Merge Tool (P4Merge) ca să-ți facă diff-urile și rezolvările de merge, pentru că e o unealtă grafică drăguță și e gratuită.

Dacă vrei să-l încerci, P4Merge merge pe toate platformele importante, așa că ar trebui să poți.
În exemple vom folosi căi care merg pe sistemele macOS și Linux; pe Windows va trebui să schimbi `/usr/local/bin` cu o cale de executabile din mediul tău.

Ca să începi, [descarcă P4Merge de la Perforce](https://www.perforce.com/products/helix-core-apps/merge-diff-tool-p4merge).
Apoi vei configura scripturi externe care învelesc (wrapper) uneltele, ca să-ți ruleze comenzile.
Vom folosi calea de macOS pentru executabil; pe alte sisteme, va fi acolo unde e instalat binarul tău `p4merge`.
Fă un script wrapper pentru merge numit `extMerge`, care îți apelează binarul cu toate argumentele primite:

```console
$ cat /usr/local/bin/extMerge
#!/bin/sh
/Applications/p4merge.app/Contents/MacOS/p4merge $*
```

Wrapper-ul pentru diff verifică dacă a primit șapte argumente și îi dă două dintre ele scriptului tău de merge.
Implicit, Git îi dă programului de diff argumentele următoare:

```text
path old-file old-hex old-mode new-file new-hex new-mode
```

Pentru că vrei doar argumentele `old-file` și `new-file`, folosești scriptul wrapper ca să le dai pe cele de care ai nevoie.

```console
$ cat /usr/local/bin/extDiff
#!/bin/sh
[ $# -eq 7 ] && /usr/local/bin/extMerge "$2" "$5"
```

Trebuie să te asiguri și că uneltele astea sunt executabile:

```console
$ sudo chmod +x /usr/local/bin/extMerge
$ sudo chmod +x /usr/local/bin/extDiff
```

Acum îți poți configura fișierul de configurare ca să folosească uneltele tale personalizate de rezolvare a merge-urilor și de diff.
Pentru asta e nevoie de câteva setări personalizate: `merge.tool`, ca să-i spui lui Git ce strategie să folosească, `mergetool.<tool>.cmd`, ca să specifici cum să ruleze comanda, `mergetool.<tool>.trustExitCode`, ca să-i spui lui Git dacă codul de ieșire al programului arată sau nu că merge-ul a fost rezolvat cu succes, și `diff.external`, ca să-i spui lui Git ce comandă să ruleze pentru diff-uri.
Deci poți fie să rulezi patru comenzi de configurare:

```console
$ git config --global merge.tool extMerge
$ git config --global mergetool.extMerge.cmd \
  'extMerge "$BASE" "$LOCAL" "$REMOTE" "$MERGED"'
$ git config --global mergetool.extMerge.trustExitCode false
$ git config --global diff.external extDiff
```

fie să-ți editezi fișierul `~/.gitconfig` ca să adaugi liniile astea:

```ini
[merge]
  tool = extMerge
[mergetool "extMerge"]
  cmd = extMerge "$BASE" "$LOCAL" "$REMOTE" "$MERGED"
  trustExitCode = false
[diff]
  external = extDiff
```

După ce le-ai setat pe toate, dacă rulezi comenzi de diff ca asta:

```console
$ git diff 32d1776b1^ 32d1776b1
```

În loc să-ți dea ieșirea diff în linia de comandă, Git pornește P4Merge, care arată cam așa:

![P4Merge](pictures/p4merge.png "Figura 168. P4Merge")

Dacă încerci să faci merge la două branch-uri și apoi ai conflicte de merge, poți rula comanda `git mergetool`; ea pornește P4Merge ca să rezolvi conflictele în unealta aia grafică.

Partea bună a acestor wrappere e că îți poți schimba ușor uneltele de diff și de merge.
De exemplu, ca să schimbi uneltele `extDiff` și `extMerge` ca să ruleze în schimb unealta KDiff3, tot ce ai de făcut e să-ți editezi fișierul `extMerge`:

```console
$ cat /usr/local/bin/extMerge
#!/bin/sh
/Applications/kdiff3.app/Contents/MacOS/kdiff3 $*
```

Acum Git va folosi unealta KDiff3 ca să vezi diff-urile și să rezolvi conflictele de merge.

Git vine pregătit să folosească o serie de alte unelte de rezolvare a merge-urilor fără să fie nevoie să configurezi setarea cmd.
Ca să vezi o listă a uneltelor pe care le suportă, încearcă asta:

```console
$ git mergetool --tool-help
'git mergetool --tool=<tool>' may be set to one of the following:
        emerge
        gvimdiff
        gvimdiff2
        opendiff
        p4merge
        vimdiff
        vimdiff2

The following tools are valid, but not currently available:
        araxis
        bc3
        codecompare
        deltawalker
        diffmerge
        diffuse
        ecmerge
        kdiff3
        meld
        tkdiff
        tortoisemerge
        xxdiff

Some of the tools listed above only work in a windowed
environment. If run in a terminal-only session, they will fail.
```

Dacă nu te interesează să folosești KDiff3 pentru diff, ci vrei să-l folosești doar pentru rezolvarea merge-urilor, iar comanda kdiff3 e în path-ul tău, atunci poți rula:

```console
$ git config --global merge.tool kdiff3
```

Dacă rulezi asta în loc să faci fișierele `extMerge` și `extDiff`, Git va folosi KDiff3 pentru rezolvarea merge-urilor și unealta obișnuită de diff a lui Git pentru diff-uri.

### Formatare și spații albe {#formatting-and-whitespace}

Problemele de formatare și de spații albe (whitespace) sunt printre cele mai frustrante și mai subtile probleme peste care dau mulți programatori când colaborează, mai ales între platforme diferite.
E foarte ușor ca patch-urile sau altă muncă făcută împreună să aducă schimbări subtile de spații albe, pentru că editoarele le introduc pe tăcute, iar dacă fișierele tale ajung vreodată pe un sistem Windows, sfârșiturile lor de linie s-ar putea să fie înlocuite.
Git are câteva opțiuni de configurare care te ajută cu problemele astea.

#### `core.autocrlf` {#coreautocrlf}

Dacă programezi pe Windows și lucrezi cu oameni care nu o fac (sau invers), probabil că la un moment dat o să dai de probleme cu sfârșiturile de linie.
Asta pentru că Windows folosește pentru linie nouă, în fișierele sale, atât un caracter carriage-return, cât și un caracter linefeed, pe când sistemele macOS și Linux folosesc doar caracterul linefeed.
E un lucru subtil, dar incredibil de enervant al muncii între platforme; multe editoare de pe Windows înlocuiesc pe tăcute sfârșiturile de linie existente de tip LF cu CRLF, sau pun ambele caractere de sfârșit de linie când utilizatorul apasă tasta enter.

Git se poate descurca cu asta convertind automat sfârșiturile de linie CRLF în LF când adaugi un fișier în index, și invers când face checkout la cod în sistemul tău de fișiere.
Poți porni funcționalitatea asta cu setarea `core.autocrlf`.
Dacă ești pe un calculator cu Windows, seteaz-o la `true`. Asta convertește sfârșiturile LF în CRLF când faci checkout la cod:

```console
$ git config --global core.autocrlf true
```

Dacă ești pe un sistem Linux sau macOS, care folosește sfârșituri de linie LF, atunci nu vrei ca Git să le convertească automat când faci checkout la fișiere; totuși, dacă din greșeală ajunge înăuntru un fișier cu sfârșituri CRLF, s-ar putea să vrei ca Git să-l repare.
Îi poți spune lui Git să convertească CRLF în LF la commit, dar nu și invers, setând `core.autocrlf` la `input`:

```console
$ git config --global core.autocrlf input
```

Configurarea asta ar trebui să-ți lase sfârșituri CRLF în checkout-urile de pe Windows, dar sfârșituri LF pe sistemele macOS și Linux și în repository.

Dacă ești un programator pe Windows care face un proiect doar pentru Windows, atunci poți opri funcționalitatea asta, păstrând caracterele carriage-return în repository, dacă setezi valoarea de configurare la `false`:

```console
$ git config --global core.autocrlf false
```

#### `core.whitespace` {#corewhitespace}

Git vine pregătit să detecteze și să repare unele probleme de spații albe.
Poate căuta șase probleme principale de spații albe. Trei sunt pornite implicit și pot fi oprite, iar trei sunt oprite implicit, dar pot fi activate.

Cele trei pornite implicit sunt `blank-at-eol`, care caută spații la sfârșitul unei linii; `blank-at-eof`, care observă liniile goale de la sfârșitul unui fișier; și `space-before-tab`, care caută spații înaintea taburilor la începutul unei linii.

Cele trei oprite implicit, dar care pot fi pornite, sunt `indent-with-non-tab`, care caută linii care încep cu spații în loc de taburi (și e controlată de opțiunea `tabwidth`); `tab-in-indent`, care urmărește taburile din partea de indentare a unei linii; și `cr-at-eol`, care îi spune lui Git că e în regulă să fie carriage-return la sfârșitul liniilor.

Îi poți spune lui Git care dintre ele vrei să fie pornite setând `core.whitespace` la valorile pe care le vrei pornite sau oprite, separate prin virgule.
Poți opri o opțiune punând un `-` în fața numelui ei, sau poți folosi valoarea implicită lăsând-o complet afară din șirul setării.
De exemplu, dacă vrei să fie setate toate în afară de `space-before-tab`, poți face asta (`trailing-space` fiind o prescurtare care le acoperă atât pe `blank-at-eol`, cât și pe `blank-at-eof`):

```console
$ git config --global core.whitespace \
    trailing-space,-space-before-tab,indent-with-non-tab,tab-in-indent,cr-at-eol
```

Sau poți specifica doar partea pe care o personalizezi:

```console
$ git config --global core.whitespace \
    -space-before-tab,indent-with-non-tab,tab-in-indent,cr-at-eol
```

Git va detecta problemele astea când rulezi o comandă `git diff` și va încerca să le coloreze, ca să le poți eventual repara înainte să faci commit.
Va folosi valorile astea și ca să te ajute când aplici patch-uri cu `git apply`.
Când aplici patch-uri, îi poți cere lui Git să te avertizeze dacă aplică patch-uri cu problemele de spații albe specificate:

```console
$ git apply --whitespace=warn <patch>
```

Sau poți face Git să încerce să repare automat problema înainte să aplice patch-ul:

```console
$ git apply --whitespace=fix <patch>
```

Opțiunile astea se aplică și comenzii `git rebase`.
Dacă ai făcut commit cu probleme de spații albe, dar încă nu ai dat push în upstream, poți rula `git rebase --whitespace=fix` ca Git să repare automat problemele de spații albe în timp ce rescrie patch-urile.

### Configurarea serverului {#server-configuration}

Pentru partea de server a lui Git nu sunt nici pe departe atât de multe opțiuni de configurare, dar sunt câteva interesante pe care s-ar putea să vrei să le reții.

#### `receive.fsckObjects` {#receivefsckobjects}

Git e în stare să se asigure că fiecare obiect primit în timpul unui push se potrivește încă cu checksum-ul său SHA-1 și arată spre obiecte valide.
Totuși, nu face asta implicit; e o operație destul de costisitoare și ar putea încetini lucrurile, mai ales la repository-uri sau push-uri mari.
Dacă vrei ca Git să verifice consistența obiectelor la fiecare push, îl poți forța s-o facă setând `receive.fsckObjects` la true:

```console
$ git config --system receive.fsckObjects true
```

Acum Git va verifica integritatea repository-ului înainte să accepte fiecare push, ca să se asigure că niște clienți defecți (sau rău intenționați) nu aduc date corupte.

#### `receive.denyNonFastForwards` {#receivedenynonfastforwards}

Dacă faci rebase la commit-uri cărora le-ai dat deja push și apoi încerci să dai push din nou, sau dacă încerci în alt fel să dai push unui commit într-un branch remote care nu conține commit-ul spre care arată acum branch-ul remote, vei fi refuzat.
În general e o regulă bună; dar în cazul rebase-ului, s-ar putea să decizi că știi ce faci și poți actualiza forțat branch-ul remote cu opțiunea `-f` la comanda de push.

Ca să-i spui lui Git să refuze push-urile forțate, setează `receive.denyNonFastForwards`:

```console
$ git config --system receive.denyNonFastForwards true
```

Celălalt fel în care poți face asta e prin hook-uri de primire pe server, despre care vom vorbi puțin mai încolo.
Abordarea aia te lasă să faci lucruri mai complexe, de exemplu să refuzi push-urile care nu sunt fast-forward doar pentru un anumit grup de utilizatori.

#### `receive.denyDeletes` {#receivedenydeletes}

Una dintre căile de ocolire a regulii `denyNonFastForwards` este ca utilizatorul să șteargă branch-ul și apoi să-i dea push înapoi cu noua referință.
Ca să eviți asta, setează `receive.denyDeletes` la true:

```console
$ git config --system receive.denyDeletes true
```

Asta refuză orice ștergere de branch-uri sau de tag-uri. Niciun utilizator nu o poate face.
Ca să ștergi branch-uri remote, trebuie să ștergi de mână fișierele ref de pe server.
Există și moduri mai interesante de a face asta pentru fiecare utilizator în parte, prin ACL-uri, cum vei învăța în [Un exemplu de reguli impuse de Git](#84-an-example-git-enforced-policy).

## 8.2 Atributele Git {#82-git-attributes}

Unele dintre setările astea pot fi specificate și pentru o cale, ca Git să le aplice doar pentru un subfolder sau pentru o parte dintre fișiere.
Setările astea specifice unei căi se numesc atribute Git și se setează fie într-un fișier `.gitattributes` dintr-unul dintre folderele tale (de obicei rădăcina proiectului), fie în fișierul `.git/info/attributes`, dacă nu vrei să faci commit la fișierul de atribute împreună cu proiectul.

Cu atributele poți face lucruri precum să specifici strategii de merge separate pentru anumite fișiere sau foldere din proiect, să-i spui lui Git cum să facă diff pe fișiere care nu sunt text, sau să faci Git să filtreze conținutul înainte să-l pui în Git sau să-l scoți din Git.
În secțiunea asta vei învăța despre câteva dintre atributele pe care le poți seta pe căile din proiectul tău Git și vei vedea câteva exemple de folosire a acestei funcționalități în practică.

### Fișiere binare {#binary-files}

Un truc tare pentru care poți folosi atributele Git e să-i spui lui Git care fișiere sunt binare (în cazurile în care altfel n-ar putea să-și dea seama) și să-i dai instrucțiuni speciale despre cum să le trateze.
De exemplu, unele fișiere text pot fi generate de calculator și nu se pretează la diff, pe când pe unele fișiere binare se poate face diff.
Vei vedea cum îi spui lui Git care e care.

#### Cum identifici fișierele binare {#identifying-binary-files}

Unele fișiere arată ca fișiere text, dar practic trebuie tratate ca date binare.
De exemplu, proiectele Xcode de pe macOS conțin un fișier care se termină în `.pbxproj`, care e în principiu un set de date JSON (formatul de date JavaScript în text simplu) scris pe disc de IDE, în care se înregistrează setările de build și altele.
Deși tehnic e un fișier text (pentru că e tot UTF-8), nu vrei să-l tratezi ca atare, pentru că e de fapt o bază de date mică. Nu poți face merge la conținut dacă doi oameni îl schimbă, iar diff-urile în general nu te ajută.
Fișierul e făcut să fie citit de un calculator.
În esență, vrei să-l tratezi ca pe un fișier binar.

Ca să-i spui lui Git să trateze toate fișierele `pbxproj` ca date binare, adaugă linia următoare în fișierul tău `.gitattributes`:

```ini
*.pbxproj binary
```

Acum Git nu va mai încerca să convertească sau să repare probleme cu CRLF; nici nu va încerca să calculeze sau să afișeze un diff pentru schimbările din fișierul ăsta când rulezi `git show` sau `git diff` pe proiect.

#### Diff pe fișiere binare {#diffing-binary-files}

Poți folosi funcționalitatea de atribute Git și ca să faci efectiv diff pe fișiere binare.
Faci asta spunându-i lui Git cum să-ți convertească datele binare într-un format text care poate fi comparat cu diff-ul obișnuit.

Mai întâi, vei folosi tehnica asta ca să rezolvi una dintre cele mai enervante probleme cunoscute omenirii: controlul versiunilor pentru documentele Microsoft Word.
Dacă vrei să ții documente Word sub controlul versiunilor, le poți băga într-un repository Git și să faci commit din când în când; dar la ce bun?
Dacă rulezi `git diff` normal, vezi doar ceva de genul ăsta:

```console
$ git diff
diff --git a/chapter1.docx b/chapter1.docx
index 88839c4..4afcb7c 100644
Binary files a/chapter1.docx and b/chapter1.docx differ
```

Nu poți compara direct două versiuni decât dacă le faci checkout și le parcurgi de mână, nu?
Se pare că poți face asta destul de bine cu atributele Git.
Pune linia următoare în fișierul tău `.gitattributes`:

```ini
*.docx diff=word
```

Asta îi spune lui Git că orice fișier care se potrivește cu tiparul ăsta (`.docx`) trebuie să folosească filtrul „word” când încerci să vezi un diff care conține schimbări.
Ce e filtrul „word”?
Trebuie să-l configurezi tu.
Aici vei configura Git să folosească programul `docx2txt` ca să convertească documentele Word în fișiere text care se pot citi, pe care apoi le va compara cum trebuie.

Mai întâi, va trebui să instalezi `docx2txt`; îl poți descărca de la <https://sourceforge.net/projects/docx2txt>.
Urmează instrucțiunile din fișierul `INSTALL` ca să-l pui undeva unde shell-ul tău îl poate găsi.
Apoi vei scrie un script wrapper ca să convertești ieșirea în formatul la care se așteaptă Git.
Fă un fișier numit `docx2txt` undeva în path-ul tău și pune-i conținutul ăsta:

```console
#!/bin/bash
docx2txt.pl "$1" -
```

Nu uita să-i dai `chmod a+x` fișierului.
În sfârșit, poți configura Git să folosească scriptul ăsta:

```console
$ git config diff.word.textconv docx2txt
```

Acum Git știe că, dacă încearcă să facă un diff între două snapshot-uri și oricare dintre fișiere se termină în `.docx`, trebuie să treacă fișierele alea prin filtrul „word”, care e definit ca fiind programul `docx2txt`.
Asta face efectiv niște versiuni text drăguțe ale fișierelor tale Word înainte să încerce să facă diff pe ele.

Iată un exemplu: capitolul 1 din cartea asta a fost convertit în format Word și salvat într-un commit într-un repository Git.
Apoi s-a adăugat un paragraf nou.
Iată ce arată `git diff`:

```console
$ git diff
diff --git a/chapter1.docx b/chapter1.docx
index 0b013ca..ba25db5 100644
--- a/chapter1.docx
+++ b/chapter1.docx
@@ -2,6 +2,7 @@
 This chapter will be about getting started with Git. We will begin at the beginning by explaining some background on version control tools, then move on to how to get Git running on your system and finally how to get it setup to start working with. At the end of this chapter you should understand why Git is around, why you should use it and you should be all setup to do so.
 1.1. About Version Control
 What is "version control", and why should you care? Version control is a system that records changes to a file or set of files over time so that you can recall specific versions later. For the examples in this book you will use software source code as the files being version controlled, though in reality you can do this with nearly any type of file on a computer.
+Testing: 1, 2, 3.
 If you are a graphic or web designer and want to keep every version of an image or layout (which you would most certainly want to), a Version Control System (VCS) is a very wise thing to use. It allows you to revert files back to a previous state, revert the entire project back to a previous state, compare changes over time, see who last modified something that might be causing a problem, who introduced an issue and when, and more. Using a VCS also generally means that if you screw things up or lose files, you can easily recover. In addition, you get all this for very little overhead.
 1.1.1. Local Version Control Systems
 Many people's version-control method of choice is to copy files into another directory (perhaps a time-stamped directory, if they're clever). This approach is very common because it is so simple, but it is also incredibly error prone. It is easy to forget which directory you're in and accidentally write to the wrong file or copy over files you don't mean to.
```

Git ne spune cu succes și pe scurt că am adăugat șirul „Testing: 1, 2, 3.”, ceea ce e corect.
Nu e perfect (schimbările de formatare n-ar apărea aici), dar sigur funcționează.

O altă problemă interesantă pe care o poți rezolva așa e diff-ul pe fișiere imagine.
Un fel de a face asta e să treci fișierele imagine printr-un filtru care le extrage informațiile EXIF, metadate înregistrate în majoritatea formatelor de imagine.
Dacă descarci și instalezi programul `exiftool`, îl poți folosi ca să-ți convertești imaginile în text despre metadate, așa că măcar diff-ul îți va arăta o reprezentare textuală a oricăror schimbări care s-au întâmplat.
Pune linia următoare în fișierul tău `.gitattributes`:

```ini
*.png diff=exif
```

Configurează Git să folosească unealta asta:

```console
$ git config diff.exif.textconv exiftool
```

Dacă înlocuiești o imagine din proiect și rulezi `git diff`, vezi ceva de genul ăsta:

```diff
diff --git a/image.png b/image.png
index 88839c4..4afcb7c 100644
--- a/image.png
+++ b/image.png
@@ -1,12 +1,12 @@
 ExifTool Version Number         : 7.74
-File Size                       : 70 kB
-File Modification Date/Time     : 2009:04:21 07:02:45-07:00
+File Size                       : 94 kB
+File Modification Date/Time     : 2009:04:21 07:02:43-07:00
 File Type                       : PNG
 MIME Type                       : image/png
-Image Width                     : 1058
-Image Height                    : 889
+Image Width                     : 1056
+Image Height                    : 827
 Bit Depth                       : 8
 Color Type                      : RGB with Alpha
```

Poți vedea ușor că s-au schimbat atât dimensiunea fișierului, cât și dimensiunile imaginii.

### Expandarea cuvintelor cheie {#keyword-expansion}

Expandarea cuvintelor cheie în stilul SVN sau CVS e des cerută de programatorii obișnuiți cu sistemele alea.
Problema principală cu asta în Git e că nu poți modifica un fișier cu informații despre commit după ce ai făcut commit, pentru că Git calculează mai întâi checksum-ul fișierului.
Totuși, poți injecta text într-un fișier când i se face checkout și să-l scoți din nou înainte să fie adăugat într-un commit.
Atributele Git îți oferă două feluri de a face asta.

Mai întâi, poți injecta automat checksum-ul SHA-1 al unui blob într-un câmp `$Id$` din fișier.
Dacă setezi atributul ăsta pe un fișier sau pe un set de fișiere, atunci data viitoare când faci checkout la branch-ul ăla, Git va înlocui câmpul cu SHA-1-ul blob-ului.
E important să observi că nu e SHA-1-ul commit-ului, ci al blob-ului însuși.
Pune linia următoare în fișierul tău `.gitattributes`:

```ini
*.txt ident
```

Adaugă o referință `$Id$` într-un fișier de test:

```console
$ echo '$Id$' > test.txt
```

Data viitoare când faci checkout la fișierul ăsta, Git injectează SHA-1-ul blob-ului:

```console
$ rm test.txt
$ git checkout -- test.txt
$ cat test.txt
$Id: 42812b7653c7b88933f8a9d6cad0ca16714b9bb3 $
```

Totuși, rezultatul ăsta e de folos doar în mică măsură.
Dacă ai folosit substituirea cuvintelor cheie în CVS sau Subversion, poți include o dată. SHA-1-ul nu ajută chiar atât de mult, pentru că e destul de aleatoriu și nu poți spune dacă un SHA-1 e mai vechi sau mai nou decât altul doar uitându-te la ele.

Se pare că îți poți scrie propriile filtre care fac substituiri în fișiere la commit/checkout.
Ele se numesc filtre „clean” și „smudge”.
În fișierul `.gitattributes` poți seta un filtru pentru anumite căi și apoi poți configura scripturi care vor procesa fișierele chiar înainte să li se facă checkout („smudge”, vezi [Filtrul „smudge” rulează la checkout](#smudge)) și chiar înainte să fie puse în staging („clean”, vezi [Filtrul „clean” rulează când fișierele sunt puse în staging](#clean)).
Filtrele astea pot fi setate să facă tot felul de lucruri distractive.

![Filtrul „smudge” rulează la checkout](pictures/smudge.png "Figura 169. Filtrul „smudge” rulează la checkout")

![Filtrul „clean” rulează când fișierele sunt puse în staging](pictures/clean.png "Figura 170. Filtrul „clean” rulează când fișierele sunt puse în staging")

Mesajul de commit original al acestei funcționalități dă un exemplu simplu: să treci tot codul sursă C prin programul `indent` înainte de commit.
Poți configura asta setând atributul filter în fișierul `.gitattributes` ca să filtreze fișierele `\*.c` cu filtrul „indent”:

```ini
*.c filter=indent
```

Apoi spune-i lui Git ce face filtrul „indent” la smudge și la clean:

```console
$ git config --global filter.indent.clean indent
$ git config --global filter.indent.smudge cat
```

În cazul ăsta, când faci commit la fișiere care se potrivesc cu `*.c`, Git le va trece prin programul indent înainte să le pună în staging și apoi le va trece prin programul `cat` înainte să le facă din nou checkout pe disc.
Programul `cat` nu face practic nimic: scoate exact aceleași date care intră.
Combinația asta trece efectiv toate fișierele de cod sursă C prin `indent` înainte de commit.

Un alt exemplu interesant face expandarea cuvântului cheie `$Date$`, în stilul RCS.
Ca să faci asta cum trebuie, ai nevoie de un mic script care primește un nume de fișier, află data ultimului commit din proiect și pune data în fișier.
Iată un mic script Ruby care face asta:

```ruby
#! /usr/bin/env ruby
data = STDIN.read
last_date = `git log --pretty=format:"%ad" -1`
puts data.gsub('$Date$', '$Date: ' + last_date.to_s + '$')
```

Tot ce face scriptul e să ia data ultimului commit din comanda `git log`, s-o bage în orice șir `$Date$` pe care îl vede în stdin și să afișeze rezultatele. Ar trebui să fie simplu de făcut în orice limbaj în care te simți cel mai confortabil.
Poți numi fișierul ăsta `expand_date` și să-l pui în path-ul tău.
Acum trebuie să configurezi un filtru în Git (numește-l `dater`) și să-i spui să folosească filtrul tău `expand_date` ca să facă smudge pe fișiere la checkout.
Vei folosi o expresie Perl ca să cureți asta la commit:

```console
$ git config filter.dater.smudge expand_date
$ git config filter.dater.clean 'perl -pe "s/\\\$Date[^\\\$]*\\\$/\\\$Date\\\$/"'
```

Bucata asta de Perl scoate orice vede într-un șir `$Date$`, ca să te întorci de unde ai pornit.
Acum că filtrul tău e gata, îl poți testa setând pentru fișierul ăla un atribut Git care pune în funcțiune noul filtru și făcând un fișier cu cuvântul cheie `$Date$`:

```ini
date*.txt filter=dater
```

```console
$ echo '# $Date$' > date_test.txt
```

Dacă faci commit la schimbările astea și faci din nou checkout la fișier, vezi cuvântul cheie înlocuit cum trebuie:

```console
$ git add date_test.txt .gitattributes
$ git commit -m "Test date expansion in Git"
$ rm date_test.txt
$ git checkout date_test.txt
$ cat date_test.txt
# $Date: Tue Apr 21 07:26:52 2009 -0700$
```

Vezi cât de puternică poate fi tehnica asta pentru aplicații personalizate.
Totuși, trebuie să fii atent, pentru că fișierul `.gitattributes` e salvat într-un commit și circulă odată cu proiectul, dar driverul (în cazul ăsta, `dater`) nu, așa că nu va funcționa peste tot.
Când proiectezi filtrele astea, ele ar trebui să poată eșua elegant, iar proiectul să funcționeze în continuare cum trebuie.

### Cum îți exporți repository-ul {#exporting-your-repository}

Datele din atributele Git te lasă să faci și câteva lucruri interesante când exporți o arhivă a proiectului.

#### `export-ignore` {#export-ignore}

Îi poți spune lui Git să nu exporte anumite fișiere sau foldere când generează o arhivă.
Dacă există un subfolder sau un fișier pe care nu vrei să-l incluzi în fișierul arhivă, dar pe care vrei să-l ai în proiect, poți stabili fișierele alea prin atributul `export-ignore`.

De exemplu, să zicem că ai niște fișiere de test într-un subfolder `test/` și nu are sens să le incluzi în tarball-ul exportat al proiectului.
Poți adăuga linia următoare în fișierul de atribute Git:

```ini
test/ export-ignore
```

Acum, când rulezi `git archive` ca să faci un tarball al proiectului, folderul ăla nu va fi inclus în arhivă.

#### `export-subst` {#export-subst}

Când exporți fișiere pentru deployment, poți aplica formatarea lui `git log` și procesarea de expandare a cuvintelor cheie pe anumite porțiuni din fișierele marcate cu atributul `export-subst`.

De exemplu, dacă vrei să incluzi în proiect un fișier numit `LAST_COMMIT` și să-ți fie injectate automat în el metadate despre ultimul commit când rulează `git archive`, poți de exemplu să-ți configurezi fișierele `.gitattributes` și `LAST_COMMIT` așa:

```ini
LAST_COMMIT export-subst
```

```console
$ echo 'Last commit date: $Format:%cd by %aN$' > LAST_COMMIT
$ git add LAST_COMMIT .gitattributes
$ git commit -am 'adding LAST_COMMIT file for archives'
```

Când rulezi `git archive`, conținutul fișierului arhivat va arăta așa:

```console
$ git archive HEAD | tar xCf ../deployment-testing -
$ cat ../deployment-testing/LAST_COMMIT
Last commit date: Tue Apr 21 08:38:48 2009 -0700 by Scott Chacon
```

Substituirile pot include, de exemplu, mesajul commit-ului și orice `git notes`, iar `git log` poate face o împărțire simplă a textului pe rânduri:

```console
$ echo '$Format:Last commit: %h by %aN at %cd%n%+w(76,6,9)%B$' > LAST_COMMIT
$ git commit -am 'export-subst uses git log'\''s custom formatter

git archive uses git log'\''s `pretty=format:` processor
directly, and strips the surrounding `$Format:` and `$`
markup from the output.
'
$ git archive @ | tar xfO - LAST_COMMIT
Last commit: 312ccc8 by Jim Hill at Fri May 8 09:14:04 2015 -0700
       export-subst uses git log's custom formatter

         git archive uses git log's `pretty=format:` processor directly, and
         strips the surrounding `$Format:` and `$` markup from the output.
```

Arhiva rezultată e potrivită pentru deployment, dar, ca orice arhivă exportată, nu e potrivită pentru a continua dezvoltarea pe ea.

### Strategii de merge {#merge-strategies}

Poți folosi atributele Git și ca să-i spui lui Git să folosească strategii de merge diferite pentru anumite fișiere din proiect.
O opțiune foarte utilă e să-i spui lui Git să nu încerce să facă merge la anumite fișiere când au conflicte, ci să folosească partea ta din merge în locul părții altcuiva.

Asta te ajută dacă un branch din proiect s-a despărțit de restul sau e specializat, dar vrei să poți aduce înapoi schimbări din el prin merge și vrei să ignori anumite fișiere.
Să zicem că ai un fișier de setări pentru baza de date numit `database.xml`, care e diferit în două branch-uri, și vrei să faci merge la celălalt branch fără să strici fișierul bazei de date.
Poți configura un atribut așa:

```ini
database.xml merge=ours
```

Și apoi să definești o strategie de merge `ours` de formă cu:

```console
$ git config --global merge.ours.driver true
```

Dacă faci merge la celălalt branch, în loc să ai conflicte de merge cu fișierul `database.xml`, vezi ceva de genul ăsta:

```console
$ git merge topic
Auto-merging database.xml
Merge made by recursive.
```

În cazul ăsta, `database.xml` rămâne la versiunea pe care o aveai de la început.

## 8.3 Hook-urile Git {#83-git-hooks}

Ca multe alte sisteme de control al versiunilor, Git are un fel de a porni scripturi personalizate când se întâmplă anumite acțiuni importante.
Există două grupe de astfel de hook-uri: pe client și pe server.
Hook-urile de pe client sunt declanșate de operații precum commit-ul și merge-ul, pe când hook-urile de pe server rulează la operațiile prin rețea, precum primirea commit-urilor cărora li s-a dat push.
Poți folosi hook-urile astea din tot felul de motive.

### Cum instalezi un hook {#installing-a-hook}

Toate hook-urile sunt păstrate în subfolderul `hooks` al folderului Git.
În majoritatea proiectelor, ăsta e `.git/hooks`.
Când inițializezi un repository nou cu `git init`, Git umple folderul de hook-uri cu o grămadă de scripturi exemplu, multe dintre ele utile ca atare; dar ele documentează și valorile de intrare ale fiecărui script.
Toate exemplele sunt scrise ca scripturi shell, cu ceva Perl pe ici, pe colo, dar orice scripturi executabile cu numele potrivit vor merge bine. Le poți scrie în Ruby sau Python sau în orice limbaj pe care îl știi.
Dacă vrei să folosești scripturile de hook care vin la pachet, va trebui să le redenumești; numele lor de fișier se termină toate cu `.sample`.

Ca să activezi un script de hook, pune în subfolderul `hooks` al folderului `.git` un fișier executabil cu numele potrivit (fără nicio extensie).
Din momentul ăla, ar trebui să fie apelat.
Aici vom trece prin majoritatea numelor de fișier importante pentru hook-uri.

### Hook-uri pe client {#client-side-hooks}

Există o mulțime de hook-uri pe client.
Secțiunea asta le împarte în hook-uri pentru fluxul de lucru cu commit-uri, scripturi pentru fluxul de lucru prin email și toate celelalte.

> [!NOTE]
> E important să reții că hook-urile de pe client **nu** sunt copiate când clonezi un repository.
> Dacă scopul tău cu scripturile astea e să impui o regulă, probabil vei vrea s-o faci pe server; vezi exemplul din [Un exemplu de reguli impuse de Git](#84-an-example-git-enforced-policy).

#### Hook-uri pentru fluxul de lucru cu commit-uri {#committing-workflow-hooks}

Primele patru hook-uri au legătură cu procesul de commit.

Hook-ul `pre-commit` rulează primul, chiar înainte să scrii un mesaj de commit.
Se folosește ca să inspectezi snapshot-ul căruia urmează să i se facă commit, ca să vezi dacă ai uitat ceva, ca să te asiguri că testele rulează sau ca să examinezi orice ai nevoie să verifici în cod.
Dacă hook-ul ăsta iese cu un cod diferit de zero, commit-ul e anulat, deși îl poți ocoli cu `git commit --no-verify`.
Poți face lucruri precum să verifici stilul codului (rulezi `lint` sau ceva echivalent), să cauți spații albe la sfârșit de linie (hook-ul implicit face exact asta) sau să verifici dacă metodele noi au documentația potrivită.

Hook-ul `prepare-commit-msg` rulează înainte să pornească editorul pentru mesajul de commit, dar după ce e creat mesajul implicit.
Te lasă să editezi mesajul implicit înainte să-l vadă autorul commit-ului.
Hook-ul ăsta primește câțiva parametri: calea fișierului care ține mesajul de commit de până acum, tipul commit-ului și SHA-1-ul commit-ului, dacă e un commit la care s-a făcut amend.
În general, hook-ul ăsta nu e util pentru commit-urile normale; e bun, mai degrabă, pentru commit-urile al căror mesaj implicit e generat automat, cum ar fi mesajele de commit din șabloane, commit-urile de merge, commit-urile comprimate cu squash și commit-urile la care s-a făcut amend.
Îl poți folosi împreună cu un șablon de commit ca să inserezi informații din program.

Hook-ul `commit-msg` primește un parametru, care e din nou calea unui fișier temporar ce conține mesajul de commit scris de programator.
Dacă scriptul ăsta iese cu un cod diferit de zero, Git anulează procesul de commit, așa că îl poți folosi ca să validezi starea proiectului sau mesajul de commit înainte să lași un commit să treacă.
În ultima secțiune a capitolului ăstuia vom arăta cum folosești hook-ul ăsta ca să verifici că mesajul de commit respectă un tipar cerut.

După ce s-a terminat tot procesul de commit, rulează hook-ul `post-commit`.
Nu primește niciun parametru, dar poți lua ușor ultimul commit rulând `git log -1 HEAD`.
În general, scriptul ăsta se folosește pentru notificări sau ceva asemănător.

#### Hook-uri pentru fluxul de lucru prin email {#email-workflow-hooks}

Poți configura trei hook-uri pe client pentru un flux de lucru bazat pe email.
Toate sunt apelate de comanda `git am`, așa că, dacă nu folosești comanda asta în fluxul tău de lucru, poți sări liniștit la secțiunea următoare.
Dacă primești pe email patch-uri pregătite cu `git format-patch`, atunci unele dintre ele s-ar putea să-ți fie de folos.

Primul hook care rulează este `applypatch-msg`.
Primește un singur argument: numele fișierului temporar care conține mesajul de commit propus.
Git anulează patch-ul dacă scriptul ăsta iese cu un cod diferit de zero.
Îl poți folosi ca să te asiguri că un mesaj de commit e formatat cum trebuie, sau ca să normalizezi mesajul punând scriptul să-l editeze pe loc.

Următorul hook care rulează când aplici patch-uri cu `git am` este `pre-applypatch`.
Oarecum derutant, el rulează *după* ce e aplicat patch-ul, dar înainte să se facă un commit, așa că îl poți folosi ca să inspectezi snapshot-ul înainte de commit.
Cu scriptul ăsta poți rula teste sau poți inspecta în alt fel working tree-ul.
Dacă lipsește ceva sau testele nu trec, ieșirea cu un cod diferit de zero anulează scriptul `git am` fără să se facă commit la patch.

Ultimul hook care rulează în timpul unei operații `git am` este `post-applypatch`, care rulează după ce s-a făcut commit-ul.
Îl poți folosi ca să anunți un grup sau pe autorul patch-ului pe care l-ai adus că ai făcut asta.
Nu poți opri procesul de aplicare a patch-ului cu scriptul ăsta.

#### Alte hook-uri pe client {#other-client-hooks}

Hook-ul `pre-rebase` rulează înainte să faci rebase la orice și poate opri procesul ieșind cu un cod diferit de zero.
Poți folosi hook-ul ăsta ca să interzici rebase-ul oricăror commit-uri cărora li s-a dat deja push.
Hook-ul `pre-rebase` exemplu pe care îl instalează Git face asta, deși face niște presupuneri care s-ar putea să nu se potrivească cu fluxul tău de lucru.

Hook-ul `post-rewrite` e rulat de comenzile care înlocuiesc commit-uri, cum ar fi `git commit --amend` și `git rebase` (dar nu de `git filter-branch`).
Singurul lui argument e comanda care a declanșat rescrierea, iar pe `stdin` primește o listă de rescrieri.
Hook-ul ăsta are multe dintre utilizările hook-urilor `post-checkout` și `post-merge`.

După ce rulezi cu succes un `git checkout`, rulează hook-ul `post-checkout`; îl poți folosi ca să-ți configurezi cum trebuie folderul de lucru pentru mediul proiectului.
Asta poate însemna să aduci fișiere binare mari pe care nu vrei să le ții sub controlul versiunilor, să generezi automat documentație sau ceva în genul ăsta.

Hook-ul `post-merge` rulează după o comandă `merge` reușită.
Îl poți folosi ca să refaci în working tree datele pe care Git nu le poate urmări, cum ar fi datele despre permisiuni.
La fel, hook-ul ăsta poate verifica dacă există fișierele din afara controlului lui Git pe care s-ar putea să vrei să le copiezi înăuntru când se schimbă working tree-ul.

Hook-ul `pre-push` rulează în timpul lui `git push`, după ce au fost actualizate ref-urile remote, dar înainte să fie transferate obiecte.
Primește ca parametri numele și locația remote-ului, iar prin `stdin` o listă cu ref-urile care urmează să fie actualizate.
Îl poți folosi ca să validezi un set de actualizări de ref-uri înainte să aibă loc un push (un cod de ieșire diferit de zero va anula push-ul).

Git face din când în când garbage collection (curățenie) ca parte din funcționarea lui normală, apelând `git gc --auto`.
Hook-ul `pre-auto-gc` e apelat chiar înainte să aibă loc garbage collection-ul și poate fi folosit ca să te anunțe că se întâmplă asta, sau ca să anuleze curățenia dacă acum nu e un moment bun.

### Hook-uri pe server {#server-side-hooks}

Pe lângă hook-urile de pe client, ca administrator de sistem poți folosi câteva hook-uri importante de pe server ca să impui aproape orice fel de regulă pentru proiectul tău.
Scripturile astea rulează înainte și după push-urile pe server.
Hook-urile pre pot ieși oricând cu un cod diferit de zero ca să respingă push-ul și să trimită înapoi clientului un mesaj de eroare; poți stabili o regulă pentru push-uri oricât de complexă vrei.

#### `pre-receive` {#pre-receive}

Primul script care rulează când se tratează un push de la un client este `pre-receive`.
Primește din stdin o listă cu referințele cărora li se dă push; dacă iese cu un cod diferit de zero, niciuna dintre ele nu e acceptată.
Poți folosi hook-ul ăsta ca să faci lucruri precum să te asiguri că niciuna dintre referințele actualizate nu e non-fast-forward, sau ca să controlezi accesul pentru toate ref-urile și fișierele pe care le modifică push-ul.

#### `update` {#update}

Scriptul `update` seamănă foarte mult cu scriptul `pre-receive`, doar că rulează o dată pentru fiecare branch pe care încearcă să-l actualizeze cel care dă push.
Dacă acesta încearcă să dea push în mai multe branch-uri, `pre-receive` rulează o singură dată, pe când `update` rulează o dată pentru fiecare branch în care se dă push.
În loc să citească din stdin, scriptul ăsta primește trei argumente: numele referinței (branch-ul), SHA-1-ul spre care arăta referința înainte de push și SHA-1-ul căruia utilizatorul încearcă să-i dea push.
Dacă scriptul `update` iese cu un cod diferit de zero, doar referința aia e respinsă; celelalte referințe pot fi totuși actualizate.

#### `post-receive` {#post-receive}

Hook-ul `post-receive` rulează după ce s-a terminat tot procesul și poate fi folosit ca să actualizezi alte servicii sau să anunți utilizatorii.
Primește în stdin aceleași date ca hook-ul `pre-receive`.
Exemplele includ trimiterea unui email pe o listă, anunțarea unui server de integrare continuă sau actualizarea unui sistem de urmărire a tichetelor. Poți chiar să analizezi mesajele de commit ca să vezi dacă trebuie deschise, modificate sau închise niște tichete.
Scriptul ăsta nu poate opri procesul de push, dar clientul nu se deconectează până nu se termină el, așa că ai grijă dacă încerci să faci ceva ce ar putea dura mult.

> [!TIP]
> Dacă scrii un script/hook pe care vor trebui să-l citească și alții, preferă versiunile lungi ale opțiunilor din linia de comandă; peste șase luni ne vei mulțumi.

## 8.4 Un exemplu de reguli impuse de Git {#84-an-example-git-enforced-policy}

În secțiunea asta vei folosi ce ai învățat ca să stabilești un flux de lucru Git care verifică un format personalizat al mesajelor de commit și lasă doar anumiți utilizatori să modifice anumite subfoldere dintr-un proiect.
Vei construi scripturi pe client care îl ajută pe programator să știe dacă push-ul îi va fi respins și scripturi pe server care chiar impun regulile.

Scripturile pe care le vom arăta sunt scrise în Ruby; în parte din inerție intelectuală, dar și pentru că Ruby e ușor de citit, chiar dacă nu știi neapărat să-l scrii.
Totuși, merge orice limbaj. Toate scripturile de hook exemplu care vin cu Git sunt fie în Perl, fie în Bash, așa că poți vedea o mulțime de exemple de hook-uri în limbajele astea uitându-te la exemple.

### Hook-ul de pe server {#server-side-hook}

Toată munca de pe server va intra în fișierul `update` din folderul tău `hooks`.
Hook-ul `update` rulează o dată pentru fiecare branch căruia i se dă push și primește trei argumente:

- Numele referinței în care se dă push
- Revizia veche unde era branch-ul ăla
- Revizia nouă căreia i se dă push

Ai acces și la utilizatorul care dă push, dacă push-ul se face prin SSH.
Dacă i-ai lăsat pe toți să se conecteze cu un singur utilizator (cum ar fi „git”) prin autentificare cu cheie publică, s-ar putea să trebuiască să-i dai utilizatorului ăluia un wrapper de shell care stabilește, după cheia publică, ce utilizator se conectează și setează o variabilă de mediu pe măsură.
Aici vom presupune că utilizatorul care se conectează e în variabila de mediu `$USER`, așa că scriptul tău update începe prin a aduna toate informațiile de care ai nevoie:

```ruby
#!/usr/bin/env ruby

$refname = ARGV[0]
$oldrev  = ARGV[1]
$newrev  = ARGV[2]
$user    = ENV['USER']

puts "Enforcing Policies..."
puts "(#{$refname}) (#{$oldrev[0,6]}) (#{$newrev[0,6]})"
```

Da, alea sunt variabile globale.
Nu ne judeca, e mai ușor de arătat așa.

#### Cum impui un anumit format pentru mesajele de commit {#enforcing-a-specific-commit-message-format}

Prima ta provocare e să impui ca fiecare mesaj de commit să respecte un anumit format.
Doar ca să ai o țintă, presupune că fiecare mesaj trebuie să includă un șir care arată ca „ref: 1234”, pentru că vrei ca fiecare commit să trimită la o sarcină din sistemul tău de tichete.
Trebuie să te uiți la fiecare commit căruia i se dă push, să vezi dacă șirul ăla e în mesajul commit-ului și, dacă șirul lipsește din oricare dintre commit-uri, să ieși cu un cod diferit de zero ca push-ul să fie respins.

Poți lua o listă cu valorile SHA-1 ale tuturor commit-urilor cărora li se dă push luând valorile `$newrev` și `$oldrev` și dându-le unei comenzi plumbing a lui Git numită `git rev-list`.
Practic, asta e comanda `git log`, dar implicit afișează doar valorile SHA-1 și nicio altă informație.
Deci, ca să iei o listă cu toate SHA-1-urile commit-urilor aduse între SHA-1-ul unui commit și al altuia, poți rula ceva de genul ăsta:

```console
$ git rev-list 538c33..d14fc7
d14fc7c847ab946ec39590d87783c69b031bdfb7
9f585da4401b0a3999e84113824d15245c13f0be
234071a1be950e2a8d078e6141f5cd20c1e61ad3
dfa04c9ef3d5197182f13fb5b9b1fb7717d2222a
17716ec0f1ff5c77eff40b7fe912f9f6cfd0e475
```

Poți lua ieșirea asta, să treci pe rând prin fiecare dintre SHA-1-urile commit-urilor, să iei mesajul lui și să testezi mesajul ăla cu o expresie regulată care caută un tipar.

Trebuie să-ți dai seama cum să iei mesajul de commit din fiecare dintre commit-urile astea ca să-l testezi.
Ca să iei datele brute ale commit-ului, poți folosi o altă comandă plumbing numită `git cat-file`.
Vom trece în detaliu prin toate comenzile plumbing astea în [Git pe dinăuntru](git-internals.md); dar deocamdată, iată ce îți dă comanda asta:

```console
$ git cat-file commit ca82a6
tree cfda3bf379e4f8dba8717dee55aab78aef7f4daf
parent 085bb3bcb608e1e8451d4b2432f8ecbe6306e7e7
author Scott Chacon <schacon@gmail.com> 1205815931 -0700
committer Scott Chacon <schacon@gmail.com> 1240030591 -0700

Change the version number
```

Un fel simplu de a lua mesajul de commit dintr-un commit când ai valoarea SHA-1 e să mergi la prima linie goală și să iei tot ce e după ea.
Poți face asta cu comanda `sed` pe sistemele Unix:

```console
$ git cat-file commit ca82a6 | sed '1,/^$/d'
Change the version number
```

Poți folosi formula asta magică ca să iei mesajul de commit din fiecare commit care încearcă să fie trimis cu push și să ieși dacă vezi ceva ce nu se potrivește.
Ca să ieși din script și să respingi push-ul, ieși cu un cod diferit de zero.
Toată metoda arată așa:

```ruby
$regex = /\[ref: (\d+)\]/

# enforced custom commit message format
def check_message_format
  missed_revs = `git rev-list #{$oldrev}..#{$newrev}`.split("\n")
  missed_revs.each do |rev|
    message = `git cat-file commit #{rev} | sed '1,/^$/d'`
    if !$regex.match(message)
      puts "[POLICY] Your message is not formatted correctly"
      exit 1
    end
  end
end
check_message_format
```

Dacă pui asta în scriptul tău `update`, vor fi respinse actualizările care conțin commit-uri ale căror mesaje nu respectă regula ta.

#### Cum impui un sistem ACL pe utilizatori {#enforcing-a-user-based-acl-system}

Să presupunem că vrei să adaugi un mecanism care folosește o listă de control al accesului (ACL), care spune ce utilizatori au voie să dea push cu schimbări în ce părți ale proiectelor tale.
Unii oameni au acces complet, iar alții pot da push cu schimbări doar în anumite subfoldere sau în anumite fișiere.
Ca să impui asta, vei scrie regulile alea într-un fișier numit `acl`, care stă în repository-ul tău Git bare de pe server.
Vei pune hook-ul `update` să se uite la regulile alea, să vadă ce fișiere sunt aduse de toate commit-urile cărora li se dă push și să stabilească dacă utilizatorul care dă push are acces să actualizeze toate fișierele alea.

Primul lucru pe care îl vei face e să-ți scrii ACL-ul.
Aici vei folosi un format foarte asemănător cu mecanismul ACL din CVS: folosește o serie de linii, în care primul câmp e `avail` sau `unavail`, următorul câmp e o listă separată prin virgule cu utilizatorii cărora li se aplică regula, iar ultimul câmp e calea căreia i se aplică regula (gol înseamnă acces liber).
Toate câmpurile astea sunt separate printr-un caracter pipe (`|`).

În cazul ăsta, ai câțiva administratori, niște autori de documentație cu acces la folderul `doc` și un programator care are acces doar la folderele `lib` și `tests`, iar fișierul tău ACL arată așa:

```text
avail|nickh,pjhyett,defunkt,tpw
avail|usinclair,cdickens,ebronte|doc
avail|schacon|lib
avail|schacon|tests
```

Începi prin a citi datele astea într-o structură pe care o poți folosi.
În cazul ăsta, ca exemplul să rămână simplu, vei impune doar directivele `avail`.
Iată o metodă care îți dă un tablou asociativ în care cheia e numele utilizatorului, iar valoarea e un tablou de căi în care utilizatorul are drept de scriere:

```ruby
def get_acl_access_data(acl_file)
  # read in ACL data
  acl_file = File.read(acl_file).split("\n").reject { |line| line == '' }
  access = {}
  acl_file.each do |line|
    avail, users, path = line.split('|')
    next unless avail == 'avail'
    users.split(',').each do |user|
      access[user] ||= []
      access[user] << path
    end
  end
  access
end
```

Pe fișierul ACL la care te-ai uitat mai devreme, metoda asta `get_acl_access_data` întoarce o structură de date care arată așa:

```ruby
{"defunkt"=>[nil],
 "tpw"=>[nil],
 "nickh"=>[nil],
 "pjhyett"=>[nil],
 "schacon"=>["lib", "tests"],
 "cdickens"=>["doc"],
 "usinclair"=>["doc"],
 "ebronte"=>["doc"]}
```

Acum că ai lămurit permisiunile, trebuie să afli ce căi au modificat commit-urile cărora li se dă push, ca să te asiguri că utilizatorul care dă push are acces la toate.

Poți vedea destul de ușor ce fișiere au fost modificate într-un singur commit cu opțiunea `--name-only` a comenzii `git log` (pomenită pe scurt în [Bazele Git](git-basics.md)):

```console
$ git log -1 --name-only --pretty=format:'' 9f585d

README
lib/test.rb
```

Dacă folosești structura ACL întoarsă de metoda `get_acl_access_data` și o verifici cu fișierele listate în fiecare dintre commit-uri, poți stabili dacă utilizatorul are acces să dea push la toate commit-urile lui:

```ruby
# only allows certain users to modify certain subdirectories in a project
def check_directory_perms
  access = get_acl_access_data('acl')

  # see if anyone is trying to push something they can't
  new_commits = `git rev-list #{$oldrev}..#{$newrev}`.split("\n")
  new_commits.each do |rev|
    files_modified = `git log -1 --name-only --pretty=format:'' #{rev}`.split("\n")
    files_modified.each do |path|
      next if path.size == 0
      has_file_access = false
      access[$user].each do |access_path|
        if !access_path  # user has access to everything
           || (path.start_with? access_path) # access to this path
          has_file_access = true
        end
      end
      if !has_file_access
        puts "[POLICY] You do not have access to push to #{path}"
        exit 1
      end
    end
  end
end

check_directory_perms
```

Iei cu `git rev-list` o listă cu commit-urile noi cărora li se dă push pe server.
Apoi, pentru fiecare dintre commit-urile astea, afli ce fișiere sunt modificate și te asiguri că utilizatorul care dă push are acces la toate căile care sunt modificate.

Acum utilizatorii tăi nu pot da push la niciun commit cu mesaje formate greșit sau cu fișiere modificate în afara căilor care le-au fost date.

#### Cum îl testezi {#testing-it-out}

Dacă rulezi `chmod u+x .git/hooks/update`, care e fișierul în care ar fi trebuit să pui tot codul ăsta, și apoi încerci să dai push unui commit cu un mesaj care nu respectă regula, primești ceva de genul ăsta:

```console
$ git push -f origin master
Counting objects: 5, done.
Compressing objects: 100% (3/3), done.
Writing objects: 100% (3/3), 323 bytes, done.
Total 3 (delta 1), reused 0 (delta 0)
Unpacking objects: 100% (3/3), done.
Enforcing Policies...
(refs/heads/master) (8338c5) (c5b616)
[POLICY] Your message is not formatted correctly
error: hooks/update exited with error code 1
error: hook declined to update refs/heads/master
To git@gitserver:project.git
 ! [remote rejected] master -> master (hook declined)
error: failed to push some refs to 'git@gitserver:project.git'
```

Sunt câteva lucruri interesante aici.
Mai întâi, vezi asta acolo unde hook-ul începe să ruleze.

```console
Enforcing Policies...
(refs/heads/master) (fb8c72) (c56860)
```

Ține minte că ai afișat asta chiar la începutul scriptului tău update.
Orice afișează scriptul tău la `stdout` va fi transferat la client.

Următorul lucru pe care îl vei observa e mesajul de eroare.

```console
[POLICY] Your message is not formatted correctly
error: hooks/update exited with error code 1
error: hook declined to update refs/heads/master
```

Prima linie a fost afișată de tine, celelalte două erau Git care îți spunea că scriptul update a ieșit cu un cod diferit de zero și că asta îți refuză push-ul.
În sfârșit, ai asta:

```console
To git@gitserver:project.git
 ! [remote rejected] master -> master (hook declined)
error: failed to push some refs to 'git@gitserver:project.git'
```

Vei vedea un mesaj „remote rejected” pentru fiecare referință pe care a refuzat-o hook-ul tău, și îți spune că a fost refuzată tocmai din cauza unui eșec al unui hook.

Mai mult, dacă cineva încearcă să editeze un fișier la care nu are acces și să dea push unui commit care îl conține, va vedea ceva asemănător.
De exemplu, dacă un autor de documentație încearcă să dea push unui commit care modifică ceva în folderul `lib`, vede:

```console
[POLICY] You do not have access to push to lib/test.rb
```

De acum înainte, atâta timp cât scriptul `update` e acolo și e executabil, repository-ul tău nu va avea niciodată un mesaj de commit fără tiparul tău, iar utilizatorii tăi vor fi ținuți fiecare în curtea lui (sandboxed).

### Hook-uri pe client {#client-side-hooks-1}

Partea proastă a abordării ăsteia sunt văicărelile care vor veni inevitabil când utilizatorilor tăi le sunt respinse push-urile cu commit-uri.
Să-ți fie respinsă în ultimul moment munca făcută cu grijă poate fi extrem de frustrant și de derutant; în plus, vor trebui să-și editeze istoricul ca s-o corecteze, ceea ce nu e mereu pentru cei slabi de inimă.

Răspunsul la dilema asta e să le dai niște hook-uri pe client pe care utilizatorii le pot rula ca să fie anunțați când fac ceva ce serverul probabil va respinge.
Așa pot corecta orice probleme înainte de commit și înainte să devină mai greu de reparat.
Pentru că hook-urile nu sunt transferate odată cu clona unui proiect, trebuie să distribui scripturile astea în alt fel, iar apoi utilizatorii tăi să le copieze în folderul lor `.git/hooks` și să le facă executabile.
Poți distribui hook-urile astea în proiect sau într-un proiect separat, dar Git nu le va configura automat.

Ca să începi, ar trebui să-ți verifici mesajul de commit chiar înainte să fie înregistrat fiecare commit, ca să știi că serverul nu-ți va respinge schimbările din cauza unor mesaje de commit formatate greșit.
Ca să faci asta, poți adăuga hook-ul `commit-msg`.
Dacă îl pui să citească mesajul din fișierul primit ca prim argument și să-l compare cu tiparul, poți forța Git să anuleze commit-ul dacă nu se potrivește:

```ruby
#!/usr/bin/env ruby
message_file = ARGV[0]
message = File.read(message_file)

$regex = /\[ref: (\d+)\]/

if !$regex.match(message)
  puts "[POLICY] Your message is not formatted correctly"
  exit 1
end
```

Dacă scriptul ăsta e la locul lui (în `.git/hooks/commit-msg`) și e executabil, iar tu faci commit cu un mesaj care nu e formatat cum trebuie, vezi asta:

```console
$ git commit -am 'Test'
[POLICY] Your message is not formatted correctly
```

În cazul ăla nu s-a finalizat niciun commit.
Totuși, dacă mesajul tău conține tiparul potrivit, Git te lasă să faci commit:

```console
$ git commit -am 'Test [ref: 132]'
[master e05c914] Test [ref: 132]
 1 file changed, 1 insertions(+), 0 deletions(-)
```

Apoi, vrei să te asiguri că nu modifici fișiere care sunt în afara drepturilor tale din ACL.
Dacă folderul `.git` al proiectului tău conține o copie a fișierului ACL pe care l-ai folosit mai devreme, atunci scriptul `pre-commit` următor îți va impune restricțiile astea:

```ruby
#!/usr/bin/env ruby

$user    = ENV['USER']

# [ insert acl_access_data method from above ]

# only allows certain users to modify certain subdirectories in a project
def check_directory_perms
  access = get_acl_access_data('.git/acl')

  files_modified = `git diff-index --cached --name-only HEAD`.split("\n")
  files_modified.each do |path|
    next if path.size == 0
    has_file_access = false
    access[$user].each do |access_path|
    if !access_path || (path.index(access_path) == 0)
      has_file_access = true
    end
    if !has_file_access
      puts "[POLICY] You do not have access to push to #{path}"
      exit 1
    end
  end
end

check_directory_perms
```

E cam același script ca partea de pe server, dar cu două diferențe importante.
Mai întâi, fișierul ACL e în alt loc, pentru că scriptul ăsta rulează din folderul tău de lucru, nu din folderul `.git`.
Trebuie să schimbi calea fișierului ACL din asta:

```ruby
access = get_acl_access_data('acl')
```

în asta:

```ruby
access = get_acl_access_data('.git/acl')
```

Cealaltă diferență importantă e felul în care iei lista fișierelor care au fost schimbate.
Pentru că metoda de pe server se uită la log-ul commit-urilor, iar în momentul ăsta commit-ul încă nu a fost înregistrat, trebuie să iei lista de fișiere din zona de staging.
În loc de:

```ruby
files_modified = `git log -1 --name-only --pretty=format:'' #{ref}`
```

trebuie să folosești:

```ruby
files_modified = `git diff-index --cached --name-only HEAD`
```

Dar astea sunt singurele două diferențe. În rest, scriptul funcționează la fel.
O precizare: scriptul se așteaptă să rulezi local ca același utilizator cu care dai push pe mașina remote.
Dacă e altul, trebuie să setezi de mână variabila `$user`.

Încă un lucru pe care îl putem face aici e să ne asigurăm că utilizatorul nu dă push la referințe care nu sunt fast-forward.
Ca să ajungi la o referință care nu e fast-forward, fie trebuie să faci rebase dincolo de un commit căruia i-ai dat deja push, fie să încerci să dai push unui alt branch local în același branch remote.

Probabil că serverul e deja configurat cu `receive.denyDeletes` și `receive.denyNonFastForwards` ca să impună regula asta, așa că singura greșeală accidentală pe care poți încerca s-o prinzi e rebase-ul unor commit-uri cărora li s-a dat deja push.

Iată un exemplu de script pre-rebase care verifică asta.
Ia o listă cu toate commit-urile pe care urmează să le rescrii și verifică dacă ele există în vreuna dintre referințele tale remote.
Dacă vede unul la care se poate ajunge din vreuna dintre referințele tale remote, anulează rebase-ul.

```ruby
#!/usr/bin/env ruby

base_branch = ARGV[0]
if ARGV[1]
  topic_branch = ARGV[1]
else
  topic_branch = "HEAD"
end

target_shas = `git rev-list #{base_branch}..#{topic_branch}`.split("\n")
remote_refs = `git branch -r`.split("\n").map { |r| r.strip }

target_shas.each do |sha|
  remote_refs.each do |remote_ref|
    shas_pushed = `git rev-list ^#{sha}^@ refs/remotes/#{remote_ref}`
    if shas_pushed.split("\n").include?(sha)
      puts "[POLICY] Commit #{sha} has already been pushed to #{remote_ref}"
      exit 1
    end
  end
end
```

Scriptul ăsta folosește o sintaxă despre care nu am vorbit în [Selecția reviziilor](git-tools.md#71-revision-selection).
Iei o listă cu commit-urile cărora li s-a dat deja push rulând asta:

```ruby
`git rev-list ^#{sha}^@ refs/remotes/#{remote_ref}`
```

Sintaxa `SHA^@` înseamnă toți părinții acelui commit.
Cauți orice commit la care se poate ajunge din ultimul commit de pe remote și la care nu se poate ajunge din niciun părinte al vreunuia dintre SHA-1-urile cărora încerci să le dai push, adică e un fast-forward.

Principalul dezavantaj al abordării ăsteia e că poate fi foarte lentă și de multe ori nu e necesară. Dacă nu încerci să forțezi push-ul cu `-f`, serverul te va avertiza și nu va accepta push-ul.
Totuși, e un exercițiu interesant și, teoretic, te poate ajuta să eviți un rebase pe care mai târziu ar trebui să te întorci să-l repari.

## 8.5 Rezumat {#85-summary}

Am trecut prin majoritatea felurilor importante în care îți poți personaliza clientul și serverul Git ca să se potrivească cel mai bine cu fluxul tău de lucru și cu proiectele tale.
Ai învățat despre tot felul de setări de configurare, atribute pe fișiere și hook-uri la evenimente, și ai construit un exemplu de server care impune reguli.
Acum ar trebui să poți face Git să se potrivească cu aproape orice flux de lucru ți-ai putea imagina.
