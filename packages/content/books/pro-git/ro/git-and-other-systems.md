# Git și alte sisteme {#git-and-other-systems}

Lumea nu e perfectă.
De obicei, nu poți muta imediat pe Git fiecare proiect cu care ai de-a face.
Uneori ești blocat pe un proiect care folosește alt VCS și ți-ai dori să fie Git.
În prima parte a acestui capitol vom vedea cum poți folosi Git drept client atunci când proiectul la care lucrezi e găzduit în alt sistem.

La un moment dat, poate vei vrea să-ți muți pe Git proiectul existent.
A doua parte a acestui capitol arată cum îți migrezi proiectul în Git din câteva sisteme anume, plus o metodă care merge și atunci când nu există o unealtă de import gata făcută.

## 9.1 Git drept client {#91-git-as-a-client}

Git le oferă programatorilor o experiență atât de plăcută încât mulți au găsit cum să-l folosească pe propriul calculator, chiar dacă restul echipei folosește un VCS cu totul diferit.
Există o serie de astfel de adaptoare, numite „punți” (bridges).
Aici le vom acoperi pe cele de care ai cele mai mari șanse să dai în practică.

### Git și Subversion {#git-and-subversion}

O bună parte din proiectele open source și destule proiecte din companii folosesc Subversion ca să-și gestioneze codul sursă.
Există de mai bine de un deceniu și, în cea mai mare parte a acestui timp, a fost alegerea *de facto* de VCS pentru proiectele open source.
Seamănă mult, în multe privințe, cu CVS, care înainte de el a fost „marele șef” în lumea controlului sursei.

Una dintre marile calități ale lui Git e o punte în ambele sensuri către Subversion, numită `git svn`.
Unealta asta te lasă să folosești Git ca un client valid pentru un server Subversion, așa că poți folosi toate funcțiile locale ale lui Git și apoi să dai push pe un server Subversion ca și cum ai folosi Subversion local.
Asta înseamnă că poți lucra local cu branch-uri și merge-uri, poți folosi zona de staging, rebase și cherry-pick și așa mai departe, în timp ce colegii tăi continuă să lucreze în felul lor întunecat și străvechi.
E un mod bun de a strecura Git în mediul unei companii și de a-ți ajuta colegii programatori să devină mai eficienți, în timp ce tu faci lobby ca infrastructura să fie schimbată ca să suporte Git pe deplin.
Puntea către Subversion e „drogul de început” (gateway drug) către lumea DVCS.

#### `git svn` {#git-svn}

Comanda de bază din Git pentru toate comenzile de punte către Subversion e `git svn`.
Primește destul de multe subcomenzi, așa că le vom arăta pe cele mai des folosite, trecând prin câteva fluxuri de lucru simple.

E important de reținut că, atunci când folosești `git svn`, lucrezi cu Subversion, un sistem care funcționează foarte diferit de Git.
Deși **poți** lucra local cu branch-uri și merge-uri, în general e cel mai bine să-ți păstrezi istoricul cât mai liniar, făcând rebase la munca ta și evitând lucruri precum folosirea în același timp a unui repository remote Git.

Nu-ți rescrie istoricul ca apoi să încerci din nou să dai push și nu da push în paralel într-un repository Git ca să colaborezi în același timp cu alți programatori care folosesc Git.
Subversion poate avea doar un singur istoric liniar și e foarte ușor să-l încurci.
Dacă lucrezi într-o echipă în care unii folosesc SVN și alții Git, asigură-te că toată lumea folosește serverul SVN ca să colaboreze. Așa îți vei face viața mai ușoară.

#### Pregătirea {#setting-up}

Ca să arătăm cum funcționează, ai nevoie de un repository SVN obișnuit în care ai drept de scriere.
Dacă vrei să reproduci aceste exemple, va trebui să-ți faci o copie în care poți scrie a unui repository SVN de test.
Ca să faci asta ușor, poți folosi o unealtă numită `svnsync`, care vine cu Subversion.

Ca să urmărești pașii, mai întâi trebuie să creezi un nou repository Subversion local:

```console
$ mkdir /tmp/test-svn
$ svnadmin create /tmp/test-svn
```

Apoi, lasă toți utilizatorii să schimbe revprops. Cel mai simplu e să adaugi un script `pre-revprop-change` care iese mereu cu 0:

```console
$ cat /tmp/test-svn/hooks/pre-revprop-change
#!/bin/sh
exit 0;
$ chmod +x /tmp/test-svn/hooks/pre-revprop-change
```

Acum poți sincroniza proiectul pe calculatorul tău local apelând `svnsync init` cu repository-ul destinație și cel sursă.

```console
$ svnsync init file:///tmp/test-svn \
  http://your-svn-server.example.org/svn/
```

Asta setează proprietățile necesare ca să rulezi sincronizarea.
Apoi poți clona codul rulând:

```console
$ svnsync sync file:///tmp/test-svn
Committed revision 1.
Copied properties for revision 1.
Transmitting file data .............................[...]
Committed revision 2.
Copied properties for revision 2.
[…]
```

Deși operația asta poate dura doar câteva minute, dacă încerci să copiezi repository-ul original într-un alt repository remote în loc de unul local, procesul va dura aproape o oră, chiar dacă sunt mai puțin de 100 de commit-uri.
Subversion trebuie să cloneze câte o revizie pe rând și apoi s-o trimită înapoi într-un alt repository. E ridicol de ineficient, dar e singurul mod simplu de a face asta.

#### Primii pași {#getting-started}

Acum că ai un repository Subversion în care ai drept de scriere, poți trece printr-un flux de lucru obișnuit.
Vei începe cu comanda `git svn clone`, care importă un întreg repository Subversion într-un repository Git local.
Ține minte că, dacă imporți dintr-un repository Subversion găzduit pe bune, trebuie să înlocuiești aici `file:///tmp/test-svn` cu URL-ul repository-ului tău Subversion:

```console
$ git svn clone file:///tmp/test-svn -T trunk -b branches -t tags
Initialized empty Git repository in /private/tmp/progit/test-svn/.git/
r1 = dcbfb5891860124cc2e8cc616cded42624897125 (refs/remotes/origin/trunk)
    A	m4/acx_pthread.m4
    A	m4/stl_hash.m4
    A	java/src/test/java/com/google/protobuf/UnknownFieldSetTest.java
    A	java/src/test/java/com/google/protobuf/WireFormatTest.java
…
r75 = 556a3e1e7ad1fde0a32823fc7e4d046bcfd86dae (refs/remotes/origin/trunk)
Found possible branch point: file:///tmp/test-svn/trunk => file:///tmp/test-svn/branches/my-calc-branch, 75
Found branch parent: (refs/remotes/origin/my-calc-branch) 556a3e1e7ad1fde0a32823fc7e4d046bcfd86dae
Following parent with do_switch
Successfully followed parent
r76 = 0fb585761df569eaecd8146c71e58d70147460a2 (refs/remotes/origin/my-calc-branch)
Checked out HEAD:
  file:///tmp/test-svn/trunk r75
```

Asta rulează echivalentul a două comenzi (`git svn init` urmată de `git svn fetch`) pe URL-ul pe care îl dai.
Poate dura ceva vreme.
De exemplu, chiar dacă proiectul de test are doar vreo 75 de commit-uri și codul nu e chiar așa de mare, Git tot trebuie să facă checkout la fiecare versiune, pe rând, și să-i facă commit separat.
Pentru un proiect cu sute sau mii de commit-uri, asta poate dura, la propriu, ore sau chiar zile.

Partea `-T trunk -b branches -t tags` îi spune lui Git că acest repository Subversion respectă convențiile de bază pentru branch-uri și tag-uri.
Dacă trunk-ul, branch-urile sau tag-urile tale au alte nume, poți schimba aceste opțiuni.
Fiindcă situația asta e foarte des întâlnită, poți înlocui toată partea asta cu `-s`, care înseamnă structura standard (standard layout) și le implică pe toate.
Comanda următoare e echivalentă:

```console
$ git svn clone file:///tmp/test-svn -s
```

În acest punct ar trebui să ai un repository Git valid, care ți-a importat branch-urile și tag-urile:

```console
$ git branch -a
* master
  remotes/origin/my-calc-branch
  remotes/origin/tags/2.0.2
  remotes/origin/tags/release-2.0.1
  remotes/origin/tags/release-2.0.2
  remotes/origin/tags/release-2.0.2rc1
  remotes/origin/trunk
```

Observă cum gestionează unealta asta tag-urile Subversion: ca ref-uri remote.
Hai să ne uităm mai atent cu comanda plumbing `show-ref` din Git:

```console
$ git show-ref
556a3e1e7ad1fde0a32823fc7e4d046bcfd86dae refs/heads/master
0fb585761df569eaecd8146c71e58d70147460a2 refs/remotes/origin/my-calc-branch
bfd2d79303166789fc73af4046651a4b35c12f0b refs/remotes/origin/tags/2.0.2
285c2b2e36e467dd4d91c8e3c0c0e1750b3fe8ca refs/remotes/origin/tags/release-2.0.1
cbda99cb45d9abcb9793db1d4f70ae562a969f1e refs/remotes/origin/tags/release-2.0.2
a9f074aa89e826d6f9d30808ce5ae3ffe711feda refs/remotes/origin/tags/release-2.0.2rc1
556a3e1e7ad1fde0a32823fc7e4d046bcfd86dae refs/remotes/origin/trunk
```

Git nu face asta când clonează de pe un server Git; iată cum arată un repository cu tag-uri imediat după o clonare:

```console
$ git show-ref
c3dcbe8488c6240392e8a5d7553bbffcb0f94ef0 refs/remotes/origin/master
32ef1d1c7cc8c603ab78416262cc421b80a8c2df refs/remotes/origin/branch-1
75f703a3580a9b81ead89fe1138e6da858c5ba18 refs/remotes/origin/branch-2
23f8588dde934e8f33c263c6d8359b2ae095f863 refs/tags/v0.1.0
7064938bd5e7ef47bfd79a685a62c1e2649e2ce7 refs/tags/v0.2.0
6dcb09b5b57875f334f61aebed695e2e4193db5e refs/tags/v1.0.0
```

Git aduce tag-urile direct în `refs/tags`, în loc să le trateze ca pe niște branch-uri remote.

#### Cum trimiți commit-urile înapoi în Subversion {#committing-back-to-subversion}

Acum că ai un folder de lucru, poți lucra la proiect și îți poți trimite commit-urile înapoi upstream, folosind practic Git ca client SVN.
Dacă modifici unul dintre fișiere și îi faci commit, ai un commit care există local în Git, dar nu există pe serverul Subversion:

```console
$ git commit -am 'Adding git-svn instructions to the README'
[master 4af61fd] Adding git-svn instructions to the README
 1 file changed, 5 insertions(+)
```

Apoi trebuie să dai push schimbării tale upstream.
Observă cum se schimbă felul în care lucrezi cu Subversion: poți face mai multe commit-uri offline și apoi să le trimiți pe toate deodată pe serverul Subversion.
Ca să dai push pe un server Subversion, rulezi comanda `git svn dcommit`:

```console
$ git svn dcommit
Committing to file:///tmp/test-svn/trunk ...
    M	README.txt
Committed r77
    M	README.txt
r77 = 95e0222ba6399739834380eb10afcd73e0670bc5 (refs/remotes/origin/trunk)
No changes between 4af61fd05045e07598c553167e0f31c84fd6ffe1 and refs/remotes/origin/trunk
Resetting to the latest refs/remotes/origin/trunk
```

Comanda ia toate commit-urile pe care le-ai făcut peste codul de pe serverul Subversion, face câte un commit Subversion pentru fiecare și apoi îți rescrie commit-ul Git local ca să includă un identificator unic.
Asta contează, pentru că înseamnă că se schimbă toate sumele de control SHA-1 ale commit-urilor tale.
În parte din acest motiv, nu e o idee bună să lucrezi în același timp cu versiuni remote ale proiectelor tale bazate pe Git și cu un server Subversion.
Dacă te uiți la ultimul commit, poți vedea noul `git-svn-id` care a fost adăugat:

```console
$ git log -1
commit 95e0222ba6399739834380eb10afcd73e0670bc5
Author: ben <ben@0b684db3-b064-4277-89d1-21af03df0a68>
Date:   Thu Jul 24 03:08:36 2014 +0000

    Adding git-svn instructions to the README

    git-svn-id: file:///tmp/test-svn/trunk@77 0b684db3-b064-4277-89d1-21af03df0a68
```

Observă că suma de control SHA-1, care la început, când ai făcut commit, începea cu `4af61fd`, acum începe cu `95e0222`.
Dacă vrei să dai push și pe un server Git, și pe un server Subversion, trebuie să dai push (`dcommit`) mai întâi pe serverul Subversion, pentru că acțiunea asta îți schimbă datele commit-ului.

#### Cum aduci schimbările noi {#pulling-in-new-changes}

Dacă lucrezi cu alți programatori, la un moment dat unul dintre voi va da push, iar celălalt va încerca apoi să dea push unei schimbări care intră în conflict.
Schimbarea aceea va fi respinsă până când faci merge la munca lor.
În `git svn` arată așa:

```console
$ git svn dcommit
Committing to file:///tmp/test-svn/trunk ...

ERROR from SVN:
Transaction is out of date: File '/trunk/README.txt' is out of date
W: d5837c4b461b7c0e018b49d12398769d2bfc240a and refs/remotes/origin/trunk differ, using rebase:
:100644 100644 f414c433af0fd6734428cf9d2a9fd8ba00ada145 c80b6127dd04f5fcda218730ddf3a2da4eb39138 M	README.txt
Current branch master is up to date.
ERROR: Not all changes have been committed into SVN, however the committed
ones (if any) seem to be successfully integrated into the working tree.
Please see the above messages for details.
```

