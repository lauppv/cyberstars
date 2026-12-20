# Primii pași {#getting-started}

Capitolul acesta este despre primii pași cu Git.
Începem cu puțin context despre uneltele de control al versiunilor, apoi vedem cum faci Git să meargă pe sistemul tău și, la final, cum îl configurezi ca să te apuci de lucru.
La sfârșitul capitolului ar trebui să înțelegi de ce există Git, de ce ar trebui să-l folosești și ar trebui să fii pregătit să faci asta.

## 1.1 Despre controlul versiunilor {#11-about-version-control}

Ce este „controlul versiunilor” și de ce ar trebui să-ți pese?
Controlul versiunilor este un sistem care înregistrează schimbările unui fișier sau ale unui set de fișiere în timp, ca să poți reveni mai târziu la anumite versiuni.
În exemplele din carte vei folosi codul sursă al unui program ca fișiere puse sub controlul versiunilor, deși în realitate poți face asta cu aproape orice tip de fișier de pe un calculator.

Dacă ești designer grafic sau web și vrei să păstrezi fiecare versiune a unei imagini sau a unui layout (și sigur ai vrea), un sistem de control al versiunilor (VCS) e un lucru foarte înțelept de folosit.
Îți permite să aduci anumite fișiere înapoi la o stare anterioară, să aduci tot proiectul înapoi la o stare anterioară, să compari schimbările în timp, să vezi cine a modificat ultimul ceva care ar putea cauza o problemă, cine a introdus o problemă și când, și multe altele.
Folosirea unui VCS mai înseamnă, în general, că dacă strici ceva sau pierzi fișiere, îți revii ușor.
Pe deasupra, primești toate astea cu un efort foarte mic.

### Sisteme locale de control al versiunilor {#local-version-control-systems}

Metoda preferată de control al versiunilor a multor oameni este să copieze fișierele în alt folder (poate un folder cu data și ora în nume, dacă sunt isteți).
Abordarea asta e foarte răspândită pentru că e atât de simplă, dar e și incredibil de predispusă la greșeli.
E ușor să uiți în ce folder ești și să scrii din greșeală în fișierul greșit sau să copiezi peste fișiere pe care nu voiai să le atingi.

Ca să rezolve problema, programatorii au creat demult VCS-uri locale, care aveau o bază de date simplă ce păstra toate schimbările fișierelor aflate sub controlul reviziilor.

![Diagrama controlului local al versiunilor](pictures/local.png "Figura 1. Diagrama controlului local al versiunilor")

