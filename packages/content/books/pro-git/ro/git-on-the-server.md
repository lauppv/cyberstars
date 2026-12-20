# Git pe server {#git-on-the-server}

Acum ar trebui să te descurci cu majoritatea treburilor de zi cu zi pentru care vei folosi Git.
Totuși, ca să colaborezi cu alții în Git, îți trebuie un repository Git remote.
Deși, tehnic vorbind, poți da push și face pull direct din repository-urile altor oameni, nu e recomandat, pentru că, dacă nu ești atent, poți încurca destul de ușor la ce lucrează ei.
Mai mult, vrei ca cei cu care lucrezi să poată ajunge la repository chiar și când calculatorul tău e offline. Un repository comun, mai de încredere, e adesea util.
De aceea, metoda preferată de a colabora cu cineva e să pui la punct un repository intermediar la care aveți acces amândoi și să dați push în el și să faceți pull din el.

Să rulezi un server Git e destul de simplu.
Mai întâi alegi ce protocoale vrei să accepte serverul tău.
Prima secțiune a acestui capitol trece prin protocoalele disponibile și prin avantajele și dezavantajele fiecăruia.
Secțiunile următoare explică câteva configurări tipice care folosesc aceste protocoale și cum îți pornești serverul cu ele.
La final, trecem prin câteva variante găzduite, dacă nu te deranjează să-ți ții codul pe serverul altcuiva și nu vrei să te chinui să-ți instalezi și să-ți întreții propriul server.

Dacă nu te interesează să rulezi propriul server, poți sări la ultima secțiune a capitolului, ca să vezi câteva variante pentru un cont găzduit, apoi să treci la capitolul următor, unde discutăm toate detaliile lucrului într-un mediu distribuit de control al codului sursă.

Un repository remote e în general un *bare repository* (repository gol), adică un repository Git care nu are folder de lucru.
Pentru că repository-ul e folosit doar ca punct de colaborare, nu are rost să ai pe disc un snapshot scos cu checkout; sunt doar datele Git.
Pe scurt, un bare repository e conținutul folderului `.git` al proiectului tău și nimic altceva.

## 4.1 Protocoalele {#41-the-protocols}

Git poate folosi patru protocoale diferite ca să transfere date: Local, HTTP, Secure Shell (SSH) și Git.
Aici discutăm ce sunt și în ce situații de bază ai vrea (sau n-ai vrea) să le folosești.

### Protocolul local {#local-protocol}