Ca să rezolvi situația, poți rula `git svn rebase`, care aduce de pe server toate schimbările pe care nu le ai încă și face rebase la munca ta peste ce e pe server:

```console
$ git svn rebase
Committing to file:///tmp/test-svn/trunk ...

ERROR from SVN:
Transaction is out of date: File '/trunk/README.txt' is out of date
W: eaa029d99f87c5c822c5c29039d19111ff32ef46 and refs/remotes/origin/trunk differ, using rebase:
:100644 100644 65536c6e30d263495c17d781962cfff12422693a b34372b25ccf4945fe5658fa381b075045e7702a M	README.txt
First, rewinding head to replay your work on top of it...
Applying: update foo
Using index info to reconstruct a base tree...
M	README.txt
Falling back to patching base and 3-way merge...
Auto-merging README.txt
ERROR: Not all changes have been committed into SVN, however the committed
ones (if any) seem to be successfully integrated into the working tree.
Please see the above messages for details.
```

Acum toată munca ta e peste ce e pe serverul Subversion, așa că poți face `dcommit` cu succes:

```console
$ git svn dcommit
Committing to file:///tmp/test-svn/trunk ...
    M	README.txt
Committed r85
    M	README.txt
r85 = 9c29704cc0bbbed7bd58160cfb66cb9191835cd8 (refs/remotes/origin/trunk)
No changes between 5762f56732a958d6cfda681b661d2a239cc53ef5 and refs/remotes/origin/trunk
Resetting to the latest refs/remotes/origin/trunk
```

Reține că, spre deosebire de Git, care te obligă să faci merge la munca din upstream pe care încă n-o ai local înainte să poți da push, `git svn` te pune să faci asta doar dacă schimbările intră în conflict (cam cum funcționează Subversion).
Dacă altcineva dă push unei schimbări într-un fișier și apoi tu dai push unei schimbări în alt fișier, `dcommit`-ul tău va merge fără probleme:

```console
$ git svn dcommit
Committing to file:///tmp/test-svn/trunk ...
    M	configure.ac
Committed r87
    M	autogen.sh
r86 = d8450bab8a77228a644b7dc0e95977ffc61adff7 (refs/remotes/origin/trunk)
    M	configure.ac
r87 = f3653ea40cb4e26b6281cec102e35dcba1fe17c4 (refs/remotes/origin/trunk)
W: a0253d06732169107aa020390d9fefd2b1d92806 and refs/remotes/origin/trunk differ, using rebase:
:100755 100755 efa5a59965fbbb5b2b0a12890f1b351bb5493c18 e757b59a9439312d80d5d43bb65d4a7d0389ed6d M	autogen.sh
First, rewinding head to replay your work on top of it...
```

E important să ții minte asta, pentru că rezultatul e o stare a proiectului care nu exista pe niciunul dintre calculatoarele voastre când ați dat push.
Dacă schimbările sunt incompatibile, dar nu intră în conflict, poți avea probleme greu de diagnosticat.
Aici e diferit față de un server Git. În Git poți testa complet starea pe sistemul tău înainte s-o publici, pe când în SVN nu poți fi niciodată sigur că stările de imediat dinainte și de imediat după commit sunt identice.

Ar trebui să rulezi comanda asta și ca să aduci schimbările de pe serverul Subversion, chiar dacă nu ești încă gata să faci tu commit.
Poți rula `git svn fetch` ca să iei datele noi, dar `git svn rebase` face fetch și apoi îți actualizează commit-urile locale.

```console
$ git svn rebase
    M	autogen.sh
r88 = c9c5f83c64bd755368784b444bc7a0216cc1e17b (refs/remotes/origin/trunk)
First, rewinding head to replay your work on top of it...
Fast-forwarded master to refs/remotes/origin/trunk.
```

Dacă rulezi `git svn rebase` din când în când, te asiguri că ai mereu codul la zi.
Trebuie totuși să fii sigur că folderul de lucru e curat când rulezi comanda.
Dacă ai schimbări locale, trebuie fie să-ți pui munca în stash, fie să-i faci temporar commit înainte să rulezi `git svn rebase`. Altfel, comanda se va opri dacă vede că rebase-ul ar duce la un conflict de merge.

#### Probleme cu branch-urile Git {#git-branching-issues}

Când te-ai obișnuit cu un flux de lucru Git, probabil vei crea branch-uri tematice, vei lucra pe ele și apoi le vei face merge.
Dacă dai push pe un server Subversion prin `git svn`, poate vrei să faci de fiecare dată rebase la munca ta pe un singur branch, în loc să faci merge între branch-uri.
Motivul pentru care e de preferat rebase-ul e că Subversion are un istoric liniar și nu se descurcă cu merge-urile cum se descurcă Git, așa că `git svn` urmează doar primul părinte când transformă snapshot-urile în commit-uri Subversion.

Să zicem că istoricul tău arată așa: ai creat un branch `experiment`, ai făcut două commit-uri și apoi le-ai făcut merge înapoi în `master`.
Când rulezi `dcommit`, vezi un output ca acesta:

```console
$ git svn dcommit
Committing to file:///tmp/test-svn/trunk ...
    M	CHANGES.txt
Committed r89
    M	CHANGES.txt
r89 = 89d492c884ea7c834353563d5d913c6adf933981 (refs/remotes/origin/trunk)
    M	COPYING.txt
    M	INSTALL.txt
Committed r90
    M	INSTALL.txt
    M	COPYING.txt
r90 = cb522197870e61467473391799148f6721bcf9a0 (refs/remotes/origin/trunk)
No changes between 71af502c214ba13123992338569f4669877f55fd and refs/remotes/origin/trunk
Resetting to the latest refs/remotes/origin/trunk
```

`dcommit` pe un branch cu istoric de merge merge bine, doar că, dacă te uiți în istoricul proiectului tău Git, vezi că n-a rescris niciunul dintre commit-urile pe care le-ai făcut pe branch-ul `experiment`. În schimb, toate acele schimbări apar în versiunea SVN a unui singur commit de merge.

Când altcineva clonează munca asta, tot ce vede e commit-ul de merge cu toată munca comprimată în el, ca și cum ai fi rulat `git merge --squash`; nu vede datele de commit despre de unde a venit sau când i s-a făcut commit.

#### Branch-urile în Subversion {#subversion-branching}

Branch-urile din Subversion nu sunt același lucru cu branch-urile din Git; dacă poți evita să le folosești mult, probabil e cel mai bine.
Totuși, poți crea branch-uri în Subversion și le poți face commit folosind `git svn`.

#### Cum creezi un branch SVN nou {#creating-a-new-svn-branch}

Ca să creezi un branch nou în Subversion, rulezi `git svn branch [new-branch]`:

```console
$ git svn branch opera
Copying file:///tmp/test-svn/trunk at r90 to file:///tmp/test-svn/branches/opera...
Found possible branch point: file:///tmp/test-svn/trunk => file:///tmp/test-svn/branches/opera, 90
Found branch parent: (refs/remotes/origin/opera) cb522197870e61467473391799148f6721bcf9a0
Following parent with do_switch
Successfully followed parent
r91 = f1b64a3855d3c8dd84ee0ef10fa89d27f1584302 (refs/remotes/origin/opera)
```

Asta face echivalentul comenzii `svn copy trunk branches/opera` din Subversion și lucrează pe serverul Subversion.
E important de reținut că nu te mută pe branch-ul acela; dacă faci commit acum, commit-ul va ajunge în `trunk` pe server, nu în `opera`.

#### Cum schimbi branch-ul activ {#switching-active-branches}

Git își dă seama în ce branch ajung dcommit-urile tale căutând în istoric vârful oricăruia dintre branch-urile tale Subversion. Ar trebui să ai doar unul și ar trebui să fie ultimul cu un `git-svn-id` din istoricul branch-ului tău curent.

Dacă vrei să lucrezi pe mai multe branch-uri în același timp, poți pregăti branch-uri locale care să facă `dcommit` în anumite branch-uri Subversion pornindu-le de la commit-ul Subversion importat pentru branch-ul respectiv.
Dacă vrei un branch `opera` pe care să poți lucra separat, poți rula:

```console
$ git branch opera remotes/origin/opera
```

Acum, dacă vrei să faci merge la branch-ul `opera` în `trunk` (branch-ul tău `master`), o poți face cu un `git merge` obișnuit.
Dar trebuie să dai un mesaj de commit descriptiv (cu `-m`), altfel merge-ul va spune „Merge branch opera” în loc de ceva util.

Ține minte că, deși folosești `git merge` pentru operația asta și merge-ul va fi probabil mult mai ușor decât ar fi în Subversion (pentru că Git îți găsește automat baza de merge potrivită), acesta nu e un commit de merge Git obișnuit.
Trebuie să trimiți datele înapoi pe un server Subversion care nu poate ține un commit cu mai mult de un părinte; așa că, după ce dai push, va arăta ca un singur commit în care e comprimată toată munca altui branch.
După ce faci merge la un branch în altul, nu te mai poți întoarce ușor să continui lucrul pe branch-ul acela, cum poți de obicei în Git.
Comanda `dcommit` pe care o rulezi șterge orice informație care spune ce branch a intrat în merge, așa că următoarele calcule ale bazei de merge vor fi greșite. `dcommit` face ca rezultatul lui `git merge` să arate ca și cum ai fi rulat `git merge --squash`.
Din păcate, nu există o cale bună de a evita situația asta. Subversion nu poate stoca informația asta, așa că vei fi mereu împiedicat de limitele lui cât timp îl folosești ca server.
Ca să eviți problemele, ar trebui să ștergi branch-ul local (aici, `opera`) după ce îi faci merge în trunk.

#### Comenzi Subversion {#subversion-commands}

Setul de unelte `git svn` oferă o serie de comenzi care ușurează trecerea la Git, dându-ți funcții asemănătoare cu cele pe care le aveai în Subversion.
Iată câteva comenzi care îți dau ce îți dădea Subversion.

##### Istoric în stil SVN {#svn-style-history}

Dacă ești obișnuit cu Subversion și vrei să-ți vezi istoricul în stilul output-ului SVN, poți rula `git svn log` ca să vezi istoricul commit-urilor în formatul SVN:

```console
$ git svn log
------------------------------------------------------------------------
r87 | schacon | 2014-05-02 16:07:37 -0700 (Sat, 02 May 2014) | 2 lines

autogen change

------------------------------------------------------------------------
r86 | schacon | 2014-05-02 16:00:21 -0700 (Sat, 02 May 2014) | 2 lines

Merge branch 'experiment'

------------------------------------------------------------------------
r85 | schacon | 2014-05-02 16:00:09 -0700 (Sat, 02 May 2014) | 2 lines

updated the changelog
```

Trebuie să știi două lucruri importante despre `git svn log`.
Primul: funcționează offline, spre deosebire de adevărata comandă `svn log`, care cere datele de la serverul Subversion.
Al doilea: îți arată doar commit-urile care au ajuns deja pe serverul Subversion.
Commit-urile Git locale cărora nu le-ai făcut dcommit nu apar; nici commit-urile pe care alții le-au făcut între timp pe serverul Subversion.
E mai degrabă ultima stare cunoscută a commit-urilor de pe serverul Subversion.

##### Adnotare SVN {#svn-annotation}

Așa cum comanda `git svn log` simulează offline comanda `svn log`, poți obține echivalentul lui `svn annotate` rulând `git svn blame [FILE]`.
Output-ul arată așa:

```console
$ git svn blame README.txt
 2   temporal Protocol Buffers - Google's data interchange format
 2   temporal Copyright 2008 Google Inc.
 2   temporal http://code.google.com/apis/protocolbuffers/
 2   temporal
22   temporal C++ Installation - Unix
22   temporal =======================
 2   temporal
79    schacon Committing in git-svn.
78    schacon
 2   temporal To build and install the C++ Protocol Buffer runtime and the Protocol
 2   temporal Buffer compiler (protoc) execute the following:
 2   temporal
```

Din nou, nu arată commit-urile pe care le-ai făcut local în Git sau pe cele care au ajuns între timp în Subversion.

##### Informații despre serverul SVN {#svn-server-information}

Poți obține și același fel de informații pe care ți le dă `svn info` rulând `git svn info`:

```console
$ git svn info
Path: .
URL: https://schacon-test.googlecode.com/svn/trunk
Repository Root: https://schacon-test.googlecode.com/svn
Repository UUID: 4c93b258-373f-11de-be05-5f7a86268029
Revision: 87
Node Kind: directory
Schedule: normal
Last Changed Author: schacon
Last Changed Rev: 87
Last Changed Date: 2009-05-02 16:07:37 -0700 (Sat, 02 May 2009)
```

Aici e la fel ca la `blame` și `log`: rulează offline și e la zi doar până la ultima dată când ai comunicat cu serverul Subversion.

##### Cum ignori ce ignoră Subversion {#ignoring-what-subversion-ignores}

Dacă clonezi un repository Subversion care are setate pe undeva proprietăți `svn:ignore`, probabil vei vrea să pregătești fișiere `.gitignore` corespunzătoare, ca să nu faci din greșeală commit unor fișiere pe care n-ar trebui.
`git svn` are două comenzi care te ajută cu asta.
Prima e `git svn create-ignore`, care îți creează automat fișierele `.gitignore` corespunzătoare, ca următorul tău commit să le poată include.