Una dintre cele mai populare unelte VCS a fost un sistem numit RCS, care încă vine instalat pe multe calculatoare și azi.
[RCS](https://www.gnu.org/software/rcs/) funcționează păstrând seturi de patch-uri (adică diferențele dintre fișiere) într-un format special pe disc; poate apoi să refacă cum arăta orice fișier în orice moment, adunând toate patch-urile.

### Sisteme centralizate de control al versiunilor {#centralized-version-control-systems}

Următoarea mare problemă de care se lovesc oamenii este că trebuie să colaboreze cu programatori de pe alte sisteme.
Ca să rezolve problema, au apărut sistemele centralizate de control al versiunilor (CVCS).
Aceste sisteme (precum CVS, Subversion și Perforce) au un singur server care conține toate fișierele versionate și un număr de clienți care iau fișiere (check out) din acel loc central.
Mulți ani, acesta a fost standardul pentru controlul versiunilor.

![Diagrama controlului centralizat al versiunilor](pictures/centralized.png "Figura 2. Diagrama controlului centralizat al versiunilor")

Varianta asta are multe avantaje, mai ales față de VCS-urile locale.
De exemplu, toată lumea știe, într-o anumită măsură, ce face fiecare dintre ceilalți din proiect.
Administratorii au control fin asupra a cine ce poate face, și e mult mai ușor să administrezi un CVCS decât să te ocupi de baze de date locale pe fiecare client.

Totuși, varianta asta are și câteva dezavantaje serioase.
Cel mai evident este punctul unic de defectare pe care îl reprezintă serverul central.
Dacă serverul acela cade pentru o oră, atunci în ora aceea nimeni nu mai poate colabora deloc și nici nu poate salva schimbări versionate la ceva la care lucrează.
Dacă discul pe care stă baza de date centrală se strică și nu s-au păstrat copii de siguranță cum trebuie, pierzi absolut tot, întregul istoric al proiectului, în afară de snapshot-urile pe care oamenii se întâmplă să le aibă pe calculatoarele lor.
VCS-urile locale au aceeași problemă. Ori de câte ori ții tot istoricul proiectului într-un singur loc, riști să pierzi totul.

### Sisteme distribuite de control al versiunilor {#distributed-version-control-systems}

Aici intră în scenă sistemele distribuite de control al versiunilor (DVCS).
Într-un DVCS (precum Git, Mercurial sau Darcs), clienții nu iau doar ultimul snapshot al fișierelor; ei copiază complet repository-ul, cu tot istoricul lui.
Astfel, dacă vreun server moare și sistemele colaborau prin acel server, oricare dintre repository-urile clienților poate fi copiat înapoi pe server ca să-l refacă.
Fiecare clonă este de fapt o copie de siguranță completă a tuturor datelor.

![Diagrama controlului distribuit al versiunilor](pictures/distributed.png "Figura 3. Diagrama controlului distribuit al versiunilor")

Mai mult, multe dintre aceste sisteme se descurcă destul de bine cu mai multe repository-uri remote cu care pot lucra, așa că poți colabora cu diferite grupuri de oameni în moduri diferite, în același timp, în cadrul aceluiași proiect.
Asta îți permite să configurezi mai multe tipuri de fluxuri de lucru care nu sunt posibile în sistemele centralizate, de exemplu modelele ierarhice.

## 1.2 O scurtă istorie a lui Git {#12-a-short-history-of-git}

Ca multe lucruri grozave din viață, Git a început cu un pic de distrugere creativă și o controversă aprinsă.

Kernelul Linux este un proiect software open source de dimensiuni destul de mari.
În primii ani ai întreținerii kernelului Linux (1991–2002), schimbările la software circulau sub formă de patch-uri și fișiere arhivate.
În 2002, proiectul kernelului Linux a început să folosească un DVCS proprietar numit BitKeeper.

În 2005, relația dintre comunitatea care dezvolta kernelul Linux și firma comercială care dezvolta BitKeeper s-a rupt, iar unealta și-a pierdut statutul de gratuită.
Asta a împins comunitatea de dezvoltare Linux (și mai ales pe Linus Torvalds, creatorul Linux) să-și facă propria unealtă, pornind de la câteva lecții învățate în timp ce foloseau BitKeeper.
Câteva dintre obiectivele noului sistem au fost acestea:

- Viteză
- Design simplu
- Suport puternic pentru dezvoltarea neliniară (mii de branch-uri paralele)
- Complet distribuit
- Capabil să gestioneze eficient proiecte mari precum kernelul Linux (ca viteză și ca volum de date)

De la nașterea lui în 2005, Git a evoluat și s-a maturizat ca să fie ușor de folosit, păstrând totuși aceste calități de la început.
E uimitor de rapid, e foarte eficient cu proiectele mari și are un sistem incredibil de lucru cu branch-uri pentru dezvoltarea neliniară (vezi [Lucrul cu branch-uri în Git](git-branching.md)).

## 1.3 Ce este Git? {#13-what-is-git}

Deci, ce este Git, pe scurt?
Secțiunea asta e importantă de înțeles bine, pentru că dacă înțelegi ce este Git și principiile de bază după care funcționează, atunci să folosești Git eficient îți va fi probabil mult mai ușor.
Cât înveți Git, încearcă să-ți scoți din minte ce știi poate despre alte VCS-uri, precum CVS, Subversion sau Perforce. Asta te va ajuta să eviți confuziile subtile când folosești unealta.
Chiar dacă interfața lui Git seamănă destul de mult cu a acestor alte VCS-uri, Git stochează informația și gândește despre ea într-un mod foarte diferit, iar dacă înțelegi diferențele astea vei evita să te încurci când îl folosești.

### Snapshot-uri, nu diferențe {#snapshots-not-differences}

Diferența majoră dintre Git și oricare alt VCS (inclusiv Subversion și prietenii lui) este felul în care Git gândește despre datele lui.
Conceptual, majoritatea celorlalte sisteme stochează informația ca o listă de schimbări pe fișiere.
Aceste alte sisteme (CVS, Subversion, Perforce și așa mai departe) văd informația pe care o stochează ca un set de fișiere și schimbările făcute fiecărui fișier în timp (asta e descris de obicei drept control al versiunilor *bazat pe delte* (delta-based)).

![Stocarea datelor ca schimbări față de o versiune de bază a fiecărui fișier](pictures/deltas.png "Figura 4. Stocarea datelor ca schimbări față de o versiune de bază a fiecărui fișier")

Git nu gândește și nu își stochează datele așa.
În schimb, Git își vede datele mai degrabă ca o serie de snapshot-uri ale unui sistem de fișiere în miniatură.
Cu Git, de fiecare dată când faci commit, adică salvezi starea proiectului, Git practic face o poză cu cum arată toate fișierele tale în acel moment și păstrează o referință la acel snapshot.
Ca să fie eficient, dacă fișierele nu s-au schimbat, Git nu mai stochează fișierul încă o dată, ci doar o legătură către fișierul identic de dinainte, pe care îl are deja stocat.
Git își vede datele mai degrabă ca un **șir de snapshot-uri**.

![Git stochează datele ca snapshot-uri ale proiectului în timp](pictures/snapshots.png "Figura 5. Stocarea datelor ca snapshot-uri ale proiectului în timp")

Aceasta este o distincție importantă între Git și aproape toate celelalte VCS-uri.
Îl face pe Git să regândească aproape fiecare aspect al controlului versiunilor pe care majoritatea celorlalte sisteme l-au copiat de la generația anterioară.
Asta face din Git mai degrabă un mini sistem de fișiere cu câteva unelte incredibil de puternice construite peste el, decât un simplu VCS.
Vom vedea câteva dintre avantajele pe care le ai dacă îți vezi datele așa când vom vorbi despre branch-uri în [Lucrul cu branch-uri în Git](git-branching.md).

### Aproape orice operație este locală {#nearly-every-operation-is-local}

Majoritatea operațiilor din Git au nevoie doar de fișiere și resurse locale ca să funcționeze. În general, nu e nevoie de nicio informație de la alt calculator din rețeaua ta.
Dacă ești obișnuit cu un CVCS în care majoritatea operațiilor plătesc întârzierea rețelei, partea asta din Git te va face să crezi că zeii vitezei l-au binecuvântat pe Git cu puteri nepământene.
Pentru că ai tot istoricul proiectului chiar acolo, pe discul tău local, majoritatea operațiilor par aproape instantanee.

De exemplu, ca să răsfoiască istoricul proiectului, Git nu trebuie să meargă la server să ia istoricul și să ți-l afișeze. Îl citește pur și simplu direct din baza ta de date locală.
Asta înseamnă că vezi istoricul proiectului aproape instantaneu.
Dacă vrei să vezi schimbările introduse între versiunea curentă a unui fișier și fișierul de acum o lună, Git poate căuta fișierul de acum o lună și poate calcula diferența local, în loc să ceară unui server remote să o facă sau să aducă o versiune mai veche a fișierului de pe serverul remote ca să o facă local.

Asta mai înseamnă că sunt foarte puține lucruri pe care nu le poți face când ești offline sau fără VPN.
Dacă urci într-un avion sau într-un tren și vrei să lucrezi puțin, poți face commit liniștit (în copia ta *locală*, ții minte?) până ajungi la o conexiune la rețea ca să urci totul.
Dacă ajungi acasă și nu reușești să-ți faci clientul VPN să meargă cum trebuie, tot poți lucra.
În multe alte sisteme, asta e fie imposibil, fie chinuitor.
În Perforce, de exemplu, nu poți face mare lucru când nu ești conectat la server; în Subversion și CVS poți edita fișiere, dar nu poți face commit cu schimbările în baza ta de date (pentru că baza ta de date e offline).
Poate nu pare mare lucru, dar s-ar putea să te surprindă cât de mare e diferența.

### Git ține la integritate {#git-has-integrity}

Totul în Git primește o sumă de control (checksum) înainte să fie stocat, iar apoi e identificat prin acea sumă de control.
Asta înseamnă că e imposibil să schimbi conținutul vreunui fișier sau folder fără ca Git să afle.
Funcționalitatea asta e construită în Git la cele mai de jos niveluri și face parte din filozofia lui.
Nu poți pierde informație pe drum și nici nu se poate strica un fișier fără ca Git să-și dea seama.

Mecanismul pe care îl folosește Git pentru aceste sume de control se numește hash SHA-1.
Este un șir de 40 de caractere hexazecimale (0–9 și a–f), calculat pe baza conținutului unui fișier sau al unei structuri de foldere din Git.
Un hash SHA-1 arată cam așa:

```text
24b9da6552252987aa493b52f8696cd6d3b00373
```

Vei vedea aceste valori hash peste tot în Git, pentru că le folosește foarte mult.
De fapt, Git stochează totul în baza lui de date nu după numele fișierului, ci după valoarea hash a conținutului.

### Git, în general, doar adaugă date {#git-generally-only-adds-data}

Când faci ceva în Git, aproape toate acțiunile doar *adaugă* date în baza de date Git.
E greu să faci sistemul să facă ceva ce nu se poate anula sau să-l faci să șteargă date în vreun fel.
Ca la orice VCS, poți pierde sau strica schimbări cărora nu le-ai făcut încă commit, dar după ce ai salvat un snapshot în Git cu commit, e foarte greu să-l pierzi, mai ales dacă dai push regulat cu baza ta de date într-un alt repository.

Asta face folosirea lui Git o plăcere, pentru că știm că putem experimenta fără pericolul de a strica ceva grav.
Pentru o privire mai în profunzime asupra felului în care Git își stochează datele și cum poți recupera date care par pierdute, vezi [Cum anulezi lucruri](git-basics.md#24-undoing-things).

### Cele trei stări {#the-three-states}

Fii atent acum. Iată lucrul principal de ținut minte despre Git dacă vrei ca restul învățării să meargă ușor.
Git are trei stări principale în care se pot afla fișierele tale: *modificat* (modified), *în staging* (staged) și *salvat într-un commit* (committed):

- Modificat înseamnă că ai schimbat fișierul, dar încă nu i-ai făcut commit în baza ta de date.
- În staging înseamnă că ai marcat un fișier modificat, în versiunea lui curentă, ca să intre în următorul snapshot pe care îl salvezi cu commit.
- Salvat într-un commit înseamnă că datele sunt stocate în siguranță în baza ta de date locală.

Asta ne duce la cele trei secțiuni principale ale unui proiect Git: working tree-ul, zona de staging și folderul Git.

![Working tree-ul, zona de staging și folderul Git](pictures/areas.png "Figura 6. Working tree-ul, zona de staging și folderul Git")

Working tree-ul este un singur checkout al unei versiuni a proiectului.
Aceste fișiere sunt scoase din baza de date comprimată din folderul Git și puse pe disc ca să le folosești sau să le modifici.

Zona de staging este un fișier, aflat de obicei în folderul tău Git, care păstrează informații despre ce va intra în următorul tău commit.
Numele ei tehnic în jargonul Git este „index”, dar expresia „zona de staging” merge la fel de bine.

Folderul Git este locul în care Git stochează metadatele și baza de date de obiecte a proiectului tău.
Aceasta este cea mai importantă parte din Git și este ce se copiază când *clonezi* un repository de pe alt calculator.

Fluxul de lucru de bază în Git arată cam așa:

1. Modifici fișiere în working tree-ul tău.
2. Pui în staging, pe alese, doar schimbările pe care vrei să le incluzi în următorul commit, ceea ce adaugă *doar* acele schimbări în zona de staging.
3. Faci un commit, care ia fișierele așa cum sunt în zona de staging și stochează acel snapshot permanent în folderul tău Git.

Dacă o anumită versiune a unui fișier se află în folderul Git, e considerată *salvată într-un commit*.
Dacă a fost modificată și a fost adăugată în zona de staging, e *în staging*.
Iar dacă a fost schimbată de când a fost luată cu checkout, dar n-a fost pusă în staging, e *modificată*.
În [Bazele Git](git-basics.md) vei afla mai multe despre aceste stări și despre cum fie le poți folosi în avantajul tău, fie poți sări cu totul peste partea de staging.

## 1.4 Linia de comandă {#14-the-command-line}

Sunt multe feluri diferite de a folosi Git.
Există uneltele originale pentru linia de comandă și există multe interfețe grafice, cu capabilități diferite.
În cartea asta vom folosi Git din linia de comandă.
În primul rând, linia de comandă este singurul loc în care poți rula *toate* comenzile Git. Majoritatea interfețelor grafice implementează, pentru simplitate, doar o parte din funcționalitatea Git.
Dacă știi să folosești versiunea din linia de comandă, probabil te descurci și cu versiunea grafică, pe când invers nu e neapărat adevărat.
În plus, deși alegerea clientului grafic ține de gustul fiecăruia, *toți* utilizatorii vor avea uneltele din linia de comandă instalate și disponibile.

Așa că ne vom aștepta să știi cum deschizi Terminal în macOS sau Command Prompt ori PowerShell în Windows.
Dacă nu știi despre ce vorbim aici, s-ar putea să fie nevoie să te oprești și să te documentezi rapid, ca să poți urmări restul exemplelor și explicațiilor din carte.

## 1.5 Instalarea Git {#15-installing-git}

Înainte să începi să folosești Git, trebuie să-l ai pe calculator.
Chiar dacă e deja instalat, probabil e o idee bună să-l actualizezi la ultima versiune.
Îl poți instala fie ca pachet sau printr-un alt program de instalare, fie poți descărca codul sursă și să-l compilezi singur.

> [!NOTE]
> Cartea aceasta a fost scrisă folosind Git versiunea 2.
> Pentru că Git se descurcă excelent la păstrarea compatibilității cu versiunile vechi, orice versiune recentă ar trebui să meargă foarte bine.
> Deși majoritatea comenzilor pe care le folosim ar trebui să meargă chiar și în versiuni străvechi de Git, unele s-ar putea să nu meargă sau să se poarte ușor diferit.

### Instalarea pe Linux {#installing-on-linux}

Dacă vrei să instalezi uneltele Git de bază pe Linux printr-un program de instalare binar, poți face asta de obicei prin managerul de pachete care vine cu distribuția ta.
Dacă folosești Fedora (sau o distribuție foarte apropiată, bazată pe RPM, precum RHEL sau CentOS), poți folosi `dnf`:

```console
$ sudo dnf install git-all
```

Dacă folosești o distribuție bazată pe Debian, precum Ubuntu, încearcă `apt`:

```console
$ sudo apt install git-all
```

Pentru mai multe variante, găsești pe site-ul Git instrucțiuni de instalare pentru mai multe distribuții Unix, la <https://git-scm.com/download/linux>.

### Instalarea pe macOS {#installing-on-macos}

Sunt mai multe moduri de a instala Git pe macOS.
Cel mai ușor e probabil să instalezi Xcode Command Line Tools.
Pe Mavericks (10.9) sau mai nou poți face asta pur și simplu încercând să rulezi `git` din Terminal pentru prima oară.

```console
$ git --version
```

Dacă nu-l ai deja instalat, îți va cere să-l instalezi.

Dacă vrei o versiune mai nouă, îl poți instala și printr-un program de instalare binar.
Un program de instalare Git pentru macOS este întreținut și poate fi descărcat de pe site-ul Git, la <https://git-scm.com/download/mac>.

![Programul de instalare Git pentru macOS](pictures/git-osx-installer.png "Figura 7. Programul de instalare Git pentru macOS")

### Instalarea pe Windows {#installing-on-windows}

Și pentru Windows există câteva moduri de a instala Git.
Versiunea cea mai oficială se poate descărca de pe site-ul Git.
Mergi pur și simplu la <https://git-scm.com/download/win> și descărcarea va porni automat.
Reține că acesta este un proiect numit Git for Windows, separat de Git însuși; pentru mai multe informații despre el, mergi la <https://gitforwindows.org>.

Pentru o instalare automată poți folosi [pachetul Chocolatey pentru Git](https://community.chocolatey.org/packages/git).
Reține că pachetul Chocolatey e întreținut de comunitate.

### Instalarea din sursă {#installing-from-source}

Unii oameni ar putea considera util să instaleze Git din sursă, pentru că așa primești cea mai nouă versiune.
Programele de instalare binare tind să rămână puțin în urmă, deși, cum Git s-a maturizat în ultimii ani, diferența a contat tot mai puțin.

Dacă vrei totuși să instalezi Git din sursă, trebuie să ai următoarele biblioteci de care depinde Git: autotools, curl, zlib, openssl, expat și libiconv.
De exemplu, dacă ești pe un sistem care are `dnf` (precum Fedora) sau `apt-get` (precum un sistem bazat pe Debian), poți folosi una dintre comenzile acestea ca să instalezi dependențele minime pentru compilarea și instalarea binarelor Git:

```console
$ sudo dnf install dh-autoreconf curl-devel expat-devel gettext-devel \
  openssl-devel perl-devel zlib-devel
$ sudo apt-get install dh-autoreconf libcurl4-gnutls-dev libexpat1-dev \
  gettext libz-dev libssl-dev
```

Ca să poți adăuga documentația în diverse formate (doc, html, info), ai nevoie și de aceste dependențe în plus:

```console
$ sudo dnf install asciidoc xmlto docbook2X
$ sudo apt-get install asciidoc xmlto docbook2x
```

> [!NOTE]
> Utilizatorii RHEL și ai derivatelor RHEL, precum CentOS și Scientific Linux, vor trebui să [activeze repository-ul EPEL](https://docs.fedoraproject.org/en-US/epel/#how_can_i_use_these_extra_packages) ca să descarce pachetul `docbook2X`.

Dacă folosești o distribuție bazată pe Debian (Debian/Ubuntu/derivate Ubuntu), ai nevoie și de pachetul `install-info`:

```console
$ sudo apt-get install install-info
```

Dacă folosești o distribuție bazată pe RPM (Fedora/RHEL/derivate RHEL), ai nevoie și de pachetul `getopt` (care e deja instalat pe o distribuție bazată pe Debian):

```console
$ sudo dnf install getopt
```

În plus, dacă folosești Fedora/RHEL/derivate RHEL, trebuie să faci asta:

```console
$ sudo ln -s /usr/bin/db2x_docbook2texi /usr/bin/docbook2x-texi
```

din cauza diferențelor dintre numele binarelor.

Când ai toate dependențele necesare, poți lua arhiva tarball a celei mai noi versiuni cu tag din mai multe locuri.
O poți lua de pe site-ul kernel.org, la <https://www.kernel.org/pub/software/scm/git>, sau de pe oglinda de pe site-ul GitHub, la <https://github.com/git/git/tags>.
De obicei e puțin mai clar care e ultima versiune pe pagina GitHub, dar pagina kernel.org are și semnăturile versiunilor, dacă vrei să verifici ce ai descărcat.

Apoi, compilează și instalează:

```console
$ tar -zxf git-2.8.0.tar.gz
$ cd git-2.8.0
$ make configure
$ ./configure --prefix=/usr
$ make all doc info
$ sudo make install install-doc install-html install-info
```

După ce ai terminat, poți lua Git și prin Git însuși, pentru actualizări:

```console
$ git clone https://git.kernel.org/pub/scm/git/git.git
```

## 1.6 Prima configurare a lui Git {#16-first-time-git-setup}

Acum că ai Git pe sistem, vei vrea să faci câteva lucruri ca să-ți personalizezi mediul Git.
Ar trebui să faci lucrurile astea o singură dată pe un calculator; ele rămân și după actualizări.
Le poți schimba oricând, rulând din nou comenzile.

Git vine cu o unealtă numită `git config`, care te lasă să citești și să setezi variabilele de configurare ce controlează toate aspectele felului în care Git arată și funcționează.
Aceste variabile pot fi stocate în trei locuri diferite:

1. Fișierul `[path]/etc/gitconfig`: conține valori aplicate fiecărui utilizator de pe sistem și tuturor repository-urilor lor.
   Dacă îi dai lui `git config` opțiunea `--system`, citește și scrie anume din acest fișier.
   Pentru că e un fișier de configurare al sistemului, ai avea nevoie de drepturi de administrator sau de superuser ca să-l schimbi.
2. Fișierul `~/.gitconfig` sau `~/.config/git/config`: valori care țin doar de tine, utilizatorul.
   Poți face Git să citească și să scrie anume în acest fișier dându-i opțiunea `--global`, iar asta afectează *toate* repository-urile cu care lucrezi pe sistem.
3. Fișierul `config` din folderul Git (adică `.git/config`) al repository-ului pe care îl folosești acum: specific acelui singur repository.
   Poți forța Git să citească și să scrie în acest fișier cu opțiunea `--local`, dar de fapt asta e varianta implicită.
   Fără surprize, trebuie să te afli undeva într-un repository Git ca opțiunea asta să meargă cum trebuie.

Fiecare nivel suprascrie valorile de la nivelul anterior, așa că valorile din `.git/config` bat valorile din `[path]/etc/gitconfig`.

Pe sistemele Windows, Git caută fișierul `.gitconfig` în folderul `$HOME` (`C:\Users\$USER` pentru majoritatea oamenilor).
Caută și `[path]/etc/gitconfig`, deși acesta e relativ la rădăcina MSys, care este locul în care decizi să instalezi Git pe sistemul tău Windows când rulezi programul de instalare.
Dacă folosești Git for Windows versiunea 2.x sau mai nouă, există și un fișier de configurare la nivel de sistem, la `C:\Documents and Settings\All Users\Application Data\Git\config` pe Windows XP și în `C:\ProgramData\Git\config` pe Windows Vista și mai nou.
Acest fișier de configurare poate fi schimbat doar cu `git config -f <file>`, ca administrator.

Poți vedea toate setările tale și de unde vin folosind:

```console
$ git config --list --show-origin
```

### Identitatea ta {#your-identity}

Primul lucru pe care ar trebui să-l faci după ce instalezi Git este să-ți setezi numele de utilizator și adresa de email.
Asta e important pentru că fiecare commit Git folosește aceste informații, iar ele sunt imprimate definitiv în commit-urile pe care începi să le creezi:

```console
$ git config --global user.name "John Doe"
$ git config --global user.email johndoe@example.com
```

Din nou, trebuie să faci asta o singură dată dacă dai opțiunea `--global`, pentru că atunci Git va folosi mereu acele informații pentru utilizatorul tău de pe acel sistem.
Dacă vrei să le suprascrii cu alt nume sau altă adresă de email pentru anumite proiecte, poți rula comanda fără opțiunea `--global` când ești în acel proiect.

Multe dintre uneltele grafice te ajută să faci asta când le pornești prima dată.

### Editorul tău {#your-editor}

Acum că identitatea ta e setată, poți configura editorul de text implicit, care va fi folosit când Git are nevoie să scrii un mesaj.
Dacă nu e configurat, Git folosește editorul implicit al sistemului tău.

Dacă vrei să folosești alt editor de text, precum Emacs, poți face așa:

```console
$ git config --global core.editor emacs
```

Pe un sistem Windows, dacă vrei să folosești alt editor de text, trebuie să dai calea completă către fișierul lui executabil.
Ea poate diferi în funcție de cum e împachetat editorul tău.

În cazul Notepad++, un editor popular pentru programare, probabil vei vrea să folosești versiunea pe 32 de biți, pentru că, la momentul scrierii, versiunea pe 64 de biți nu suportă toate plugin-urile.
Dacă ești pe un sistem Windows pe 32 de biți sau ai un editor pe 64 de biți pe un sistem pe 64 de biți, vei scrie ceva de genul:

```console
$ git config --global core.editor "'C:/Program Files/Notepad++/notepad++.exe' -multiInst -notabbar -nosession -noPlugin"
```

> [!NOTE]
> Vim, Emacs și Notepad++ sunt editoare de text populare, folosite des de programatori pe sisteme bazate pe Unix, precum Linux și macOS, sau pe un sistem Windows.
> Dacă folosești alt editor sau o versiune pe 32 de biți, găsești instrucțiuni specifice despre cum îți configurezi editorul preferat cu Git în [Comenzile git config core.editor](git-commands.md#git-config-coreeditor-commands).

> [!WARNING]
> S-ar putea să descoperi că, dacă nu-ți configurezi editorul așa, ajungi într-o stare foarte confuză când Git încearcă să-l pornească.
> Un exemplu pe un sistem Windows poate fi o operație Git încheiată prematur în timpul unei editări pornite de Git.

### Numele implicit al branch-ului {#your-default-branch-name}

Implicit, Git va crea un branch numit *master* când creezi un repository nou cu `git init`.
Începând cu Git versiunea 2.28, poți seta alt nume pentru branch-ul inițial.

Ca să setezi *main* drept nume implicit al branch-ului, fă așa:

```console
$ git config --global init.defaultBranch main
```

### Verificarea setărilor {#checking-your-settings}

Dacă vrei să-ți verifici setările de configurare, poți folosi comanda `git config --list` ca să listezi toate setările pe care Git le poate găsi în acel moment:

```console
$ git config --list
user.name=John Doe
user.email=johndoe@example.com
color.status=auto
color.branch=auto
color.interactive=auto
color.diff=auto
...
```

S-ar putea să vezi unele chei de mai multe ori, pentru că Git citește aceeași cheie din fișiere diferite (`[path]/etc/gitconfig` și `~/.gitconfig`, de exemplu).
În cazul ăsta, Git folosește ultima valoare pe care o vede pentru fiecare cheie.

Poți verifica și ce valoare crede Git că are o anumită cheie, scriind `git config <key>`:

```console
$ git config user.name
John Doe
```

> [!NOTE]
> Pentru că Git ar putea citi valoarea aceleiași variabile de configurare din mai multe fișiere, e posibil să ai o valoare neașteptată pentru una dintre ele și să nu știi de ce.
> În cazuri de genul ăsta, îl poți întreba pe Git care e *originea* acelei valori, iar el îți va spune ce fișier de configurare a avut ultimul cuvânt la setarea ei:
>
> ```console
> $ git config --show-origin rerere.autoUpdate
> file:/home/johndoe/.gitconfig	false
> ```

## 1.7 Cum primești ajutor {#17-getting-help}

Dacă vreodată ai nevoie de ajutor când folosești Git, există trei moduri echivalente de a deschide pagina completă de manual (manpage) pentru oricare dintre comenzile Git:

```console
$ git help <verb>
$ git <verb> --help
$ man git-<verb>
```

De exemplu, poți deschide pagina de manual pentru comanda `git config` rulând asta:

```console
$ git help config
```

Comenzile acestea sunt bune pentru că le poți accesa oriunde, chiar și offline.
Dacă paginile de manual și cartea asta nu-ți ajung și ai nevoie de ajutor de la oameni, poți încerca canalele `#git`, `#github` sau `#gitlab` de pe serverul IRC Libera Chat, pe care îl găsești la <https://libera.chat/>.
Canalele acestea sunt pline de obicei de sute de oameni care știu foarte multe despre Git și sunt adesea dispuși să ajute.

În plus, dacă nu ai nevoie de toată pagina de manual, ci doar de o reamintire rapidă a opțiunilor disponibile pentru o comandă Git, poți cere textul de „help”, mai concis, cu opțiunea `-h`, ca aici:

```console
$ git add -h
usage: git add [<options>] [--] <pathspec>...

    -n, --dry-run               dry run
    -v, --verbose               be verbose

    -i, --interactive           interactive picking
    -p, --patch                 select hunks interactively
    -e, --edit                  edit current diff and apply
    -f, --force                 allow adding otherwise ignored files
    -u, --update                update tracked files
    --renormalize               renormalize EOL of tracked files (implies -u)
    -N, --intent-to-add         record only the fact that the path will be added later
    -A, --all                   add changes from all tracked and untracked files
    --ignore-removal            ignore paths removed in the working tree (same as --no-all)
    --refresh                   don't add, only refresh the index
    --ignore-errors             just skip files which cannot be added because of errors
    --ignore-missing            check if - even missing - files are ignored in dry run
    --sparse                    allow updating entries outside of the sparse-checkout cone
    --chmod (+|-)x              override the executable bit of the listed files
    --pathspec-from-file <file> read pathspec from file
    --pathspec-file-nul         with --pathspec-from-file, pathspec elements are separated with NUL character
```

## 1.8 Rezumat {#18-summary}

Ar trebui să înțelegi acum, în linii mari, ce este Git și prin ce diferă de orice sistem centralizat de control al versiunilor pe care poate l-ai folosit înainte.
Ar trebui să ai acum și o versiune funcțională de Git pe sistemul tău, configurată cu identitatea ta.
E timpul să înveți câteva noțiuni de bază despre Git.
