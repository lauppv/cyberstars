# Git pe dinăuntru {#git-internals}

Poate ai sărit la acest capitol de la unul mult mai devreme, sau poate ai ajuns aici după ce ai citit în ordine toată cartea până în acest punct. În ambele cazuri, aici vom trece prin felul în care funcționează Git pe dinăuntru și cum e implementat.
Am descoperit că înțelegerea acestor informații e esențială ca să apreciezi cât de util și de puternic e Git, dar alții ne-au spus că pot fi confuze și inutil de complicate pentru începători.
De aceea, am făcut din această discuție ultimul capitol al cărții, ca să-l poți citi mai devreme sau mai târziu în procesul tău de învățare.
Te lăsăm pe tine să decizi.

Acum că ești aici, hai să începem.
Mai întâi, dacă nu e încă clar, Git e în esență un sistem de fișiere adresabil prin conținut (content-addressable filesystem), cu o interfață de VCS scrisă peste el.
Vei afla imediat mai multe despre ce înseamnă asta.

În primele zile ale lui Git (mai ales înainte de 1.5), interfața cu utilizatorul era mult mai complicată, pentru că punea accentul pe acest sistem de fișiere și nu pe un VCS șlefuit.
În ultimii ani, interfața a fost rafinată până a ajuns la fel de curată și de ușor de folosit ca orice alt sistem; totuși, persistă stereotipul despre interfața Git de la început, care era complicată și greu de învățat.

Stratul sistemului de fișiere adresabil prin conținut e uimitor de tare, așa că îl vom acoperi primul în acest capitol; apoi vei afla despre mecanismele de transport și despre sarcinile de întreținere a repository-ului cu care s-ar putea să ai de-a face la un moment dat.

## 10.1 Plumbing și porcelain {#101-plumbing-and-porcelain}

Cartea aceasta acoperă în principal cum să folosești Git cu vreo 30 de subcomenzi, ca `checkout`, `branch`, `remote` și așa mai departe.
Dar pentru că Git a fost la început o trusă de unelte pentru un sistem de control al versiunilor, și nu un VCS complet și prietenos, are o serie de subcomenzi care fac munca de nivel jos și au fost gândite să fie înlănțuite în stil UNIX sau apelate din scripturi.
Aceste comenzi sunt numite în general comenzile „plumbing” (instalațiile, țevăria) ale lui Git, iar comenzile mai prietenoase se numesc comenzi „porcelain” (porțelanul, partea la vedere).

Cum probabil ai observat deja, primele nouă capitole ale cărții se ocupă aproape exclusiv de comenzi porcelain.
Dar în acest capitol vei lucra mai ales cu comenzile plumbing de nivel jos, pentru că îți dau acces la mecanismele interne ale lui Git și te ajută să vezi cum și de ce face Git ce face.
Multe dintre aceste comenzi nu sunt făcute să fie folosite de mână în linia de comandă, ci mai degrabă ca piese de construcție pentru unelte noi și scripturi personalizate.

Când rulezi `git init` într-un folder nou sau existent, Git creează folderul `.git`, unde se află aproape tot ce stochează și manipulează Git.
Dacă vrei să faci o copie de siguranță sau o clonă a repository-ului tău, copierea acestui singur folder în altă parte îți dă aproape tot ce îți trebuie.
Tot capitolul acesta se ocupă, practic, de ce poți vedea în acest folder.
Iată cum arată de obicei un folder `.git` proaspăt inițializat:

```console
$ ls -F1
config
description
HEAD
hooks/
info/
objects/
refs/
```