A doua comandă e `git svn show-ignore`, care afișează la stdout liniile pe care trebuie să le pui într-un fișier `.gitignore`, ca să poți redirecționa output-ul în fișierul de excluderi al proiectului:

```console
$ git svn show-ignore > .git/info/exclude
```

Așa nu umpli proiectul de fișiere `.gitignore`.
E o variantă bună dacă ești singurul utilizator de Git dintr-o echipă care lucrează cu Subversion și colegii tăi nu vor fișiere `.gitignore` în proiect.

#### Rezumat Git-Svn {#git-svn-summary}

Uneltele `git svn` sunt utile dacă ești blocat cu un server Subversion sau dacă lucrezi într-un mediu de dezvoltare care, dintr-un motiv sau altul, are nevoie de un server Subversion.
Ar trebui totuși să-l consideri un Git ciuntit, altfel vei da de probleme de „traducere” care te pot încurca pe tine și pe colegii tăi.
Ca să nu intri în bucluc, încearcă să urmezi aceste reguli:

- Păstrează un istoric Git liniar, fără commit-uri de merge făcute cu `git merge`.
  Orice muncă pe care o faci în afara branch-ului principal adu-o înapoi peste el cu rebase; nu-i face merge.
- Nu pregăti un server Git separat pe care să colaborezi.
  Poți avea unul ca să grăbești clonarea pentru programatorii noi, dar nu da push pe el la nimic care nu are o intrare `git-svn-id`.
  Poate vrei chiar să adaugi un hook `pre-receive` care verifică în fiecare mesaj de commit dacă există un `git-svn-id` și respinge push-urile care conțin commit-uri fără el.

Dacă urmezi aceste reguli, lucrul cu un server Subversion poate fi mai suportabil.
Totuși, dacă poți trece pe un server Git adevărat, echipa ta are mult mai mult de câștigat.

### Git și Mercurial {#git-and-mercurial}

Universul DVCS e mai mare decât doar Git.
De fapt, există multe alte sisteme în acest spațiu, fiecare cu propria viziune despre cum se face corect controlul distribuit al versiunilor.
În afară de Git, cel mai popular e Mercurial, iar cele două seamănă foarte mult în multe privințe.

Vestea bună, dacă preferi cum se comportă Git pe partea de client, dar lucrezi la un proiect al cărui cod sursă e gestionat cu Mercurial, e că există un mod de a folosi Git drept client pentru un repository găzduit în Mercurial.
Cum Git vorbește cu repository-urile de pe server prin remote-uri, nu e nicio surpriză că această punte e implementată ca un remote helper (ajutor pentru remote-uri).
Proiectul se numește git-remote-hg și îl găsești la <https://github.com/felipec/git-remote-hg>.

#### git-remote-hg {#git-remote-hg}

Mai întâi, trebuie să instalezi git-remote-hg.
Practic, asta înseamnă să-i pui fișierul undeva în path, cam așa:

```console
$ curl -o ~/bin/git-remote-hg \
  https://raw.githubusercontent.com/felipec/git-remote-hg/master/git-remote-hg
$ chmod +x ~/bin/git-remote-hg
```

…presupunând că `~/bin` e în `$PATH`-ul tău.
Git-remote-hg mai are o dependență: biblioteca `mercurial` pentru Python.
Dacă ai Python instalat, e atât de simplu:

```console
$ pip install mercurial
```

Dacă nu ai Python instalat, intră pe <https://www.python.org/> și ia-l mai întâi.

Ultimul lucru de care ai nevoie e clientul Mercurial.
Intră pe <https://www.mercurial-scm.org/> și instalează-l, dacă nu l-ai instalat deja.

Acum ești gata de treabă.
Tot ce-ți trebuie e un repository Mercurial în care poți da push.
Din fericire, orice repository Mercurial poate face asta, așa că vom folosi repository-ul „hello world” pe care îl folosește toată lumea ca să învețe Mercurial:

```console
$ hg clone http://selenic.com/repo/hello /tmp/hello
```

#### Primii pași {#getting-started-1}

Acum că avem un repository potrivit „pe partea de server”, putem trece printr-un flux de lucru obișnuit.
Vei vedea că cele două sisteme seamănă destul de mult încât nu apar prea multe frecări.

Ca întotdeauna în Git, mai întâi clonăm:

```console
$ git clone hg::/tmp/hello /tmp/hello-git
$ cd /tmp/hello-git
$ git log --oneline --graph --decorate
* ac7955c (HEAD, origin/master, origin/branches/default, origin/HEAD, refs/hg/origin/branches/default, refs/hg/origin/bookmarks/master, master) Create a makefile
* 65bb417 Create a standard 'hello, world' program
```

Vei observa că lucrul cu un repository Mercurial folosește comanda standard `git clone`.
Asta pentru că git-remote-hg lucrează la un nivel destul de jos, cu un mecanism asemănător celui prin care e implementat protocolul HTTP/S din Git (remote helpers).
Cum atât Git, cât și Mercurial sunt gândite ca fiecare client să aibă o copie completă a istoricului repository-ului, comanda asta face o clonă completă, cu tot istoricul proiectului, și o face destul de repede.

Comanda `log` arată două commit-uri, iar spre cel mai recent arată o grămadă întreagă de ref-uri.
Se pare că unele dintre ele nici nu există de fapt.
Hai să ne uităm ce e de fapt în folderul `.git`:

```console
$ tree .git/refs
.git/refs
├── heads
│   └── master
├── hg
│   └── origin
│       ├── bookmarks
│       │   └── master
│       └── branches
│           └── default
├── notes
│   └── hg
├── remotes
│   └── origin
│       └── HEAD
└── tags

9 directories, 5 files
```

Git-remote-hg încearcă să facă lucrurile să arate mai „în stil Git”, dar pe dedesubt gestionează corespondența conceptuală dintre două sisteme puțin diferite.
Folderul `refs/hg` e locul unde sunt stocate de fapt ref-urile remote.
De exemplu, `refs/hg/origin/branches/default` e un fișier de ref Git care conține SHA-1-ul ce începe cu „ac7955c”, adică commit-ul spre care arată `master`.
Deci folderul `refs/hg` e un fel de `refs/remotes/origin` fals, dar care mai face în plus deosebirea dintre bookmark-uri și branch-uri.

Fișierul `notes/hg` e punctul de plecare pentru felul în care git-remote-hg leagă hash-urile commit-urilor Git de ID-urile changeset-urilor Mercurial.
Hai să explorăm puțin:

```console
$ cat notes/hg
d4c10386...

$ git cat-file -p d4c10386...
tree 1781c96...
author remote-hg <> 1408066400 -0800
committer remote-hg <> 1408066400 -0800

Notes for master

$ git ls-tree 1781c96...
100644 blob ac9117f...	65bb417...
100644 blob 485e178...	ac7955c...

$ git cat-file -p ac9117f
0a04b987be5ae354b710cefeba0e2d9de7ad41a9
```

Deci `refs/notes/hg` arată spre un tree, care în baza de date de obiecte Git e o listă de alte obiecte cu nume.
`git ls-tree` afișează modul, tipul, hash-ul obiectului și numele fișierului pentru elementele dintr-un tree.
Când săpăm până la unul dintre elementele tree-ului, găsim în el un blob numit „ac9117f” (hash-ul SHA-1 al commit-ului spre care arată `master`), cu conținutul „0a04b98” (care e ID-ul changeset-ului Mercurial din vârful branch-ului `default`).

Vestea bună e că, în mare parte, nu trebuie să ne batem capul cu toate astea.
Fluxul de lucru obișnuit nu va fi foarte diferit de lucrul cu un remote Git.

Mai e un lucru de care ar trebui să ne ocupăm înainte să continuăm: fișierele ignorate.
Mercurial și Git folosesc un mecanism foarte asemănător pentru asta, dar probabil nu vrei să faci commit unui fișier `.gitignore` într-un repository Mercurial.
Din fericire, Git are un mod de a ignora fișiere care e local pentru un repository de pe disc, iar formatul Mercurial e compatibil cu Git, așa că trebuie doar să-l copiezi:

```console
$ cp .hgignore .git/info/exclude
```

Fișierul `.git/info/exclude` se comportă exact ca un `.gitignore`, dar nu e inclus în commit-uri.

#### Fluxul de lucru {#workflow}

Să presupunem că am lucrat ceva și am făcut niște commit-uri pe branch-ul `master` și că ești gata să le dai push în repository-ul remote.
Iată cum arată acum repository-ul nostru:

```console
$ git log --oneline --graph --decorate
* ba04a2a (HEAD, master) Update makefile
* d25d16f Goodbye
* ac7955c (origin/master, origin/branches/default, origin/HEAD, refs/hg/origin/branches/default, refs/hg/origin/bookmarks/master) Create a makefile
* 65bb417 Create a standard 'hello, world' program
```

Branch-ul nostru `master` e cu două commit-uri înaintea lui `origin/master`, dar cele două commit-uri există doar pe calculatorul nostru local.
Hai să vedem dacă altcineva a făcut între timp ceva important:

```console
$ git fetch
From hg::/tmp/hello
   ac7955c..df85e87  master     -> origin/master
   ac7955c..df85e87  branches/default -> origin/branches/default
$ git log --oneline --graph --decorate --all
* 7b07969 (refs/notes/hg) Notes for default
* d4c1038 Notes for master
* df85e87 (origin/master, origin/branches/default, origin/HEAD, refs/hg/origin/branches/default, refs/hg/origin/bookmarks/master) Add some documentation
| * ba04a2a (HEAD, master) Update makefile
| * d25d16f Goodbye
|/
* ac7955c Create a makefile
* 65bb417 Create a standard 'hello, world' program
```

Fiindcă am folosit flag-ul `--all`, vedem ref-urile „notes” pe care git-remote-hg le folosește intern, dar le putem ignora.
Restul e cum ne așteptam: `origin/master` a avansat cu un commit, iar istoricul nostru s-a despărțit acum de al lui.
Spre deosebire de celelalte sisteme cu care lucrăm în capitolul ăsta, Mercurial știe să se descurce cu merge-urile, așa că nu vom face nimic sofisticat.

```console
$ git merge origin/master
Auto-merging hello.c
Merge made by the 'recursive' strategy.
 hello.c | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
$ git log --oneline --graph --decorate
*   0c64627 (HEAD, master) Merge remote-tracking branch 'origin/master'
|\
| * df85e87 (origin/master, origin/branches/default, origin/HEAD, refs/hg/origin/branches/default, refs/hg/origin/bookmarks/master) Add some documentation
* | ba04a2a Update makefile
* | d25d16f Goodbye
|/
* ac7955c Create a makefile
* 65bb417 Create a standard 'hello, world' program
```

Perfect.
Rulăm testele și trec toate, deci suntem gata să ne împărțim munca cu restul echipei:

```console
$ git push
To hg::/tmp/hello
   df85e87..0c64627  master -> master
```

Asta e tot!
Dacă te uiți în repository-ul Mercurial, vei vedea că s-a întâmplat ce ne așteptam:

```console
$ hg log -G --style compact
o    5[tip]:4,2   dc8fa4f932b8   2014-08-14 19:33 -0700   ben
|\     Merge remote-tracking branch 'origin/master'
| |
| o  4   64f27bcefc35   2014-08-14 19:27 -0700   ben
| |    Update makefile
| |
| o  3:1   4256fc29598f   2014-08-14 19:27 -0700   ben
| |    Goodbye
| |
@ |  2   7db0b4848b3c   2014-08-14 19:30 -0700   ben
|/     Add some documentation
|
o  1   82e55d328c8c   2005-08-26 01:21 -0700   mpm
|    Create a makefile
|
o  0   0a04b987be5a   2005-08-26 01:20 -0700   mpm
     Create a standard 'hello, world' program
```

Changeset-ul cu numărul *2* a fost făcut de Mercurial, iar changeset-urile cu numerele *3* și *4* au fost făcute de git-remote-hg, prin push-ul unor commit-uri făcute cu Git.

#### Branch-uri și bookmark-uri {#branches-and-bookmarks}

Git are un singur fel de branch: o referință care se mută când se fac commit-uri.
În Mercurial, acest fel de referință se numește „bookmark” (semn de carte) și se comportă cam la fel ca un branch Git.

Conceptul de „branch” din Mercurial e mai greu.
Branch-ul pe care e făcut un changeset e înregistrat *odată cu changeset-ul*, ceea ce înseamnă că va rămâne mereu în istoricul repository-ului.
Iată un exemplu de commit făcut pe branch-ul `develop`:

```console
$ hg log -l 1
changeset:   6:8f65e5e02793
branch:      develop
tag:         tip
user:        Ben Straub <ben@straub.cc>
date:        Thu Aug 14 20:06:38 2014 -0700
summary:     More documentation
```

Observă linia care începe cu „branch”.
Git nu poate reproduce cu adevărat asta (și nici nu are nevoie; ambele tipuri de branch pot fi reprezentate ca un ref Git), dar git-remote-hg trebuie să înțeleagă diferența, pentru că pe Mercurial îl interesează.

Să creezi bookmark-uri Mercurial e la fel de ușor ca să creezi branch-uri Git.
Pe partea de Git:

```console
$ git checkout -b featureA
Switched to a new branch 'featureA'
$ git push origin featureA
To hg::/tmp/hello
 * [new branch]      featureA -> featureA
```

Asta e tot.
Pe partea de Mercurial arată așa:

```console
$ hg bookmarks
   featureA                  5:bd5ac26f11f9
$ hg log --style compact -G
@  6[tip]   8f65e5e02793   2014-08-14 20:06 -0700   ben
|    More documentation
|
o    5[featureA]:4,2   bd5ac26f11f9   2014-08-14 20:02 -0700   ben
|\     Merge remote-tracking branch 'origin/master'
| |
| o  4   0434aaa6b91f   2014-08-14 20:01 -0700   ben
| |    update makefile
| |
| o  3:1   318914536c86   2014-08-14 20:00 -0700   ben
| |    goodbye
| |
o |  2   f098c7f45c4f   2014-08-14 20:01 -0700   ben
|/     Add some documentation
|
o  1   82e55d328c8c   2005-08-26 01:21 -0700   mpm
|    Create a makefile
|
o  0   0a04b987be5a   2005-08-26 01:20 -0700   mpm
     Create a standard 'hello, world' program
```

Observă noul tag `[featureA]` de la revizia 5.
Pe partea de Git, acestea se comportă exact ca branch-urile Git, cu o excepție: nu poți șterge un bookmark de pe partea de Git (e o limită a remote helper-elor).

Poți lucra și pe un branch Mercurial „greu”: pune doar un branch în spațiul de nume (namespace) `branches`:

```console
$ git checkout -b branches/permanent
Switched to a new branch 'branches/permanent'
$ vi Makefile
$ git commit -am 'A permanent change'
$ git push origin branches/permanent
To hg::/tmp/hello
 * [new branch]      branches/permanent -> branches/permanent
```

Iată cum arată asta pe partea de Mercurial:

```console
$ hg branches
permanent                      7:a4529d07aad4
develop                        6:8f65e5e02793
default                        5:bd5ac26f11f9 (inactive)
$ hg log -G
o  changeset:   7:a4529d07aad4
|  branch:      permanent
|  tag:         tip
|  parent:      5:bd5ac26f11f9
|  user:        Ben Straub <ben@straub.cc>
|  date:        Thu Aug 14 20:21:09 2014 -0700
|  summary:     A permanent change
|
| @  changeset:   6:8f65e5e02793
|/   branch:      develop
|    user:        Ben Straub <ben@straub.cc>
|    date:        Thu Aug 14 20:06:38 2014 -0700
|    summary:     More documentation
|
o    changeset:   5:bd5ac26f11f9
|\   bookmark:    featureA
| |  parent:      4:0434aaa6b91f
| |  parent:      2:f098c7f45c4f
| |  user:        Ben Straub <ben@straub.cc>
| |  date:        Thu Aug 14 20:02:21 2014 -0700
| |  summary:     Merge remote-tracking branch 'origin/master'
[...]
```

Numele de branch „permanent” a fost înregistrat odată cu changeset-ul marcat cu *7*.

Pe partea de Git, lucrul cu oricare dintre aceste stiluri de branch e la fel: faci checkout, commit, fetch, merge, pull și push cum faci de obicei.
Un lucru pe care ar trebui să-l știi e că Mercurial nu acceptă rescrierea istoricului, ci doar adăugarea la el.
Iată cum arată repository-ul nostru Mercurial după un rebase interactiv și un push forțat:

```console
$ hg log --style compact -G
o  10[tip]   99611176cbc9   2014-08-14 20:21 -0700   ben
|    A permanent change
|
o  9   f23e12f939c3   2014-08-14 20:01 -0700   ben
|    Add some documentation
|
o  8:1   c16971d33922   2014-08-14 20:00 -0700   ben
|    goodbye
|
| o  7:5   a4529d07aad4   2014-08-14 20:21 -0700   ben
| |    A permanent change
| |
| | @  6   8f65e5e02793   2014-08-14 20:06 -0700   ben
| |/     More documentation
| |
| o    5[featureA]:4,2   bd5ac26f11f9   2014-08-14 20:02 -0700   ben
| |\     Merge remote-tracking branch 'origin/master'
| | |
| | o  4   0434aaa6b91f   2014-08-14 20:01 -0700   ben
| | |    update makefile
| | |
+---o  3:1   318914536c86   2014-08-14 20:00 -0700   ben
| |      goodbye
| |
| o  2   f098c7f45c4f   2014-08-14 20:01 -0700   ben
|/     Add some documentation
|
o  1   82e55d328c8c   2005-08-26 01:21 -0700   mpm
|    Create a makefile
|
o  0   0a04b987be5a   2005-08-26 01:20 -0700   mpm
     Create a standard "hello, world" program
```

Changeset-urile *8*, *9* și *10* au fost create și aparțin branch-ului `permanent`, dar vechile changeset-uri sunt tot acolo.
Asta îi poate încurca **foarte** tare pe colegii tăi care folosesc Mercurial, așa că încearcă s-o eviți.

#### Rezumat Mercurial {#mercurial-summary}

Git și Mercurial seamănă destul de mult încât lucrul peste granița dintre ele e destul de nedureros.
Dacă eviți să schimbi istoricul care a plecat deja de pe calculatorul tău (cum se recomandă în general), s-ar putea nici să nu-ți dai seama că la celălalt capăt e Mercurial.

### Git și Perforce {#git-and-perforce}

Perforce e un sistem de control al versiunilor foarte popular în companii.
Există din 1995, ceea ce îl face cel mai vechi sistem din acest capitol.
De aceea, e gândit cu constrângerile vremii lui: presupune că ești mereu conectat la un singur server central și că pe discul local e păstrată o singură versiune.
Sigur, funcțiile și constrângerile lui se potrivesc bine cu câteva probleme anume, dar sunt multe proiecte care folosesc Perforce unde Git ar merge de fapt mai bine.

Ai două variante dacă vrei să folosești Perforce și Git împreună.
Prima pe care o vom acoperi e puntea „Git Fusion” de la cei care fac Perforce, care te lasă să expui subarbori ai depot-ului tău Perforce ca repository-uri Git în care se poate citi și scrie.
A doua e git-p4, o punte pe partea de client care te lasă să folosești Git drept client Perforce, fără să fie nevoie să reconfigurezi serverul Perforce.

#### Git Fusion {#git-fusion}