Cel mai simplu e *protocolul local*, în care repository-ul remote se află în alt folder pe aceeași mașină.
E folosit des când toată echipa are acces la un sistem de fișiere comun, cum ar fi un mount [NFS](https://en.wikipedia.org/wiki/Network_File_System), sau, în cazul mai puțin probabil, când toată lumea se loghează pe același calculator.
Al doilea caz n-ar fi ideal, pentru că toate copiile repository-ului de cod ar sta pe același calculator, iar o pierdere catastrofală ar deveni mult mai probabilă.

Dacă ai un sistem de fișiere comun montat, poți clona un repository local bazat pe fișiere, poți da push în el și poți face pull din el.
Ca să clonezi un astfel de repository sau să-l adaugi ca remote la un proiect existent, folosește calea către repository pe post de URL.
De exemplu, ca să clonezi un repository local, poți rula ceva de genul:

```console
$ git clone /srv/git/project.git
```

Sau poți face așa:

```console
$ git clone file:///srv/git/project.git
```

Git se poartă puțin diferit dacă scrii explicit `file://` la începutul URL-ului.
Dacă dai doar calea, Git încearcă să folosească hardlink-uri sau să copieze direct fișierele de care are nevoie.
Dacă scrii `file://`, Git pornește procesele pe care le folosește de obicei ca să transfere date prin rețea, ceea ce e în general mult mai puțin eficient.
Motivul principal să pui prefixul `file://` e când vrei o copie curată a repository-ului, fără referințe sau obiecte în plus, de obicei după un import din alt VCS sau ceva asemănător (vezi [Git pe dinăuntru](git-internals.md) pentru treburile de întreținere).
Aici folosim calea obișnuită, pentru că așa e aproape mereu mai rapid.

Ca să adaugi un repository local la un proiect Git existent, poți rula ceva de genul:

```console
$ git remote add local_proj /srv/git/project.git
```

Apoi poți da push în acel remote și face pull din el prin noul nume de remote, `local_proj`, ca și cum ai face-o prin rețea.

#### Avantajele {#the-pros}

Avantajele repository-urilor bazate pe fișiere sunt că sunt simple și folosesc permisiunile de fișiere și accesul la rețea pe care le ai deja.
Dacă ai deja un sistem de fișiere comun la care are acces toată echipa, e foarte ușor să pui la punct un repository.
Pui copia bare a repository-ului undeva unde are acces toată lumea și setezi permisiunile de citire/scriere ca pentru orice alt folder comun.
Discutăm cum exporți o copie bare a unui repository pentru asta în [Cum pui Git pe un server](#42-getting-git-on-a-server).

E și o variantă bună ca să iei repede munca din repository-ul de lucru al altcuiva.
Dacă tu și un coleg lucrați la același proiect și el vrea să te uiți la ceva, o comandă ca `git pull /home/john/project` e adesea mai simplă decât să dea el push pe un server remote și să faci tu apoi fetch de acolo.

#### Dezavantajele {#the-cons}

Dezavantajele acestei metode sunt că accesul comun e în general mai greu de pus la punct și de folosit din mai multe locuri decât un simplu acces prin rețea.
Dacă vrei să dai push de pe laptop când ești acasă, trebuie să montezi discul remote, ceea ce poate fi greu și lent față de accesul prin rețea.

E important de spus că asta nu e neapărat cea mai rapidă variantă dacă folosești un mount comun de vreun fel.
Un repository local e rapid doar dacă ai acces rapid la date.
Un repository pe NFS e adesea mai lent decât același repository accesat prin SSH pe același server, care îi permite lui Git să lucreze de pe discurile locale ale fiecărui sistem.

În sfârșit, protocolul ăsta nu protejează repository-ul de stricăciuni accidentale.
Fiecare utilizator are acces complet din shell la folderul „remote” și nimic nu-l împiedică să modifice sau să șteargă fișiere interne ale lui Git și să strice repository-ul.

### Protocoalele HTTP {#the-http-protocols}

Git poate comunica prin HTTP în două moduri diferite.
Înainte de Git 1.6.6 exista o singură cale, foarte simplă și în general doar pentru citire.
În versiunea 1.6.6 a apărut un protocol nou, mai inteligent, prin care Git poate negocia inteligent transferul de date, într-un fel asemănător cu cel prin SSH.
În ultimii ani, acest nou protocol HTTP a devenit foarte popular, fiindcă e mai simplu pentru utilizator și mai deștept în felul în care comunică.
Versiunea nouă e numită adesea protocolul HTTP *Smart* (deștept), iar cea veche HTTP *Dumb* (prost).
Începem cu noul protocol Smart HTTP.

#### Smart HTTP {#smart-http}

Smart HTTP funcționează foarte asemănător cu protocoalele SSH sau Git, dar merge pe porturile HTTPS standard și poate folosi diverse mecanisme de autentificare HTTP, deci e adesea mai comod pentru utilizator decât ceva ca SSH, pentru că poți folosi, de exemplu, autentificarea cu nume de utilizator și parolă în loc să-ți faci chei SSH.

Probabil a devenit acum cea mai populară cale de a folosi Git, pentru că poate fi configurat atât să servească anonim, ca protocolul `git://`, cât și să primească push cu autentificare și criptare, ca protocolul SSH.
În loc să faci URL-uri diferite pentru lucrurile astea, acum poți folosi un singur URL pentru amândouă.
Dacă încerci să dai push și repository-ul cere autentificare (cum ar fi normal), serverul îți poate cere un nume de utilizator și o parolă.
La fel și pentru accesul la citire.

De fapt, la servicii ca GitHub, URL-ul cu care vezi repository-ul online (de exemplu, <https://github.com/schacon/simplegit>) e același URL cu care poți clona și, dacă ai acces, da push.

#### Dumb HTTP {#dumb-http}

Dacă serverul nu răspunde cu un serviciu Git HTTP smart, clientul Git va încerca să treacă la protocolul mai simplu, HTTP *Dumb*.
Protocolul Dumb se așteaptă ca bare repository-ul Git să fie servit ca niște fișiere obișnuite de serverul web.
Frumusețea lui Dumb HTTP e cât de simplu e de pus la punct.
În principiu, tot ce ai de făcut e să pui un bare repository Git în rădăcina documentelor HTTP și să configurezi un anumit hook `post-update`, și gata (vezi [Hook-urile Git](customizing-git.md#83-git-hooks)).
Din acel moment, oricine poate ajunge la serverul web pe care ai pus repository-ul îți poate și clona repository-ul.
Ca să permiți accesul la citire la repository-ul tău prin HTTP, fă ceva de genul:

```console
$ cd /var/www/htdocs/
$ git clone --bare /path/to/git_project gitproject.git
$ cd gitproject.git
$ mv hooks/post-update.sample hooks/post-update
$ chmod a+x hooks/post-update
```

Asta e tot.
Hook-ul `post-update` care vine implicit cu Git rulează comanda potrivită (`git update-server-info`) ca fetch-ul și clonarea prin HTTP să meargă cum trebuie.
Comanda asta rulează când dai push în acest repository (poate prin SSH); apoi, alți oameni pot clona cu ceva de genul:

```console
$ git clone https://example.com/gitproject.git
```

În cazul ăsta folosim calea `/var/www/htdocs`, des întâlnită la configurările Apache, dar poți folosi orice server web static. Pune doar bare repository-ul în calea lui.
Datele Git sunt servite ca simple fișiere statice (vezi capitolul [Git pe dinăuntru](git-internals.md) pentru detalii despre cum anume sunt servite).

În general, fie alegi să rulezi un server Smart HTTP de citire/scriere, fie lași pur și simplu fișierele accesibile doar pentru citire, în modul Dumb.
Rar se întâmplă să rulezi un amestec al celor două servicii.

#### Avantajele {#the-pros-1}

Ne concentrăm pe avantajele versiunii Smart a protocolului HTTP.

Simplitatea unui singur URL pentru toate tipurile de acces, cu serverul care cere date doar când e nevoie de autentificare, face lucrurile foarte ușoare pentru utilizatorul final.
Faptul că te poți autentifica cu nume de utilizator și parolă e și un mare avantaj față de SSH, pentru că utilizatorii nu trebuie să-și genereze local chei SSH și să-și urce cheia publică pe server înainte să poată lucra cu el.
Pentru utilizatorii mai puțin avansați sau pentru cei de pe sisteme unde SSH e mai rar folosit, asta e un avantaj major la ușurința de folosire.
E și un protocol foarte rapid și eficient, asemănător cu cel SSH.

Poți și să-ți servești repository-urile doar pentru citire prin HTTPS, adică poți cripta transferul de conținut; sau poți merge până acolo încât să obligi clienții să folosească anumite certificate SSL semnate.

Alt lucru bun e că HTTP și HTTPS sunt protocoale atât de folosite încât firewall-urile companiilor sunt adesea configurate să lase traficul să treacă prin porturile lor.

#### Dezavantajele {#the-cons-1}

Pe unele servere, Git prin HTTPS poate fi puțin mai greu de pus la punct decât SSH.
În rest, celelalte protocoale au foarte puține avantaje față de Smart HTTP când vine vorba de servit conținut Git.

Dacă folosești HTTP pentru push cu autentificare, să-ți dai credențialele e uneori mai complicat decât să folosești chei prin SSH.
Există totuși mai multe unelte care țin minte credențialele, printre care Keychain access pe macOS și Credential Manager pe Windows, care fac asta destul de nedureros.
Citește [Stocarea credențialelor](git-tools.md#714-credential-storage) ca să vezi cum configurezi pe sistemul tău memorarea sigură a parolelor HTTP.

### Protocolul SSH {#the-ssh-protocol}

Un protocol de transport des folosit pentru Git când îți găzduiești singur serverul e SSH.
Asta pentru că accesul SSH la servere e deja pus la punct în majoritatea locurilor, iar dacă nu e, se face ușor.
SSH e și un protocol de rețea cu autentificare și, fiindcă e peste tot, e în general ușor de pus la punct și de folosit.

Ca să clonezi un repository Git prin SSH, poți da un URL `ssh://` ca acesta:

```console
$ git clone ssh://[user@]server/project.git
```

Sau poți folosi sintaxa mai scurtă, în stilul scp, pentru protocolul SSH:

```console
$ git clone [user@]server:project.git
```

În ambele cazuri de mai sus, dacă nu dai numele de utilizator, care e opțional, Git presupune utilizatorul cu care ești logat acum.

#### Avantajele {#the-pros-2}

Avantajele SSH sunt multe.
În primul rând, SSH e relativ ușor de pus la punct. Daemonii SSH sunt peste tot, mulți administratori de rețea au experiență cu ei și multe distribuții de sisteme de operare vin cu ei instalați sau au unelte cu care îi administrezi.
Apoi, accesul prin SSH e sigur. Tot transferul de date e criptat și autentificat.
În sfârșit, ca protocoalele HTTPS, Git și local, SSH e eficient: face datele cât se poate de compacte înainte să le transfere.

#### Dezavantajele {#the-cons-2}

Partea proastă la SSH e că nu permite acces anonim la repository-ul tău Git.
Dacă folosești SSH, oamenii *trebuie* să aibă acces SSH la mașina ta, chiar și doar pentru citire, ceea ce nu face SSH potrivit pentru proiectele open source, unde oamenii ar vrea poate doar să-ți cloneze repository-ul ca să se uite prin el.
Dacă îl folosești doar în rețeaua companiei, SSH poate fi singurul protocol de care ai nevoie.
Dacă vrei să permiți acces anonim doar pentru citire la proiectele tale și vrei să folosești și SSH, va trebui să configurezi SSH pentru push-urile tale, dar altceva din care ceilalți să facă fetch.

### Protocolul Git {#the-git-protocol}

În sfârșit, avem protocolul Git.
E un daemon special care vine împreună cu Git; ascultă pe un port dedicat (9418) și oferă un serviciu asemănător cu protocolul SSH, dar absolut fără autentificare sau criptare.
Ca un repository să fie servit prin protocolul Git, trebuie să creezi un fișier `git-daemon-export-ok` (daemonul nu servește un repository care nu are fișierul ăsta în el), dar, în afară de asta, nu există nicio securitate.
Ori repository-ul Git poate fi clonat de oricine, ori nu.
Asta înseamnă că, în general, prin protocolul ăsta nu se dă push.
Poți activa accesul pentru push, dar, cum nu există autentificare, oricine de pe internet găsește URL-ul proiectului tău ar putea da push în el.
Ajunge să spunem că asta se întâmplă rar.

#### Avantajele {#the-pros-3}

Protocolul Git e adesea cel mai rapid protocol de transfer prin rețea pe care îl ai.
Dacă servești mult trafic pentru un proiect public sau servești un proiect foarte mare care nu cere autentificarea utilizatorilor pentru citire, probabil vei vrea să pui la punct un daemon Git care să-ți servească proiectul.
Folosește același mecanism de transfer de date ca protocolul SSH, dar fără costul în plus al criptării și autentificării.

#### Dezavantajele {#the-cons-3}

Pentru că nu are TLS sau altă criptare, clonarea prin `git://` poate duce la o vulnerabilitate de executare de cod arbitrar, deci ar trebui evitată dacă nu știi ce faci.

- Dacă rulezi `git clone git://example.com/project.git`, un atacator care controlează, de exemplu, routerul tău poate modifica repo-ul pe care tocmai l-ai clonat și poate băga cod rău intenționat în el.
  Dacă apoi compilezi/rulezi codul pe care tocmai l-ai clonat, vei executa codul rău intenționat.
  Din același motiv, ar trebui să eviți să rulezi `git clone http://example.com/project.git`.
- `git clone https://example.com/project.git` nu are aceeași problemă (decât dacă atacatorul poate da un certificat TLS pentru example.com).
  `git clone git@example.com:project.git` are problema asta doar dacă accepți o amprentă greșită a cheii SSH.

Nu are nici autentificare, adică oricine poate clona repo-ul (deși adesea exact asta vrei).
E probabil și cel mai greu protocol de pus la punct.
Trebuie să ruleze propriul daemon, ceea ce cere configurare `xinetd` sau `systemd` sau ceva asemănător, care nu e mereu o plimbare prin parc.
Mai cere și acces prin firewall la portul 9418, care nu e un port standard pe care firewall-urile companiilor să-l lase mereu deschis.
În spatele firewall-urilor mari ale companiilor, portul ăsta obscur e de obicei blocat.

## 4.2 Cum pui Git pe un server {#42-getting-git-on-a-server}

Acum trecem prin cum pui la punct un serviciu Git care folosește aceste protocoale pe propriul tău server.

> [!NOTE]
> Aici îți arătăm comenzile și pașii pentru instalări de bază, simplificate, pe un server cu Linux, deși aceste servicii pot rula și pe servere cu macOS sau Windows.
> Când pui cu adevărat la punct un server de producție în infrastructura ta, vor exista sigur diferențe la măsurile de securitate sau la uneltele sistemului de operare, dar sperăm că asta îți dă o idee generală despre ce presupune.

Ca să pui la punct inițial orice server Git, trebuie să exporți un repository existent într-un nou bare repository, adică un repository care nu conține un folder de lucru.
În general, asta e simplu de făcut.
Ca să-ți clonezi repository-ul și să creezi un nou bare repository, rulezi comanda clone cu opțiunea `--bare`.
Prin convenție, numele folderelor de bare repository se termină cu sufixul `.git`, așa:

```console
$ git clone --bare my_project my_project.git
Cloning into bare repository 'my_project.git'...
done.
```

Acum ar trebui să ai o copie a datelor din folderul Git în folderul tău `my_project.git`.

E cam echivalent cu ceva de genul:

```console
$ cp -Rf my_project/.git my_project.git
```

Există câteva diferențe mărunte în fișierul de configurare, dar, pentru ce vrei tu, e aproape același lucru.
Ia repository-ul Git singur, fără folder de lucru, și creează un folder doar pentru el.

### Cum pui bare repository-ul pe un server {#putting-the-bare-repository-on-a-server}

Acum că ai o copie bare a repository-ului, tot ce ai de făcut e să o pui pe un server și să-ți configurezi protocoalele.
Să zicem că ai pus la punct un server numit `git.example.com` la care ai acces SSH și vrei să-ți ții toate repository-urile Git în folderul `/srv/git`.
Presupunând că `/srv/git` există pe acel server, îți poți pune la punct noul repository copiind acolo bare repository-ul:

```console
$ scp -r my_project.git user@git.example.com:/srv/git
```

Din acest moment, alți utilizatori care au acces SSH de citire la folderul `/srv/git` de pe acel server îți pot clona repository-ul rulând:

```console
$ git clone user@git.example.com:/srv/git/my_project.git
```

Dacă un utilizator intră prin SSH pe un server și are drept de scriere în folderul `/srv/git/my_project.git`, va avea automat și drept de push.

Git adaugă singur, cum trebuie, permisiunile de scriere pentru grup la un repository dacă rulezi comanda `git init` cu opțiunea `--shared`.
Reține că, rulând comanda asta, nu distrugi niciun commit, ref etc.

```console
$ ssh user@git.example.com
$ cd /srv/git/my_project.git
$ git init --bare --shared
```

Vezi cât de ușor e să iei un repository Git, să-i faci o versiune bare și să-l pui pe un server la care tu și colaboratorii tăi aveți acces SSH.
Acum sunteți gata să lucrați împreună la același proiect.

E important de reținut că, la propriu, asta e tot ce trebuie să faci ca să rulezi un server Git util la care au acces mai mulți oameni. Doar adaugi pe un server conturi în care se poate intra prin SSH și pui un bare repository undeva unde toți acești utilizatori au drept de citire și scriere.
Ești gata. Nu mai trebuie nimic.

În următoarele câteva secțiuni, vei vedea cum treci la configurări mai sofisticate.
Discuția va include cum scapi de nevoia de a crea câte un cont pentru fiecare utilizator, cum adaugi acces public de citire la repository-uri, cum pui la punct interfețe web și altele.
Totuși, ține minte că, pentru a colabora cu câțiva oameni la un proiect privat, tot ce îți *trebuie* e un server SSH și un bare repository.

### Configurări mici {#small-setups}

Dacă sunteți o firmă mică sau doar încercați Git în organizația voastră și aveți doar câțiva programatori, lucrurile pot fi simple pentru tine.
Unul dintre cele mai complicate aspecte când pui la punct un server Git e administrarea utilizatorilor.
Dacă vrei ca unele repository-uri să fie doar pentru citire pentru anumiți utilizatori și de citire/scriere pentru alții, accesul și permisiunile pot fi ceva mai greu de aranjat.

#### Acces SSH {#ssh-access}

Dacă ai un server la care toți programatorii tăi au deja acces SSH, în general e cel mai simplu să-ți pui primul repository acolo, pentru că nu ai aproape nimic de făcut (cum am văzut în secțiunea trecută).
Dacă vrei permisiuni mai complexe, de tip control al accesului, pe repository-urile tale, te poți descurca cu permisiunile obișnuite ale sistemului de fișiere din sistemul de operare al serverului.

Dacă vrei să-ți pui repository-urile pe un server care nu are conturi pentru toți cei din echipă cărora vrei să le dai drept de scriere, atunci trebuie să le configurezi acces SSH.
Presupunem că, dacă ai un server pe care să faci asta, ai deja instalat un server SSH și așa ajungi la server.

Există câteva moduri în care poți da acces tuturor din echipă.
Primul e să faci conturi pentru toată lumea, ceea ce e simplu, dar poate fi anevoios.
S-ar putea să nu vrei să rulezi `adduser` (sau alternativa posibilă, `useradd`) și să tot setezi parole temporare pentru fiecare utilizator nou.

A doua metodă e să creezi un singur cont de utilizator „git” pe mașină, să-i ceri fiecărui utilizator care trebuie să aibă drept de scriere să-ți trimită o cheie publică SSH și să adaugi cheia aceea în fișierul `~/.ssh/authorized_keys` al noului cont „git”.
Din acel moment, toată lumea va putea intra pe mașină prin contul „git”.
Asta nu afectează în niciun fel datele commit-urilor. Utilizatorul SSH cu care te conectezi nu afectează commit-urile pe care le-ai înregistrat.

Altă cale e ca serverul tău SSH să autentifice printr-un server LDAP sau altă sursă centralizată de autentificare pe care poate o ai deja.
Atâta timp cât fiecare utilizator poate obține acces la shell pe mașină, orice mecanism de autentificare SSH la care te poți gândi ar trebui să meargă.

## 4.3 Cum îți generezi cheia publică SSH {#43-generating-your-ssh-public-key}

Multe servere Git autentifică folosind chei publice SSH.
Ca să dea o cheie publică, fiecare utilizator din sistemul tău trebuie să-și genereze una, dacă nu are deja.
Procesul e asemănător pe toate sistemele de operare.
Mai întâi, ar trebui să verifici că nu ai deja o cheie.
Implicit, cheile SSH ale unui utilizator sunt ținute în folderul `~/.ssh` al acelui utilizator.
Poți verifica ușor dacă ai deja o cheie mergând în acel folder și listându-i conținutul:

```console
$ cd ~/.ssh
$ ls
authorized_keys2  id_dsa       known_hosts
config            id_dsa.pub
```

Cauți o pereche de fișiere cu un nume ca `id_dsa` sau `id_rsa` și un fișier pereche cu extensia `.pub`.
Fișierul `.pub` e cheia ta publică, iar celălalt fișier e cheia privată corespunzătoare.
Dacă nu ai aceste fișiere (sau nici măcar nu ai un folder `.ssh`), le poți crea rulând un program numit `ssh-keygen`, care vine cu pachetul SSH pe sistemele Linux/macOS și cu Git for Windows:

```console
$ ssh-keygen -o
Generating public/private rsa key pair.
Enter file in which to save the key (/home/schacon/.ssh/id_rsa):
Created directory '/home/schacon/.ssh'.
Enter passphrase (empty for no passphrase):
Enter same passphrase again:
Your identification has been saved in /home/schacon/.ssh/id_rsa.
Your public key has been saved in /home/schacon/.ssh/id_rsa.pub.
The key fingerprint is:
d0:82:24:8e:d7:f1:bb:9b:33:53:96:93:49:da:9b:e3 schacon@mylaptop.local
```

Mai întâi îți confirmă unde vrei să salvezi cheia (`.ssh/id_rsa`), apoi îți cere de două ori o parolă (passphrase), pe care o poți lăsa goală dacă nu vrei să scrii o parolă când folosești cheia.
Totuși, dacă folosești o parolă, ai grijă să adaugi opțiunea `-o`; ea salvează cheia privată într-un format mai rezistent la spargerea parolei prin forță brută decât formatul implicit.
Poți folosi și unealta `ssh-agent` ca să nu trebuiască să scrii parola de fiecare dată.

Acum, fiecare utilizator care face asta trebuie să-și trimită cheia publică ție sau celui care administrează serverul Git (presupunând că folosești un server SSH configurat să ceară chei publice).
Tot ce au de făcut e să copieze conținutul fișierului `.pub` și să-l trimită pe email.
Cheile publice arată cam așa:

```console
$ cat ~/.ssh/id_rsa.pub
ssh-rsa AAAAB3NzaC1yc2EAAAABIwAAAQEAklOUpkDHrfHY17SbrmTIpNLTGK9Tjom/BWDSU
GPl+nafzlHDTYW7hdI4yZ5ew18JH4JW9jbhUFrviQzM7xlELEVf4h9lFX5QVkbPppSwg0cda3
Pbv7kOdJ/MTyBlWXFCR+HAo3FXRitBqxiX1nKhXpHAZsMciLq8V6RjsNAQwdsdMFvSlVK/7XA
t3FaoJoAsncM1Q9x5+3V0Ww68/eIFmb1zuUFljQJKprrX88XypNDvjYNby6vw/Pb0rwert/En
mZ+AW4OZPnTPI89ZPmVMLuayrD2cE86Z/il8b+gw3r3+1nKatmIkjn2so1d01QraTlMqVSsbx
NrRFi9wrf+M7Q== schacon@mylaptop.local
```

Pentru un tutorial mai amănunțit despre cum creezi o cheie SSH pe mai multe sisteme de operare, vezi ghidul GitHub despre cheile SSH, la <https://docs.github.com/en/authentication/connecting-to-github-with-ssh/generating-a-new-ssh-key-and-adding-it-to-the-ssh-agent>.

## 4.4 Cum pui la punct serverul {#44-setting-up-the-server}

Hai să trecem prin configurarea accesului SSH pe partea de server.
În exemplul ăsta, vei folosi metoda `authorized_keys` ca să-ți autentifici utilizatorii.
Presupunem și că rulezi o distribuție Linux obișnuită, ca Ubuntu.

> [!NOTE]
> O bună parte din ce e descris aici poate fi automatizată cu comanda `ssh-copy-id`, în loc să copiezi și să instalezi de mână cheile publice.

Mai întâi, creezi un cont de utilizator `git` și un folder `.ssh` pentru acel utilizator.

```console
$ sudo adduser git
$ su git
$ cd
$ mkdir .ssh && chmod 700 .ssh
$ touch .ssh/authorized_keys && chmod 600 .ssh/authorized_keys
```

Apoi trebuie să adaugi câteva chei publice SSH ale programatorilor în fișierul `authorized_keys` al utilizatorului `git`.
Să presupunem că ai niște chei publice de încredere și le-ai salvat în fișiere temporare.
Din nou, cheile publice arată cam așa:

```console
$ cat /tmp/id_rsa.john.pub
ssh-rsa AAAAB3NzaC1yc2EAAAADAQABAAABAQCB007n/ww+ouN4gSLKssMxXnBOvf9LGt4L
ojG6rs6hPB09j9R/T17/x4lhJA0F3FR1rP6kYBRsWj2aThGw6HXLm9/5zytK6Ztg3RPKK+4k
Yjh6541NYsnEAZuXz0jTTyAUfrtU3Z5E003C4oxOj6H0rfIF1kKI9MAQLMdpGW1GYEIgS9Ez
Sdfd8AcCIicTDWbqLAcU4UpkaX8KyGlLwsNuuGztobF8m72ALC/nLF6JLtPofwFBlgc+myiv
O7TCUSBdLQlgMVOFq1I2uPWQOkOWQAHukEOmfjy2jctxSDBQ220ymjaNsHT4kgtZg2AYYgPq
dAv8JggJICUvax2T9va5 gsg-keypair
```

Doar le adaugi la finalul fișierului `authorized_keys` al utilizatorului `git`, din folderul lui `.ssh`:

```console
$ cat /tmp/id_rsa.john.pub >> ~/.ssh/authorized_keys
$ cat /tmp/id_rsa.josie.pub >> ~/.ssh/authorized_keys
$ cat /tmp/id_rsa.jessica.pub >> ~/.ssh/authorized_keys
```

Acum le poți pregăti un repository gol rulând `git init` cu opțiunea `--bare`, care inițializează repository-ul fără folder de lucru:

```console
$ cd /srv/git
$ mkdir project.git
$ cd project.git
$ git init --bare
Initialized empty Git repository in /srv/git/project.git/
```

Apoi John, Josie sau Jessica pot da push cu prima versiune a proiectului lor în acel repository, adăugându-l ca remote și dând push cu un branch.
Reține că cineva trebuie să intre în shell pe mașină și să creeze un bare repository de fiecare dată când vrei să adaugi un proiect.
Să folosim `gitserver` ca nume de host pentru serverul pe care ți-ai pus la punct utilizatorul `git` și repository-ul.
Dacă îl rulezi în rețeaua internă și ai configurat DNS-ul ca `gitserver` să arate spre acel server, atunci poți folosi comenzile cam așa cum sunt (presupunând că `myproject` e un proiect existent, cu fișiere în el):

```console
# on John's computer
$ cd myproject
$ git init
$ git add .
$ git commit -m 'Initial commit'
$ git remote add origin git@gitserver:/srv/git/project.git
$ git push origin master
```

Din acest moment, ceilalți îl pot clona și pot da înapoi push cu modificări la fel de ușor:

```console
$ git clone git@gitserver:/srv/git/project.git
$ cd project
$ vim README
$ git commit -am 'Fix for README file'
$ git push origin master
```

Cu metoda asta, poți porni repede un server Git de citire/scriere pentru o mână de programatori.

Ar trebui să știi că, deocamdată, toți acești utilizatori se pot și loga pe server și pot primi un shell ca utilizatorul `git`.
Dacă vrei să restricționezi asta, va trebui să schimbi shell-ul în altceva în fișierul `/etc/passwd`.

Poți restricționa ușor contul de utilizator `git` doar la activități legate de Git, cu o unealtă shell limitată numită `git-shell`, care vine cu Git.
Dacă o setezi ca shell de login al contului `git`, atunci acel cont nu poate avea acces normal la shell pe serverul tău.
Ca s-o folosești, dă `git-shell` în loc de `bash` sau `csh` ca shell de login al acelui cont.
Pentru asta, trebuie mai întâi să adaugi calea completă a comenzii `git-shell` în `/etc/shells`, dacă nu e deja acolo:

```console
$ cat /etc/shells   # see if git-shell is already in there. If not...
$ which git-shell   # make sure git-shell is installed on your system.
$ sudo -e /etc/shells  # and add the path to git-shell from last command
```

Acum poți schimba shell-ul unui utilizator cu `chsh <username> -s <shell>`:

```console
$ sudo chsh git -s $(which git-shell)
```

Acum utilizatorul `git` poate folosi în continuare conexiunea SSH ca să dea push și să facă pull în repository-uri Git, dar nu poate intra în shell pe mașină.
Dacă încerci, vei vedea un refuz la login ca acesta:

```console
$ ssh git@gitserver
fatal: Interactive git shell is not enabled.
hint: ~/git-shell-commands should exist and have read and execute access.
Connection to gitserver closed.
```

În acest moment, utilizatorii pot încă folosi port forwarding-ul SSH ca să ajungă la orice host la care poate ajunge serverul git.
Dacă vrei să împiedici asta, poți edita fișierul `authorized_keys` și poți pune în fața fiecărei chei pe care vrei s-o restricționezi următoarele opțiuni:

```console
no-port-forwarding,no-X11-forwarding,no-agent-forwarding,no-pty
```

Rezultatul ar trebui să arate așa:

```console
$ cat ~/.ssh/authorized_keys
no-port-forwarding,no-X11-forwarding,no-agent-forwarding,no-pty ssh-rsa
AAAAB3NzaC1yc2EAAAADAQABAAABAQCB007n/ww+ouN4gSLKssMxXnBOvf9LGt4LojG6rs6h
PB09j9R/T17/x4lhJA0F3FR1rP6kYBRsWj2aThGw6HXLm9/5zytK6Ztg3RPKK+4kYjh6541N
YsnEAZuXz0jTTyAUfrtU3Z5E003C4oxOj6H0rfIF1kKI9MAQLMdpGW1GYEIgS9EzSdfd8AcC
IicTDWbqLAcU4UpkaX8KyGlLwsNuuGztobF8m72ALC/nLF6JLtPofwFBlgc+myivO7TCUSBd
LQlgMVOFq1I2uPWQOkOWQAHukEOmfjy2jctxSDBQ220ymjaNsHT4kgtZg2AYYgPqdAv8JggJ
ICUvax2T9va5 gsg-keypair

no-port-forwarding,no-X11-forwarding,no-agent-forwarding,no-pty ssh-rsa
AAAAB3NzaC1yc2EAAAADAQABAAABAQDEwENNMomTboYI+LJieaAY16qiXiH3wuvENhBG...
```

Acum comenzile de rețea Git vor merge în continuare fără probleme, dar utilizatorii nu vor putea primi un shell.
Cum spune și mesajul afișat, poți pune la punct și un folder în folderul home al utilizatorului `git` care personalizează puțin comanda `git-shell`.
De exemplu, poți restricționa comenzile Git pe care le acceptă serverul sau poți personaliza mesajul pe care îl văd utilizatorii dacă încearcă să intre așa prin SSH.
Rulează `git help shell` pentru mai multe informații despre cum personalizezi shell-ul.

## 4.5 Git Daemon {#45-git-daemon}

Acum vom pune la punct un daemon care servește repository-uri prin protocolul „Git”.
E o alegere des întâlnită pentru acces rapid, fără autentificare, la datele tale Git.
Ține minte că, pentru că nu e un serviciu cu autentificare, tot ce servești prin protocolul ăsta e public în rețeaua lui.

Dacă îl rulezi pe un server din afara firewall-ului, ar trebui folosit doar pentru proiecte vizibile public, pentru toată lumea.
Dacă serverul pe care îl rulezi e în spatele firewall-ului, l-ai putea folosi pentru proiecte la care au acces doar pentru citire mulți oameni sau calculatoare (servere de integrare continuă sau de build), când nu vrei să adaugi câte o cheie SSH pentru fiecare.

În orice caz, protocolul Git e relativ ușor de pus la punct.
În principiu, trebuie să rulezi comanda asta ca daemon:

```console
$ git daemon --reuseaddr --base-path=/srv/git/ /srv/git/
```

Opțiunea `--reuseaddr` îi permite serverului să repornească fără să aștepte să expire conexiunile vechi, opțiunea `--base-path` le permite oamenilor să cloneze proiecte fără să dea toată calea, iar calea de la final îi spune daemonului Git unde să caute repository-uri de exportat.
Dacă ai un firewall, va trebui să-i faci și o gaură la portul 9418 pe mașina pe care pui asta la punct.

Poți face din procesul ăsta un daemon în mai multe feluri, în funcție de sistemul de operare pe care îl rulezi.

Pentru că `systemd` e cel mai des întâlnit sistem init în distribuțiile Linux moderne, îl poți folosi în acest scop.
Pune pur și simplu un fișier în `/etc/systemd/system/git-daemon.service` cu acest conținut:

```console
[Unit]
Description=Start Git Daemon

[Service]
ExecStart=/usr/bin/git daemon --reuseaddr --base-path=/srv/git/ /srv/git/

Restart=always
RestartSec=500ms

StandardOutput=syslog
StandardError=syslog
SyslogIdentifier=git-daemon

User=git
Group=git

[Install]
WantedBy=multi-user.target
```

Poate ai observat că daemonul Git e pornit aici cu `git` atât ca grup, cât și ca utilizator.
Modifică după nevoile tale și asigură-te că utilizatorul dat există în sistem.
Verifică și că executabilul Git chiar se află la `/usr/bin/git` și schimbă calea dacă e nevoie.

În sfârșit, vei rula `systemctl enable git-daemon` ca serviciul să pornească automat la boot și îl poți porni și opri cu `systemctl start git-daemon`, respectiv `systemctl stop git-daemon`.

Pe alte sisteme, poate vei vrea să folosești `xinetd`, un script în sistemul tău `sysvinit` sau altceva, atâta timp cât faci cumva din comanda aceea un daemon și ai grijă de ea.

Apoi trebuie să-i spui lui Git la care repository-uri să permită acces fără autentificare prin serverul Git.
Poți face asta în fiecare repository, creând un fișier numit `git-daemon-export-ok`.

```console
$ cd /path/to/project.git
$ touch git-daemon-export-ok
```

Prezența acelui fișier îi spune lui Git că e în regulă să servească proiectul ăsta fără autentificare.

## 4.6 Smart HTTP {#46-smart-http}

Acum avem acces cu autentificare prin SSH și acces fără autentificare prin `git://`, dar există și un protocol care le poate face pe amândouă în același timp.
Să pui la punct Smart HTTP înseamnă, în principiu, doar să activezi pe server un script CGI care vine cu Git, numit `git-http-backend`.
Acest CGI citește calea și headerele trimise de un `git fetch` sau `git push` către un URL HTTP și stabilește dacă clientul poate comunica prin HTTP (lucru adevărat pentru orice client de la versiunea 1.6.6 încoace).
Dacă CGI-ul vede că clientul e smart, va comunica smart cu el; altfel, se va întoarce la comportamentul dumb (deci e compatibil la citire cu clienții mai vechi).

Hai să trecem printr-o configurare foarte simplă.
O vom pune la punct cu Apache ca server CGI.
Dacă nu ai Apache instalat, îl poți instala pe o mașină cu Linux cu ceva de genul:

```console
$ sudo apt-get install apache2 apache2-utils
$ a2enmod cgi alias env
```

Asta activează și modulele `mod_cgi`, `mod_alias` și `mod_env`, care sunt toate necesare ca lucrurile să meargă cum trebuie.

Va trebui să setezi și grupul de utilizatori Unix al folderelor `/srv/git` la `www-data`, ca serverul tău web să aibă acces de citire și scriere la repository-uri, pentru că instanța Apache care rulează scriptul CGI va rula (implicit) ca acel utilizator:

```console
$ chgrp -R www-data /srv/git
```

Apoi trebuie să adăugăm câteva lucruri în configurarea Apache, ca `git-http-backend` să ruleze ca handler pentru tot ce vine pe calea `/git` a serverului tău web.

```console
SetEnv GIT_PROJECT_ROOT /srv/git
SetEnv GIT_HTTP_EXPORT_ALL
ScriptAlias /git/ /usr/lib/git-core/git-http-backend/
```

Dacă lași deoparte variabila de mediu `GIT_HTTP_EXPORT_ALL`, atunci Git va servi clienților neautentificați doar repository-urile care au în ele fișierul `git-daemon-export-ok`, exact cum făcea daemonul Git.

În sfârșit, vei vrea să-i spui lui Apache să permită cererile către `git-http-backend` și să facă scrierile să fie autentificate cumva, poate cu un bloc Auth ca acesta:

```console
<Files "git-http-backend">
    AuthType Basic
    AuthName "Git Access"
    AuthUserFile /srv/git/.htpasswd
    Require expr !(%{QUERY_STRING} -strmatch '*service=git-receive-pack*' || %{REQUEST_URI} =~ m#/git-receive-pack$#)
    Require valid-user
</Files>
```

Asta îți va cere să creezi un fișier `.htpasswd` care conține parolele tuturor utilizatorilor valizi.
Iată un exemplu în care adăugăm un utilizator „schacon” în fișier:

```console
$ htpasswd -c /srv/git/.htpasswd schacon
```

Există o grămadă de moduri prin care Apache poate autentifica utilizatorii; va trebui să alegi unul și să-l implementezi.
Ăsta e doar cel mai simplu exemplu care ne-a venit în minte.
Aproape sigur vei vrea să pui asta și peste SSL, ca toate datele astea să fie criptate.

Nu vrem să intrăm prea adânc în detaliile configurării Apache, pentru că se poate foarte bine să folosești alt server sau să ai alte nevoi de autentificare.
Ideea e că Git vine cu un CGI numit `git-http-backend` care, atunci când e apelat, face toată negocierea ca să trimită și să primească date prin HTTP.
Nu implementează el însuși nicio autentificare, dar asta poate fi controlată ușor la nivelul serverului web care îl apelează.
Poți face asta cu aproape orice server web care știe CGI, așa că alege-l pe cel pe care îl știi cel mai bine.

> [!NOTE]
> Pentru mai multe informații despre configurarea autentificării în Apache, vezi documentația Apache aici: <https://httpd.apache.org/docs/current/howto/auth.html>.

## 4.7 GitWeb {#47-gitweb}

Acum că ai acces de bază de citire/scriere și doar de citire la proiectul tău, poate vrei să pui la punct un vizualizator web simplu.
Git vine cu un script CGI numit GitWeb, care e folosit uneori pentru asta.

![Interfața web GitWeb](pictures/git-instaweb.png "Figura 49. Interfața web GitWeb")

Dacă vrei să vezi cum ar arăta GitWeb pentru proiectul tău, Git vine cu o comandă care pornește o instanță temporară, dacă ai în sistem un server web ușor, ca `lighttpd` sau `webrick`.
Pe mașinile cu Linux, `lighttpd` e adesea instalat, așa că poate îl pornești scriind `git instaweb` în folderul proiectului.
Dacă folosești macOS, Leopard vine cu Ruby preinstalat, așa că `webrick` ar putea fi cea mai bună variantă.
Ca să pornești `instaweb` cu alt handler decât lighttpd, îl poți rula cu opțiunea `--httpd`.

```console
$ git instaweb --httpd=webrick
[2009-02-21 10:02:21] INFO  WEBrick 1.3.1
[2009-02-21 10:02:21] INFO  ruby 1.8.6 (2008-03-03) [universal-darwin9.0]
```

Asta pornește un server HTTPD pe portul 1234, apoi pornește automat un browser web care se deschide pe acea pagină.
Din partea ta, e destul de ușor.
Când ai terminat și vrei să oprești serverul, poți rula aceeași comandă cu opțiunea `--stop`:

```console
$ git instaweb --httpd=webrick --stop
```

Dacă vrei ca interfața web să ruleze tot timpul pe un server, pentru echipa ta sau pentru un proiect open source pe care îl găzduiești, va trebui să configurezi scriptul CGI ca să fie servit de serverul tău web obișnuit.
Unele distribuții Linux au un pachet `gitweb` pe care poate îl poți instala prin `apt` sau `dnf`, așa că poate vrei să încerci asta mai întâi.
Trecem foarte repede prin instalarea de mână a lui GitWeb.
Mai întâi, trebuie să iei codul sursă Git, cu care vine și GitWeb, și să generezi scriptul CGI personalizat:

```console
$ git clone https://git.kernel.org/pub/scm/git/git.git
$ cd git/
$ make GITWEB_PROJECTROOT="/srv/git" prefix=/usr gitweb
    SUBDIR gitweb
    SUBDIR ../
make[2]: `GIT-VERSION-FILE' is up to date.
    GEN gitweb.cgi
    GEN static/gitweb.js
$ sudo cp -Rf gitweb /var/www/
```

Observă că trebuie să-i spui comenzii unde să-ți găsească repository-urile Git, prin variabila `GITWEB_PROJECTROOT`.
Acum trebuie să faci ca Apache să folosească CGI pentru acel script, pentru care poți adăuga un VirtualHost:

```console
<VirtualHost *:80>
    ServerName gitserver
    DocumentRoot /var/www/gitweb
    <Directory /var/www/gitweb>
        Options +ExecCGI +FollowSymLinks +SymLinksIfOwnerMatch
        AllowOverride All
        order allow,deny
        Allow from all
        AddHandler cgi-script cgi
        DirectoryIndex gitweb.cgi
    </Directory>
</VirtualHost>
```

Din nou, GitWeb poate fi servit de orice server web care știe CGI sau Perl; dacă preferi să folosești altceva, n-ar trebui să fie greu de pus la punct.
Acum ar trebui să poți intra pe `http://gitserver/` ca să-ți vezi repository-urile online.

## 4.8 GitLab {#48-gitlab}

Totuși, GitWeb e destul de simplist.
Dacă vrei un server Git modern, cu toate funcțiile, există mai multe soluții open source pe care le poți instala în locul lui.
Cum GitLab e una dintre cele populare, îți arătăm ca exemplu cum îl instalezi și cum îl folosești.
E mai greu decât varianta GitWeb și va cere mai multă întreținere, dar e o variantă cu toate funcțiile.

### Instalarea {#installation}

GitLab e o aplicație web care se sprijină pe o bază de date, deci instalarea lui e mai complicată decât la alte servere Git.
Din fericire, procesul ăsta e bine documentat și susținut.
GitLab recomandă cu tărie să-l instalezi pe server prin pachetul oficial Omnibus GitLab.

Celelalte variante de instalare sunt:

- Helm chart-ul GitLab, de folosit cu Kubernetes.
- Pachete GitLab pentru Docker, de folosit cu Docker.
- Din fișierele sursă.
- Furnizori de cloud precum AWS, Google Cloud Platform, Azure, OpenShift și Digital Ocean.

Pentru mai multe informații, citește [readme-ul GitLab Community Edition (CE)](https://gitlab.com/gitlab-org/gitlab-foss/-/blob/master/README.md).

### Administrarea {#administration}

La interfața de administrare a lui GitLab ajungi prin web.
Deschide pur și simplu în browser numele de host sau adresa IP unde e instalat GitLab și loghează-te ca utilizatorul `root`.
Parola depinde de tipul instalării, dar implicit Omnibus GitLab generează automat o parolă și o ține în /etc/gitlab/initial\_root\_password cel puțin 24 de ore.
Urmează documentația pentru mai multe detalii.
După ce te-ai logat, dă clic pe iconița „Admin area” din meniul din dreapta sus.

![Elementul „Admin area” din meniul GitLab](pictures/gitlab-menu.png "Figura 50. Elementul „Admin area” din meniul GitLab")

#### Utilizatorii {#users}

Toți cei care folosesc serverul tău GitLab trebuie să aibă un cont de utilizator.
Conturile de utilizator sunt destul de simple: conțin în principal informații personale legate de datele de login.
Fiecare cont de utilizator are un **namespace** (spațiu de nume), care e o grupare logică a proiectelor care aparțin acelui utilizator.
Dacă utilizatoarea jane ar avea un proiect numit project, URL-ul acelui proiect ar fi `http://server/jane/project`.

![Ecranul de administrare a utilizatorilor din GitLab](pictures/gitlab-users.png "Figura 51. Ecranul de administrare a utilizatorilor din GitLab")

Poți scoate un cont de utilizator în două feluri:
Dacă „blochezi” (Blocking) un utilizator, nu se mai poate loga în instanța GitLab, dar toate datele din namespace-ul lui sunt păstrate, iar commit-urile semnate cu adresa lui de email vor duce în continuare la profilul lui.

Dacă „distrugi” (Destroying) un utilizator, în schimb, îl scoți complet din baza de date și din sistemul de fișiere.
Toate proiectele și datele din namespace-ul lui sunt șterse, și orice grupuri pe care le deține vor fi și ele șterse.
Evident, e o acțiune mult mai definitivă și mai distructivă și rar vei avea nevoie de ea.

#### Grupurile {#groups}

Un grup GitLab e o colecție de proiecte, împreună cu date despre cum pot ajunge utilizatorii la acele proiecte.
Fiecare grup are un namespace de proiecte (la fel ca utilizatorii), deci dacă grupul training are un proiect materials, URL-ul lui ar fi `http://server/training/materials`.

![Ecranul de administrare a grupurilor din GitLab](pictures/gitlab-groups.png "Figura 52. Ecranul de administrare a grupurilor din GitLab")

Fiecare grup e asociat cu un număr de utilizatori, fiecare cu un nivel de permisiuni pentru proiectele grupului și pentru grupul însuși.
Nivelurile merg de la „Guest” (doar issues și chat) până la „Owner” (control complet asupra grupului, a membrilor și a proiectelor lui).
Tipurile de permisiuni sunt prea multe ca să le enumerăm aici, dar GitLab are un link util pe ecranul de administrare.

#### Proiectele {#projects}

Un proiect GitLab corespunde, cam, unui singur repository Git.
Fiecare proiect aparține unui singur namespace, fie al unui utilizator, fie al unui grup.
Dacă proiectul aparține unui utilizator, proprietarul proiectului controlează direct cine are acces la proiect; dacă proiectul aparține unui grup, se aplică permisiunile la nivel de utilizator ale grupului.

Fiecare proiect are un nivel de vizibilitate, care controlează cine are acces de citire la paginile și la repository-ul acelui proiect.
Dacă un proiect e *Private* (privat), proprietarul proiectului trebuie să dea explicit acces anumitor utilizatori.
Un proiect *Internal* (intern) e vizibil pentru orice utilizator logat, iar un proiect *Public* e vizibil pentru oricine.
Reține că asta controlează atât accesul prin `git fetch`, cât și accesul la interfața web a acelui proiect.

#### Hook-urile {#hooks}

GitLab are suport pentru hook-uri, atât la nivel de proiect, cât și la nivel de sistem.
În ambele cazuri, serverul GitLab va face un HTTP POST cu niște JSON descriptiv de fiecare dată când au loc evenimente relevante.
E o cale foarte bună de a-ți conecta repository-urile Git și instanța GitLab cu restul automatizării din dezvoltare, cum ar fi serverele CI, camerele de chat sau uneltele de deployment.

### Folosirea de bază {#basic-usage}

Primul lucru pe care vei vrea să-l faci în GitLab e să creezi un proiect nou.
Poți face asta dând clic pe iconița „+” din bara de unelte.
Ți se vor cere numele proiectului, namespace-ul căruia ar trebui să-i aparțină și nivelul lui de vizibilitate.
Mare parte din ce dai aici nu e definitiv și poate fi schimbat mai târziu din interfața de setări.
Dă clic pe „Create Project” și gata.

Odată ce proiectul există, probabil vei vrea să-l conectezi cu un repository Git local.
Fiecare proiect e accesibil prin HTTPS sau SSH, și oricare dintre ele poate fi folosit ca să configurezi un remote Git.
URL-urile se văd în partea de sus a paginii principale a proiectului.
Pentru un repository local existent, comanda asta va crea un remote numit `gitlab` către locul unde e găzduit:

```console
$ git remote add gitlab https://server/namespace/project.git
```

Dacă nu ai o copie locală a repository-ului, poți face pur și simplu așa:

```console
$ git clone https://server/namespace/project.git
```

Interfața web îți dă acces la câteva vederi utile ale repository-ului însuși.
Pagina principală a fiecărui proiect arată activitatea recentă, iar linkurile din partea de sus te duc la vederi ale fișierelor proiectului și ale log-ului de commit-uri.

### Cum lucrați împreună {#working-together}

Cea mai simplă cale de a lucra împreună la un proiect GitLab e să-i dai fiecărui utilizator drept de push direct în repository-ul Git.
Poți adăuga un utilizator la un proiect mergând în secțiunea „Members” din setările acelui proiect și asociindu-l pe noul utilizator cu un nivel de acces (diferitele niveluri de acces sunt discutate puțin în [Grupurile](#groups)).
Dacă îi dai unui utilizator nivelul de acces „Developer” sau mai sus, acel utilizator poate da push cu commit-uri și branch-uri direct în repository.

O altă cale de colaborare, mai decuplată, e prin merge request-uri.
Funcția asta îi permite oricărui utilizator care poate vedea un proiect să contribuie la el într-un mod controlat.
Utilizatorii cu acces direct pot pur și simplu să creeze un branch, să dea push cu commit-uri în el și să deschidă un merge request din branch-ul lor înapoi în `master` sau în orice alt branch.
Utilizatorii care nu au drept de push într-un repository îi pot face „fork” ca să-și creeze propria copie, pot da push cu commit-uri în copia *lor* și pot deschide un merge request din fork-ul lor înapoi către proiectul principal.
Modelul ăsta îi lasă proprietarului controlul complet asupra a ce intră în repository și când, permițând în același timp contribuții de la utilizatori în care nu are încredere.

Merge request-urile și issues sunt principalele unități de discuție de durată în GitLab.
Fiecare merge request permite o discuție linie cu linie a modificării propuse (care susține un fel de code review ușor), plus un fir de discuție general.
Ambele pot fi atribuite unor utilizatori sau organizate în milestones (etape).

Secțiunea asta se concentrează în principal pe funcțiile lui GitLab legate de Git, dar, fiind un proiect matur, are multe alte funcții care îți ajută echipa să lucreze împreună, cum ar fi wiki-uri de proiect și unelte de întreținere a sistemului.
Un avantaj al lui GitLab e că, odată ce serverul e pus la punct și pornit, rar va trebui să umbli la vreun fișier de configurare sau să intri pe server prin SSH; mare parte din administrare și din folosirea de zi cu zi se poate face din interfața din browser.

## 4.9 Variante găzduite de terți {#49-third-party-hosted-options}

Dacă nu vrei să treci prin toată munca de a-ți pune la punct propriul server Git, ai mai multe variante să-ți găzduiești proiectele Git pe un site extern, dedicat găzduirii.
Asta are o serie de avantaje: un site de găzduire e în general rapid de configurat și e ușor să începi proiecte pe el, și nu trebuie să întreții sau să monitorizezi vreun server.
Chiar dacă îți pui la punct și rulezi propriul server intern, poate vei vrea totuși să folosești un site public de găzduire pentru codul tău open source. În general, e mai ușor pentru comunitatea open source să-l găsească și să te ajute cu el.

În zilele noastre ai un număr uriaș de variante de găzduire din care să alegi, fiecare cu avantaje și dezavantaje diferite.
Ca să vezi o listă la zi, uită-te la pagina GitHosting de pe wiki-ul principal Git, la <https://archive.kernel.org/oldwiki/git.wiki.kernel.org/index.php/GitHosting.html>.

Vorbim pe larg despre folosirea GitHub în [GitHub](github.md), pentru că e cel mai mare host Git și s-ar putea oricum să ai de lucrat cu proiecte găzduite pe el, dar mai sunt zeci de alte variante din care să alegi, dacă nu vrei să-ți pui la punct propriul server Git.

## 4.10 Rezumat {#410-summary}

Ai mai multe variante ca să pornești un repository Git remote, ca să poți colabora cu alții sau să-ți împarți munca.

Să rulezi propriul server îți dă mult control și îți permite să rulezi serverul în spatele propriului firewall, dar un astfel de server îți cere în general destul de mult timp ca să-l pui la punct și să-l întreții.
Dacă îți pui datele pe un server găzduit, e ușor de pus la punct și de întreținut; totuși, trebuie să poți să-ți ții codul pe serverele altcuiva, iar unele organizații nu permit asta.

Ar trebui să fie destul de simplu să-ți dai seama ce soluție sau ce combinație de soluții e potrivită pentru tine și pentru organizația ta.