În funcție de versiunea ta de Git, s-ar putea să vezi acolo și alt conținut, dar acesta e un repository proaspăt creat cu `git init`. Asta vezi implicit.
Fișierul `description` e folosit doar de programul GitWeb, așa că nu-ți face griji pentru el.
Fișierul `config` conține opțiunile de configurare specifice proiectului tău, iar folderul `info` păstrează un fișier global de excludere pentru tiparele ignorate pe care nu vrei să le urmărești într-un fișier `.gitignore`.
Folderul `hooks` conține scripturile tale de hook pe client sau pe server, despre care vorbim în detaliu în [Hook-urile Git](customizing-git.md#83-git-hooks).

Rămân patru intrări importante: fișierele `HEAD` și `index` (care încă nu a fost creat), plus folderele `objects` și `refs`.
Acestea sunt părțile de bază ale lui Git.
Folderul `objects` stochează tot conținutul bazei tale de date, folderul `refs` stochează pointeri către obiectele commit din acele date (branch-uri, tag-uri, remote-uri și altele), fișierul `HEAD` arată spre branch-ul pe care ai făcut checkout acum, iar fișierul `index` e locul unde Git stochează informațiile despre zona ta de staging.
Acum te vei uita în detaliu la fiecare dintre aceste părți, ca să vezi cum funcționează Git.

## 10.2 Obiectele Git {#102-git-objects}

Git e un sistem de fișiere adresabil prin conținut.
Super.
Și ce înseamnă asta?
Înseamnă că în inima lui Git stă un simplu depozit de date de tip cheie-valoare.
Asta înseamnă că poți pune orice fel de conținut într-un repository Git, iar Git îți va da înapoi o cheie unică pe care o poți folosi mai târziu ca să recuperezi acel conținut.

Ca demonstrație, hai să ne uităm la comanda plumbing `git hash-object`, care primește niște date, le stochează în folderul tău `.git/objects` (*baza de date de obiecte*) și îți dă înapoi cheia unică ce se referă acum la acel obiect de date.

Mai întâi, inițializezi un repository Git nou și verifici că (cum era de așteptat) nu e nimic în folderul `objects`:

```console
$ git init test
Initialized empty Git repository in /tmp/test/.git/
$ cd test
$ find .git/objects
.git/objects
.git/objects/info
.git/objects/pack
$ find .git/objects -type f
```

Git a inițializat folderul `objects` și a creat în el subfolderele `pack` și `info`, dar nu există fișiere obișnuite.
Acum hai să folosim `git hash-object` ca să creăm un obiect de date nou și să-l stocăm de mână în noua ta bază de date Git:

```console
$ echo 'test content' | git hash-object -w --stdin
d670460b4b4aece5915caf5c68d12f560a9fe3e4
```

În forma cea mai simplă, `git hash-object` ar lua conținutul pe care i l-ai dat și ar întoarce doar cheia unică *care ar fi* folosită ca să-l stocheze în baza ta de date Git.
Opțiunea `-w` îi spune apoi comenzii să nu întoarcă doar cheia, ci să și scrie acel obiect în baza de date.
În sfârșit, opțiunea `--stdin` îi spune lui `git hash-object` să ia conținutul de procesat din stdin; altfel, comanda s-ar aștepta ca la finalul ei să primească drept argument numele unui fișier care conține conținutul de folosit.

Ieșirea comenzii de mai sus e un hash (checksum) de 40 de caractere.
Acesta e hash-ul SHA-1, un checksum al conținutului pe care îl stochezi plus un antet, despre care vei afla imediat.
Acum poți vedea cum și-a stocat Git datele:

```console
$ find .git/objects -type f
.git/objects/d6/70460b4b4aece5915caf5c68d12f560a9fe3e4
```

Dacă te uiți din nou în folderul tău `objects`, vezi că acum conține un fișier pentru acel conținut nou.
Așa stochează Git conținutul la început: câte un fișier pentru fiecare bucată de conținut, numit după checksum-ul SHA-1 al conținutului și al antetului său.
Subfolderul are ca nume primele 2 caractere ale SHA-1-ului, iar numele fișierului e format din celelalte 38 de caractere.

Odată ce ai conținut în baza de date de obiecte, îl poți examina cu comanda `git cat-file`.
Comanda aceasta e un fel de briceag elvețian pentru inspectarea obiectelor Git.
Dacă îi dai `-p` lui `cat-file`, comanda își dă seama mai întâi de tipul conținutului, apoi îl afișează cum trebuie:

```console
$ git cat-file -p d670460b4b4aece5915caf5c68d12f560a9fe3e4
test content
```

Acum poți adăuga conținut în Git și îl poți scoate din nou.
Poți face asta și cu conținut din fișiere.
De exemplu, poți face un control simplu al versiunilor pentru un fișier.
Mai întâi, creează un fișier nou și salvează-i conținutul în baza ta de date:

```console
$ echo 'version 1' > test.txt
$ git hash-object -w test.txt
83baae61804e65cc73a7201a7252750c76066a30
```

Apoi scrie un conținut nou în fișier și salvează-l din nou:

```console
$ echo 'version 2' > test.txt
$ git hash-object -w test.txt
1f7a7a472abf3dd9643fd615f6da379c4acb3e3a
```

Baza ta de date de obiecte conține acum ambele versiuni ale acestui fișier nou (plus primul conținut pe care l-ai stocat acolo):

```console
$ find .git/objects -type f
.git/objects/1f/7a7a472abf3dd9643fd615f6da379c4acb3e3a
.git/objects/83/baae61804e65cc73a7201a7252750c76066a30
.git/objects/d6/70460b4b4aece5915caf5c68d12f560a9fe3e4
```

Acum poți șterge copia locală a fișierului `test.txt`, apoi poți folosi Git ca să recuperezi din baza de date de obiecte fie prima versiune pe care ai salvat-o:

```console
$ git cat-file -p 83baae61804e65cc73a7201a7252750c76066a30 > test.txt
$ cat test.txt
version 1
```

fie a doua versiune:

```console
$ git cat-file -p 1f7a7a472abf3dd9643fd615f6da379c4acb3e3a > test.txt
$ cat test.txt
version 2
```

Dar nu e practic să ții minte cheia SHA-1 a fiecărei versiuni a fișierului; în plus, nu stochezi în sistem numele fișierului, ci doar conținutul.
Acest tip de obiect se numește *blob*.
Poți să-l pui pe Git să-ți spună tipul oricărui obiect din Git, dându-i cheia lui SHA-1, cu `git cat-file -t`:

```console
$ git cat-file -t 1f7a7a472abf3dd9643fd615f6da379c4acb3e3a
blob
```

### Obiecte tree {#tree-objects}

Următorul tip de obiect Git pe care îl vom examina e *tree*-ul, care rezolvă problema stocării numelui de fișier și îți permite, în plus, să stochezi un grup de fișiere împreună.
Git stochează conținutul într-un mod asemănător cu un sistem de fișiere UNIX, dar puțin simplificat.
Tot conținutul e stocat ca obiecte tree și blob, tree-urile corespunzând intrărilor de folder din UNIX, iar blob-urile corespunzând mai mult sau mai puțin inode-urilor sau conținutului fișierelor.
Un singur obiect tree conține una sau mai multe intrări, fiecare fiind hash-ul SHA-1 al unui blob sau al unui subtree, împreună cu modul, tipul și numele de fișier asociate.
De exemplu, să zicem că ai un proiect în care cel mai recent tree arată cam așa:

```console
$ git cat-file -p master^{tree}
100644 blob a906cb2a4a904a152e80877d4088654daad0c859      README
100644 blob 8f94139338f9404f26296befa88755fc2598c289      Rakefile
040000 tree 99f1a6d12cb4b6f19c8655fca46c3ecf317074e0      lib
```

Sintaxa `master^{tree}` indică obiectul tree spre care arată ultimul commit de pe branch-ul tău `master`.
Observă că subfolderul `lib` nu e un blob, ci un pointer către un alt tree:

```console
$ git cat-file -p 99f1a6d12cb4b6f19c8655fca46c3ecf317074e0
100644 blob 47c6340d6459e05787f644c2447d2595f5d3a54b      simplegit.rb
```

> [!NOTE]
> În funcție de shell-ul pe care îl folosești, s-ar putea să dai de erori când folosești sintaxa `master^{tree}`.
>
> În CMD pe Windows, caracterul `^` e folosit pentru escaping, așa că trebuie să-l dublezi ca să eviți asta: `git cat-file -p master^^{tree}`.
> Când folosești PowerShell, parametrii care conțin caracterele `{}` trebuie puși între ghilimele, ca parametrul să nu fie interpretat greșit: `git cat-file -p 'master^{tree}'`.
>
> Dacă folosești ZSH, caracterul `^` e folosit pentru globbing, așa că trebuie să pui toată expresia între ghilimele: `git cat-file -p "master^{tree}"`.

Conceptual, datele pe care le stochează Git arată cam așa:

![Versiunea simplă a modelului de date Git](pictures/data-model-1.png "Figura 173. Versiunea simplă a modelului de date Git")

Poți să-ți creezi destul de ușor propriul tree.
În mod normal, Git creează un tree luând starea zonei tale de staging, adică a indexului, și scriind din ea o serie de obiecte tree.
Deci, ca să creezi un obiect tree, trebuie mai întâi să pregătești un index punând niște fișiere în staging.
Ca să creezi un index cu o singură intrare (prima versiune a fișierului tău `test.txt`), poți folosi comanda plumbing `git update-index`.
Folosești comanda aceasta ca să adaugi artificial versiunea mai veche a fișierului `test.txt` într-o zonă de staging nouă.
Trebuie să-i dai opțiunea `--add`, pentru că fișierul nu există încă în zona ta de staging (nici măcar nu ai încă o zonă de staging pregătită), și `--cacheinfo`, pentru că fișierul pe care îl adaugi nu e în folderul tău, ci în baza de date.
Apoi specifici modul, SHA-1-ul și numele fișierului:

```console
$ git update-index --add --cacheinfo 100644 \
  83baae61804e65cc73a7201a7252750c76066a30 test.txt
```

În cazul acesta, specifici modul `100644`, care înseamnă că e un fișier normal.
Alte opțiuni sunt `100755`, care înseamnă că e un fișier executabil, și `120000`, care indică o legătură simbolică (symbolic link).
Modul e preluat din modurile obișnuite din UNIX, dar e mult mai puțin flexibil. Aceste trei moduri sunt singurele valide pentru fișiere (blob-uri) în Git (deși pentru foldere și submodule se folosesc alte moduri).

Acum poți folosi `git write-tree` ca să scrii zona de staging într-un obiect tree.
Nu e nevoie de opțiunea `-w`. Apelarea acestei comenzi creează automat un obiect tree din starea indexului, dacă acel tree nu există încă:

```console
$ git write-tree
d8329fc1cc938780ffdd9f94e0d364e0ea74f579
$ git cat-file -p d8329fc1cc938780ffdd9f94e0d364e0ea74f579
100644 blob 83baae61804e65cc73a7201a7252750c76066a30      test.txt
```

Poți verifica și că acesta e un obiect tree, folosind aceeași comandă `git cat-file` pe care ai văzut-o mai devreme:

```console
$ git cat-file -t d8329fc1cc938780ffdd9f94e0d364e0ea74f579
tree
```

Acum vei crea un tree nou cu a doua versiune a lui `test.txt` și, în plus, cu un fișier nou:

```console
$ echo 'new file' > new.txt
$ git update-index --cacheinfo 100644 \
  1f7a7a472abf3dd9643fd615f6da379c4acb3e3a test.txt
$ git update-index --add new.txt
```

Zona ta de staging are acum noua versiune a lui `test.txt`, plus fișierul nou `new.txt`.
Scrie acel tree (adică înregistrezi starea zonei de staging, sau a indexului, într-un obiect tree) și vezi cum arată:

```console
$ git write-tree
0155eb4229851634a0f03eb265b69f5a2d56f341
$ git cat-file -p 0155eb4229851634a0f03eb265b69f5a2d56f341
100644 blob fa49b077972391ad58037050f2a75f74e3671e92      new.txt
100644 blob 1f7a7a472abf3dd9643fd615f6da379c4acb3e3a      test.txt
```

Observă că acest tree are ambele intrări de fișier și, de asemenea, că SHA-1-ul lui `test.txt` e SHA-1-ul „versiunii 2” de mai devreme (`1f7a7a`).
Doar de distracție, vei adăuga primul tree ca subfolder în acesta.
Poți citi tree-uri în zona ta de staging apelând `git read-tree`.
În cazul acesta, poți citi un tree existent în zona de staging ca subtree, folosind opțiunea `--prefix` cu această comandă:

```console
$ git read-tree --prefix=bak d8329fc1cc938780ffdd9f94e0d364e0ea74f579
$ git write-tree
3c4e9cd789d88d8d89c1073707c3585e41b0e614
$ git cat-file -p 3c4e9cd789d88d8d89c1073707c3585e41b0e614
040000 tree d8329fc1cc938780ffdd9f94e0d364e0ea74f579      bak
100644 blob fa49b077972391ad58037050f2a75f74e3671e92      new.txt
100644 blob 1f7a7a472abf3dd9643fd615f6da379c4acb3e3a      test.txt
```

Dacă ai crea un folder de lucru din tree-ul nou pe care tocmai l-ai scris, ai obține cele două fișiere la nivelul de sus al folderului de lucru și un subfolder numit `bak`, care ar conține prima versiune a fișierului `test.txt`.
Poți să-ți imaginezi datele pe care le conține Git pentru aceste structuri cam așa:

![Structura conținutului datelor tale Git de acum](pictures/data-model-2.png "Figura 174. Structura conținutului datelor tale Git de acum")

### Obiecte commit {#commit-objects}

Dacă ai făcut tot ce e mai sus, acum ai trei tree-uri care reprezintă diferitele snapshot-uri ale proiectului pe care vrei să le urmărești, dar problema de mai devreme rămâne: trebuie să ții minte toate cele trei valori SHA-1 ca să-ți poți aminti snapshot-urile.
În plus, nu ai nicio informație despre cine a salvat snapshot-urile, când au fost salvate sau de ce au fost salvate.
Acestea sunt informațiile de bază pe care le stochează pentru tine obiectul commit.

Ca să creezi un obiect commit, apelezi `commit-tree` și specifici SHA-1-ul unui singur tree și ce obiecte commit, dacă există, au venit direct înaintea lui.
Începe cu primul tree pe care l-ai scris:

```console
$ echo 'First commit' | git commit-tree d8329f
fdf4fc3344e67ab068f836878b6c4951e3b15f3d
```

> [!NOTE]
> Vei obține o altă valoare de hash, din cauza momentului diferit al creării și a datelor diferite despre autor.
> Mai mult, deși în principiu orice obiect commit poate fi reprodus exact pe baza acestor date, din motive istorice legate de felul în care a fost construită cartea, hash-urile de commit tipărite s-ar putea să nu corespundă commit-urilor date.
> Mai departe în acest capitol, înlocuiește hash-urile de commit și de tag cu propriile tale checksum-uri.

Acum te poți uita la noul tău obiect commit cu `git cat-file`:

```console
$ git cat-file -p fdf4fc3
tree d8329fc1cc938780ffdd9f94e0d364e0ea74f579
author Scott Chacon <schacon@gmail.com> 1243040974 -0700
committer Scott Chacon <schacon@gmail.com> 1243040974 -0700

First commit
```

Formatul unui obiect commit e simplu: specifică tree-ul de pe nivelul de sus pentru snapshot-ul proiectului din acel moment; commit-urile părinte, dacă există (obiectul commit descris mai sus nu are niciun părinte); informațiile despre autor și committer (care folosesc setările tale de configurare `user.name` și `user.email` și o marcă de timp); o linie goală, iar apoi mesajul commit-ului.

Apoi vei scrie celelalte două obiecte commit, fiecare făcând referire la commit-ul care a venit direct înaintea lui:

```console
$ echo 'Second commit' | git commit-tree 0155eb -p fdf4fc3
cac0cab538b970a37ea1e769cbbde608743bc96d
$ echo 'Third commit'  | git commit-tree 3c4e9c -p cac0cab
1a410efbd13591db07496601ebc7a059dd55cfe9
```

Fiecare dintre cele trei obiecte commit arată spre unul dintre cele trei tree-uri de snapshot pe care le-ai creat.
Destul de ciudat, acum ai un istoric Git adevărat, pe care îl poți vedea cu comanda `git log`, dacă o rulezi pe SHA-1-ul ultimului commit:

```console
$ git log --stat 1a410e
commit 1a410efbd13591db07496601ebc7a059dd55cfe9
Author: Scott Chacon <schacon@gmail.com>
Date:   Fri May 22 18:15:24 2009 -0700

	Third commit

 bak/test.txt | 1 +
 1 file changed, 1 insertion(+)

commit cac0cab538b970a37ea1e769cbbde608743bc96d
Author: Scott Chacon <schacon@gmail.com>
Date:   Fri May 22 18:14:29 2009 -0700

	Second commit

 new.txt  | 1 +
 test.txt | 2 +-
 2 files changed, 2 insertions(+), 1 deletion(-)

commit fdf4fc3344e67ab068f836878b6c4951e3b15f3d
Author: Scott Chacon <schacon@gmail.com>
Date:   Fri May 22 18:09:34 2009 -0700

    First commit

 test.txt | 1 +
 1 file changed, 1 insertion(+)
```

Uimitor.
Tocmai ai făcut operațiile de nivel jos ca să construiești un istoric Git fără să folosești vreuna dintre comenzile de suprafață.
În esență, asta face Git când rulezi comenzile `git add` și `git commit`. Stochează blob-uri pentru fișierele care s-au schimbat, actualizează indexul, scrie tree-uri și scrie obiecte commit care fac referire la tree-urile de pe nivelul de sus și la commit-urile care au venit imediat înaintea lor.
Aceste trei obiecte Git principale (blob-ul, tree-ul și commit-ul) sunt stocate la început ca fișiere separate în folderul tău `.git/objects`.
Iată acum toate obiectele din folderul de exemplu, cu comentarii despre ce stochează:

```console
$ find .git/objects -type f
.git/objects/01/55eb4229851634a0f03eb265b69f5a2d56f341 # tree 2
.git/objects/1a/410efbd13591db07496601ebc7a059dd55cfe9 # commit 3
.git/objects/1f/7a7a472abf3dd9643fd615f6da379c4acb3e3a # test.txt v2
.git/objects/3c/4e9cd789d88d8d89c1073707c3585e41b0e614 # tree 3
.git/objects/83/baae61804e65cc73a7201a7252750c76066a30 # test.txt v1
.git/objects/ca/c0cab538b970a37ea1e769cbbde608743bc96d # commit 2
.git/objects/d6/70460b4b4aece5915caf5c68d12f560a9fe3e4 # 'test content'
.git/objects/d8/329fc1cc938780ffdd9f94e0d364e0ea74f579 # tree 1
.git/objects/fa/49b077972391ad58037050f2a75f74e3671e92 # new.txt
.git/objects/fd/f4fc3344e67ab068f836878b6c4951e3b15f3d # commit 1
```

Dacă urmărești toți pointerii interni, obții un graf de obiecte cam ca acesta:

![Toate obiectele accesibile din folderul tău Git](pictures/data-model-3.png "Figura 175. Toate obiectele accesibile din folderul tău Git")

### Stocarea obiectelor {#object-storage}

Am pomenit mai devreme că împreună cu fiecare obiect pe care îl salvezi în baza de date de obiecte Git e stocat un antet.
Hai să luăm un minut ca să vedem cum își stochează Git obiectele.
Vei vedea cum să stochezi un obiect blob (în cazul acesta, șirul „what is up, doc?”) în mod interactiv, în limbajul de scripting Ruby.

Poți porni modul interactiv Ruby cu comanda `irb`:

```console
$ irb
>> content = "what is up, doc?"
=> "what is up, doc?"
```

Git construiește mai întâi un antet care începe prin a identifica tipul obiectului, în cazul acesta un blob.
La această primă parte a antetului, Git adaugă un spațiu urmat de dimensiunea conținutului în octeți și, la final, un octet nul:

```console
>> header = "blob #{content.bytesize}\0"
=> "blob 16\u0000"
```

Git concatenează antetul și conținutul original, apoi calculează checksum-ul SHA-1 al acestui conținut nou.
Poți calcula valoarea SHA-1 a unui șir în Ruby incluzând biblioteca de digest SHA1 cu comanda `require` și apoi apelând `Digest::SHA1.hexdigest()` cu șirul respectiv:

```console
>> store = header + content
=> "blob 16\u0000what is up, doc?"
>> require 'digest/sha1'
=> true
>> sha1 = Digest::SHA1.hexdigest(store)
=> "bd9dbf5aae1a3862dd1526723246b20206e5fc37"
```

Hai să comparăm asta cu ieșirea lui `git hash-object`.
Aici folosim `echo -n` ca să nu se adauge un caracter de linie nouă la intrare.

```console
$ echo -n "what is up, doc?" | git hash-object --stdin
bd9dbf5aae1a3862dd1526723246b20206e5fc37
```

Git comprimă conținutul nou cu zlib, lucru pe care îl poți face în Ruby cu biblioteca zlib.
Mai întâi trebuie să încarci biblioteca cu require, apoi să rulezi `Zlib::Deflate.deflate()` pe conținut:

```console
>> require 'zlib'
=> true
>> zlib_content = Zlib::Deflate.deflate(store)
=> "x\x9CK\xCA\xC9OR04c(\xCFH,Q\xC8,V(-\xD0QH\xC9O\xB6\a\x00_\x1C\a\x9D"
```

În sfârșit, vei scrie conținutul comprimat cu zlib într-un obiect pe disc.
Vei stabili calea obiectului pe care vrei să-l scrii (primele două caractere ale valorii SHA-1 sunt numele subfolderului, iar ultimele 38 de caractere sunt numele fișierului din acel folder).
În Ruby, poți folosi funcția `FileUtils.mkdir_p()` ca să creezi subfolderul, dacă nu există.
Apoi deschide fișierul cu `File.open()` și scrie în el conținutul comprimat mai devreme cu zlib, apelând `write()` pe handle-ul de fișier obținut:

```console
>> path = '.git/objects/' + sha1[0,2] + '/' + sha1[2,38]
=> ".git/objects/bd/9dbf5aae1a3862dd1526723246b20206e5fc37"
>> require 'fileutils'
=> true
>> FileUtils.mkdir_p(File.dirname(path))
=> ".git/objects/bd"
>> File.open(path, 'w') { |f| f.write zlib_content }
=> 32
```

Hai să verificăm conținutul obiectului cu `git cat-file`:

```console
---
$ git cat-file -p bd9dbf5aae1a3862dd1526723246b20206e5fc37
what is up, doc?
---
```

Asta e tot: ai creat un obiect blob Git valid.

Toate obiectele Git sunt stocate la fel, doar cu tipuri diferite. În loc de șirul blob, antetul va începe cu commit sau tree.
De asemenea, deși conținutul unui blob poate fi aproape orice, conținutul unui commit sau al unui tree are un format foarte precis.

## 10.3 Referințele Git {#103-git-references}

Dacă te-ar interesa să vezi istoricul repository-ului tău accesibil, să zicem, din commit-ul `1a410e`, ai putea rula ceva de genul `git log 1a410e` ca să afișezi acel istoric, dar tot ar trebui să ții minte că `1a410e` e commit-ul pe care vrei să-l folosești ca punct de plecare pentru acel istoric.
În schimb, ar fi mai ușor dacă ai avea un fișier în care să stochezi acea valoare SHA-1 sub un nume simplu, ca să poți folosi numele simplu în loc de valoarea SHA-1 brută.

În Git, aceste nume simple se numesc „referințe” sau „ref-uri”; fișierele care conțin acele valori SHA-1 le găsești în folderul `.git/refs`.
În proiectul de acum, folderul acesta nu conține niciun fișier, dar conține o structură simplă:

```console
$ find .git/refs
.git/refs
.git/refs/heads
.git/refs/tags
$ find .git/refs -type f
```

Ca să creezi o referință nouă care să te ajute să ții minte unde e ultimul tău commit, tehnic poți face ceva la fel de simplu ca asta:

```console
$ echo 1a410efbd13591db07496601ebc7a059dd55cfe9 > .git/refs/heads/master
```

Acum poți folosi referința de head pe care tocmai ai creat-o în locul valorii SHA-1 în comenzile tale Git:

```console
$ git log --pretty=oneline master
1a410efbd13591db07496601ebc7a059dd55cfe9 Third commit
cac0cab538b970a37ea1e769cbbde608743bc96d Second commit
fdf4fc3344e67ab068f836878b6c4951e3b15f3d First commit
```

Nu ești încurajat să editezi direct fișierele de referință; în schimb, Git îți pune la dispoziție comanda mai sigură `git update-ref`, pentru când vrei să actualizezi o referință:

```console
$ git update-ref refs/heads/master 1a410efbd13591db07496601ebc7a059dd55cfe9
```

Practic, asta e un branch în Git: un simplu pointer sau o referință către capul (head) unei linii de lucru.
Ca să creezi un branch înapoi, la al doilea commit, poți face așa:

```console
$ git update-ref refs/heads/test cac0ca
```

Branch-ul tău va conține doar munca de la acel commit în jos:

```console
$ git log --pretty=oneline test
cac0cab538b970a37ea1e769cbbde608743bc96d Second commit
fdf4fc3344e67ab068f836878b6c4951e3b15f3d First commit
```

Acum, conceptual, baza ta de date Git arată cam așa:

![Obiectele din folderul Git, cu referințele de head ale branch-urilor incluse](pictures/data-model-4.png "Figura 176. Obiectele din folderul Git, cu referințele de head ale branch-urilor incluse")

Când rulezi comenzi ca `git branch <branch>`, Git rulează practic acea comandă `update-ref` ca să adauge SHA-1-ul ultimului commit al branch-ului pe care ești în orice referință nouă vrei să creezi.

### HEAD-ul {#the-head}

Întrebarea acum e: când rulezi `git branch <branch>`, de unde știe Git SHA-1-ul ultimului commit?
Răspunsul e fișierul HEAD.

De obicei, fișierul HEAD e o referință simbolică la branch-ul pe care ești acum.
Prin referință simbolică înțelegem că, spre deosebire de o referință normală, conține un pointer către o altă referință.

Totuși, în unele cazuri rare, fișierul HEAD poate conține valoarea SHA-1 a unui obiect Git.
Asta se întâmplă când faci checkout la un tag, la un commit sau la un branch remote, ceea ce pune repository-ul tău în starea de [„HEAD detașat”](https://git-scm.com/docs/git-checkout#_detached_head).

Dacă te uiți în fișier, de obicei vei vedea ceva de genul acesta:

```console
$ cat .git/HEAD
ref: refs/heads/master
```

Dacă rulezi `git checkout test`, Git actualizează fișierul ca să arate așa:

```console
$ cat .git/HEAD
ref: refs/heads/test
```

Când rulezi `git commit`, se creează obiectul commit, iar ca părinte al acelui obiect commit e trecută valoarea SHA-1 spre care arată referința din HEAD.

Poți edita și de mână acest fișier, dar, din nou, există o comandă mai sigură pentru asta: `git symbolic-ref`.
Poți citi valoarea lui HEAD cu această comandă:

```console
$ git symbolic-ref HEAD
refs/heads/master
```

Poți și seta valoarea lui HEAD cu aceeași comandă:

```console
$ git symbolic-ref HEAD refs/heads/test
$ cat .git/HEAD
ref: refs/heads/test
```

Nu poți seta o referință simbolică în afara stilului refs:

```console
$ git symbolic-ref HEAD test
fatal: Refusing to point HEAD outside of refs/
```

### Tag-urile {#tags}

Tocmai am terminat de discutat cele trei tipuri principale de obiecte Git (*blob*-urile, *tree*-urile și *commit*-urile), dar mai există un al patrulea.
Obiectul *tag* seamănă foarte mult cu un obiect commit. Conține pe cel care a pus tag-ul (tagger), o dată, un mesaj și un pointer.
Principala diferență e că un obiect tag arată de obicei spre un commit, și nu spre un tree.
E ca o referință de branch, dar nu se mută niciodată. Arată mereu spre același commit, dar îi dă un nume mai prietenos.

Cum am discutat în [Bazele Git](git-basics.md), există două tipuri de tag-uri: adnotate și lightweight.
Poți face un tag lightweight rulând ceva de genul acesta:

```console
$ git update-ref refs/tags/v1.0 cac0cab538b970a37ea1e769cbbde608743bc96d
```

Asta e tot ce e un tag lightweight: o referință care nu se mută niciodată.
Un tag adnotat e însă mai complex.
Dacă creezi un tag adnotat, Git creează un obiect tag și apoi scrie o referință care să arate spre el, și nu direct spre commit.
Poți vedea asta creând un tag adnotat (cu opțiunea `-a`):

```console
$ git tag -a v1.1 1a410efbd13591db07496601ebc7a059dd55cfe9 -m 'Test tag'
```

Iată valoarea SHA-1 a obiectului pe care l-a creat:

```console
$ cat .git/refs/tags/v1.1
9585191f37f7b0fb9444f35a9bf50de191beadc2
```

Acum rulează `git cat-file -p` pe acea valoare SHA-1:

```console
$ git cat-file -p 9585191f37f7b0fb9444f35a9bf50de191beadc2
object 1a410efbd13591db07496601ebc7a059dd55cfe9
type commit
tag v1.1
tagger Scott Chacon <schacon@gmail.com> Sat May 23 16:48:58 2009 -0700

Test tag
```

Observă că intrarea object arată spre valoarea SHA-1 a commit-ului căruia i-ai pus tag-ul.
Observă și că nu trebuie neapărat să arate spre un commit; poți pune tag pe orice obiect Git.
În codul sursă Git, de exemplu, maintainer-ul și-a adăugat cheia publică GPG ca obiect blob și apoi i-a pus un tag.
Poți vedea cheia publică rulând asta într-o clonă a repository-ului Git:

```console
$ git cat-file blob junio-gpg-pub
```

Și repository-ul kernelului Linux are un obiect tag care nu arată spre un commit. Primul tag creat arată spre tree-ul inițial al importului codului sursă.

### Remote-urile {#remotes}

Al treilea tip de referință pe care îl vei vedea e referința remote.
Dacă adaugi un remote și dai push în el, Git stochează în folderul `refs/remotes`, pentru fiecare branch, valoarea în care ai dat ultima dată push în acel remote.
De exemplu, poți adăuga un remote numit `origin` și poți da push în el branch-ului tău `master`:

```console
$ git remote add origin git@github.com:schacon/simplegit-progit.git
$ git push origin master
Counting objects: 11, done.
Compressing objects: 100% (5/5), done.
Writing objects: 100% (7/7), 716 bytes, done.
Total 7 (delta 2), reused 4 (delta 1)
To git@github.com:schacon/simplegit-progit.git
  a11bef0..ca82a6d  master -> master
```

Apoi poți vedea unde era branch-ul `master` de pe remote-ul `origin` ultima dată când ai comunicat cu serverul, uitându-te în fișierul `refs/remotes/origin/master`:

```console
$ cat .git/refs/remotes/origin/master
ca82a6dff817ec66f44342007202690a93763949
```

Referințele remote se deosebesc de branch-uri (referințele `refs/heads`) mai ales prin faptul că sunt considerate doar pentru citire.
Poți face `git checkout` la una, dar Git nu va face din HEAD o referință simbolică la ea, așa că n-o vei actualiza niciodată cu o comandă `commit`.
Git le gestionează ca pe niște semne de carte pentru ultima stare cunoscută a locului unde erau acele branch-uri pe acele servere.

## 10.4 Packfile-urile {#104-packfiles}

Dacă ai urmat toate instrucțiunile din exemplul secțiunii anterioare, acum ar trebui să ai un repository Git de test cu 11 obiecte: patru blob-uri, trei tree-uri, trei commit-uri și un tag:

```console
$ find .git/objects -type f
.git/objects/01/55eb4229851634a0f03eb265b69f5a2d56f341 # tree 2
.git/objects/1a/410efbd13591db07496601ebc7a059dd55cfe9 # commit 3
.git/objects/1f/7a7a472abf3dd9643fd615f6da379c4acb3e3a # test.txt v2
.git/objects/3c/4e9cd789d88d8d89c1073707c3585e41b0e614 # tree 3
.git/objects/83/baae61804e65cc73a7201a7252750c76066a30 # test.txt v1
.git/objects/95/85191f37f7b0fb9444f35a9bf50de191beadc2 # tag
.git/objects/ca/c0cab538b970a37ea1e769cbbde608743bc96d # commit 2
.git/objects/d6/70460b4b4aece5915caf5c68d12f560a9fe3e4 # 'test content'
.git/objects/d8/329fc1cc938780ffdd9f94e0d364e0ea74f579 # tree 1
.git/objects/fa/49b077972391ad58037050f2a75f74e3671e92 # new.txt
.git/objects/fd/f4fc3344e67ab068f836878b6c4951e3b15f3d # commit 1
```

Git comprimă conținutul acestor fișiere cu zlib, iar tu nu stochezi mare lucru, așa că toate aceste fișiere ocupă împreună doar 925 de octeți.
Acum vei adăuga în repository niște conținut mai mare, ca să vezi o funcționalitate interesantă a lui Git.
Pentru demonstrație, vom adăuga fișierul `repo.rb` din biblioteca Grit. E un fișier de cod sursă de vreo 22K:

```console
$ curl https://raw.githubusercontent.com/mojombo/grit/master/lib/grit/repo.rb > repo.rb
$ git checkout master
$ git add repo.rb
$ git commit -m 'Create repo.rb'
[master 484a592] Create repo.rb
 3 files changed, 709 insertions(+), 2 deletions(-)
 delete mode 100644 bak/test.txt
 create mode 100644 repo.rb
 rewrite test.txt (100%)
```

Dacă te uiți la tree-ul rezultat, poți vedea valoarea SHA-1 care a fost calculată pentru noul tău obiect blob `repo.rb`:

```console
$ git cat-file -p master^{tree}
100644 blob fa49b077972391ad58037050f2a75f74e3671e92      new.txt
100644 blob 033b4468fa6b2a9547a70d88d1bbe8bf3f9ed0d5      repo.rb
100644 blob e3f094f522629ae358806b17daf78246c27c007b      test.txt
```

Apoi poți folosi `git cat-file` ca să vezi cât de mare e acel obiect:

```console
$ git cat-file -s 033b4468fa6b2a9547a70d88d1bbe8bf3f9ed0d5
22044
```

Acum modifică puțin acel fișier și vezi ce se întâmplă:

```console
$ echo '# testing' >> repo.rb
$ git commit -am 'Modify repo.rb a bit'
[master 2431da6] Modify repo.rb a bit
 1 file changed, 1 insertion(+)
```

Verifică tree-ul creat de acel ultim commit și vei vedea ceva interesant:

```console
$ git cat-file -p master^{tree}
100644 blob fa49b077972391ad58037050f2a75f74e3671e92      new.txt
100644 blob b042a60ef7dff760008df33cee372b945b6e884e      repo.rb
100644 blob e3f094f522629ae358806b17daf78246c27c007b      test.txt
```

Blob-ul e acum un alt blob, ceea ce înseamnă că, deși ai adăugat doar o singură linie la finalul unui fișier de 400 de linii, Git a stocat acel conținut nou ca pe un obiect complet nou:

```console
$ git cat-file -s b042a60ef7dff760008df33cee372b945b6e884e
22054
```

Ai pe disc două obiecte de 22K aproape identice (fiecare comprimat la aproximativ 7K).
N-ar fi frumos dacă Git ar putea stoca unul dintre ele întreg, iar pe al doilea doar ca diferența (delta) dintre el și primul?

Se pare că poate.
Formatul inițial în care Git salvează obiectele pe disc se numește format de obiecte „loose” (libere).
Totuși, din când în când, Git împachetează mai multe dintre aceste obiecte într-un singur fișier binar numit „packfile”, ca să economisească spațiu și să fie mai eficient.
Git face asta dacă ai prea multe obiecte libere prin jur, dacă rulezi de mână comanda `git gc` sau dacă dai push pe un server remote.
Ca să vezi ce se întâmplă, poți să-i ceri de mână lui Git să împacheteze obiectele, apelând comanda `git gc`:

```console
$ git gc
Counting objects: 18, done.
Delta compression using up to 8 threads.
Compressing objects: 100% (14/14), done.
Writing objects: 100% (18/18), done.
Total 18 (delta 3), reused 0 (delta 0)
```

Dacă te uiți în folderul tău `objects`, vei vedea că majoritatea obiectelor au dispărut și a apărut o pereche nouă de fișiere:

```console
$ find .git/objects -type f
.git/objects/bd/9dbf5aae1a3862dd1526723246b20206e5fc37
.git/objects/d6/70460b4b4aece5915caf5c68d12f560a9fe3e4
.git/objects/info/packs
.git/objects/pack/pack-978e03944f5c581011e6998cd0e9e30000905586.idx
.git/objects/pack/pack-978e03944f5c581011e6998cd0e9e30000905586.pack
```

Obiectele care rămân sunt blob-urile spre care nu arată niciun commit. În cazul acesta, blob-urile din exemplele „what is up, doc?” și „test content” pe care le-ai creat mai devreme.
Pentru că nu le-ai adăugat niciodată în vreun commit, sunt considerate „dangling” (atârnate, fără legătură) și nu sunt împachetate în noul tău packfile.

Celelalte fișiere sunt noul tău packfile și un index.
Packfile-ul e un singur fișier care conține conținutul tuturor obiectelor care au fost șterse din sistemul tău de fișiere.
Indexul e un fișier care conține poziții (offset-uri) în acel packfile, ca să poți sări repede la un anumit obiect.
Partea tare e că, deși obiectele de pe disc de dinainte să rulezi comanda `gc` aveau împreună vreo 15K, noul packfile are doar 7K.
Ți-ai redus la jumătate spațiul ocupat pe disc împachetându-ți obiectele.

Cum face Git asta?
Când împachetează obiecte, Git caută fișiere cu nume și dimensiuni asemănătoare și stochează doar diferențele (delta) de la o versiune a fișierului la următoarea.
Poți să te uiți în packfile și să vezi ce a făcut Git ca să economisească spațiu.
Comanda plumbing `git verify-pack` îți permite să vezi ce a fost împachetat:

```console
$ git verify-pack -v .git/objects/pack/pack-978e03944f5c581011e6998cd0e9e30000905586.idx
2431da676938450a4d72e260db3bf7b0f587bbc1 commit 223 155 12
69bcdaff5328278ab1c0812ce0e07fa7d26a96d7 commit 214 152 167
80d02664cb23ed55b226516648c7ad5d0a3deb90 commit 214 145 319
43168a18b7613d1281e5560855a83eb8fde3d687 commit 213 146 464
092917823486a802e94d727c820a9024e14a1fc2 commit 214 146 610
702470739ce72005e2edff522fde85d52a65df9b commit 165 118 756
d368d0ac0678cbe6cce505be58126d3526706e54 tag    130 122 874
fe879577cb8cffcdf25441725141e310dd7d239b tree   136 136 996
d8329fc1cc938780ffdd9f94e0d364e0ea74f579 tree   36 46 1132
deef2e1b793907545e50a2ea2ddb5ba6c58c4506 tree   136 136 1178
d982c7cb2c2a972ee391a85da481fc1f9127a01d tree   6 17 1314 1 \
  deef2e1b793907545e50a2ea2ddb5ba6c58c4506
3c4e9cd789d88d8d89c1073707c3585e41b0e614 tree   8 19 1331 1 \
  deef2e1b793907545e50a2ea2ddb5ba6c58c4506
0155eb4229851634a0f03eb265b69f5a2d56f341 tree   71 76 1350
83baae61804e65cc73a7201a7252750c76066a30 blob   10 19 1426
fa49b077972391ad58037050f2a75f74e3671e92 blob   9 18 1445
b042a60ef7dff760008df33cee372b945b6e884e blob   22054 5799 1463
033b4468fa6b2a9547a70d88d1bbe8bf3f9ed0d5 blob   9 20 7262 1 \
  b042a60ef7dff760008df33cee372b945b6e884e
1f7a7a472abf3dd9643fd615f6da379c4acb3e3a blob   10 19 7282
non delta: 15 objects
chain length = 1: 3 objects
.git/objects/pack/pack-978e03944f5c581011e6998cd0e9e30000905586.pack: ok
```

Aici, blob-ul `033b4`, care, dacă îți amintești, era prima versiune a fișierului tău `repo.rb`, face referire la blob-ul `b042a`, care era a doua versiune a fișierului.
A treia coloană din ieșire e dimensiunea obiectului în pack, așa că poți vedea că `b042a` ocupă 22K din fișier, dar `033b4` ocupă doar 9 octeți.
Interesant e și că a doua versiune a fișierului e cea stocată întreagă, în timp ce versiunea originală e stocată ca delta. Asta pentru că, cel mai probabil, vei avea nevoie de acces mai rapid la versiunea cea mai recentă a fișierului.

Partea cu adevărat frumoasă e că poate fi reîmpachetat oricând.
Git îți va reîmpacheta din când în când automat baza de date, încercând mereu să economisească mai mult spațiu, dar poți și să reîmpachetezi oricând, rulând de mână `git gc`.

## 10.5 Refspec-ul {#105-the-refspec}

De-a lungul cărții am folosit corespondențe simple între branch-urile remote și referințele locale, dar ele pot fi și mai complexe.
Să zicem că ai urmărit ultimele două secțiuni și ai creat un mic repository Git local, iar acum vrei să-i adaugi un *remote*:

```console
$ git remote add origin https://github.com/schacon/simplegit-progit
```

Comanda de mai sus adaugă o secțiune în fișierul `.git/config` al repository-ului tău, în care specifică numele remote-ului (`origin`), URL-ul repository-ului remote și *refspec*-ul de folosit la fetch:

```ini
[remote "origin"]
	url = https://github.com/schacon/simplegit-progit
	fetch = +refs/heads/*:refs/remotes/origin/*
```

Formatul refspec-ului e, mai întâi, un `+` opțional, urmat de `<src>:<dst>`, unde `<src>` e tiparul pentru referințele de pe partea remote, iar `<dst>` e locul în care acele referințe vor fi urmărite local.
`+`-ul îi spune lui Git să actualizeze referința chiar dacă nu e un fast-forward.

În cazul implicit, scris automat de o comandă `git remote add origin`, Git aduce cu fetch toate referințele de sub `refs/heads/` de pe server și le scrie local în `refs/remotes/origin/`.
Deci, dacă pe server există un branch `master`, poți accesa local log-ul acelui branch în oricare dintre aceste feluri:

```console
$ git log origin/master
$ git log remotes/origin/master
$ git log refs/remotes/origin/master
```

Toate sunt echivalente, pentru că Git le expandează pe fiecare la `refs/remotes/origin/master`.

Dacă vrei în schimb ca Git să aducă de fiecare dată doar branch-ul `master`, și nu toate celelalte branch-uri de pe serverul remote, poți schimba linia fetch ca să se refere doar la acel branch:

```text
fetch = +refs/heads/master:refs/remotes/origin/master
```

Acesta e doar refspec-ul implicit pentru `git fetch` pentru acel remote.
Dacă vrei să faci un fetch o singură dată, poți specifica refspec-ul anume și în linia de comandă.
Ca să aduci branch-ul `master` de pe remote local în `origin/mymaster`, poți rula:

```console
$ git fetch origin master:refs/remotes/origin/mymaster
```

Poți specifica și mai multe refspec-uri.
În linia de comandă, poți aduce mai multe branch-uri așa:

```console
$ git fetch origin master:refs/remotes/origin/mymaster \
	 topic:refs/remotes/origin/topic
From git@github.com:schacon/simplegit
 ! [rejected]        master     -> origin/mymaster  (non fast forward)
 * [new branch]      topic      -> origin/topic
```

În cazul acesta, aducerea branch-ului `master` a fost respinsă, pentru că nu era trecut ca referință fast-forward.
Poți trece peste asta punând `+` în fața refspec-ului.

Poți specifica și mai multe refspec-uri pentru fetch în fișierul tău de configurare.
Dacă vrei să aduci mereu cu fetch branch-urile `master` și `experiment` de pe remote-ul `origin`, adaugă două linii:

```ini
[remote "origin"]
	url = https://github.com/schacon/simplegit-progit
	fetch = +refs/heads/master:refs/remotes/origin/master
	fetch = +refs/heads/experiment:refs/remotes/origin/experiment
```

Din Git 2.6.0, poți folosi în tipar glob-uri parțiale, ca să se potrivească mai multe branch-uri, așa că merge și asta:

```ini
fetch = +refs/heads/qa*:refs/remotes/origin/qa*
```

Și mai bine, poți folosi spații de nume (namespaces), adică foldere, ca să obții același lucru cu mai multă structură.
Dacă ai o echipă de QA care dă push la o serie de branch-uri și vrei să iei branch-ul `master` și oricare dintre branch-urile echipei de QA, dar nimic altceva, poți folosi o secțiune de configurare ca aceasta:

```ini
[remote "origin"]
	url = https://github.com/schacon/simplegit-progit
	fetch = +refs/heads/master:refs/remotes/origin/master
	fetch = +refs/heads/qa/*:refs/remotes/origin/qa/*
```

Dacă ai un flux de lucru complex, în care echipa de QA dă push la branch-uri, programatorii dau push la branch-uri, iar echipele de integrare dau push și colaborează pe branch-uri remote, le poți pune ușor în spații de nume separate în felul acesta.

### Push cu refspec-uri {#pushing-refspecs}

E frumos că poți aduce cu fetch referințe puse în spații de nume în felul acesta, dar cum își pune echipa de QA branch-urile, de la bun început, într-un spațiu de nume `qa/`?
Faci asta folosind refspec-uri la push.

Dacă echipa de QA vrea să dea push branch-ului ei `master` în `qa/master` pe serverul remote, poate rula:

```console
$ git push origin master:refs/heads/qa/master
```

Dacă vor ca Git să facă asta automat de fiecare dată când rulează `git push origin`, pot adăuga o valoare `push` în fișierul lor de configurare:

```ini
[remote "origin"]
	url = https://github.com/schacon/simplegit-progit
	fetch = +refs/heads/*:refs/remotes/origin/*
	push = refs/heads/master:refs/heads/qa/master
```

Din nou, asta va face ca un `git push origin` să dea implicit push branch-ului local `master` în branch-ul remote `qa/master`.

> [!NOTE]
> Nu poți folosi refspec-ul ca să faci fetch dintr-un repository și push în altul.
> Pentru un exemplu despre cum poți face asta, vezi [Cum îți ții la zi repository-ul public de pe GitHub](github.md#keep-your-github-public-repository-up-to-date).

### Ștergerea referințelor {#deleting-references}

Poți folosi refspec-ul și ca să ștergi referințe de pe serverul remote, rulând ceva de genul acesta:

```console
$ git push origin :topic
```

Pentru că refspec-ul e `<src>:<dst>`, lăsând deoparte partea `<src>`, asta înseamnă practic să faci din branch-ul `topic` de pe remote nimic, ceea ce îl șterge.

Sau poți folosi sintaxa mai nouă (disponibilă din Git v1.7.0):

```console
$ git push origin --delete topic
```

## 10.6 Protocoalele de transfer {#106-transfer-protocols}

Git poate transfera date între două repository-uri în două moduri principale: protocolul „dumb” (prost) și protocolul „smart” (deștept).
Secțiunea aceasta acoperă pe scurt cum funcționează aceste două protocoale principale.

### Protocolul dumb {#the-dumb-protocol}

Dacă pregătești un repository care să fie servit doar pentru citire prin HTTP, cel mai probabil va fi folosit protocolul dumb.
Protocolul acesta se numește „dumb” (prost) pentru că nu are nevoie de niciun cod specific Git pe partea de server în timpul transportului; procesul de fetch e o serie de cereri HTTP `GET`, în care clientul poate presupune cum e organizat repository-ul Git pe server.

> [!NOTE]
> Protocolul dumb e folosit destul de rar în zilele noastre.
> E greu de securizat sau de făcut privat, așa că majoritatea gazdelor Git (atât în cloud, cât și on-premises) vor refuza să-l folosească.
> În general, e recomandat să folosești protocolul smart, pe care îl descriem puțin mai încolo.

Hai să urmărim procesul `http-fetch` pentru biblioteca simplegit:

```console
$ git clone http://server/simplegit-progit.git
```

Primul lucru pe care îl face comanda aceasta e să aducă fișierul `info/refs`.
Fișierul acesta e scris de comanda `update-server-info`, motiv pentru care trebuie să o activezi ca hook `post-receive`, ca transportul prin HTTP să funcționeze cum trebuie:

```text
=> GET info/refs
ca82a6dff817ec66f44342007202690a93763949     refs/heads/master
```

Acum ai o listă cu referințele remote și SHA-1-urile lor.
Apoi te uiți ce e referința HEAD, ca să știi la ce să faci checkout când termini:

```text
=> GET HEAD
ref: refs/heads/master
```

Trebuie să faci checkout la branch-ul `master` când ai terminat procesul.
În acest punct, ești gata să începi parcurgerea.
Pentru că punctul tău de plecare e obiectul commit `ca82a6` pe care l-ai văzut în fișierul `info/refs`, începi prin a-l aduce pe acesta:

```text
=> GET objects/ca/82a6dff817ec66f44342007202690a93763949
(179 bytes of binary data)
```

Primești înapoi un obiect. Obiectul acela e în format liber (loose) pe server, iar tu l-ai adus printr-o cerere HTTP GET statică.
Îl poți decomprima cu zlib, îi poți scoate antetul și te poți uita la conținutul commit-ului:

```console
$ git cat-file -p ca82a6dff817ec66f44342007202690a93763949
tree cfda3bf379e4f8dba8717dee55aab78aef7f4daf
parent 085bb3bcb608e1e8451d4b2432f8ecbe6306e7e7
author Scott Chacon <schacon@gmail.com> 1205815931 -0700
committer Scott Chacon <schacon@gmail.com> 1240030591 -0700

Change version number
```

Mai departe, mai ai de adus două obiecte: `cfda3b`, care e tree-ul de conținut spre care arată commit-ul pe care tocmai l-am adus, și `085bb3`, care e commit-ul părinte:

```text
=> GET objects/08/5bb3bcb608e1e8451d4b2432f8ecbe6306e7e7
(179 bytes of data)
```

Asta îți dă următorul obiect commit.
Ia obiectul tree:

```text
=> GET objects/cf/da3bf379e4f8dba8717dee55aab78aef7f4daf
(404 - Not Found)
```

Hopa, se pare că obiectul tree nu e în format liber pe server, așa că primești înapoi un răspuns 404.
Asta poate avea câteva motive. Obiectul ar putea fi într-un repository alternativ sau ar putea fi într-un packfile din acest repository.
Git verifică mai întâi dacă sunt trecute alternative:

```text
=> GET objects/info/http-alternates
(empty file)
```

Dacă asta întoarce o listă de URL-uri alternative, Git caută acolo fișiere libere și packfile-uri. E un mecanism frumos prin care proiectele care sunt fork-uri unul al altuia își pot împărți obiectele pe disc.
Totuși, pentru că în cazul acesta nu e trecută nicio alternativă, obiectul tău trebuie să fie într-un packfile.
Ca să vezi ce packfile-uri sunt disponibile pe acest server, trebuie să iei fișierul `objects/info/packs`, care conține o listă cu ele (generată tot de `update-server-info`):

```text
=> GET objects/info/packs
P pack-816a9b2334da9953e530f27bcac22082a9f5b835.pack
```

Pe server e un singur packfile, deci obiectul tău e evident acolo, dar vei verifica fișierul index, ca să fii sigur.
Asta e util și dacă ai mai multe packfile-uri pe server, ca să poți vedea care packfile conține obiectul de care ai nevoie:

```text
=> GET objects/pack/pack-816a9b2334da9953e530f27bcac22082a9f5b835.idx
(4k of binary data)
```

Acum că ai indexul packfile-ului, poți vedea dacă obiectul tău e în el, pentru că indexul listează SHA-1-urile obiectelor din packfile și pozițiile (offset-urile) acelor obiecte.
Obiectul tău e acolo, așa că ia tot packfile-ul:

```text
=> GET objects/pack/pack-816a9b2334da9953e530f27bcac22082a9f5b835.pack
(13k of binary data)
```

Ai obiectul tree, așa că continui să-ți parcurgi commit-urile.
Toate sunt și ele în packfile-ul pe care tocmai l-ai descărcat, deci nu mai trebuie să faci alte cereri către server.
Git face checkout la o copie de lucru a branch-ului `master` spre care arăta referința HEAD pe care ai descărcat-o la început.

### Protocolul smart {#the-smart-protocol}

Protocolul dumb e simplu, dar cam ineficient, și nu poate face scrierea datelor de la client la server.
Protocolul smart e o metodă mai des folosită pentru transferul datelor, dar are nevoie la capătul remote de un proces care se pricepe la Git. Acesta poate citi datele locale, își poate da seama ce are clientul și de ce are nevoie și poate genera un packfile făcut pe măsură pentru el.
Există două seturi de procese pentru transferul datelor: o pereche pentru trimiterea datelor (upload) și o pereche pentru descărcarea lor (download).

#### Trimiterea datelor {#uploading-data}

Ca să trimită date unui proces remote, Git folosește procesele `send-pack` și `receive-pack`.
Procesul `send-pack` rulează pe client și se conectează la un proces `receive-pack` de pe partea remote.

##### SSH {#ssh}

De exemplu, să zicem că rulezi `git push origin master` în proiectul tău, iar `origin` e definit ca un URL care folosește protocolul SSH.
Git pornește procesul `send-pack`, care inițiază o conexiune prin SSH la serverul tău.
Încearcă să ruleze o comandă pe serverul remote printr-un apel SSH care arată cam așa:

```console
$ ssh -x git@server "git-receive-pack 'simplegit-progit.git'"
00a5ca82a6dff817ec66f4437202690a93763949 refs/heads/master□report-status \
	delete-refs side-band-64k quiet ofs-delta \
	agent=git/2:2.1.1+github-607-gfba4028 delete-refs
0000
```

Comanda `git-receive-pack` răspunde imediat cu câte o linie pentru fiecare referință pe care o are acum, în cazul acesta doar branch-ul `master` și SHA-1-ul lui.
Prima linie are și o listă cu capabilitățile serverului (aici, `report-status`, `delete-refs` și altele, inclusiv identificatorul clientului).

Datele sunt transmise în bucăți (chunks).
Fiecare bucată începe cu o valoare hexazecimală de 4 caractere care spune cât de lungă e bucata (inclusiv cei 4 octeți ai lungimii).
De obicei, bucățile conțin o singură linie de date și un caracter de linie nouă la final.
Prima ta bucată începe cu 00a5, adică 165 în hexazecimal, ceea ce înseamnă că bucata are 165 de octeți.
Bucata următoare e 0000, ceea ce înseamnă că serverul a terminat lista de referințe.

Acum că știe starea serverului, procesul tău `send-pack` stabilește ce commit-uri are el și serverul nu.
Pentru fiecare referință pe care o va actualiza acest push, procesul `send-pack` îi transmite procesului `receive-pack` această informație.
De exemplu, dacă actualizezi branch-ul `master` și adaugi un branch `experiment`, răspunsul lui `send-pack` ar putea arăta cam așa:

```text
0076ca82a6dff817ec66f44342007202690a93763949 15027957951b64cf874c3557a0f3547bd83b3ff6 \
	refs/heads/master report-status
006c0000000000000000000000000000000000000000 cdfdb42577e2506715f8cfeacdbabc092bf63e8d \
	refs/heads/experiment
0000
```

Git trimite câte o linie pentru fiecare referință pe care o actualizezi, cu lungimea liniei, SHA-1-ul vechi, SHA-1-ul nou și referința care e actualizată.
Prima linie are și capabilitățile clientului.
Valoarea SHA-1 formată numai din „0” înseamnă că înainte nu era nimic acolo, pentru că adaugi referința `experiment`.
Dacă ai șterge o referință, ai vedea opusul: numai „0” în partea dreaptă.

Apoi clientul trimite un packfile cu toate obiectele pe care serverul nu le are încă.
În sfârșit, serverul răspunde cu un semn de reușită (sau de eșec):

```text
000eunpack ok
```

##### HTTP(S) {#https}

Procesul e în mare același prin HTTP, deși negocierea inițială (handshake) e puțin diferită.
Conexiunea e inițiată cu această cerere:

```text
=> GET http://server/simplegit-progit.git/info/refs?service=git-receive-pack
001f# service=git-receive-pack
00ab6c5f0e45abd7832bf23074a333f739977c9e8188 refs/heads/master□report-status \
	delete-refs side-band-64k quiet ofs-delta \
	agent=git/2:2.1.1~vmg-bitmaps-bugaloo-608-g116744e
0000
```

Acesta e finalul primului schimb între client și server.
Apoi clientul face o altă cerere, de data asta un `POST`, cu datele pe care le dă `send-pack`.

```text
=> POST http://server/simplegit-progit.git/git-receive-pack
```

Cererea `POST` include ca payload ieșirea lui `send-pack` și packfile-ul.
Apoi serverul anunță reușita sau eșecul prin răspunsul său HTTP.

Ține minte că protocolul HTTP poate împacheta în plus aceste date într-o codificare de transfer pe bucăți (chunked transfer encoding).

#### Descărcarea datelor {#downloading-data}

Când descarci date, sunt implicate procesele `fetch-pack` și `upload-pack`.
Clientul inițiază un proces `fetch-pack` care se conectează la un proces `upload-pack` de pe partea remote, ca să negocieze ce date vor fi transferate.

##### SSH {#ssh-1}

Dacă faci fetch prin SSH, `fetch-pack` rulează ceva de genul acesta:

```console
$ ssh -x git@server "git-upload-pack 'simplegit-progit.git'"
```

După ce `fetch-pack` se conectează, `upload-pack` trimite înapoi ceva de genul acesta:

```text
00dfca82a6dff817ec66f44342007202690a93763949 HEAD□multi_ack thin-pack \
	side-band side-band-64k ofs-delta shallow no-progress include-tag \
	multi_ack_detailed symref=HEAD:refs/heads/master \
	agent=git/2:2.1.1+github-607-gfba4028
003fe2409a098dc3e53539a9028a94b6224db9d6a6b6 refs/heads/master
0000
```

E foarte asemănător cu răspunsul lui `receive-pack`, dar capabilitățile sunt diferite.
În plus, trimite înapoi spre ce arată HEAD (`symref=HEAD:refs/heads/master`), ca clientul să știe la ce să facă checkout dacă e vorba de o clonare.

În acest punct, procesul `fetch-pack` se uită ce obiecte are și răspunde cu obiectele de care are nevoie, trimițând „want” urmat de SHA-1-ul pe care îl vrea.
Trimite toate obiectele pe care le are deja cu „have” urmat de SHA-1.
La finalul acestei liste, scrie „done”, ca procesul `upload-pack` să înceapă să trimită packfile-ul cu datele de care are nevoie:

```text
003cwant ca82a6dff817ec66f44342007202690a93763949 ofs-delta
0032have 085bb3bcb608e1e8451d4b2432f8ecbe6306e7e7
0009done
0000
```

##### HTTP(S) {#https-1}

Negocierea inițială (handshake) pentru o operație de fetch ia două cereri HTTP.
Prima e un `GET` la același endpoint folosit în protocolul dumb:

```text
=> GET $GIT_URL/info/refs?service=git-upload-pack
001e# service=git-upload-pack
00e7ca82a6dff817ec66f44342007202690a93763949 HEAD□multi_ack thin-pack \
	side-band side-band-64k ofs-delta shallow no-progress include-tag \
	multi_ack_detailed no-done symref=HEAD:refs/heads/master \
	agent=git/2:2.1.1+github-607-gfba4028
003fca82a6dff817ec66f44342007202690a93763949 refs/heads/master
0000
```

E foarte asemănător cu apelarea lui `git-upload-pack` printr-o conexiune SSH, dar al doilea schimb se face ca o cerere separată:

```text
=> POST $GIT_URL/git-upload-pack HTTP/1.0
0032want 0a53e9ddeaddad63ad106860237bbf53411d11a7
0032have 441b40d833fdfa93eb2908e52742248faf0ee993
0000
```

Din nou, e același format ca mai sus.
Răspunsul la această cerere arată reușita sau eșecul și include packfile-ul.

### Protocoalele pe scurt {#protocols-summary}

Secțiunea aceasta conține o privire de ansamblu foarte de bază asupra protocoalelor de transfer.
Protocolul include multe alte funcționalități, ca de exemplu capabilitățile `multi_ack` sau `side-band`, dar prezentarea lor iese din scopul acestei cărți.
Am încercat să-ți dăm o idee despre schimbul general dintre client și server; dacă ai nevoie să știi mai mult de atât, probabil vei vrea să te uiți în codul sursă al lui Git.

## 10.7 Întreținerea și recuperarea datelor {#107-maintenance-and-data-recovery}

Din când în când s-ar putea să trebuiască să faci curățenie, să faci un repository mai compact, să cureți un repository importat sau să recuperezi muncă pierdută.
Secțiunea aceasta acoperă câteva dintre aceste situații.

### Întreținerea {#maintenance}

Din când în când, Git rulează automat o comandă numită „auto gc”.
De cele mai multe ori, comanda aceasta nu face nimic.
Totuși, dacă sunt prea multe obiecte libere (obiecte care nu sunt într-un packfile) sau prea multe packfile-uri, Git pornește o comandă `git gc` în toată regula.
„gc” vine de la garbage collect (strângerea gunoiului), iar comanda face mai multe lucruri: adună toate obiectele libere și le pune în packfile-uri, unește packfile-urile într-un singur packfile mare și șterge obiectele care nu sunt accesibile din niciun commit și au câteva luni vechime.

Poți rula `auto gc` de mână, așa:

```console
$ git gc --auto
```

Din nou, în general asta nu face nimic.
Trebuie să ai în jur de 7.000 de obiecte libere sau mai mult de 50 de packfile-uri ca Git să pornească o comandă `gc` adevărată.
Poți modifica aceste limite cu setările de configurare `gc.auto` și, respectiv, `gc.autopacklimit`.

Celălalt lucru pe care îl face `gc` e să-ți împacheteze referințele într-un singur fișier.
Să zicem că repository-ul tău conține următoarele branch-uri și tag-uri:

```console
$ find .git/refs -type f
.git/refs/heads/experiment
.git/refs/heads/master
.git/refs/tags/v1.0
.git/refs/tags/v1.1
```

Dacă rulezi `git gc`, nu vei mai avea aceste fișiere în folderul `refs`.
Git le va muta, de dragul eficienței, într-un fișier numit `.git/packed-refs`, care arată așa:

```console
$ cat .git/packed-refs
# pack-refs with: peeled fully-peeled
cac0cab538b970a37ea1e769cbbde608743bc96d refs/heads/experiment
ab1afef80fac8e34258ff41fc1b867c702daa24b refs/heads/master
cac0cab538b970a37ea1e769cbbde608743bc96d refs/tags/v1.0
9585191f37f7b0fb9444f35a9bf50de191beadc2 refs/tags/v1.1
^1a410efbd13591db07496601ebc7a059dd55cfe9
```

Dacă actualizezi o referință, Git nu editează acest fișier, ci scrie un fișier nou în `refs/heads`.
Ca să afle SHA-1-ul potrivit pentru o anumită referință, Git caută acea referință în folderul `refs` și apoi, ca rezervă, se uită în fișierul `packed-refs`.
Deci, dacă nu găsești o referință în folderul `refs`, probabil e în fișierul tău `packed-refs`.

Observă ultima linie a fișierului, care începe cu `^`.
Asta înseamnă că tag-ul de chiar deasupra e un tag adnotat, iar linia aceea e commit-ul spre care arată tag-ul adnotat.

### Recuperarea datelor {#data-recovery}

La un moment dat, în drumul tău cu Git, s-ar putea să pierzi din greșeală un commit.
În general, asta se întâmplă pentru că ștergi forțat un branch pe care era muncă și se dovedește că, până la urmă, voiai branch-ul; sau faci hard reset unui branch, abandonând astfel commit-uri din care voiai ceva.
Presupunând că se întâmplă asta, cum îți poți recupera commit-urile?

Iată un exemplu în care faci hard reset branch-ului `master` din repository-ul tău de test la un commit mai vechi și apoi recuperezi commit-urile pierdute.
Mai întâi, hai să vedem unde e repository-ul tău în acest moment:

```console
$ git log --pretty=oneline
ab1afef80fac8e34258ff41fc1b867c702daa24b Modify repo.rb a bit
484a59275031909e19aadb7c92262719cfcdf19a Create repo.rb
1a410efbd13591db07496601ebc7a059dd55cfe9 Third commit
cac0cab538b970a37ea1e769cbbde608743bc96d Second commit
fdf4fc3344e67ab068f836878b6c4951e3b15f3d First commit
```

Acum mută branch-ul `master` înapoi la commit-ul din mijloc:

```console
$ git reset --hard 1a410efbd13591db07496601ebc7a059dd55cfe9
HEAD is now at 1a410ef Third commit
$ git log --pretty=oneline
1a410efbd13591db07496601ebc7a059dd55cfe9 Third commit
cac0cab538b970a37ea1e769cbbde608743bc96d Second commit
fdf4fc3344e67ab068f836878b6c4951e3b15f3d First commit
```

Practic, ai pierdut cele două commit-uri de sus. Nu ai niciun branch din care să fie accesibile acele commit-uri.
Trebuie să găsești SHA-1-ul ultimului commit și apoi să adaugi un branch care să arate spre el.
Șmecheria e să găsești SHA-1-ul acelui ultim commit. Doar nu l-ai învățat pe de rost, nu?

De multe ori, cea mai rapidă cale e să folosești o unealtă numită `git reflog`.
În timp ce lucrezi, Git înregistrează pe tăcute ce e HEAD-ul tău de fiecare dată când îl schimbi.
De fiecare dată când faci commit sau schimbi branch-ul, reflog-ul e actualizat.
Reflog-ul e actualizat și de comanda `git update-ref`, care e încă un motiv să o folosești în loc să scrii pur și simplu valoarea SHA-1 în fișierele tale de ref, cum am arătat în [Referințele Git](#103-git-references).
Poți vedea oricând pe unde ai fost rulând `git reflog`:

```console
$ git reflog
1a410ef HEAD@{0}: reset: moving to 1a410ef
ab1afef HEAD@{1}: commit: Modify repo.rb a bit
484a592 HEAD@{2}: commit: Create repo.rb
```

Aici vedem cele două commit-uri la care am făcut checkout, dar nu sunt prea multe informații.
Ca să vedem aceleași informații într-un mod mult mai util, putem rula `git log -g`, care îți dă o ieșire normală de log pentru reflog-ul tău.

```console
$ git log -g
commit 1a410efbd13591db07496601ebc7a059dd55cfe9
Reflog: HEAD@{0} (Scott Chacon <schacon@gmail.com>)
Reflog message: updating HEAD
Author: Scott Chacon <schacon@gmail.com>
Date:   Fri May 22 18:22:37 2009 -0700

		Third commit

commit ab1afef80fac8e34258ff41fc1b867c702daa24b
Reflog: HEAD@{1} (Scott Chacon <schacon@gmail.com>)
Reflog message: updating HEAD
Author: Scott Chacon <schacon@gmail.com>
Date:   Fri May 22 18:15:24 2009 -0700

       Modify repo.rb a bit
```

Se pare că commit-ul de jos e cel pe care l-ai pierdut, așa că îl poți recupera creând un branch nou la acel commit.
De exemplu, poți porni un branch numit `recover-branch` la acel commit (ab1afef):

```console
$ git branch recover-branch ab1afef
$ git log --pretty=oneline recover-branch
ab1afef80fac8e34258ff41fc1b867c702daa24b Modify repo.rb a bit
484a59275031909e19aadb7c92262719cfcdf19a Create repo.rb
1a410efbd13591db07496601ebc7a059dd55cfe9 Third commit
cac0cab538b970a37ea1e769cbbde608743bc96d Second commit
fdf4fc3344e67ab068f836878b6c4951e3b15f3d First commit
```

Super, acum ai un branch numit `recover-branch` care e unde era înainte branch-ul tău `master`, iar primele două commit-uri sunt din nou accesibile.
Mai departe, să zicem că, dintr-un motiv sau altul, pierderea ta nu era în reflog. Poți simula asta ștergând `recover-branch` și ștergând reflog-ul.
Acum primele două commit-uri nu mai sunt accesibile din nimic:

```console
$ git branch -D recover-branch
$ rm -Rf .git/logs/
```

Pentru că datele reflog-ului sunt ținute în folderul `.git/logs/`, practic nu mai ai niciun reflog.
Cum poți recupera acel commit în acest punct?
O cale e să folosești utilitarul `git fsck`, care îți verifică integritatea bazei de date.
Dacă îl rulezi cu opțiunea `--full`, îți arată toate obiectele spre care nu arată niciun alt obiect:

```console
$ git fsck --full
Checking object directories: 100% (256/256), done.
Checking objects: 100% (18/18), done.
dangling blob d670460b4b4aece5915caf5c68d12f560a9fe3e4
dangling commit ab1afef80fac8e34258ff41fc1b867c702daa24b
dangling tree aea790b9a58f6cf6f2804eeac9f0abbe9631e4c9
dangling blob 7108f7ecb345ee9d0084193f147cdad4d2998293
```

În cazul acesta, poți vedea commit-ul care îți lipsește după șirul „dangling commit”.
Îl poți recupera la fel, adăugând un branch care să arate spre acel SHA-1.

### Ștergerea obiectelor {#removing-objects}

Git are o mulțime de lucruri grozave, dar o caracteristică ce poate face probleme e faptul că un `git clone` descarcă tot istoricul proiectului, inclusiv fiecare versiune a fiecărui fișier.
Asta e în regulă dacă totul e cod sursă, pentru că Git e foarte bine optimizat ca să comprime eficient datele acestea.
Totuși, dacă cineva, în orice moment din istoricul proiectului tău, a adăugat un singur fișier uriaș, fiecare clonare, pentru totdeauna, va fi obligată să descarce acel fișier mare, chiar dacă a fost șters din proiect chiar în commit-ul următor.
Pentru că e accesibil din istoric, va fi mereu acolo.

Asta poate fi o problemă uriașă când convertești în Git repository-uri Subversion sau Perforce.
Pentru că în acele sisteme nu descarci tot istoricul, o astfel de adăugare are puține consecințe.
Dacă ai făcut un import din alt sistem sau, din alt motiv, vezi că repository-ul tău e mult mai mare decât ar trebui, iată cum poți găsi și șterge obiectele mari.

**Atenție: tehnica aceasta îți distruge istoricul de commit-uri.**
Rescrie fiecare obiect commit începând de la cel mai vechi tree pe care trebuie să-l modifici ca să scoți referința la un fișier mare.
Dacă faci asta imediat după un import, înainte ca cineva să fi început să-și bazeze munca pe commit, e în regulă. Altfel, trebuie să-i anunți pe toți cei care contribuie că trebuie să-și facă rebase la muncă peste noile tale commit-uri.

Ca demonstrație, vei adăuga un fișier mare în repository-ul tău de test, îl vei șterge în commit-ul următor, îl vei găsi și îl vei șterge definitiv din repository.
Mai întâi, adaugă un obiect mare în istoric:

```console
$ curl -L https://www.kernel.org/pub/software/scm/git/git-2.1.0.tar.gz > git.tgz
$ git add git.tgz
$ git commit -m 'Add git tarball'
[master 7b30847] Add git tarball
 1 file changed, 0 insertions(+), 0 deletions(-)
 create mode 100644 git.tgz
```

Hopa, nu voiai să adaugi o arhivă tar uriașă în proiect.
Mai bine scapi de ea:

```console
$ git rm git.tgz
rm 'git.tgz'
$ git commit -m 'Oops - remove large tarball'
[master dadf725] Oops - remove large tarball
 1 file changed, 0 insertions(+), 0 deletions(-)
 delete mode 100644 git.tgz
```

Acum rulează `gc` pe baza ta de date și vezi cât spațiu folosești:

```console
$ git gc
Counting objects: 17, done.
Delta compression using up to 8 threads.
Compressing objects: 100% (13/13), done.
Writing objects: 100% (17/17), done.
Total 17 (delta 1), reused 10 (delta 0)
```

Poți rula comanda `count-objects` ca să vezi repede cât spațiu folosești:

```console
$ git count-objects -v
count: 7
size: 32
in-pack: 17
packs: 1
size-pack: 4868
prune-packable: 0
garbage: 0
size-garbage: 0
```

Intrarea `size-pack` e dimensiunea packfile-urilor tale în kilobytes, deci folosești aproape 5MB.
Înainte de ultimul commit, foloseai mai degrabă în jur de 2K. Clar, ștergerea fișierului din commit-ul anterior nu l-a scos din istoric.
De fiecare dată când cineva clonează acest repository, va trebui să cloneze toți cei 5MB doar ca să ia acest proiect micuț, pentru că ai adăugat din greșeală un fișier mare.
Hai să scăpăm de el.

Mai întâi trebuie să-l găsești.
În cazul acesta, știi deja ce fișier e.
Dar să zicem că n-ai ști; cum ai afla ce fișier sau ce fișiere ocupă atâta spațiu?
Dacă rulezi `git gc`, toate obiectele sunt într-un packfile; poți găsi obiectele mari rulând o altă comandă plumbing, numită `git verify-pack`, și sortând după al treilea câmp din ieșire, care e dimensiunea fișierului.
Poți să o treci și prin comanda `tail`, pentru că te interesează doar ultimele câteva fișiere, cele mai mari:

```console
$ git verify-pack -v .git/objects/pack/pack-29…69.idx \
  | sort -k 3 -n \
  | tail -3
dadf7258d699da2c8d89b09ef6670edb7d5f91b4 commit 229 159 12
033b4468fa6b2a9547a70d88d1bbe8bf3f9ed0d5 blob   22044 5792 4977696
82c99a3e86bb1267b236a4b6eff7868d97489af1 blob   4975916 4976258 1438
```

Obiectul mare e jos de tot: 5MB.
Ca să afli ce fișier e, vei folosi comanda `rev-list`, pe care ai folosit-o pe scurt în [Impunerea unui anumit format pentru mesajele commit-urilor](customizing-git.md#enforcing-a-specific-commit-message-format).
Dacă îi dai `--objects` lui `rev-list`, listează toate SHA-1-urile de commit și, în plus, SHA-1-urile de blob, cu căile fișierelor asociate lor.
Poți folosi asta ca să afli numele blob-ului tău:

```console
$ git rev-list --objects --all | grep 82c99a3
82c99a3e86bb1267b236a4b6eff7868d97489af1 git.tgz
```

Acum trebuie să ștergi acest fișier din toate tree-urile din trecutul tău.
Poți vedea ușor ce commit-uri au modificat acest fișier:

```console
$ git log --oneline --branches -- git.tgz
dadf725 Oops - remove large tarball
7b30847 Add git tarball
```

Trebuie să rescrii toate commit-urile de după `7b30847` ca să scoți complet acest fișier din istoricul tău Git.
Pentru asta folosești `filter-branch`, pe care l-ai folosit în [Rescrierea istoricului](git-tools.md#76-rewriting-history):

```console
$ git filter-branch --index-filter \
  'git rm --ignore-unmatch --cached git.tgz' -- 7b30847^..
Rewrite 7b30847d080183a1ab7d18fb202473b3096e9f34 (1/2)rm 'git.tgz'
Rewrite dadf7258d699da2c8d89b09ef6670edb7d5f91b4 (2/2)
Ref 'refs/heads/master' was rewritten
```

Opțiunea `--index-filter` seamănă cu opțiunea `--tree-filter` folosită în [Rescrierea istoricului](git-tools.md#76-rewriting-history), doar că, în loc să dai o comandă care modifică fișierele scoase cu checkout pe disc, modifici de fiecare dată zona de staging, adică indexul.

În loc să ștergi un anumit fișier cu ceva de genul `rm file`, trebuie să-l ștergi cu `git rm --cached`. Trebuie să-l scoți din index, nu de pe disc.
Motivul pentru care faci așa e viteza. Pentru că Git nu trebuie să facă checkout pe disc la fiecare revizie înainte să-ți ruleze filtrul, procesul poate fi mult, mult mai rapid.
Poți face același lucru și cu `--tree-filter`, dacă vrei.
Opțiunea `--ignore-unmatch` a lui `git rm` îi spune să nu dea eroare dacă tiparul pe care încerci să-l ștergi nu e acolo.
În sfârșit, îi ceri lui `filter-branch` să-ți rescrie istoricul doar de la commit-ul `7b30847` în sus, pentru că știi că de acolo a început problema.
Altfel, va începe de la început și va dura inutil mai mult.

Istoricul tău nu mai conține nicio referință la acel fișier.
Totuși, reflog-ul tău și un set nou de ref-uri pe care Git le-a adăugat sub `.git/refs/original` când ai făcut `filter-branch` încă o conțin, așa că trebuie să le ștergi și apoi să reîmpachetezi baza de date.
Trebuie să scapi de tot ce are un pointer către acele commit-uri vechi înainte să reîmpachetezi:

```console
$ rm -Rf .git/refs/original
$ rm -Rf .git/logs/
$ git gc
Counting objects: 15, done.
Delta compression using up to 8 threads.
Compressing objects: 100% (11/11), done.
Writing objects: 100% (15/15), done.
Total 15 (delta 1), reused 12 (delta 0)
```

Hai să vedem cât spațiu ai economisit.

```console
$ git count-objects -v
count: 11
size: 4904
in-pack: 15
packs: 1
size-pack: 8
prune-packable: 0
garbage: 0
size-garbage: 0
```

Dimensiunea repository-ului împachetat a scăzut la 8K, ceea ce e mult mai bine decât 5MB.
Din valoarea size poți vedea că obiectul mare e încă printre obiectele tale libere, deci n-a dispărut; dar nu va fi transferat la un push sau la o clonare ulterioară, și asta e important.
Dacă chiar vrei, poți șterge complet obiectul rulând `git prune` cu opțiunea `--expire`:

```console
$ git prune --expire now
$ git count-objects -v
count: 0
size: 0
in-pack: 15
packs: 1
size-pack: 8
prune-packable: 0
garbage: 0
size-garbage: 0
```

## 10.8 Variabilele de mediu {#108-environment-variables}

Git rulează mereu într-un shell `bash` și folosește o serie de variabile de mediu ale shell-ului ca să decidă cum se comportă.
Din când în când, e util să știi care sunt acestea și cum le poți folosi ca Git să se poarte cum vrei tu.
Aceasta nu e o listă completă a tuturor variabilelor de mediu la care se uită Git, dar le vom acoperi pe cele mai utile.

### Comportamentul general {#global-behavior}

O parte din comportamentul general al lui Git ca program de calculator depinde de variabilele de mediu.

**`GIT_EXEC_PATH`** stabilește unde își caută Git subprogramele (ca `git-commit`, `git-diff` și altele).
Poți verifica setarea de acum rulând `git --exec-path`.

**`HOME`** nu e considerată de obicei personalizabilă (prea multe alte lucruri depind de ea), dar e locul în care Git caută fișierul de configurare globală.
Dacă vrei o instalare Git cu adevărat portabilă, cu tot cu configurarea globală, poți suprascrie `HOME` în profilul de shell al Git-ului portabil.

**`PREFIX`** e asemănătoare, dar pentru configurarea la nivel de sistem.
Git caută acest fișier în `$PREFIX/etc/gitconfig`.

**`GIT_CONFIG_NOSYSTEM`**, dacă e setată, dezactivează folosirea fișierului de configurare la nivel de sistem.
E util dacă configurarea sistemului îți încurcă comenzile, dar nu ai acces să o schimbi sau să o ștergi.

**`GIT_PAGER`** controlează programul folosit ca să afișeze în linia de comandă ieșirea de mai multe pagini.
Dacă nu e setată, se folosește în schimb `PAGER`.

**`GIT_EDITOR`** e editorul pe care îl pornește Git când utilizatorul trebuie să editeze un text (un mesaj de commit, de exemplu).
Dacă nu e setată, se folosește `EDITOR`.

### Locurile repository-ului {#repository-locations}

Git folosește mai multe variabile de mediu ca să stabilească cum lucrează cu repository-ul curent.

**`GIT_DIR`** e locul folderului `.git`.
Dacă nu e specificată, Git urcă prin arborele de foldere până ajunge la `~` sau la `/`, căutând la fiecare pas un folder `.git`.

**`GIT_CEILING_DIRECTORIES`** controlează felul în care e căutat un folder `.git`.
Dacă accesezi foldere care se încarcă greu (cum ar fi cele de pe o unitate de bandă sau de la capătul unei conexiuni de rețea lente), s-ar putea să vrei ca Git să renunțe mai devreme decât ar face-o altfel, mai ales dacă Git e apelat când se construiește prompt-ul shell-ului tău.

**`GIT_WORK_TREE`** e locul rădăcinii folderului de lucru pentru un repository care nu e bare.
Dacă e specificat `--git-dir` sau `GIT_DIR`, dar niciunul dintre `--work-tree`, `GIT_WORK_TREE` sau `core.worktree`, folderul de lucru curent e considerat nivelul de sus al working tree-ului tău.

**`GIT_INDEX_FILE`** e calea către fișierul index (doar pentru repository-urile care nu sunt bare).

**`GIT_OBJECT_DIRECTORY`** poate fi folosită ca să specifici locul folderului care se află de obicei în `.git/objects`.

**`GIT_ALTERNATE_OBJECT_DIRECTORIES`** e o listă separată prin două puncte (în formatul `/dir/one:/dir/two:…`) care îi spune lui Git unde să caute obiectele dacă nu sunt în `GIT_OBJECT_DIRECTORY`.
Dacă se întâmplă să ai multe proiecte cu fișiere mari care au exact același conținut, o poți folosi ca să eviți să stochezi prea multe copii ale lor.

### Pathspec-urile {#pathspecs}

Un „pathspec” se referă la felul în care specifici căile către lucruri în Git, inclusiv folosirea wildcard-urilor (caractere de înlocuire).
Sunt folosite în fișierul `.gitignore`, dar și în linia de comandă (`git add *.c`).

**`GIT_GLOB_PATHSPECS`** și **`GIT_NOGLOB_PATHSPECS`** controlează comportamentul implicit al wildcard-urilor în pathspec-uri.
Dacă `GIT_GLOB_PATHSPECS` e setată la 1, caracterele wildcard se comportă ca wildcard-uri (așa e implicit); dacă `GIT_NOGLOB_PATHSPECS` e setată la 1, caracterele wildcard se potrivesc doar cu ele însele, adică ceva de genul `*.c` s-ar potrivi doar cu un fișier *numit* „\\\*.c”, și nu cu orice fișier al cărui nume se termină în `.c`.
Poți trece peste asta în cazuri individuale începând pathspec-ul cu `:(glob)` sau cu `:(literal)`, ca în `:(glob)\*.c`.

**`GIT_LITERAL_PATHSPECS`** dezactivează ambele comportamente de mai sus; niciun caracter wildcard nu va funcționa, iar prefixele de suprascriere sunt și ele dezactivate.

**`GIT_ICASE_PATHSPECS`** face ca toate pathspec-urile să nu țină cont de majuscule și minuscule.

### Cum faci commit {#committing}

Crearea finală a unui obiect commit Git e făcută de obicei de `git-commit-tree`, care folosește aceste variabile de mediu ca sursă principală de informații și se întoarce la valorile din configurare doar dacă ele nu există.

**`GIT_AUTHOR_NAME`** e numele lizibil pentru oameni din câmpul „author”.

**`GIT_AUTHOR_EMAIL`** e adresa de email pentru câmpul „author”.

**`GIT_AUTHOR_DATE`** e marca de timp folosită pentru câmpul „author”.

**`GIT_COMMITTER_NAME`** setează numele omului din câmpul „committer”.

**`GIT_COMMITTER_EMAIL`** e adresa de email pentru câmpul „committer”.

**`GIT_COMMITTER_DATE`** e folosită pentru marca de timp din câmpul „committer”.

**`EMAIL`** e adresa de email de rezervă, în cazul în care valoarea de configurare `user.email` nu e setată.
Dacă nici *aceasta* nu e setată, Git se întoarce la numele utilizatorului și al gazdei din sistem.

### Rețeaua {#networking}

Git folosește biblioteca `curl` pentru operațiile de rețea prin HTTP, așa că **`GIT_CURL_VERBOSE`** îi spune lui Git să afișeze toate mesajele generate de acea bibliotecă.
E asemănător cu rularea lui `curl -v` în linia de comandă.

**`GIT_SSL_NO_VERIFY`** îi spune lui Git să nu verifice certificatele SSL.
Uneori poate fi necesar, dacă folosești un certificat autosemnat ca să servești repository-uri Git prin HTTPS sau dacă ești în mijlocul configurării unui server Git, dar n-ai instalat încă un certificat complet.

Dacă viteza de transfer a unei operații HTTP e mai mică de **`GIT_HTTP_LOW_SPEED_LIMIT`** octeți pe secundă pentru mai mult de **`GIT_HTTP_LOW_SPEED_TIME`** secunde, Git va întrerupe operația.
Aceste valori au prioritate față de valorile de configurare `http.lowSpeedLimit` și `http.lowSpeedTime`.

**`GIT_HTTP_USER_AGENT`** setează șirul user-agent folosit de Git când comunică prin HTTP.
Implicit, e o valoare de genul `git/2.0.0`.

### Diff și merge {#diffing-and-merging}

**`GIT_DIFF_OPTS`** are un nume cam înșelător.
Singurele valori valide sunt `-u<n>` sau `--unified=<n>`, care controlează numărul de linii de context afișate de o comandă `git diff`.

**`GIT_EXTERNAL_DIFF`** e folosită ca să treacă peste valoarea de configurare `diff.external`.
Dacă e setată, Git va apela acest program când e apelat `git diff`.

**`GIT_DIFF_PATH_COUNTER`** și **`GIT_DIFF_PATH_TOTAL`** sunt utile din interiorul programului specificat de `GIT_EXTERNAL_DIFF` sau de `diff.external`.
Prima arată al câtelea fișier dintr-o serie e comparat (începând cu 1), iar a doua e numărul total de fișiere din lot.

**`GIT_MERGE_VERBOSITY`** controlează ieșirea strategiei de merge recursive.
Valorile permise sunt următoarele:

- 0 nu afișează nimic, poate doar un singur mesaj de eroare.
- 1 arată doar conflictele.
- 2 arată și schimbările din fișiere.
- 3 arată când sunt sărite fișiere pentru că nu s-au schimbat.
- 4 arată toate căile pe măsură ce sunt procesate.
- 5 și peste arată informații detaliate de depanare.

Valoarea implicită e 2.

### Depanarea {#debugging}

Vrei să știi *cu adevărat* ce pune Git la cale?
Git are încorporat un set destul de complet de urme (traces), iar tu trebuie doar să le pornești.
Valorile posibile ale acestor variabile sunt următoarele:

- „true”, „1” sau „2”. Categoria de urmărire e scrisă în stderr.
- O cale absolută care începe cu `/`. Ieșirea urmăririi va fi scrisă în acel fișier.

**`GIT_TRACE`** controlează urmele generale, care nu se încadrează în nicio categorie anume.
Aici intră expandarea alias-urilor și delegarea către alte subprograme.

```console
$ GIT_TRACE=true git lga
20:12:49.877982 git.c:554               trace: exec: 'git-lga'
20:12:49.878369 run-command.c:341       trace: run_command: 'git-lga'
20:12:49.879529 git.c:282               trace: alias expansion: lga => 'log' '--graph' '--pretty=oneline' '--abbrev-commit' '--decorate' '--all'
20:12:49.879885 git.c:349               trace: built-in: git 'log' '--graph' '--pretty=oneline' '--abbrev-commit' '--decorate' '--all'
20:12:49.899217 run-command.c:341       trace: run_command: 'less'
20:12:49.899675 run-command.c:192       trace: exec: 'less'
```

**`GIT_TRACE_PACK_ACCESS`** controlează urmărirea accesului la packfile-uri.
Primul câmp e packfile-ul accesat, al doilea e poziția (offset-ul) din acel fișier:

```console
$ GIT_TRACE_PACK_ACCESS=true git status
20:10:12.081397 sha1_file.c:2088        .git/objects/pack/pack-c3fa...291e.pack 12
20:10:12.081886 sha1_file.c:2088        .git/objects/pack/pack-c3fa...291e.pack 34662
20:10:12.082115 sha1_file.c:2088        .git/objects/pack/pack-c3fa...291e.pack 35175
# […]
20:10:12.087398 sha1_file.c:2088        .git/objects/pack/pack-e80e...e3d2.pack 56914983
20:10:12.087419 sha1_file.c:2088        .git/objects/pack/pack-e80e...e3d2.pack 14303666
On branch master
Your branch is up-to-date with 'origin/master'.
nothing to commit, working directory clean
```

**`GIT_TRACE_PACKET`** activează urmărirea la nivel de pachet pentru operațiile de rețea.

```console
$ GIT_TRACE_PACKET=true git ls-remote origin
20:15:14.867043 pkt-line.c:46           packet:          git< # service=git-upload-pack
20:15:14.867071 pkt-line.c:46           packet:          git< 0000
20:15:14.867079 pkt-line.c:46           packet:          git< 97b8860c071898d9e162678ea1035a8ced2f8b1f HEAD\0multi_ack thin-pack side-band side-band-64k ofs-delta shallow no-progress include-tag multi_ack_detailed no-done symref=HEAD:refs/heads/master agent=git/2.0.4
20:15:14.867088 pkt-line.c:46           packet:          git< 0f20ae29889d61f2e93ae00fd34f1cdb53285702 refs/heads/ab/add-interactive-show-diff-func-name
20:15:14.867094 pkt-line.c:46           packet:          git< 36dc827bc9d17f80ed4f326de21247a5d1341fbc refs/heads/ah/doc-gitk-config
# […]
```

**`GIT_TRACE_PERFORMANCE`** controlează înregistrarea datelor de performanță.
Ieșirea arată cât durează fiecare apel `git` în parte.

```console
$ GIT_TRACE_PERFORMANCE=true git gc
20:18:19.499676 trace.c:414             performance: 0.374835000 s: git command: 'git' 'pack-refs' '--all' '--prune'
20:18:19.845585 trace.c:414             performance: 0.343020000 s: git command: 'git' 'reflog' 'expire' '--all'
Counting objects: 170994, done.
Delta compression using up to 8 threads.
Compressing objects: 100% (43413/43413), done.
Writing objects: 100% (170994/170994), done.
Total 170994 (delta 126176), reused 170524 (delta 125706)
20:18:23.567927 trace.c:414             performance: 3.715349000 s: git command: 'git' 'pack-objects' '--keep-true-parents' '--honor-pack-keep' '--non-empty' '--all' '--reflog' '--unpack-unreachable=2.weeks.ago' '--local' '--delta-base-offset' '.git/objects/pack/.tmp-49190-pack'
20:18:23.584728 trace.c:414             performance: 0.000910000 s: git command: 'git' 'prune-packed'
20:18:23.605218 trace.c:414             performance: 0.017972000 s: git command: 'git' 'update-server-info'
20:18:23.606342 trace.c:414             performance: 3.756312000 s: git command: 'git' 'repack' '-d' '-l' '-A' '--unpack-unreachable=2.weeks.ago'
Checking connectivity: 170994, done.
20:18:25.225424 trace.c:414             performance: 1.616423000 s: git command: 'git' 'prune' '--expire' '2.weeks.ago'
20:18:25.232403 trace.c:414             performance: 0.001051000 s: git command: 'git' 'rerere' 'gc'
20:18:25.233159 trace.c:414             performance: 6.112217000 s: git command: 'git' 'gc'
```

**`GIT_TRACE_SETUP`** arată informații despre ce descoperă Git despre repository-ul și mediul cu care lucrează.

```console
$ GIT_TRACE_SETUP=true git status
20:19:47.086765 trace.c:315             setup: git_dir: .git
20:19:47.087184 trace.c:316             setup: worktree: /Users/ben/src/git
20:19:47.087191 trace.c:317             setup: cwd: /Users/ben/src/git
20:19:47.087194 trace.c:318             setup: prefix: (null)
On branch master
Your branch is up-to-date with 'origin/master'.
nothing to commit, working directory clean
```

### Diverse {#miscellaneous}

**`GIT_SSH`**, dacă e specificată, e un program apelat în locul lui `ssh` când Git încearcă să se conecteze la o gazdă SSH.
E apelat așa: `$GIT_SSH [username@]host [-p <port>] <command>`.
Reține că nu e cea mai ușoară cale de a personaliza felul în care e apelat `ssh`; nu acceptă parametri suplimentari în linia de comandă.
Ca să ai parametri suplimentari în linia de comandă, poți folosi **`GIT_SSH_COMMAND`**, poți scrie un script wrapper și să setezi `GIT_SSH` să arate spre el sau poți folosi fișierul `~/.ssh/config`.

**`GIT_SSH_COMMAND`** setează comanda SSH folosită când Git încearcă să se conecteze la o gazdă SSH.
Comanda e interpretată de shell și poți folosi argumente suplimentare de linie de comandă cu `ssh`, ca de exemplu `GIT_SSH_COMMAND="ssh -i ~/.ssh/my_key" git clone git@example.com:my/repo`.

**`GIT_ASKPASS`** trece peste valoarea de configurare `core.askpass`.
E programul apelat de fiecare dată când Git trebuie să-i ceară utilizatorului credențialele; poate primi un text de prompt ca argument în linia de comandă și trebuie să întoarcă răspunsul în `stdout` (vezi [Stocarea credențialelor](git-tools.md#714-credential-storage) pentru mai multe despre acest subsistem).

**`GIT_NAMESPACE`** controlează accesul la ref-urile din spații de nume (namespaces) și e echivalentă cu flag-ul `--namespace`.
E utilă mai ales pe partea de server, unde s-ar putea să vrei să stochezi mai multe fork-uri ale unui repository într-un singur repository, ținând separate doar ref-urile.

**`GIT_FLUSH`** poate fi folosită ca să-l forțezi pe Git să folosească I/O fără buffer când scrie treptat în stdout.
Valoarea 1 îl face pe Git să golească buffer-ul (flush) mai des, valoarea 0 face ca toată ieșirea să treacă prin buffer.
Valoarea implicită (dacă variabila nu e setată) e alegerea unei scheme de buffering potrivite, în funcție de activitate și de modul de ieșire.

**`GIT_REFLOG_ACTION`** îți permite să specifici textul descriptiv scris în reflog.
Iată un exemplu:

```console
$ GIT_REFLOG_ACTION="my action" git commit --allow-empty -m 'My message'
[master 9e3d55a] My message
$ git reflog -1
9e3d55a HEAD@{0}: my action: My message
```

## 10.9 Rezumat {#109-summary}

În acest punct, ar trebui să înțelegi destul de bine ce face Git în culise și, într-o anumită măsură, cum e implementat.
Capitolul acesta a acoperit o serie de comenzi plumbing, comenzi de nivel mai jos și mai simple decât comenzile porcelain pe care le-ai învățat în restul cărții.
Dacă înțelegi cum funcționează Git la un nivel mai jos, ar trebui să-ți fie mai ușor să înțelegi de ce face ce face și, totodată, să-ți scrii propriile unelte și scripturi ajutătoare, ca fluxul tău de lucru anume să funcționeze pentru tine.

Git, ca sistem de fișiere adresabil prin conținut, e o unealtă foarte puternică, pe care o poți folosi ușor la mai mult decât un simplu VCS.
Sperăm că îți vei putea folosi noile cunoștințe despre mecanismele interne ale lui Git ca să construiești propria ta aplicație tare a acestei tehnologii și că te vei simți mai în largul tău folosind Git în moduri mai avansate.