Perforce oferă un produs numit Git Fusion (disponibil la <https://www.perforce.com/manuals/git-fusion/>), care sincronizează un server Perforce cu repository-uri Git pe partea de server.

##### Pregătirea {#setting-up-1}

Pentru exemplele noastre vom folosi cea mai simplă metodă de instalare a lui Git Fusion: descărcăm o mașină virtuală care rulează daemon-ul Perforce și Git Fusion.
Poți lua imaginea mașinii virtuale de la <https://www.perforce.com/downloads> și, după ce s-a terminat descărcarea, o imporți în programul tău preferat de virtualizare (noi vom folosi VirtualBox).

La prima pornire a mașinii, ți se cere să alegi parola pentru trei utilizatori Linux (`root`, `perforce` și `git`) și să dai un nume de instanță, care poate deosebi această instalare de altele din aceeași rețea.
După ce s-au terminat toate astea, vei vedea asta:

![Ecranul de pornire al mașinii virtuale Git Fusion](pictures/git-fusion-boot.png "Figura 171. Ecranul de pornire al mașinii virtuale Git Fusion")

Notează-ți adresa IP afișată aici, o vom folosi mai târziu.
Apoi vom crea un utilizator Perforce.
Alege opțiunea „Login” din partea de jos și apasă Enter (sau intră pe mașină prin SSH) și autentifică-te ca `root`.
Apoi folosește aceste comenzi ca să creezi un utilizator:

```console
$ p4 -p localhost:1666 -u super user -f john
$ p4 -p localhost:1666 -u john passwd
$ exit
```

Prima va deschide un editor VI ca să personalizezi utilizatorul, dar poți accepta valorile implicite tastând `:wq` și apăsând Enter.
A doua îți va cere să introduci de două ori o parolă.
Asta e tot ce avem de făcut în shell, așa că poți ieși din sesiune.

Următorul lucru pe care trebuie să-l faci ca să urmărești pașii e să-i spui lui Git să nu verifice certificatele SSL.
Imaginea Git Fusion vine cu un certificat, dar e pentru un domeniu care nu se potrivește cu adresa IP a mașinii tale virtuale, așa că Git va respinge conexiunea HTTPS.
Dacă instalarea va fi una permanentă, citește manualul Perforce Git Fusion ca să instalezi alt certificat; pentru exemplul nostru, ajunge asta:

```console
$ export GIT_SSL_NO_VERIFY=true
```

Acum putem testa că totul funcționează.

```console
$ git clone https://10.0.1.254/Talkhouse
Cloning into 'Talkhouse'...
Username for 'https://10.0.1.254': john
Password for 'https://john@10.0.1.254':
remote: Counting objects: 630, done.
remote: Compressing objects: 100% (581/581), done.
remote: Total 630 (delta 172), reused 0 (delta 0)
Receiving objects: 100% (630/630), 1.22 MiB | 0 bytes/s, done.
Resolving deltas: 100% (172/172), done.
Checking connectivity... done.
```

Imaginea mașinii virtuale vine cu un proiect de exemplu pe care îl poți clona.
Aici clonăm prin HTTPS, cu utilizatorul `john` pe care l-am creat mai sus; Git cere credențiale pentru această conexiune, dar cache-ul de credențiale ne va lăsa să sărim peste acest pas la orice cerere de după.

##### Configurarea Fusion {#fusion-configuration}

După ce ai instalat Git Fusion, vei vrea să-i ajustezi configurarea.
De fapt, e destul de ușor cu clientul tău Perforce preferat: doar mapează folderul `//.git-fusion` de pe serverul Perforce în workspace-ul tău.
Structura fișierelor arată așa:

```console
$ tree
.
├── objects
│   ├── repos
│   │   └── [...]
│   └── trees
│       └── [...]
│
├── p4gf_config
├── repos
│   └── Talkhouse
│       └── p4gf_config
└── users
    └── p4gf_usermap

498 directories, 287 files
```

Folderul `objects` e folosit intern de Git Fusion ca să mapeze obiectele Perforce în Git și invers, nu va trebui să umbli la nimic de acolo.
În acest folder există un fișier global `p4gf_config`, plus câte unul pentru fiecare repository. Acestea sunt fișierele de configurare care stabilesc cum se comportă Git Fusion.
Hai să ne uităm la fișierul din rădăcină:

```ini
[repo-creation]
charset = utf8

[git-to-perforce]
change-owner = author
enable-git-branch-creation = yes
enable-swarm-reviews = yes
enable-git-merge-commits = yes
enable-git-submodules = yes
preflight-commit = none
ignore-author-permissions = no
read-permission-check = none
git-merge-avoidance-after-change-num = 12107

[perforce-to-git]
http-url = none
ssh-url = none

[@features]
imports = False
chunked-push = False
matrix2 = False
parallel-push = False

[authentication]
email-case-sensitivity = no
```

Nu vom intra aici în ce înseamnă aceste flag-uri, dar observă că e doar un fișier text în format INI, cam ca acela pe care îl folosește Git pentru configurare.
Fișierul acesta stabilește opțiunile globale, pe care le pot suprascrie apoi fișierele de configurare ale fiecărui repository, ca `repos/Talkhouse/p4gf_config`.
Dacă deschizi acest fișier, vei vedea o secțiune `[@repo]` cu niște setări diferite de valorile implicite globale.
Vei vedea și secțiuni care arată așa:

```ini
[Talkhouse-master]
git-branch-name = master
view = //depot/Talkhouse/main-dev/... ...
```

Aceasta e o corespondență între un branch Perforce și un branch Git.
Secțiunea poate avea ce nume vrei, cât timp numele e unic.
`git-branch-name` te lasă să transformi o cale din depot, care ar fi greoaie în Git, într-un nume mai prietenos.
Setarea `view` controlează cum sunt mapate fișierele Perforce în repository-ul Git, folosind sintaxa standard de mapare a view-urilor.
Poți da mai multe mapări, ca în exemplul acesta:

```ini
[multi-project-mapping]
git-branch-name = master
view = //depot/project1/main/... project1/...
       //depot/project2/mainline/... project2/...
```

Așa, dacă maparea obișnuită a workspace-ului tău include schimbări în structura folderelor, poți reproduce asta cu un repository Git.

Ultimul fișier despre care vom vorbi e `users/p4gf_usermap`, care mapează utilizatorii Perforce la utilizatori Git și de care s-ar putea nici să nu ai nevoie.
Când transformă un changeset Perforce într-un commit Git, Git Fusion caută implicit utilizatorul Perforce și folosește adresa de email și numele complet stocate acolo pentru câmpul de autor/committer din Git.
Când transformă în sens invers, implicit caută utilizatorul Perforce cu adresa de email stocată în câmpul de autor al commit-ului Git și trimite changeset-ul ca acel utilizator (cu permisiunile lui).
În cele mai multe cazuri, comportamentul acesta merge foarte bine, dar uită-te la următorul fișier de mapare:

```text
john john@example.com "John Doe"
john johnny@appleseed.net "John Doe"
bob employeeX@example.com "Anon X. Mouse"
joe employeeY@example.com "Anon Y. Mouse"
```

Fiecare linie are formatul `<user> <email> "<full name>"` și creează o singură mapare de utilizator.
Primele două linii mapează două adrese de email diferite la același cont de utilizator Perforce.
E util dacă ai creat commit-uri Git sub mai multe adrese de email (sau îți schimbi adresa de email), dar vrei să fie mapate la același utilizator Perforce.
Când se creează un commit Git dintr-un changeset Perforce, prima linie care se potrivește cu utilizatorul Perforce e folosită pentru informațiile despre autor din Git.

Ultimele două linii ascund numele și adresele de email reale ale lui Bob și Joe în commit-urile Git care se creează.
E util dacă vrei să faci open source un proiect intern, dar nu vrei să publici în toată lumea lista angajaților tăi.
Reține că adresele de email și numele complete ar trebui să fie unice, dacă nu vrei ca toate commit-urile Git să fie atribuite unui singur autor fictiv.

##### Fluxul de lucru {#workflow-1}

Perforce Git Fusion e o punte în ambele sensuri între sistemele de control al versiunilor Perforce și Git.
Hai să vedem cum se simte lucrul din partea Git.
Presupunem că am mapat proiectul „Jam” folosind un fișier de configurare ca cel de mai sus, pe care îl putem clona așa:

```console
$ git clone https://10.0.1.254/Jam
Cloning into 'Jam'...
Username for 'https://10.0.1.254': john
Password for 'https://john@10.0.1.254':
remote: Counting objects: 2070, done.
remote: Compressing objects: 100% (1704/1704), done.
Receiving objects: 100% (2070/2070), 1.21 MiB | 0 bytes/s, done.
remote: Total 2070 (delta 1242), reused 0 (delta 0)
Resolving deltas: 100% (1242/1242), done.
Checking connectivity... done.
$ git branch -a
* master
  remotes/origin/HEAD -> origin/master
  remotes/origin/master
  remotes/origin/rel2.1
$ git log --oneline --decorate --graph --all
* 0a38c33 (origin/rel2.1) Create Jam 2.1 release branch.
| * d254865 (HEAD, origin/master, origin/HEAD, master) Upgrade to latest metrowerks on Beos -- the Intel one.
| * bd2f54a Put in fix for jam's NT handle leak.
| * c0f29e7 Fix URL in a jam doc
| * cc644ac Radstone's lynx port.
[...]
```

Prima dată când faci asta, s-ar putea să dureze ceva.
Ce se întâmplă e că Git Fusion transformă toate changeset-urile potrivite din istoricul Perforce în commit-uri Git.
Asta se întâmplă local, pe server, deci e relativ rapid, dar dacă ai mult istoric, tot poate să dureze.
Fetch-urile de după fac conversie incrementală, așa că vor părea mai degrabă la viteza obișnuită a lui Git.

După cum vezi, repository-ul nostru arată exact ca orice alt repository Git cu care ai putea lucra.
Sunt trei branch-uri, iar Git a creat, foarte util, un branch local `master` care urmărește `origin/master`.
Hai să lucrăm puțin și să creăm câteva commit-uri noi:

```console
# ...
$ git log --oneline --decorate --graph --all
* cfd46ab (HEAD, master) Add documentation for new feature
* a730d77 Whitespace
* d254865 (origin/master, origin/HEAD) Upgrade to latest metrowerks on Beos -- the Intel one.
* bd2f54a Put in fix for jam's NT handle leak.
[...]
```

Avem două commit-uri noi.
Acum hai să verificăm dacă a mai lucrat cineva:

```console
$ git fetch
remote: Counting objects: 5, done.
remote: Compressing objects: 100% (3/3), done.
remote: Total 3 (delta 2), reused 0 (delta 0)
Unpacking objects: 100% (3/3), done.
From https://10.0.1.254/Jam
   d254865..6afeb15  master     -> origin/master
$ git log --oneline --decorate --graph --all
* 6afeb15 (origin/master, origin/HEAD) Update copyright
| * cfd46ab (HEAD, master) Add documentation for new feature
| * a730d77 Whitespace
|/
* d254865 Upgrade to latest metrowerks on Beos -- the Intel one.
* bd2f54a Put in fix for jam's NT handle leak.
[...]
```

Se pare că da!
Din această vedere n-ai ști, dar commit-ul `6afeb15` a fost de fapt creat cu un client Perforce.
Din punctul de vedere al lui Git arată doar ca un alt commit, și exact asta e ideea.
Hai să vedem cum se descurcă serverul Perforce cu un commit de merge:

```console
$ git merge origin/master
Auto-merging README
Merge made by the 'recursive' strategy.
 README | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
$ git push
Counting objects: 9, done.
Delta compression using up to 8 threads.
Compressing objects: 100% (9/9), done.
Writing objects: 100% (9/9), 917 bytes | 0 bytes/s, done.
Total 9 (delta 6), reused 0 (delta 0)
remote: Perforce: 100% (3/3) Loading commit tree into memory...
remote: Perforce: 100% (5/5) Finding child commits...
remote: Perforce: Running git fast-export...
remote: Perforce: 100% (3/3) Checking commits...
remote: Processing will continue even if connection is closed.
remote: Perforce: 100% (3/3) Copying changelists...
remote: Perforce: Submitting new Git commit objects to Perforce: 4
To https://10.0.1.254/Jam
   6afeb15..89cba2b  master -> master
```

Git crede că a mers.
Hai să ne uităm la istoricul fișierului `README` din punctul de vedere al lui Perforce, folosind funcția de graf al reviziilor din `p4v`:

![Graful reviziilor din Perforce rezultat după push-ul din Git](pictures/git-fusion-perforce-graph.png "Figura 172. Graful reviziilor din Perforce rezultat după push-ul din Git")

Dacă n-ai mai văzut până acum această vedere, poate părea derutantă, dar arată aceleași concepte ca un vizualizator grafic pentru istoricul Git.
Ne uităm la istoricul fișierului `README`, așa că arborele de foldere din stânga sus arată doar acel fișier, așa cum apare în diverse branch-uri.
În dreapta sus avem un graf vizual al legăturilor dintre diferitele revizii ale fișierului, iar imaginea de ansamblu a acestui graf e în dreapta jos.
Restul vederii e ocupat de detaliile reviziei selectate (`2` în cazul acesta).

Un lucru de observat e că graful arată exact ca cel din istoricul Git.
Perforce nu avea un branch cu nume în care să stocheze commit-urile `1` și `2`, așa că a făcut un branch „anonim” în folderul `.git-fusion` ca să le țină.
Asta se va întâmpla și pentru branch-urile Git cu nume care nu corespund unui branch Perforce cu nume (iar mai târziu le poți mapa la un branch Perforce folosind fișierul de configurare).

Cea mai mare parte se întâmplă în culise, dar rezultatul final e că o persoană din echipă poate folosi Git, alta poate folosi Perforce și niciuna nu va ști ce a ales cealaltă.

##### Rezumat Git-Fusion {#git-fusion-summary}

Dacă ai (sau poți obține) acces la serverul tău Perforce, Git Fusion e o metodă excelentă prin care Git și Perforce să vorbească între ele.
E nevoie de puțină configurare, dar curba de învățare nu e foarte abruptă.
Aceasta e una dintre puținele secțiuni din acest capitol în care nu vor apărea avertismente despre folosirea întregii puteri a lui Git.
Asta nu înseamnă că Perforce va fi mulțumit de tot ce îi arunci (dacă încerci să rescrii istoric căruia i s-a dat deja push, Git Fusion îl va respinge), dar Git Fusion se străduiește foarte mult să pară nativ.
Poți folosi chiar și submodule Git (deși vor arăta ciudat pentru utilizatorii Perforce) și poți face merge la branch-uri (asta va fi înregistrat ca o integrare pe partea Perforce).

Dacă nu-l poți convinge pe administratorul serverului tău să instaleze Git Fusion, tot există o cale să folosești aceste unelte împreună.

#### Git-p4 {#git-p4}

Git-p4 e o punte în ambele sensuri între Git și Perforce.
Rulează în întregime în repository-ul tău Git, așa că nu vei avea nevoie de niciun fel de acces la serverul Perforce (în afară de credențialele de utilizator, desigur).
Git-p4 nu e o soluție la fel de flexibilă sau de completă ca Git Fusion, dar te lasă să faci cam tot ce ai vrea să faci, fără să se bage peste mediul serverului.

> [!NOTE]
> Ca să lucrezi cu git-p4, vei avea nevoie de unealta `p4` undeva în `PATH`-ul tău.
> La momentul scrierii, e disponibilă gratuit la <https://www.perforce.com/downloads/helix-command-line-client-p4>.

##### Pregătirea {#setting-up-2}

Pentru exemple, vom rula serverul Perforce din OVA-ul Git Fusion, ca mai sus, dar vom ocoli serverul Git Fusion și vom merge direct la controlul versiunilor din Perforce.

Ca să folosești clientul de linie de comandă `p4` (de care depinde git-p4), va trebui să setezi câteva variabile de mediu:

```console
$ export P4PORT=10.0.1.254:1666
$ export P4USER=john
```

##### Primii pași {#getting-started-2}

Ca la orice în Git, prima comandă e clonarea:

```console
$ git p4 clone //depot/www/live www-shallow
Importing from //depot/www/live into www-shallow
Initialized empty Git repository in /private/tmp/www-shallow/.git/
Doing initial import of //depot/www/live/ from revision #head into refs/remotes/p4/master
```

Asta creează ce în limbajul Git se numește o clonă „shallow” (superficială): doar cea mai nouă revizie Perforce e importată în Git; ține minte, Perforce nu e gândit să dea fiecare revizie fiecărui utilizator.
Asta ajunge ca să folosești Git drept client Perforce, dar pentru alte scopuri nu ajunge.

După ce se termină, avem un repository Git complet funcțional:

```console
$ cd myproject
$ git log --oneline --all --graph --decorate
* 70eaf78 (HEAD, p4/master, p4/HEAD, master) Initial import of //depot/www/live/ from the state at revision #head
```

Observă că există un remote „p4” pentru serverul Perforce, dar în rest totul arată ca o clonă obișnuită.
De fapt, asta e puțin înșelător; acolo nu există de fapt un remote.

```console
$ git remote -v
```

În acest repository nu există deloc remote-uri.
Git-p4 a creat niște ref-uri care reprezintă starea serverului și care pentru `git log` arată ca ref-uri remote, dar nu sunt gestionate de Git însuși și nu poți da push în ele.

##### Fluxul de lucru {#workflow-2}

Bun, hai să lucrăm ceva.
Să presupunem că ai avansat cu o funcție foarte importantă și ești gata s-o arăți restului echipei.

```console
$ git log --oneline --all --graph --decorate
* 018467c (HEAD, master) Change page title
* c0fb617 Update link
* 70eaf78 (p4/master, p4/HEAD) Initial import of //depot/www/live/ from the state at revision #head
```

Am făcut două commit-uri noi pe care suntem gata să le trimitem pe serverul Perforce.
Hai să verificăm dacă a mai lucrat cineva azi:

```console
$ git p4 sync
git p4 sync
Performing incremental import into refs/remotes/p4/master git branch
Depot paths: //depot/www/live/
Import destination: refs/remotes/p4/master
Importing revision 12142 (100%)
$ git log --oneline --all --graph --decorate
* 75cd059 (p4/master, p4/HEAD) Update copyright
| * 018467c (HEAD, master) Change page title
| * c0fb617 Update link
|/
* 70eaf78 Initial import of //depot/www/live/ from the state at revision #head
```

Se pare că da, iar `master` și `p4/master` s-au despărțit.
Sistemul de branch-uri din Perforce nu seamănă *deloc* cu cel din Git, așa că trimiterea de commit-uri de merge nu are niciun sens.
Git-p4 îți recomandă să faci rebase la commit-uri și vine chiar cu o scurtătură pentru asta:

```console
$ git p4 rebase
Performing incremental import into refs/remotes/p4/master git branch
Depot paths: //depot/www/live/
No changes to import!
Rebasing the current branch onto remotes/p4/master
First, rewinding head to replay your work on top of it...
Applying: Update link
Applying: Change page title
 index.html | 2 +-
 1 file changed, 1 insertion(+), 1 deletion(-)
```

Probabil îți dai seama din output, dar `git p4 rebase` e o scurtătură pentru `git p4 sync` urmat de `git rebase p4/master`.
E puțin mai deștept de atât, mai ales când lucrezi cu mai multe branch-uri, dar e o aproximare bună.

Acum istoricul nostru e din nou liniar și suntem gata să trimitem înapoi în Perforce schimbările noastre.
Comanda `git p4 submit` va încerca să creeze o revizie Perforce nouă pentru fiecare commit Git dintre `p4/master` și `master`.
Când o rulezi, ajungi în editorul tău preferat, iar conținutul fișierului arată cam așa:

```console
# A Perforce Change Specification.
#
#  Change:      The change number. 'new' on a new changelist.
#  Date:        The date this specification was last modified.
#  Client:      The client on which the changelist was created.  Read-only.
#  User:        The user who created the changelist.
#  Status:      Either 'pending' or 'submitted'. Read-only.
#  Type:        Either 'public' or 'restricted'. Default is 'public'.
#  Description: Comments about the changelist.  Required.
#  Jobs:        What opened jobs are to be closed by this changelist.
#               You may delete jobs from this list.  (New changelists only.)
#  Files:       What opened files from the default changelist are to be added
#               to this changelist.  You may delete files from this list.
#               (New changelists only.)

Change:  new

Client:  john_bens-mbp_8487

User: john

Status:  new

Description:
   Update link

Files:
   //depot/www/live/index.html   # edit


######## git author ben@straub.cc does not match your p4 account.
######## Use option --preserve-user to modify authorship.
######## Variable git-p4.skipUserNameCheck hides this message.
######## everything below this line is just the diff #######
--- //depot/www/live/index.html  2014-08-31 18:26:05.000000000 0000
+++ /Users/ben/john_bens-mbp_8487/john_bens-mbp_8487/depot/www/live/index.html   2014-08-31 18:26:05.000000000 0000
@@ -60,7 +60,7 @@
 </td>
 <td valign=top>
 Source and documentation for
-<a href="http://www.perforce.com/jam/jam.html">
+<a href="jam.html">
 Jam/MR</a>,
 a software build tool.
 </td>
```

E în mare același conținut pe care l-ai vedea dacă ai rula `p4 submit`, în afară de partea de la final, pe care git-p4 a inclus-o, foarte util.
Git-p4 încearcă să respecte separat setările tale din Git și din Perforce când trebuie să dea un nume pentru un commit sau un changeset, dar în unele cazuri vrei să le suprascrii.
De exemplu, dacă commit-ul Git pe care îl imporți a fost scris de un contributor care nu are cont de utilizator Perforce, s-ar putea totuși să vrei ca changeset-ul rezultat să arate ca și cum l-a scris el (și nu tu).

Git-p4 a importat, foarte util, mesajul din commit-ul Git drept conținut pentru acest changeset Perforce, așa că tot ce avem de făcut e să salvăm și să ieșim, de două ori (o dată pentru fiecare commit).
Output-ul rezultat în shell va arăta cam așa:

```console
$ git p4 submit
Perforce checkout for depot path //depot/www/live/ located at /Users/ben/john_bens-mbp_8487/john_bens-mbp_8487/depot/www/live/
Synchronizing p4 checkout...
... - file(s) up-to-date.
Applying dbac45b Update link
//depot/www/live/index.html#4 - opened for edit
Change 12143 created with 1 open file(s).
Submitting change 12143.
Locking 1 files ...
edit //depot/www/live/index.html#5
Change 12143 submitted.
Applying 905ec6a Change page title
//depot/www/live/index.html#5 - opened for edit
Change 12144 created with 1 open file(s).
Submitting change 12144.
Locking 1 files ...
edit //depot/www/live/index.html#6
Change 12144 submitted.
All commits applied!
Performing incremental import into refs/remotes/p4/master git branch
Depot paths: //depot/www/live/
Import destination: refs/remotes/p4/master
Importing revision 12144 (100%)
Rebasing the current branch onto remotes/p4/master
First, rewinding head to replay your work on top of it...
$ git log --oneline --all --graph --decorate
* 775a46f (HEAD, p4/master, p4/HEAD, master) Change page title
* 05f1ade Update link
* 75cd059 Update copyright
* 70eaf78 Initial import of //depot/www/live/ from the state at revision #head
```

Rezultatul e ca și cum tocmai am fi dat un `git push`, care e cea mai apropiată analogie cu ce s-a întâmplat de fapt.

Reține că în acest proces fiecare commit Git devine un changeset Perforce; dacă vrei să le comprimi (squash) într-un singur changeset, poți face asta cu un rebase interactiv înainte să rulezi `git p4 submit`.
Mai reține că hash-urile SHA-1 ale tuturor commit-urilor trimise ca changeset-uri s-au schimbat; asta pentru că git-p4 adaugă o linie la finalul fiecărui commit pe care îl convertește:

```console
$ git log -1
commit 775a46f630d8b46535fc9983cf3ebe6b9aa53145
Author: John Doe <john@example.com>
Date:   Sun Aug 31 10:31:44 2014 -0800

    Change page title

    [git-p4: depot-paths = "//depot/www/live/": change = 12144]
```

Ce se întâmplă dacă încerci să trimiți un commit de merge?
Hai să încercăm.
Iată situația în care ne-am băgat:

```console
$ git log --oneline --all --graph --decorate
* 3be6fd8 (HEAD, master) Correct email address
*   1dcbf21 Merge remote-tracking branch 'p4/master'
|\
| * c4689fc (p4/master, p4/HEAD) Grammar fix
* | cbacd0a Table borders: yes please
* | b4959b6 Trademark
|/
* 775a46f Change page title
* 05f1ade Update link
* 75cd059 Update copyright
* 70eaf78 Initial import of //depot/www/live/ from the state at revision #head
```

Istoricul Git și cel Perforce se despart după `775a46f`.
Partea Git are două commit-uri, apoi un commit de merge cu head-ul Perforce, apoi încă un commit.
Vom încerca să le trimitem peste un singur changeset de pe partea Perforce.
Hai să vedem ce s-ar întâmpla dacă am încerca să le trimitem acum:

```console
$ git p4 submit -n
Perforce checkout for depot path //depot/www/live/ located at /Users/ben/john_bens-mbp_8487/john_bens-mbp_8487/depot/www/live/
Would synchronize p4 checkout in /Users/ben/john_bens-mbp_8487/john_bens-mbp_8487/depot/www/live/
Would apply
  b4959b6 Trademark
  cbacd0a Table borders: yes please
  3be6fd8 Correct email address
```

Flag-ul `-n` e prescurtarea pentru `--dry-run`, care încearcă să raporteze ce s-ar întâmpla dacă comanda submit ar fi rulată de-adevăratelea.
În cazul acesta, se pare că am crea trei changeset-uri Perforce, care corespund celor trei commit-uri care nu sunt de merge și care nu există încă pe serverul Perforce.
Sună exact ca ce vrem, hai să vedem cum iese:

```console
$ git p4 submit
[…]
$ git log --oneline --all --graph --decorate
* dadbd89 (HEAD, p4/master, p4/HEAD, master) Correct email address
* 1b79a80 Table borders: yes please
* 0097235 Trademark
* c4689fc Grammar fix
* 775a46f Change page title
* 05f1ade Update link
* 75cd059 Update copyright
* 70eaf78 Initial import of //depot/www/live/ from the state at revision #head
```

Istoricul nostru a devenit liniar, exact ca și cum am fi făcut rebase înainte să trimitem (ceea ce, de fapt, exact asta s-a întâmplat).
Asta înseamnă că poți crea, lucra pe, arunca și face merge la branch-uri pe partea Git fără teamă că istoricul tău va deveni cumva incompatibil cu Perforce.
Dacă îi poți face rebase, îl poți trimite pe un server Perforce.

##### Lucrul cu branch-uri {#branching}

Dacă proiectul tău Perforce are mai multe branch-uri, nu e totul pierdut; git-p4 se descurcă cu asta într-un fel care îl face să pară Git.
Să zicem că depot-ul tău Perforce e organizat așa:

```text
//depot
  └── project
      ├── main
      └── dev
```

Și să zicem că ai un branch `dev`, care are un view spec care arată așa:

```text
//depot/project/main/... //depot/project/dev/...
```

Git-p4 poate detecta automat această situație și face ce trebuie:

```console
$ git p4 clone --detect-branches //depot/project@all
Importing from //depot/project@all into project
Initialized empty Git repository in /private/tmp/project/.git/
Importing revision 20 (50%)
    Importing new branch project/dev

    Resuming with change 20
Importing revision 22 (100%)
Updated branches: main dev
$ cd project; git log --oneline --all --graph --decorate
* eae77ae (HEAD, p4/master, p4/HEAD, master) main
| * 10d55fb (p4/project/dev) dev
| * a43cfae Populate //depot/project/main/... //depot/project/dev/....
|/
* 2b83451 Project init
```

Observă specificatorul „@all” din calea din depot; el îi spune lui git-p4 să cloneze nu doar cel mai nou changeset pentru acel subarbore, ci toate changeset-urile care au atins vreodată acele căi.
Asta e mai aproape de ce înseamnă o clonă în Git, dar dacă lucrezi la un proiect cu un istoric lung, poate dura ceva.

Flag-ul `--detect-branches` îi spune lui git-p4 să folosească specificațiile de branch din Perforce ca să mapeze branch-urile la ref-uri Git.
Dacă aceste mapări nu există pe serverul Perforce (ceea ce e un mod perfect valid de a folosi Perforce), îi poți spune tu lui git-p4 care sunt mapările branch-urilor și obții același rezultat:

```console
$ git init project
Initialized empty Git repository in /tmp/project/.git/
$ cd project
$ git config git-p4.branchList main:dev
$ git clone --detect-branches //depot/project@all .
```

Dacă setezi variabila de configurare `git-p4.branchList` la `main:dev`, îi spui lui git-p4 că „main” și „dev” sunt amândouă branch-uri și că al doilea e copilul primului.

Dacă acum facem `git checkout -b dev p4/project/dev` și facem câteva commit-uri, git-p4 e destul de deștept încât să țintească branch-ul corect când facem `git p4 submit`.
Din păcate, git-p4 nu poate amesteca clonele shallow cu mai multe branch-uri; dacă ai un proiect uriaș și vrei să lucrezi pe mai mult de un branch, va trebui să faci `git p4 clone` o dată pentru fiecare branch în care vrei să trimiți.

Ca să creezi sau să integrezi branch-uri, va trebui să folosești un client Perforce.
Git-p4 poate doar să sincronizeze și să trimită în branch-uri care există deja și poate face asta doar câte un changeset liniar pe rând.
Dacă faci merge la două branch-uri în Git și încerci să trimiți noul changeset, tot ce se va înregistra e o grămadă de schimbări de fișiere; metadatele despre ce branch-uri sunt implicate în integrare se vor pierde.

#### Rezumat Git și Perforce {#git-and-perforce-summary}

Git-p4 face posibil un flux de lucru Git cu un server Perforce și se descurcă destul de bine la asta.
Totuși, e important să ții minte că Perforce e cel care se ocupă de surse, iar tu folosești Git doar ca să lucrezi local.
Doar fii foarte atent când împarți commit-uri Git cu alții; dacă ai un remote pe care îl folosesc și alți oameni, nu da push la niciun commit care n-a fost deja trimis pe serverul Perforce.

Dacă vrei să amesteci liber Perforce și Git drept clienți pentru controlul surselor și îl poți convinge pe administratorul serverului să-l instaleze, Git Fusion face din Git un client de control al versiunilor de primă clasă pentru un server Perforce.

## 9.2 Migrarea la Git {#92-migrating-to-git}

Dacă ai deja codul într-un alt VCS, dar te-ai hotărât să începi să folosești Git, trebuie să-ți migrezi proiectul într-un fel sau altul.
Secțiunea aceasta trece prin câteva importatoare pentru sisteme des folosite și apoi arată cum îți scrii propriul importator personalizat.
Vei învăța cum să imporți date din câteva dintre cele mai mari sisteme SCM folosite profesional, pentru că din ele vin majoritatea utilizatorilor care trec la Git și pentru că pentru ele găsești ușor unelte de calitate.

### Subversion {#subversion}

Dacă ai citit secțiunea de mai devreme despre folosirea lui `git svn`, poți folosi ușor acele instrucțiuni ca să faci `git svn clone` la un repository; apoi nu mai folosești serverul Subversion, dai push pe un server Git nou și începi să-l folosești pe acela.
Dacă vrei istoricul, îl poți avea cam în cât timp poți scoate datele de pe serverul Subversion (ceea ce poate dura ceva).

Totuși, importul nu e perfect; și pentru că va dura atât de mult, mai bine îl faci cum trebuie.
Prima problemă sunt informațiile despre autor.
În Subversion, fiecare persoană care face commit are un utilizator în sistem, care e înregistrat în informațiile commit-ului.
Exemplele din secțiunea de mai devreme arată `schacon` în unele locuri, de exemplu în output-ul lui `blame` și în `git svn log`.
Dacă vrei să transformi asta în date de autor Git mai bune, ai nevoie de o mapare de la utilizatorii Subversion la autorii Git.
Creează un fișier numit `users.txt` care are această mapare într-un format ca acesta:

```text
schacon = Scott Chacon <schacon@geemail.com>
selse = Someo Nelse <selse@geemail.com>
```

Ca să obții o listă cu numele autorilor pe care le folosește SVN, poți rula asta:

```console
$ svn log --xml --quiet | grep author | sort -u | \
  perl -pe 's/.*>(.*?)<.*/$1 = /'
```

Asta generează output-ul log-ului în format XML, apoi păstrează doar liniile cu informații despre autor, aruncă duplicatele și scoate tag-urile XML.
Evident, asta merge doar pe un calculator care are instalate `grep`, `sort` și `perl`.
Apoi redirecționează output-ul în fișierul tău `users.txt`, ca să poți adăuga lângă fiecare intrare datele echivalente ale utilizatorului Git.

> [!NOTE]
> Dacă încerci asta pe un calculator cu Windows, aici e momentul în care o să dai de probleme.
> Microsoft a oferit niște sfaturi și exemple bune la <https://learn.microsoft.com/en-us/azure/devops/repos/git/perform-migration-from-svn-to-git>.

Poți da acest fișier lui `git svn` ca să-l ajuți să mapeze mai precis datele despre autori.
Îi mai poți spune lui `git svn` să nu includă metadatele pe care Subversion le importă de obicei, dând `--no-metadata` comenzii `clone` sau `init`.
Metadatele includ un `git-svn-id` în fiecare mesaj de commit pe care Git îl va genera în timpul importului.
Asta îți poate umfla log-ul Git și l-ar putea face puțin neclar.

> [!NOTE]
> Trebuie să păstrezi metadatele când vrei să oglindești commit-urile făcute în repository-ul Git înapoi în repository-ul SVN original.
> Dacă nu vrei sincronizarea în log-ul tău de commit-uri, poți să lași deoparte parametrul `--no-metadata`.

Cu asta, comanda ta de `import` arată așa:

```console
$ git svn clone http://my-project.googlecode.com/svn/ \
      --authors-file=users.txt --no-metadata --prefix "" -s my_project
$ cd my_project
```

Acum ar trebui să ai un import Subversion mai frumos în folderul tău `my_project`.
În loc de commit-uri care arată așa:

```text
commit 37efa680e8473b615de980fa935944215428a35a
Author: schacon <schacon@4c93b258-373f-11de-be05-5f7a86268029>
Date:   Sun May 3 00:12:22 2009 +0000

    fixed install - go to trunk

    git-svn-id: https://my-project.googlecode.com/svn/trunk@94 4c93b258-373f-11de-
    be05-5f7a86268029
```

arată așa:

```text
commit 03a8785f44c8ea5cdb0e8834b7c8e6c469be2ff2
Author: Scott Chacon <schacon@geemail.com>
Date:   Sun May 3 00:12:22 2009 +0000

    fixed install - go to trunk
```

Nu doar că câmpul Author arată mult mai bine, dar nici `git-svn-id` nu mai e acolo.

Ar trebui să faci și puțină curățenie după import.
În primul rând, ar trebui să cureți referințele ciudate pe care le-a creat `git svn`.
Întâi muți tag-urile, ca să fie tag-uri adevărate, nu branch-uri remote ciudate, și apoi muți restul branch-urilor, ca să fie locale.

Ca să transformi tag-urile în tag-uri Git cum trebuie, rulează:

```console
$ for t in $(git for-each-ref --format='%(refname:short)' refs/remotes/tags); do git tag ${t/tags\//} $t && git branch -D -r $t; done
```

Asta ia referințele care erau branch-uri remote și începeau cu `refs/remotes/tags/` și le face tag-uri adevărate (lightweight).

Apoi mută restul referințelor de sub `refs/remotes` ca să fie branch-uri locale:

```console
$ for b in $(git for-each-ref --format='%(refname:short)' refs/remotes); do git branch $b refs/remotes/$b && git branch -D -r $b; done
```

Se poate întâmpla să vezi niște branch-uri în plus care au sufixul `@xxx` (unde xxx e un număr), în timp ce în Subversion vezi un singur branch.
Asta e de fapt o funcție Subversion numită „peg-revisions”, pentru care Git pur și simplu nu are un echivalent în sintaxă.
De aceea, `git svn` pur și simplu adaugă numărul versiunii SVN la numele branch-ului, exact așa cum l-ai fi scris în SVN ca să te referi la peg-revision-ul acelui branch.
Dacă nu-ți mai pasă de peg-revisions, pur și simplu șterge-le:

```console
$ for p in $(git for-each-ref --format='%(refname:short)' | grep @); do git branch -D $p; done
```

Acum toate branch-urile vechi sunt branch-uri Git adevărate și toate tag-urile vechi sunt tag-uri Git adevărate.

Mai e un ultim lucru de curățat.
Din păcate, `git svn` creează un branch în plus numit `trunk`, care corespunde branch-ului implicit din Subversion, dar ref-ul `trunk` arată spre același loc ca `master`.
Pentru că `master` e mai în spiritul Git, iată cum ștergi branch-ul în plus:

```console
$ git branch -d trunk
```

Ultimul lucru de făcut e să adaugi noul tău server Git ca remote și să dai push în el.
Iată un exemplu în care îți adaugi serverul ca remote:

```console
$ git remote add origin git@my-git-server:myrepository.git
```

Pentru că vrei să urce toate branch-urile și tag-urile, poți rula acum asta:

```console
$ git push origin --all
$ git push origin --tags
```

Toate branch-urile și tag-urile tale ar trebui să fie acum pe noul tău server Git, într-un import frumos și curat.

### Mercurial {#mercurial}

Pentru că Mercurial și Git au modele destul de asemănătoare de reprezentare a versiunilor și pentru că Git e puțin mai flexibil, conversia unui repository din Mercurial în Git e destul de simplă, cu o unealtă numită „hg-fast-export”, de care vei avea nevoie de o copie:

```console
$ git clone https://github.com/frej/fast-export.git
```

Primul pas în conversie e să faci o clonă completă a repository-ului Mercurial pe care vrei să-l convertești:

```console
$ hg clone <remote repo URL> /tmp/hg-repo
```

Următorul pas e să creezi un fișier de mapare a autorilor.
Mercurial e ceva mai îngăduitor decât Git cu ce pune în câmpul de autor al changeset-urilor, așa că acum e un moment bun să faci curat.
Fișierul se generează cu o comandă de o linie într-un shell `bash`:

```console
$ cd /tmp/hg-repo
$ hg log | grep user: | sort | uniq | sed 's/user: *//' > ../authors
```

Asta va dura câteva secunde, în funcție de cât de lung e istoricul proiectului tău, iar după aceea fișierul `/tmp/authors` va arăta cam așa:

```text
bob
bob@localhost
bob <bob@company.com>
bob jones <bob <AT> company <DOT> com>
Bob Jones <bob@company.com>
Joe Smith <joe@company.com>
```

În exemplul acesta, aceeași persoană (Bob) a creat changeset-uri sub patru nume diferite, dintre care unul chiar arată corect, iar unul ar fi complet invalid pentru un commit Git.
Hg-fast-export ne lasă să reparăm asta transformând fiecare linie într-o regulă: `"<input>"="<output>"`, care mapează un `<input>` la un `<output>`.
În interiorul șirurilor `<input>` și `<output>` sunt acceptate toate secvențele escape pe care le înțelege codificarea Python `string_escape`.
Dacă fișierul de mapare a autorilor nu conține un `<input>` care se potrivește, acel autor va fi trimis mai departe în Git nemodificat.
Dacă toate numele de utilizator arată bine, n-o să avem deloc nevoie de acest fișier.
În exemplul acesta, vrem ca fișierul nostru să arate așa:

```text
"bob"="Bob Jones <bob@company.com>"
"bob@localhost"="Bob Jones <bob@company.com>"
"bob <bob@company.com>"="Bob Jones <bob@company.com>"
"bob jones <bob <AT> company <DOT> com>"="Bob Jones <bob@company.com>"
```

Același tip de fișier de mapare poate fi folosit ca să redenumești branch-uri și tag-uri când numele din Mercurial nu e permis de Git.

Următorul pas e să creăm noul nostru repository Git și să rulăm scriptul de export:

```console
$ git init /tmp/converted
$ cd /tmp/converted
$ /tmp/fast-export/hg-fast-export.sh -r /tmp/hg-repo -A /tmp/authors
```

Flag-ul `-r` îi spune lui hg-fast-export unde găsește repository-ul Mercurial pe care vrem să-l convertim, iar flag-ul `-A` îi spune unde găsește fișierul de mapare a autorilor (fișierele de mapare pentru branch-uri și tag-uri se dau cu flag-urile `-B` și, respectiv, `-T`).
Scriptul citește changeset-urile Mercurial și le transformă într-un script pentru funcția „fast-import” a lui Git (despre care vom vorbi în detaliu puțin mai târziu).
Durează puțin (deși e *mult* mai rapid decât ar fi prin rețea), iar output-ul e destul de vorbăreț:

```console
$ /tmp/fast-export/hg-fast-export.sh -r /tmp/hg-repo -A /tmp/authors
Loaded 4 authors
master: Exporting full revision 1/22208 with 13/0/0 added/changed/removed files
master: Exporting simple delta revision 2/22208 with 1/1/0 added/changed/removed files
master: Exporting simple delta revision 3/22208 with 0/1/0 added/changed/removed files
[…]
master: Exporting simple delta revision 22206/22208 with 0/4/0 added/changed/removed files
master: Exporting simple delta revision 22207/22208 with 0/2/0 added/changed/removed files
master: Exporting thorough delta revision 22208/22208 with 3/213/0 added/changed/removed files
Exporting tag [0.4c] at [hg r9] [git :10]
Exporting tag [0.4d] at [hg r16] [git :17]
[…]
Exporting tag [3.1-rc] at [hg r21926] [git :21927]
Exporting tag [3.1] at [hg r21973] [git :21974]
Issued 22315 commands
git-fast-import statistics:
---------------------------------------------------------------------
Alloc'd objects:     120000
Total objects:       115032 (    208171 duplicates                  )
      blobs  :        40504 (    205320 duplicates      26117 deltas of      39602 attempts)
      trees  :        52320 (      2851 duplicates      47467 deltas of      47599 attempts)
      commits:        22208 (         0 duplicates          0 deltas of          0 attempts)
      tags   :            0 (         0 duplicates          0 deltas of          0 attempts)
Total branches:         109 (         2 loads     )
      marks:        1048576 (     22208 unique    )
      atoms:           1952
Memory total:          7860 KiB
       pools:          2235 KiB
     objects:          5625 KiB
---------------------------------------------------------------------
pack_report: getpagesize()            =       4096
pack_report: core.packedGitWindowSize = 1073741824
pack_report: core.packedGitLimit      = 8589934592
pack_report: pack_used_ctr            =      90430
pack_report: pack_mmap_calls          =      46771
pack_report: pack_open_windows        =          1 /          1
pack_report: pack_mapped              =  340852700 /  340852700
---------------------------------------------------------------------

$ git shortlog -sn
   369  Bob Jones
   365  Joe Smith
```

Cam asta e tot.
Toate tag-urile Mercurial au fost transformate în tag-uri Git, iar branch-urile și bookmark-urile Mercurial au fost transformate în branch-uri Git.
Acum ești gata să dai push la repository în noua lui casă de pe server:

```console
$ git remote add origin git@my-git-server:myrepository.git
$ git push origin --all
```

### Perforce {#perforce}

Următorul sistem din care te vei uita cum să imporți e Perforce.
Cum am discutat mai sus, există două moduri prin care Git și Perforce pot vorbi între ele: git-p4 și Perforce Git Fusion.

#### Perforce Git Fusion {#perforce-git-fusion}

Git Fusion face procesul acesta destul de nedureros.
Doar configurează setările proiectului, mapările de utilizatori și branch-urile folosind un fișier de configurare (cum am discutat în [Git Fusion](#git-fusion)) și clonează repository-ul.
Git Fusion îți lasă ceva ce arată ca un repository Git nativ, care e apoi gata să-i dai push pe un hosting Git nativ, dacă vrei.
Ai putea chiar să folosești Perforce drept hosting Git, dacă îți place.

#### Git-p4 {#git-p4-1}

Git-p4 poate funcționa și ca unealtă de import.
Ca exemplu, vom importa proiectul Jam din Perforce Public Depot.
Ca să-ți configurezi clientul, trebuie să exporți variabila de mediu P4PORT ca să arate spre depot-ul Perforce:

```console
$ export P4PORT=public.perforce.com:1666
```

> [!NOTE]
> Ca să urmărești pașii, vei avea nevoie de un depot Perforce la care să te conectezi.
> Noi vom folosi depot-ul public de la public.perforce.com pentru exemple, dar poți folosi orice depot la care ai acces.

Rulează comanda `git p4 clone` ca să imporți proiectul Jam de pe serverul Perforce, dându-i depot-ul și calea proiectului, plus calea în care vrei să imporți proiectul:

```console
$ git-p4 clone //guest/perforce_software/jam@all p4import
Importing from //guest/perforce_software/jam@all into p4import
Initialized empty Git repository in /private/tmp/p4import/.git/
Import destination: refs/remotes/p4/master
Importing revision 9957 (100%)
```

Proiectul acesta are un singur branch, dar dacă ai branch-uri configurate cu branch views (sau doar un set de foldere), poți folosi flag-ul `--detect-branches` la `git p4 clone` ca să imporți și toate branch-urile proiectului.
Vezi [Lucrul cu branch-uri](#branching) pentru ceva mai multe detalii despre asta.

În acest moment aproape ai terminat.
Dacă intri în folderul `p4import` și rulezi `git log`, poți vedea munca importată:

```console
$ git log -2
commit e5da1c909e5db3036475419f6379f2c73710c4e6
Author: giles <giles@giles@perforce.com>
Date:   Wed Feb 8 03:13:27 2012 -0800

    Correction to line 355; change </UL> to </OL>.

    [git-p4: depot-paths = "//public/jam/src/": change = 8068]

commit aa21359a0a135dda85c50a7f7cf249e4f7b8fd98
Author: kwirth <kwirth@perforce.com>
Date:   Tue Jul 7 01:35:51 2009 -0800

    Fix spelling error on Jam doc page (cummulative -> cumulative).

    [git-p4: depot-paths = "//public/jam/src/": change = 7304]
```

Poți vedea că `git-p4` a lăsat un identificator în fiecare mesaj de commit.
E în regulă să păstrezi acel identificator acolo, în caz că mai târziu trebuie să te referi la numărul schimbării din Perforce.
Totuși, dacă vrei să ștergi identificatorul, acum e momentul s-o faci, înainte să începi să lucrezi în noul repository.
Poți folosi `git filter-branch` ca să ștergi toate șirurile de identificare deodată:

```console
$ git filter-branch --msg-filter 'sed -e "/^\[git-p4:/d"'
Rewrite e5da1c909e5db3036475419f6379f2c73710c4e6 (125/125)
Ref 'refs/heads/master' was rewritten
```

Dacă rulezi `git log`, poți vedea că toate checksum-urile SHA-1 ale commit-urilor s-au schimbat, dar șirurile `git-p4` nu mai sunt în mesajele de commit:

```console
$ git log -2
commit b17341801ed838d97f7800a54a6f9b95750839b7
Author: giles <giles@giles@perforce.com>
Date:   Wed Feb 8 03:13:27 2012 -0800

    Correction to line 355; change </UL> to </OL>.

commit 3e68c2e26cd89cb983eb52c024ecdfba1d6b3fff
Author: kwirth <kwirth@perforce.com>
Date:   Tue Jul 7 01:35:51 2009 -0800

    Fix spelling error on Jam doc page (cummulative -> cumulative).
```

Importul tău e gata să-i dai push pe noul tău server Git.

### Un importator personalizat {#a-custom-importer}

Dacă sistemul tău nu e unul dintre cele de mai sus, ar trebui să cauți un importator online. Există importatoare de calitate pentru multe alte sisteme, printre care CVS, Clear Case, Visual Source Safe, chiar și un folder cu arhive.
Dacă niciuna dintre aceste unelte nu merge pentru tine, ai o unealtă mai obscură sau ai nevoie din alt motiv de un proces de import mai personalizat, ar trebui să folosești `git fast-import`.
Comanda aceasta citește instrucțiuni simple din stdin ca să scrie anumite date Git.
E mult mai ușor să creezi obiecte Git așa decât să rulezi comenzile Git de nivel jos sau să încerci să scrii obiectele brute (vezi [Git pe dinăuntru](git-internals.md) pentru mai multe informații).
Așa, poți scrie un script de import care citește informațiile necesare din sistemul din care imporți și afișează instrucțiuni simple în stdout.
Poți apoi rula acest program și trimite output-ul lui prin pipe către `git fast-import`.

Ca să arătăm repede, vei scrie un importator simplu.
Să presupunem că lucrezi în `current`, îți faci backup la proiect copiind din când în când folderul într-un folder de backup cu dată, `back_YYYY_MM_DD`, și vrei să imporți asta în Git.
Structura folderelor tale arată așa:

```console
$ ls /opt/import_from
back_2014_01_02
back_2014_01_04
back_2014_01_14
back_2014_02_03
current
```

Ca să imporți un folder în Git, trebuie să-ți amintești cum își stochează Git datele.
Cum poate îți amintești, Git e în esență o listă înlănțuită de obiecte commit care arată spre un snapshot al conținutului.
Tot ce trebuie să faci e să-i spui lui `fast-import` care sunt snapshot-urile de conținut, ce date de commit arată spre ele și în ce ordine vin.
Strategia ta va fi să treci prin snapshot-uri unul câte unul și să creezi commit-uri cu conținutul fiecărui folder, legând fiecare commit de cel dinainte.

Ca în [Un exemplu de reguli impuse de Git](customizing-git.md#84-an-example-git-enforced-policy), vom scrie asta în Ruby, pentru că cu el lucrăm de obicei și de regulă se citește ușor.
Poți scrie destul de ușor exemplul acesta în orice limbaj cunoști. Trebuie doar să afișeze informațiile potrivite în `stdout`.
Și, dacă rulezi pe Windows, asta înseamnă că trebuie să ai grijă în mod special să nu pui carriage return (CR) la finalul liniilor. `git fast-import` e foarte pretențios: vrea doar line feed (LF), nu carriage return line feed (CRLF), cum folosește Windows.

Pentru început, intri în folderul țintă și identifici fiecare subfolder; fiecare e un snapshot pe care vrei să-l imporți ca un commit.
Vei intra în fiecare subfolder și vei afișa comenzile necesare ca să-l exporți.
Bucla ta principală de bază arată așa:

```ruby
last_mark = nil

# loop through the directories
Dir.chdir(ARGV[0]) do
  Dir.glob("*").each do |dir|
    next if File.file?(dir)

    # move into the target directory
    Dir.chdir(dir) do
      last_mark = print_export(dir, last_mark)
    end
  end
end
```

Rulezi `print_export` în fiecare folder; metoda primește manifestul și marcajul snapshot-ului de dinainte și îl întoarce pe cel al snapshot-ului curent; așa le poți lega cum trebuie.
„Mark” (marcaj) e termenul din `fast-import` pentru un identificator pe care îl dai unui commit; pe măsură ce creezi commit-uri, dai fiecăruia un marcaj pe care îl poți folosi ca să-l legi din alte commit-uri.
Așa că primul lucru de făcut în metoda ta `print_export` e să generezi un marcaj din numele folderului:

```ruby
mark = convert_dir_to_mark(dir)
```

Vei face asta creând un array de foldere și folosind indexul ca marcaj, pentru că un marcaj trebuie să fie un număr întreg.
Metoda ta arată așa:

```ruby
$marks = []
def convert_dir_to_mark(dir)
  if !$marks.include?(dir)
    $marks << dir
  end
  ($marks.index(dir) + 1).to_s
end
```

Acum că ai o reprezentare a commit-ului ca număr întreg, ai nevoie de o dată pentru metadatele commit-ului.
Pentru că data apare în numele folderului, o vei extrage de acolo.
Următoarea linie din fișierul tău `print_export` e:

```ruby
date = convert_dir_to_date(dir)
```

unde `convert_dir_to_date` e definită așa:

```ruby
def convert_dir_to_date(dir)
  if dir == 'current'
    return Time.now().to_i
  else
    dir = dir.gsub('back_', '')
    (year, month, day) = dir.split('_')
    return Time.local(year, month, day).to_i
  end
end
```

Asta întoarce o valoare întreagă pentru data fiecărui folder.
Ultima informație de metadate de care ai nevoie pentru fiecare commit sunt datele committer-ului, pe care le scrii direct în cod, într-o variabilă globală:

```ruby
$author = 'John Doe <john@example.com>'
```

Acum ești gata să începi să afișezi datele de commit pentru importatorul tău.
Informațiile de la început spun că definești un obiect commit și pe ce branch e, urmate de marcajul pe care l-ai generat, informațiile despre committer și mesajul de commit, apoi commit-ul de dinainte, dacă există.
Codul arată așa:

```ruby
# print the import information
puts 'commit refs/heads/master'
puts 'mark :' + mark
puts "committer #{$author} #{date} -0700"
export_data('imported from ' + dir)
puts 'from :' + last_mark if last_mark
```

Scrii direct în cod fusul orar (-0700) pentru că așa e simplu.
Dacă imporți din alt sistem, trebuie să dai fusul orar ca decalaj (offset).
Mesajul de commit trebuie scris într-un format special:

```text
data (size)\n(contents)
```

Formatul e alcătuit din cuvântul data, mărimea datelor de citit, un rând nou și, la final, datele.
Pentru că trebuie să folosești același format ca să dai mai târziu conținutul fișierelor, creezi o metodă ajutătoare, `export_data`:

```ruby
def export_data(string)
  print "data #{string.size}\n#{string}"
end
```

Tot ce a mai rămas e să dai conținutul fișierelor pentru fiecare snapshot.
E ușor, pentru că ai fiecare snapshot într-un folder. Poți afișa comanda `deleteall`, urmată de conținutul fiecărui fișier din folder.
Git va înregistra apoi fiecare snapshot cum trebuie:

```ruby
puts 'deleteall'
Dir.glob("**/*").each do |file|
  next if !File.file?(file)
  inline_data(file)
end
```

Notă: pentru că multe sisteme își văd reviziile ca schimbări de la un commit la altul, fast-import poate primi la fiecare commit și comenzi care spun ce fișiere au fost adăugate, șterse sau modificate și care e noul conținut.
Ai putea calcula diferențele dintre snapshot-uri și să dai doar aceste date, dar e mai complicat. Mai bine îi dai lui Git toate datele și îl lași pe el să se descurce.
Dacă asta se potrivește mai bine cu datele tale, citește pagina de manual a lui `fast-import` pentru detalii despre cum îți dai datele în felul acesta.

Formatul în care listezi conținutul fișierelor noi sau dai un fișier modificat cu noul conținut e următorul:

```text
M 644 inline path/to/file
data (size)
(file contents)
```

Aici, 644 e modul (dacă ai fișiere executabile, trebuie să le detectezi și să dai în schimb 755), iar inline spune că vei lista conținutul imediat după această linie.
Metoda ta `inline_data` arată așa:

```ruby
def inline_data(file, code = 'M', mode = '644')
  content = File.read(file)
  puts "#{code} #{mode} inline #{file}"
  export_data(content)
end
```

Refolosești metoda `export_data` pe care ai definit-o mai devreme, pentru că e la fel ca felul în care ai dat datele mesajului de commit.

Ultimul lucru pe care trebuie să-l faci e să întorci marcajul curent, ca să poată fi dat mai departe la următoarea iterație:

```ruby
return mark
```

> [!NOTE]
> Dacă rulezi pe Windows, trebuie să te asiguri că adaugi un pas în plus.
> Cum am spus mai devreme, Windows folosește CRLF pentru caracterele de rând nou, în timp ce `git fast-import` așteaptă doar LF.
> Ca să ocolești problema și să-l faci pe `git fast-import` fericit, trebuie să-i spui lui ruby să folosească LF în loc de CRLF:
>
> ```ruby
> $stdout.binmode
> ```

Asta e tot.
Iată scriptul întreg:

```ruby
#!/usr/bin/env ruby

$stdout.binmode
$author = "John Doe <john@example.com>"

$marks = []
def convert_dir_to_mark(dir)
    if !$marks.include?(dir)
        $marks << dir
    end
    ($marks.index(dir)+1).to_s
end

def convert_dir_to_date(dir)
    if dir == 'current'
        return Time.now().to_i
    else
        dir = dir.gsub('back_', '')
        (year, month, day) = dir.split('_')
        return Time.local(year, month, day).to_i
    end
end

def export_data(string)
    print "data #{string.size}\n#{string}"
end

def inline_data(file, code='M', mode='644')
    content = File.read(file)
    puts "#{code} #{mode} inline #{file}"
    export_data(content)
end

def print_export(dir, last_mark)
    date = convert_dir_to_date(dir)
    mark = convert_dir_to_mark(dir)

    puts 'commit refs/heads/master'
    puts "mark :#{mark}"
    puts "committer #{$author} #{date} -0700"
    export_data("imported from #{dir}")
    puts "from :#{last_mark}" if last_mark

    puts 'deleteall'
    Dir.glob("**/*").each do |file|
        next if !File.file?(file)
        inline_data(file)
    end
    mark
end

# Loop through the directories
last_mark = nil
Dir.chdir(ARGV[0]) do
    Dir.glob("*").each do |dir|
        next if File.file?(dir)

        # move into the target directory
        Dir.chdir(dir) do
            last_mark = print_export(dir, last_mark)
        end
    end
end
```

Dacă rulezi acest script, vei obține un conținut care arată cam așa:

```console
$ ruby import.rb /opt/import_from
commit refs/heads/master
mark :1
committer John Doe <john@example.com> 1388649600 -0700
data 29
imported from back_2014_01_02deleteall
M 644 inline README.md
data 28
# Hello

This is my readme.
commit refs/heads/master
mark :2
committer John Doe <john@example.com> 1388822400 -0700
data 29
imported from back_2014_01_04from :1
deleteall
M 644 inline main.rb
data 34
#!/bin/env ruby

puts "Hey there"
M 644 inline README.md
(...)
```

Ca să rulezi importatorul, trimite acest output prin pipe către `git fast-import`, stând în folderul Git în care vrei să imporți.
Poți crea un folder nou și rula `git init` în el ca punct de plecare, apoi rulezi scriptul:

```console
$ git init
Initialized empty Git repository in /opt/import_to/.git/
$ ruby import.rb /opt/import_from | git fast-import
git-fast-import statistics:
---------------------------------------------------------------------
Alloc'd objects:       5000
Total objects:           13 (         6 duplicates                  )
      blobs  :            5 (         4 duplicates          3 deltas of          5 attempts)
      trees  :            4 (         1 duplicates          0 deltas of          4 attempts)
      commits:            4 (         1 duplicates          0 deltas of          0 attempts)
      tags   :            0 (         0 duplicates          0 deltas of          0 attempts)
Total branches:           1 (         1 loads     )
      marks:           1024 (         5 unique    )
      atoms:              2
Memory total:          2344 KiB
       pools:          2110 KiB
     objects:           234 KiB
---------------------------------------------------------------------
pack_report: getpagesize()            =       4096
pack_report: core.packedGitWindowSize = 1073741824
pack_report: core.packedGitLimit      = 8589934592
pack_report: pack_used_ctr            =         10
pack_report: pack_mmap_calls          =          5
pack_report: pack_open_windows        =          2 /          2
pack_report: pack_mapped              =       1457 /       1457
---------------------------------------------------------------------
```

După cum vezi, când se termină cu succes, îți dă o grămadă de statistici despre ce a făcut.
În cazul acesta, ai importat în total 13 obiecte pentru 4 commit-uri într-un branch.
Acum poți rula `git log` ca să vezi noul istoric:

```console
$ git log -2
commit 3caa046d4aac682a55867132ccdfbe0d3fdee498
Author: John Doe <john@example.com>
Date:   Tue Jul 29 19:39:04 2014 -0700

    imported from current

commit 4afc2b945d0d3c8cd00556fbe2e8224569dc9def
Author: John Doe <john@example.com>
Date:   Mon Feb 3 01:00:00 2014 -0700

    imported from back_2014_02_03
```

Gata, un repository Git frumos și curat.
E important de reținut că nu s-a făcut checkout la nimic. La început nu ai niciun fișier în folderul de lucru.
Ca să le ai, trebuie să-ți resetezi branch-ul la locul unde e acum `master`:

```console
$ ls
$ git reset --hard master
HEAD is now at 3caa046 imported from current
$ ls
README.md main.rb
```

Poți face mult mai multe cu unealta `fast-import`: să lucrezi cu moduri diferite, date binare, mai multe branch-uri și merge-uri, tag-uri, indicatori de progres și altele.
Câteva exemple de scenarii mai complexe găsești în folderul `contrib/fast-import` din codul sursă al lui Git.

## 9.3 Rezumat {#93-summary}

Acum ar trebui să te simți în largul tău când folosești Git drept client pentru alte sisteme de control al versiunilor sau când imporți în Git aproape orice repository existent, fără să pierzi date.
În capitolul următor, vom acoperi mecanismele interne brute ale lui Git, ca să poți modela fiecare byte în parte, dacă e nevoie.
