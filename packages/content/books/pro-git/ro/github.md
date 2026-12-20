# GitHub {#github}

GitHub e cel mai mare loc de găzduire pentru repository-uri Git și punctul central de colaborare pentru milioane de programatori și proiecte.
Un procent mare din toate repository-urile Git e găzduit pe GitHub, iar multe proiecte open source îl folosesc pentru hosting Git, urmărirea problemelor (issue tracking), code review și alte lucruri.
Așa că, deși nu face parte direct din proiectul open source Git, sunt șanse mari să vrei sau să ai nevoie să lucrezi cu GitHub la un moment dat, când folosești Git profesional.

Capitolul ăsta e despre cum folosești GitHub eficient.
Vom vorbi despre cum îți faci și cum îți administrezi un cont, cum creezi și cum folosești repository-uri Git, fluxurile de lucru obișnuite prin care contribui la proiecte și accepți contribuții la ale tale, interfața programatică a GitHub și o mulțime de mici sfaturi care să-ți facă viața mai ușoară în general.

Dacă nu te interesează să folosești GitHub ca să-ți găzduiești propriile proiecte sau ca să colaborezi la alte proiecte găzduite pe GitHub, poți sări liniștit la [Uneltele Git](git-tools.md).

> [!WARNING] Interfețele se schimbă
> E important de știut că, la fel ca la multe site-uri active, elementele de interfață din capturile de ecran de aici se vor schimba, sigur, în timp.
> Sperăm că ideea generală a ce încercăm să facem aici va rămâne valabilă, dar, dacă vrei versiuni mai noi ale acestor ecrane, s-ar putea ca versiunile online ale cărții să aibă capturi de ecran mai noi.

## 6.1 Crearea și configurarea contului {#61-account-setup-and-configuration}

Primul lucru pe care trebuie să-l faci e să-ți creezi un cont de utilizator gratuit.
Pur și simplu intră pe <https://github.com>, alege un nume de utilizator care nu e deja luat, dă o adresă de email și o parolă și apasă pe marele buton verde „Sign up for GitHub” (înscrie-te pe GitHub).

![Formularul de înscriere pe GitHub](pictures/signup.png "Figura 81. Formularul de înscriere pe GitHub")

Următorul lucru pe care îl vezi e pagina cu prețurile planurilor superioare, dar deocamdată o poți ignora liniștit.
GitHub îți va trimite un email ca să verifice adresa pe care ai dat-o.
Verific-o; e destul de important (cum vom vedea mai târziu).

> [!NOTE]
> GitHub oferă aproape toate funcțiile sale în conturile gratuite, cu excepția unor funcții avansate.
>
> Planurile plătite ale GitHub includ unelte și funcții avansate, precum și limite mai mari pentru serviciile gratuite, dar nu le vom acoperi în cartea asta.
> Ca să afli mai multe despre planurile disponibile și cum se compară între ele, intră pe <https://github.com/pricing>.

Dacă dai clic pe logo-ul Octocat din stânga sus a ecranului, ajungi pe pagina ta de dashboard (panoul principal).
Acum ești gata să folosești GitHub.

### Acces SSH {#ssh-access}

Chiar de acum, te poți conecta fără probleme la repository-uri Git prin protocolul `https://`, autentificându-te cu numele de utilizator și parola pe care tocmai le-ai ales.
Totuși, ca doar să clonezi proiecte publice, nici nu trebuie să te înscrii: contul pe care tocmai l-am creat intră în joc puțin mai târziu, când facem fork la proiecte și dăm push în fork-urile noastre.

Dacă vrei să folosești remote-uri prin SSH, trebuie să configurezi o cheie publică.
Dacă nu ai deja una, vezi [Cum îți generezi cheia publică SSH](git-on-the-server.md#43-generating-your-ssh-public-key).
Deschide setările contului din linkul din dreapta sus a ferestrei:

![Linkul „Account settings”](pictures/account-settings.png "Figura 82. Linkul „Account settings”")

Apoi alege secțiunea „SSH keys” din partea stângă.

![Linkul „SSH keys”](pictures/ssh-keys.png "Figura 83. Linkul „SSH keys”")

De acolo, apasă butonul „Add an SSH key” (adaugă o cheie SSH), dă-i cheii un nume, lipește în câmpul de text conținutul fișierului tău de cheie publică `~/.ssh/id_rsa.pub` (sau cum l-ai numit) și apasă „Add key”.

> [!NOTE]
> Ai grijă să-i dai cheii SSH un nume pe care să ți-l amintești.
> Poți să-i dai un nume fiecărei chei (de exemplu „Laptopul meu” sau „Contul de la muncă”), ca să-ți dai seama ușor care e cea pe care o cauți, dacă mai târziu trebuie să revoci o cheie.

### Avatarul tău {#your-avatar}

Apoi, dacă vrei, poți înlocui avatarul generat pentru tine cu o imagine aleasă de tine.
Mai întâi mergi în tabul „Profile” (profil), deasupra tabului SSH Keys, și apasă „Upload new picture” (încarcă o imagine nouă).

![Linkul „Profile”](pictures/your-profile.png "Figura 84. Linkul „Profile”")

Noi alegem o copie a logo-ului Git pe care o avem pe hard disk, apoi avem ocazia să o decupăm.

![Decupează avatarul încărcat](pictures/avatar-crop.png "Figura 85. Decupează avatarul încărcat")

De acum, oriunde faci ceva pe site, oamenii îți vor vedea avatarul lângă numele de utilizator.

Dacă se întâmplă să fi încărcat un avatar pe popularul serviciu Gravatar (folosit des pentru conturile de WordPress), avatarul ăla va fi folosit implicit și nu trebuie să faci pasul ăsta.

### Adresele tale de email {#your-email-addresses}

GitHub leagă commit-urile tale Git de utilizatorul tău după adresa de email.
Dacă folosești mai multe adrese de email în commit-uri și vrei ca GitHub să le lege cum trebuie, trebuie să adaugi toate adresele de email pe care le-ai folosit în secțiunea Emails din zona de administrare.

![Adaugă toate adresele tale de email](pictures/email-settings.png "Figura 86. Adaugă toate adresele tale de email")

În [Adaugă toate adresele tale de email](#email-settings) vedem câteva dintre stările posibile.
Adresa de sus e verificată și setată ca adresă principală, adică acolo vei primi toate notificările și chitanțele.
A doua adresă e verificată, deci poate fi setată ca principală, dacă vrei să le schimbi între ele.
Ultima adresă nu e verificată, adică nu o poți face adresa ta principală.
Dacă GitHub vede oricare dintre ele în mesajele de commit din orice repository de pe site, commit-ul va fi legat de acum de utilizatorul tău.

### Autentificarea în doi pași {#two-factor-authentication}

În sfârșit, pentru și mai multă siguranță, ar trebui neapărat să configurezi autentificarea în doi pași (Two-factor Authentication), pe scurt „2FA”.
Autentificarea în doi pași e un mecanism de autentificare tot mai popular în ultima vreme, care reduce riscul ca cineva să-ți compromită contul dacă îți e furată cumva parola.
Dacă o activezi, GitHub îți va cere două metode diferite de autentificare, așa că, dacă una dintre ele e compromisă, un atacator tot nu va putea intra în contul tău.

Configurarea autentificării în doi pași o găsești în tabul Security (securitate) din setările contului (Account settings).

![2FA în tabul Security](pictures/2fa-1.png "Figura 87. 2FA în tabul Security")

Dacă apeși butonul „Set up two-factor authentication” (configurează autentificarea în doi pași), ajungi pe o pagină de configurare unde poți alege să folosești o aplicație pe telefon care să-ți genereze codul secundar (o „parolă de unică folosință bazată pe timp”) sau poți cere ca GitHub să-ți trimită un cod prin SMS de fiecare dată când trebuie să te loghezi.

După ce alegi metoda preferată și urmezi instrucțiunile de configurare a 2FA, contul tău va fi ceva mai sigur și va trebui să dai un cod pe lângă parolă de fiecare dată când te loghezi pe GitHub.

## 6.2 Cum contribui la un proiect {#62-contributing-to-a-project}

Acum că avem contul gata, hai să trecem prin câteva detalii care te-ar putea ajuta să contribui la un proiect existent.

### Cum faci fork la proiecte {#forking-projects}

Dacă vrei să contribui la un proiect existent în care nu ai drept de push, poți să-i faci „fork” proiectului.
Când îi faci „fork” unui proiect, GitHub face o copie a proiectului care e în întregime a ta; stă în spațiul tău de nume (namespace) și poți da push în ea.

> [!NOTE]
> Istoric vorbind, termenul „fork” a avut o nuanță oarecum negativă, însemnând că cineva a dus un proiect open source într-o altă direcție, uneori creând un proiect concurent și împărțind contributorii.
> Pe GitHub, un „fork” e pur și simplu același proiect în propriul tău namespace, care îți permite să faci schimbări la un proiect în public, ca o cale de a contribui într-un mod mai deschis.

Așa, proiectele nu trebuie să-și facă griji să adauge utilizatori ca colaboratori ca să le dea drept de push.
Oamenii pot face fork la un proiect, pot da push în fork și își pot trimite schimbările înapoi în repository-ul original creând ceea ce se numește un Pull Request, despre care vorbim imediat.
Asta deschide un fir de discuție cu code review, iar proprietarul și contributorul pot discuta despre schimbare până când proprietarul e mulțumit de ea, moment în care proprietarul poate să-i facă merge.

Ca să faci fork la un proiect, intră pe pagina proiectului și apasă butonul „Fork” din dreapta sus a paginii.

![Butonul „Fork”](pictures/forkbutton.png "Figura 88. Butonul „Fork”")

După câteva secunde, ajungi pe pagina noului tău proiect, cu propria ta copie a codului, în care poți scrie.

### Fluxul GitHub {#the-github-flow}

GitHub e construit în jurul unui anumit flux de lucru pentru colaborare, centrat pe Pull Request-uri.
Fluxul ăsta funcționează fie că lucrezi cu o echipă strâns unită într-un singur repository comun, fie cu o companie răspândită pe tot globul sau cu o rețea de necunoscuți care contribuie la un proiect prin zeci de fork-uri.
Se bazează pe fluxul de lucru [Branch-uri de subiect](git-branching.md#topic-branches) descris în [Lucrul cu branch-uri în Git](git-branching.md).

Iată cum funcționează în general:

1. Faci fork la proiect.
2. Creezi un branch de subiect (topic branch) din `master`.
3. Faci câteva commit-uri ca să îmbunătățești proiectul.
4. Dai push la branch-ul ăsta în proiectul tău de pe GitHub.
5. Deschizi un Pull Request pe GitHub.
6. Discutați și, dacă vrei, continui să faci commit-uri.
7. Proprietarul proiectului face merge la Pull Request sau îl închide.
8. Sincronizezi `master`-ul actualizat înapoi în fork-ul tău.

Ăsta e, practic, fluxul de lucru cu manager de integrare descris în [Fluxul de lucru cu manager de integrare](distributed-git.md#integration-manager-workflow), doar că, în loc să folosească emailul ca să comunice și să revizuiască schimbările, echipele folosesc uneltele web ale GitHub.

Hai să trecem printr-un exemplu în care propunem o schimbare la un proiect open source găzduit pe GitHub, folosind fluxul ăsta.

> [!TIP]
> Pentru majoritatea lucrurilor, poți folosi unealta oficială **GitHub CLI** în locul interfeței web a GitHub.
> Unealta poate fi folosită pe Windows, macOS și Linux.
> Mergi pe [pagina GitHub CLI](https://cli.github.com/) pentru instrucțiunile de instalare și manual.

#### Cum creezi un Pull Request {#creating-a-pull-request}

Tony caută cod pe care să-l ruleze pe microcontrolerul lui programabil Arduino și a găsit un fișier de program grozav pe GitHub, la <https://github.com/schacon/blink>.

![Proiectul la care vrem să contribuim](pictures/blink-01-start.png "Figura 89. Proiectul la care vrem să contribuim")

Singura problemă e că lumina clipește prea repede.
Credem că e mult mai frumos să aștepte 3 secunde în loc de 1 între fiecare schimbare de stare.
Așa că hai să îmbunătățim programul și să-l trimitem înapoi proiectului ca schimbare propusă.

Mai întâi, apăsăm butonul „Fork”, cum am zis mai devreme, ca să avem propria copie a proiectului.
Numele nostru de utilizator aici e „tonychacon”, deci copia noastră a proiectului e la `https://github.com/tonychacon/blink` și acolo o putem modifica.
O clonăm local, creăm un branch de subiect, facem schimbarea în cod și, la final, dăm push la schimbare înapoi pe GitHub.

```console
$ git clone https://github.com/tonychacon/blink (1)
Cloning into 'blink'...

$ cd blink
$ git checkout -b slow-blink (2)
Switched to a new branch 'slow-blink'

$ sed -i '' 's/1000/3000/' blink.ino (macOS) (3)
# If you're on a Linux system, do this instead:
# $ sed -i 's/1000/3000/' blink.ino (3)

$ git diff --word-diff (4)
diff --git a/blink.ino b/blink.ino
index 15b9911..a6cc5a5 100644
--- a/blink.ino
+++ b/blink.ino
@@ -18,7 +18,7 @@ void setup() {
// the loop routine runs over and over again forever:
void loop() {
  digitalWrite(led, HIGH);   // turn the LED on (HIGH is the voltage level)
  [-delay(1000);-]{+delay(3000);+}               // wait for a second
  digitalWrite(led, LOW);    // turn the LED off by making the voltage LOW
  [-delay(1000);-]{+delay(3000);+}               // wait for a second
}

$ git commit -a -m 'Change delay to 3 seconds' (5)
[slow-blink 5ca509d] Change delay to 3 seconds
 1 file changed, 2 insertions(+), 2 deletions(-)

$ git push origin slow-blink (6)
Username for 'https://github.com': tonychacon
Password for 'https://tonychacon@github.com':
Counting objects: 5, done.
Delta compression using up to 8 threads.
Compressing objects: 100% (3/3), done.
Writing objects: 100% (3/3), 340 bytes | 0 bytes/s, done.
Total 3 (delta 1), reused 0 (delta 0)
To https://github.com/tonychacon/blink
 * [new branch]      slow-blink -> slow-blink
```

1. Clonăm local fork-ul nostru al proiectului.
2. Creăm un branch de subiect cu un nume care spune ce face.
3. Facem schimbarea în cod.
4. Verificăm că schimbarea e bună.
5. Facem commit la schimbare în branch-ul de subiect.
6. Dăm push la noul branch de subiect înapoi în fork-ul nostru de pe GitHub.

Acum, dacă ne întoarcem la fork-ul nostru de pe GitHub, vedem că GitHub a observat că am dat push la un branch de subiect nou și ne arată un buton mare și verde ca să ne verificăm schimbările și să deschidem un Pull Request către proiectul original.

Poți să mergi și pe pagina „Branches” (branch-uri), la `https://github.com/<user>/<project>/branches`, ca să-ți găsești branch-ul și să deschizi un Pull Request nou de acolo.

![Butonul de Pull Request](pictures/blink-02-pr.png "Figura 90. Butonul de Pull Request")

Dacă apăsăm butonul ăla verde, vedem un ecran care ne cere să-i dăm Pull Request-ului un titlu și o descriere.
Aproape întotdeauna merită să te străduiești puțin aici, pentru că o descriere bună îl ajută pe proprietarul proiectului original să înțeleagă ce ai încercat să faci, dacă schimbările propuse sunt corecte și dacă, acceptându-le, proiectul original ar deveni mai bun.

Mai vedem o listă cu commit-urile din branch-ul nostru de subiect care sunt „înaintea” branch-ului `master` (în cazul ăsta, doar unul) și un diff unificat al tuturor schimbărilor care vor fi făcute dacă proprietarul proiectului face merge la branch-ul ăsta.

![Pagina de creare a unui Pull Request](pictures/blink-03-pull-request-open.png "Figura 91. Pagina de creare a unui Pull Request")

Când apeși butonul „Create pull request” (creează pull request) de pe ecranul ăsta, proprietarul proiectului la care ai făcut fork primește o notificare că cineva propune o schimbare, cu un link spre o pagină care are toate informațiile astea.

> [!NOTE]
> Deși Pull Request-urile se folosesc des în proiecte publice ca ăsta, când contributorul are gata o schimbare completă, ele sunt folosite des și în proiecte interne, *la începutul* ciclului de dezvoltare.
> Pentru că poți continua să dai push în branch-ul de subiect chiar și **după** ce s-a deschis Pull Request-ul, el e deschis adesea devreme și folosit ca un mod de a lucra pe rând, în echipă, la ceva, într-un context comun, în loc să fie deschis chiar la finalul procesului.

#### Cum lucrezi mai departe la un Pull Request {#iterating-on-a-pull-request}

În punctul ăsta, proprietarul proiectului se poate uita la schimbarea propusă și îi poate face merge, o poate respinge sau o poate comenta.
Să zicem că îi place ideea, dar ar prefera ca lumina să stea stinsă puțin mai mult decât aprinsă.

Dacă în fluxurile de lucru prezentate în [Git distribuit](distributed-git.md) discuția asta ar putea avea loc prin email, pe GitHub ea are loc online.
Proprietarul proiectului poate revizui diff-ul unificat și poate lăsa un comentariu dând clic pe oricare dintre linii.

![Comentariu pe o anumită linie de cod dintr-un Pull Request](pictures/blink-04-pr-comment.png "Figura 92. Comentariu pe o anumită linie de cod dintr-un Pull Request")

Odată ce maintainer-ul lasă comentariul ăsta, persoana care a deschis Pull Request-ul (și, de fapt, oricine altcineva urmărește repository-ul) primește o notificare.
Vom vedea mai târziu cum personalizezi asta, dar, dacă ar fi avut notificările pe email pornite, Tony ar fi primit un email ca ăsta:

![Comentarii trimise ca notificări pe email](pictures/blink-04-email.png "Figura 93. Comentarii trimise ca notificări pe email")

Oricine poate lăsa și comentarii generale la Pull Request.
În [Pagina de discuție a unui Pull Request](#blink-05-general-comment) vedem un exemplu în care proprietarul proiectului comentează pe o linie de cod, apoi lasă și un comentariu general în secțiunea de discuție.
Vezi că și comentariile pe cod sunt aduse în conversație.

![Pagina de discuție a unui Pull Request](pictures/blink-05-general-comment.png "Figura 94. Pagina de discuție a unui Pull Request")

Acum contributorul vede ce are de făcut ca schimbarea să-i fie acceptată.
Din fericire, e foarte simplu.
Dacă prin email ar trebui poate să-ți refaci seria de patch-uri și s-o trimiți din nou pe lista de discuții (mailing list), cu GitHub pur și simplu faci din nou commit în branch-ul de subiect și dai push, iar asta actualizează automat Pull Request-ul.
În [Pull Request-ul final](#blink-06-final) mai vezi și că vechiul comentariu pe cod a fost restrâns în Pull Request-ul actualizat, pentru că fusese făcut pe o linie care între timp s-a schimbat.

Când adaugi commit-uri la un Pull Request existent, nu se trimite nicio notificare, așa că, după ce dă push la corecturi, Tony decide să lase un comentariu ca să-l anunțe pe proprietarul proiectului că a făcut schimbarea cerută.

![Pull Request-ul final](pictures/blink-06-final.png "Figura 95. Pull Request-ul final")

Un lucru interesant de observat: dacă dai clic pe tabul „Files Changed” (fișiere schimbate) al acestui Pull Request, primești diff-ul „unificat”, adică diferența totală, adunată, pe care ar aduce-o în branch-ul tău principal un merge al acestui branch de subiect.
În termeni de `git diff`, practic îți arată automat `git diff master...<branch>` pentru branch-ul pe care se bazează Pull Request-ul ăsta.
Vezi [Cum afli ce se introduce](distributed-git.md#determining-what-is-introduced) pentru mai multe despre tipul ăsta de diff.

Celălalt lucru pe care îl vei observa e că GitHub verifică dacă Pull Request-ului i se poate face merge fără probleme și îți dă un buton ca să faci merge-ul pentru tine, pe server.
Butonul ăsta apare doar dacă ai drept de scriere în repository și dacă e posibil un merge trivial.
Dacă îl apeși, GitHub face un merge „non-fast-forward”, adică, chiar dacă merge-ul **ar putea** fi un fast-forward, tot va crea un commit de merge.

Dacă preferi, poți pur și simplu să aduci branch-ul cu pull și să-i faci merge local.
Dacă faci merge la branch-ul ăsta în branch-ul `master` și dai push pe GitHub, Pull Request-ul se închide automat.

Ăsta e fluxul de lucru de bază pe care îl folosesc cele mai multe proiecte de pe GitHub.
Se creează branch-uri de subiect, se deschid Pull Request-uri pe ele, urmează o discuție, poate se mai lucrează pe branch și, la final, cererea e fie închisă, fie i se face merge.

> [!NOTE] Nu doar fork-uri
> E important de știut că poți deschide un Pull Request și între două branch-uri din același repository.
> Dacă lucrezi la o funcție cu cineva și amândoi aveți drept de scriere în proiect, poți da push la un branch de subiect în repository și poți deschide pe el un Pull Request către branch-ul `master` al aceluiași proiect, ca să porniți procesul de code review și de discuție.
> Nu e nevoie de niciun fork.

### Pull Request-uri avansate {#advanced-pull-requests}

Acum că am trecut prin bazele contribuției la un proiect de pe GitHub, hai să vedem câteva sfaturi și trucuri interesante despre Pull Request-uri, ca să le folosești mai eficient.

#### Pull Request-urile ca patch-uri {#pull-requests-as-patches}

E important să înțelegi că multe proiecte nu se gândesc la Pull Request-uri ca la cozi de patch-uri perfecte, care ar trebui aplicate curat, în ordine, cum se gândesc la contribuțiile sub formă de serii de patch-uri cele mai multe proiecte bazate pe liste de discuții (mailing lists).
Cele mai multe proiecte de pe GitHub văd branch-urile din Pull Request-uri ca pe niște conversații pe care le duci pas cu pas în jurul unei schimbări propuse, încheiate cu un diff unificat aplicat printr-un merge.

E o diferență importantă, pentru că, în general, schimbarea e propusă înainte să se creadă că și codul e perfect, lucru mult mai rar la contribuțiile sub formă de serii de patch-uri trimise pe liste de discuții.
Asta permite o discuție mai devreme cu maintainer-ii, așa că ajungerea la soluția potrivită e mai mult un efort al comunității.
Când codul e propus printr-un Pull Request, iar maintainer-ii sau comunitatea sugerează o schimbare, seria de patch-uri în general nu e refăcută, ci diferența e trimisă cu push ca un commit nou în branch, ducând conversația mai departe cu contextul muncii de dinainte păstrat întreg.

De exemplu, dacă te întorci și te mai uiți o dată la [Pull Request-ul final](#blink-06-final), vei observa că contributorul nu i-a făcut rebase commit-ului și nu a trimis alt Pull Request.
În schimb, a adăugat commit-uri noi și le-a dat push în branch-ul existent.
Așa, dacă te întorci în viitor să te uiți la Pull Request-ul ăsta, găsești ușor tot contextul în care s-au luat deciziile.
Butonul „Merge” de pe site creează intenționat un commit de merge care face referire la Pull Request, ca să fie ușor să te întorci să cercetezi conversația originală, dacă e nevoie.

#### Cum ții pasul cu upstream-ul {#keeping-up-with-upstream}

Dacă Pull Request-ul tău rămâne în urmă sau, din alt motiv, nu i se poate face merge curat, vei vrea să-l repari, ca maintainer-ul să-i poată face merge ușor.
GitHub verifică asta pentru tine și îți spune, în josul fiecărui Pull Request, dacă merge-ul e trivial sau nu.

![Pull Request-ului nu i se poate face merge curat](pictures/pr-01-fail.png "Figura 96. Pull Request-ului nu i se poate face merge curat")

Dacă vezi ceva ca în [Pull Request-ului nu i se poate face merge curat](#pr-01-fail), vei vrea să-ți repari branch-ul, ca să devină verde și maintainer-ul să nu aibă muncă în plus.

Ca să faci asta, ai două variante principale.
Poți fie să-i faci rebase branch-ului tău peste branch-ul țintă, oricare ar fi el (de obicei branch-ul `master` al repository-ului la care ai făcut fork), fie să faci merge la branch-ul țintă în branch-ul tău.

Cei mai mulți programatori de pe GitHub aleg a doua variantă, din aceleași motive prin care tocmai am trecut în secțiunea anterioară.
Contează istoricul și merge-ul final, așa că rebase-ul nu-ți aduce mare lucru în afară de un istoric puțin mai curat și, în schimb, e **mult** mai greu și mai ușor de greșit.

Dacă vrei să faci merge la branch-ul țintă ca Pull Request-ului tău să i se poată face merge, adaugi repository-ul original ca remote nou, faci fetch din el, faci merge la branch-ul principal al acelui repository în branch-ul tău de subiect, rezolvi eventualele probleme și, la final, dai push înapoi în același branch pe care ai deschis Pull Request-ul.

De exemplu, să zicem că, în exemplul cu „tonychacon” pe care l-am folosit înainte, autorul original a făcut o schimbare care ar crea un conflict în Pull Request.
Hai să trecem prin pașii ăștia.

```console
$ git remote add upstream https://github.com/schacon/blink (1)

$ git fetch upstream (2)
remote: Counting objects: 3, done.
remote: Compressing objects: 100% (3/3), done.
Unpacking objects: 100% (3/3), done.
remote: Total 3 (delta 0), reused 0 (delta 0)
From https://github.com/schacon/blink
 * [new branch]      master     -> upstream/master

$ git merge upstream/master (3)
Auto-merging blink.ino
CONFLICT (content): Merge conflict in blink.ino
Automatic merge failed; fix conflicts and then commit the result.

$ vim blink.ino (4)
$ git add blink.ino
$ git commit
[slow-blink 3c8d735] Merge remote-tracking branch 'upstream/master' \
    into slower-blink

$ git push origin slow-blink (5)
Counting objects: 6, done.
Delta compression using up to 8 threads.
Compressing objects: 100% (6/6), done.
Writing objects: 100% (6/6), 682 bytes | 0 bytes/s, done.
Total 6 (delta 2), reused 0 (delta 0)
To https://github.com/tonychacon/blink
   ef4725c..3c8d735  slower-blink -> slow-blink
```

1. Adaugi repository-ul original ca remote cu numele `upstream`.
2. Faci fetch la cea mai nouă muncă din remote-ul ăla.
3. Faci merge la branch-ul principal al acelui repository în branch-ul tău de subiect.
4. Rezolvi conflictul apărut.
5. Dai push înapoi în același branch de subiect.

După ce faci asta, Pull Request-ul se actualizează automat și e verificat din nou, ca să se vadă dacă i se poate face merge curat.

![Acum Pull Request-ului i se poate face merge curat](pictures/pr-02-merge-fix.png "Figura 97. Acum Pull Request-ului i se poate face merge curat")

Unul dintre lucrurile grozave la Git e că poți face asta continuu.
Dacă ai un proiect care durează foarte mult, poți face ușor merge din branch-ul țintă iar și iar și trebuie să te ocupi doar de conflictele apărute de la ultimul merge, ceea ce face procesul foarte ușor de gestionat.

Dacă vrei neapărat să-i faci rebase branch-ului ca să-l faci curat, sigur că poți, dar e foarte recomandat să nu dai force push peste branch-ul pe care e deja deschis Pull Request-ul.
Dacă alți oameni l-au adus deja cu pull și au mai lucrat pe el, dai de toate problemele descrise în [Pericolele rebase-ului](git-branching.md#the-perils-of-rebasing).
În schimb, dă push la branch-ul cu rebase într-un branch nou pe GitHub și deschide un Pull Request complet nou care face referire la cel vechi, apoi închide-l pe cel original.

#### Referințe {#references}

Următoarea ta întrebare ar putea fi „Cum fac referire la vechiul Pull Request?”.
Se pare că există foarte, foarte multe feluri de a face referire la alte lucruri aproape oriunde poți scrie pe GitHub.

Să începem cu cum faci o referință încrucișată la alt Pull Request sau la un Issue (o problemă raportată).
Toate Pull Request-urile și Issue-urile primesc numere, unice în cadrul proiectului.
De exemplu, nu poți avea Pull Request-ul #3 *și* Issue-ul #3.
Dacă vrei să faci referire la orice Pull Request sau Issue din oricare altul, poți pur și simplu să scrii `#<num>` în orice comentariu sau descriere.
Poți fi și mai precis dacă Issue-ul sau Pull Request-ul se află în altă parte; scrie `username#<num>` dacă te referi la un Issue sau Pull Request dintr-un fork al repository-ului în care ești, sau `username/repo#<num>` ca să faci referire la ceva din alt repository.

Hai să vedem un exemplu.
Să zicem că i-am făcut rebase branch-ului din exemplul anterior, am creat un pull request nou pentru el și acum vrem să facem referire la vechiul pull request din cel nou.
Mai vrem să facem referire și la un issue din fork-ul repository-ului și la un issue dintr-un proiect complet diferit.
Putem completa descrierea exact ca în [Referințe încrucișate într-un Pull Request](#mentions-01-syntax).

![Referințe încrucișate într-un Pull Request](pictures/mentions-01-syntax.png "Figura 98. Referințe încrucișate într-un Pull Request")

Când trimitem pull request-ul ăsta, vedem toate astea afișate ca în [Referințe încrucișate afișate într-un Pull Request](#mentions-02-render).

![Referințe încrucișate afișate într-un Pull Request](pictures/mentions-02-render.png "Figura 99. Referințe încrucișate afișate într-un Pull Request")

Observă că URL-ul GitHub complet pe care l-am pus acolo a fost scurtat la exact informația necesară.

Acum, dacă Tony se întoarce și închide Pull Request-ul original, vedem că, pentru că l-am pomenit în cel nou, GitHub a creat automat un eveniment de tip trackback (legătură înapoi) în cronologia Pull Request-ului.
Asta înseamnă că oricine vizitează Pull Request-ul ăsta și vede că e închis poate ajunge ușor, printr-un link, la cel care l-a înlocuit.
Linkul va arăta cam ca în [Link înapoi spre noul Pull Request în cronologia Pull Request-ului închis](#mentions-03-closed).

![Link înapoi spre noul Pull Request în cronologia Pull Request-ului închis](pictures/mentions-03-closed.png "Figura 100. Link înapoi spre noul Pull Request în cronologia Pull Request-ului închis")

Pe lângă numere de issue-uri, poți face referire și la un anumit commit, prin SHA-1.
Trebuie să dai un SHA-1 complet, de 40 de caractere, dar, dacă GitHub îl vede într-un comentariu, va pune un link direct spre commit.
Și aici, poți face referire la commit-uri din fork-uri sau din alte repository-uri la fel cum ai făcut cu issue-urile.

### GitHub Flavored Markdown {#github-flavored-markdown}

Linkurile spre alte Issue-uri sunt doar începutul lucrurilor interesante pe care le poți face în aproape orice câmp de text de pe GitHub.
În descrierile de Issue-uri și Pull Request-uri, în comentarii, în comentariile pe cod și în altele, poți folosi ceea ce se numește „GitHub Flavored Markdown” (Markdown în varianta GitHub).
Markdown înseamnă să scrii ca în text simplu, dar textul e afișat formatat.

Vezi [Un exemplu de GitHub Flavored Markdown, cum e scris și cum e afișat](#markdown-01-example) pentru un exemplu de cum pot fi scrise comentariile sau textul și apoi afișate cu Markdown.

![Un exemplu de GitHub Flavored Markdown, cum e scris și cum e afișat](pictures/markdown-01-example.png "Figura 101. Un exemplu de GitHub Flavored Markdown, cum e scris și cum e afișat")

Varianta GitHub de Markdown adaugă mai multe lucruri pe care le poți face, dincolo de sintaxa Markdown de bază.
Toate pot fi foarte utile când scrii comentarii sau descrieri utile la Pull Request-uri sau Issue-uri.

#### Liste de sarcini {#task-lists}

Prima funcție de Markdown specifică GitHub care e cu adevărat utilă, mai ales în Pull Request-uri, e lista de sarcini (Task List).
O listă de sarcini e o listă de căsuțe de bifat pentru lucrurile pe care vrei să le faci.
Dacă le pui într-un Issue sau Pull Request, de obicei arată lucrurile pe care vrei să le termini înainte să consideri că elementul respectiv e gata.

Poți crea o listă de sarcini așa:

```text
- [X] Write the code
- [ ] Write all the tests
- [ ] Document the code
```

Dacă punem asta în descrierea Pull Request-ului sau a Issue-ului nostru, o vedem afișată ca în [Liste de sarcini afișate într-un comentariu Markdown](#markdown-02-tasks).

![Liste de sarcini afișate într-un comentariu Markdown](pictures/markdown-02-tasks.png "Figura 102. Liste de sarcini afișate într-un comentariu Markdown")

Se folosește des în Pull Request-uri, ca să arate tot ce ai vrea să faci pe branch înainte ca Pull Request-ul să fie gata de merge.
Partea cu adevărat tare e că poți pur și simplu să dai clic pe căsuțe ca să actualizezi comentariul. Nu trebuie să modifici direct Markdown-ul ca să bifezi sarcinile.

Mai mult, GitHub caută liste de sarcini în Issue-urile și Pull Request-urile tale și le arată ca metadate pe paginile care le listează.
De exemplu, dacă ai un Pull Request cu sarcini și te uiți pe pagina de ansamblu cu toate Pull Request-urile, vezi cât de aproape e de final.
Asta îi ajută pe oameni să împartă Pull Request-urile în subsarcini și îi ajută pe alții să urmărească progresul branch-ului.
Poți vedea un exemplu în [Rezumatul listei de sarcini în lista de Pull Request-uri](#markdown-03-task-summary).

![Rezumatul listei de sarcini în lista de Pull Request-uri](pictures/markdown-03-task-summary.png "Figura 103. Rezumatul listei de sarcini în lista de Pull Request-uri")

Sunt incredibil de utile când deschizi devreme un Pull Request și îl folosești ca să-ți urmărești progresul pe măsură ce implementezi funcția.

#### Bucăți de cod {#code-snippets}

Poți adăuga și bucăți de cod în comentarii.
E util mai ales dacă vrei să prezinți ceva ce *ai putea* încerca să faci înainte să-l implementezi efectiv ca un commit pe branch-ul tău.
Se folosește des și ca să adaugi cod de exemplu cu ce nu merge sau cu ce ar putea implementa Pull Request-ul ăsta.

Ca să adaugi o bucată de cod, trebuie s-o „îngrădești” între backtick-uri (apostrofuri inverse).

````text
```java
for(int i=0 ; i < 5 ; i++)
{
   System.out.println("i is : " + i);
}
```
````

Dacă adaugi un nume de limbaj, cum am făcut noi acolo cu „java”, GitHub va încerca să coloreze și sintaxa bucății de cod.
În cazul exemplului de mai sus, ar ajunge să fie afișat ca în [Exemplu de cod îngrădit, afișat](#markdown-04-fenced-code).

![Exemplu de cod îngrădit, afișat](pictures/markdown-04-fenced-code.png "Figura 104. Exemplu de cod îngrădit, afișat")

#### Citatele {#quoting}

Dacă răspunzi la o mică parte dintr-un comentariu lung, poți cita selectiv din celălalt comentariu, punând caracterul `>` în fața liniilor.
De fapt, asta e atât de des folosit și atât de util încât are o scurtătură de tastatură.
Dacă selectezi textul dintr-un comentariu la care vrei să răspunzi direct și apeși tasta `r`, textul ăla va fi citat pentru tine în căsuța de comentariu.

Citatele arată cam așa:

```text
> Whether 'tis Nobler in the mind to suffer
> The Slings and Arrows of outrageous Fortune,

How big are these slings and in particular, these arrows?
```

Odată afișat, comentariul va arăta ca în [Exemplu de citat, afișat](#markdown-05-quote).

![Exemplu de citat, afișat](pictures/markdown-05-quote.png "Figura 105. Exemplu de citat, afișat")

#### Emoji {#emoji}

În sfârșit, poți folosi și emoji în comentarii.
Chiar sunt folosite destul de mult în comentariile pe care le vezi la multe Issue-uri și Pull Request-uri de pe GitHub.
GitHub are chiar și un ajutor pentru emoji.
Dacă scrii un comentariu și începi cu caracterul `:`, o completare automată te ajută să găsești ce cauți.

![Completarea automată a emoji-urilor în acțiune](pictures/markdown-06-emoji-complete.png "Figura 106. Completarea automată a emoji-urilor în acțiune")

Emoji-urile au forma `:<name>:`, oriunde în comentariu.
De exemplu, ai putea scrie ceva de genul:

```text
I :eyes: that :bug: and I :cold_sweat:.

:trophy: for :microscope: it.

:+1: and :sparkles: on this :ship:, it's :fire::poop:!

:clap::tada::panda_face:
```

Odată afișat, ar arăta cam ca în [Comentariu plin de emoji](#markdown-07-emoji).

![Comentariu plin de emoji](pictures/markdown-07-emoji.png "Figura 107. Comentariu plin de emoji")

Nu că ar fi incredibil de util, dar adaugă un strop de distracție și de emoție într-un mediu în care altfel e greu să transmiți emoții.

> [!NOTE]
> De fapt, în ziua de azi sunt destul de multe servicii web care folosesc caractere emoji.
> O fițuică grozavă, ca să găsești emoji-ul care exprimă ce vrei să spui, găsești la:
>
> <https://www.webfx.com/tools/emoji-cheat-sheet/>

#### Imaginile {#images}

Tehnic, asta nu ține de GitHub Flavored Markdown, dar e incredibil de util.
Pe lângă faptul că poți adăuga în comentarii linkuri Markdown spre imagini, pentru care poate fi greu să găsești și să inserezi URL-urile, GitHub îți permite să tragi și să lași imagini în câmpurile de text (drag and drop) ca să le inserezi.

![Trage și lasă imaginile ca să le încarci și să le inserezi automat](pictures/markdown-08-drag-drop.png "Figura 108. Trage și lasă imaginile ca să le încarci și să le inserezi automat")

Dacă te uiți la [Trage și lasă imaginile ca să le încarci și să le inserezi automat](#markdown-08-drag-drop), vezi un mic indiciu „Parsed as Markdown” (interpretat ca Markdown) deasupra câmpului de text.
Dacă dai clic pe el, primești o fițuică completă cu tot ce poți face cu Markdown pe GitHub.

### Cum îți ții la zi repository-ul public de pe GitHub {#keep-your-github-public-repository-up-to-date}

Odată ce ai făcut fork la un repository GitHub, repository-ul tău („fork-ul” tău) există independent de cel original.
Mai exact, când repository-ul original are commit-uri noi, GitHub te anunță printr-un mesaj de genul:

```text
This branch is 5 commits behind progit:master.
```

Dar GitHub nu-ți va actualiza niciodată automat repository-ul de pe GitHub; asta e ceva ce trebuie să faci tu.
Din fericire, e foarte ușor de făcut.

Una dintre variante nu cere nicio configurare.
De exemplu, dacă ai făcut fork din `https://github.com/progit/progit2.git`, îți poți ține branch-ul `master` la zi așa:

```console
$ git checkout master (1)
$ git pull https://github.com/progit/progit2.git (2)
$ git push origin master (3)
```

1. Dacă erai pe alt branch, te întorci pe `master`.
2. Faci fetch la schimbările din `https://github.com/progit/progit2.git` și le faci merge în `master`.
3. Dai push la branch-ul `master` în `origin`.

Merge, dar e cam plictisitor să scrii de fiecare dată URL-ul de fetch.
Poți automatiza munca asta cu un pic de configurare:

```console
$ git remote add progit https://github.com/progit/progit2.git (1)
$ git fetch progit (2)
$ git branch --set-upstream-to=progit/master master (3)
$ git config --local remote.pushDefault origin (4)
```

1. Adaugi repository-ul sursă și îi dai un nume.
   Aici, eu am ales să-l numesc `progit`.
2. Iei o referință la branch-urile lui progit, în special la `master`.
3. Setezi branch-ul tău `master` să facă fetch din remote-ul `progit`.
4. Setezi `origin` ca repository implicit pentru push.

După ce ai făcut asta, fluxul de lucru devine mult mai simplu:

```console
$ git checkout master (1)
$ git pull (2)
$ git push (3)
```

1. Dacă erai pe alt branch, te întorci pe `master`.
2. Faci fetch la schimbările din `progit` și le faci merge în `master`.
3. Dai push la branch-ul `master` în `origin`.

Abordarea asta poate fi utilă, dar nu e fără dezavantaje.
Git face bucuros munca asta pentru tine, fără să zică nimic, dar nu te avertizează dacă faci un commit pe `master`, faci pull din `progit` și apoi dai push în `origin`. Toate operațiile astea sunt valide cu configurarea asta.
Așa că trebuie să ai grijă să nu faci niciodată commit direct pe `master`, pentru că branch-ul ăla, de fapt, aparține repository-ului upstream.

## 6.3 Cum întreții un proiect {#63-maintaining-a-project}

Acum că ne descurcăm să contribuim la un proiect, hai să ne uităm la cealaltă parte: cum îți creezi, îți întreții și îți administrezi propriul proiect.

### Cum creezi un repository nou {#creating-a-new-repository}

Hai să creăm un repository nou în care să punem, la comun, codul proiectului nostru.
Începe prin a apăsa butonul „New repository” (repository nou) din partea dreaptă a dashboard-ului sau butonul `+` din bara de sus, de lângă numele tău de utilizator, cum se vede în [Meniul „New repository”](#new-repo).

![Zona „Your repositories”](pictures/newrepo.png "Figura 109. Zona „Your repositories”")

![Meniul „New repository”](pictures/new-repo.png "Figura 110. Meniul „New repository”")

Asta te duce la formularul de „new repository”:

![Formularul „new repository”](pictures/newrepoform.png "Figura 111. Formularul „new repository”")

De fapt, tot ce trebuie să faci aici e să dai un nume proiectului; restul câmpurilor sunt complet opționale.
Deocamdată, apasă doar butonul „Create Repository” (creează repository) și, bum, ai un repository nou pe GitHub, numit `<user>/<project_name>`.

Pentru că nu ai încă niciun cod acolo, GitHub îți arată instrucțiuni despre cum creezi un repository Git nou-nouț sau cum conectezi un proiect Git existent.
Nu insistăm aici; dacă vrei să-ți reamintești, vezi [Bazele Git](git-basics.md).

Acum că proiectul tău e găzduit pe GitHub, poți da URL-ul oricui vrei să-i arăți proiectul.
Fiecare proiect de pe GitHub e accesibil prin HTTPS ca `https://github.com/<user>/<project_name>` și prin SSH ca `git@github.com:<user>/<project_name>`.
Git poate face fetch din amândouă URL-urile și poate da push în ele, dar accesul la ele e controlat după credențialele utilizatorului care se conectează.

> [!NOTE]
> De multe ori e mai bine să dai URL-ul HTTPS pentru un proiect public, pentru că utilizatorul nu trebuie să aibă cont pe GitHub ca să-l acceseze și să-l cloneze.
> Utilizatorii vor trebui să aibă un cont și o cheie SSH încărcată ca să-ți acceseze proiectul, dacă le dai URL-ul SSH.
> URL-ul HTTPS e și exact cel pe care l-ar lipi într-un browser ca să vadă proiectul acolo.

### Cum adaugi colaboratori {#adding-collaborators}

Dacă lucrezi cu alți oameni cărora vrei să le dai drept de commit, trebuie să-i adaugi ca „colaboratori” (collaborators).
Dacă Ben, Jeff și Louise își fac toți conturi pe GitHub și vrei să le dai drept de push în repository-ul tău, îi poți adăuga la proiect.
Asta le dă acces de „push”, adică au și drept de citire, și drept de scriere în proiect și în repository-ul Git.

Dă clic pe linkul „Settings” (setări) din josul barei laterale din dreapta.

![Linkul spre setările repository-ului](pictures/reposettingslink.png "Figura 112. Linkul spre setările repository-ului")

Apoi alege „Collaborators” din meniul din stânga.
Apoi scrie un nume de utilizator în căsuță și apasă „Add collaborator” (adaugă colaborator).
Poți repeta asta de câte ori vrei, ca să le dai acces tuturor celor pe care îi vrei.
Dacă trebuie să revoci accesul cuiva, dă clic pe „X” din dreapta rândului său.

![Căsuța cu colaboratorii repository-ului](pictures/collaborators.png "Figura 113. Căsuța cu colaboratorii repository-ului")

### Cum gestionezi Pull Request-urile {#managing-pull-requests}

Acum că ai un proiect cu ceva cod în el și poate chiar câțiva colaboratori care au și ei drept de push, hai să vedem ce faci când primești tu un Pull Request.

Pull Request-urile pot veni fie dintr-un branch dintr-un fork al repository-ului tău, fie din alt branch din același repository.
Singura diferență e că cele dintr-un fork vin des de la oameni în al căror branch nu poți da push și care nu pot da push în al tău, pe când, la Pull Request-urile interne, în general ambele părți au acces la branch.

Pentru exemplele astea, să presupunem că tu ești „tonychacon” și ai creat un proiect nou de cod pentru Arduino, numit „fade”.

#### Notificările pe email {#email-notifications}

Vine cineva, face o schimbare în codul tău și îți trimite un Pull Request.
Ar trebui să primești un email care te anunță despre noul Pull Request și care ar trebui să arate cam ca în [Notificare pe email despre un Pull Request nou](#maint-01-email).

![Notificare pe email despre un Pull Request nou](pictures/maint-01-email.png "Figura 114. Notificare pe email despre un Pull Request nou")

Sunt câteva lucruri de observat la emailul ăsta.
Îți dă un mic diffstat, o listă cu fișierele schimbate în Pull Request și cu cât s-au schimbat.
Îți dă un link spre Pull Request-ul de pe GitHub.
Îți mai dă și câteva URL-uri pe care le poți folosi din linia de comandă.

Dacă observi linia care zice `git pull <url> patch-1`, ăsta e un mod simplu de a face merge la un branch remote fără să trebuiască să adaugi un remote.
Am trecut repede prin asta în [Cum faci checkout la branch-uri remote](distributed-git.md#checking-out-remote-branches).
Dacă vrei, poți crea un branch de subiect, să treci pe el și apoi să rulezi comanda asta ca să faci merge la schimbările din Pull Request.

Celelalte URL-uri interesante sunt cele cu `.diff` și `.patch`, care, cum poate ai ghicit, dau versiunile de diff unificat și de patch ale Pull Request-ului.
Tehnic, ai putea face merge la munca din Pull Request cu ceva de genul ăsta:

```console
$ curl https://github.com/tonychacon/fade/pull/1.patch | git am
```

#### Cum colaborezi la Pull Request {#collaborating-on-the-pull-request}

Cum am văzut în [Fluxul GitHub](#the-github-flow), acum poți avea o discuție cu persoana care a deschis Pull Request-ul.
Poți comenta pe anumite linii de cod, pe commit-uri întregi sau pe tot Pull Request-ul, folosind peste tot GitHub Flavored Markdown.

De fiecare dată când altcineva comentează la Pull Request, vei primi în continuare notificări pe email, ca să știi că se întâmplă ceva.
Fiecare va avea un link spre Pull Request-ul unde se întâmplă activitatea și poți să și răspunzi direct la email ca să comentezi în firul de discuție al Pull Request-ului.

![Răspunsurile la emailuri sunt incluse în fir](pictures/maint-03-email-resp.png "Figura 115. Răspunsurile la emailuri sunt incluse în fir")

Odată ce codul arată cum îți place și vrei să-i faci merge, poți fie să aduci codul cu pull și să-i faci merge local, fie cu sintaxa `git pull <url> <branch>` pe care am văzut-o mai devreme, fie adăugând fork-ul ca remote, făcând fetch și apoi merge.

Dacă merge-ul e trivial, poți și să apeși pur și simplu butonul „Merge” de pe site-ul GitHub.
Asta face un merge „non-fast-forward”, creând un commit de merge chiar dacă era posibil un merge fast-forward.
Asta înseamnă că, orice s-ar întâmpla, de fiecare dată când apeși butonul de merge, se creează un commit de merge.
Cum vezi în [Butonul de merge și instrucțiunile pentru un merge manual la un Pull Request](#maint-02-merge), GitHub îți dă toate informațiile astea dacă dai clic pe linkul cu indiciul.

![Butonul de merge și instrucțiunile pentru un merge manual la un Pull Request](pictures/maint-02-merge.png "Figura 116. Butonul de merge și instrucțiunile pentru un merge manual la un Pull Request")

Dacă decizi că nu vrei să-i faci merge, poți și să închizi pur și simplu Pull Request-ul, iar persoana care l-a deschis va fi anunțată.

#### Ref-urile Pull Request-urilor {#pull-request-refs}

Dacă ai de-a face cu **foarte multe** Pull Request-uri și nu vrei să adaugi o grămadă de remote-uri sau să faci de fiecare dată câte un pull de unică folosință, există un truc frumos pe care ți-l permite GitHub.
E un truc cam avansat și vom intra puțin mai mult în detaliile lui în [Refspec-ul](git-internals.md#105-the-refspec), dar poate fi destul de util.

De fapt, GitHub expune branch-urile Pull Request-urilor unui repository ca un fel de pseudo-branch-uri pe server.
Implicit nu le primești când clonezi, dar sunt acolo, oarecum ascunse, și poți ajunge la ele destul de ușor.

Ca să arătăm asta, vom folosi o comandă de nivel jos (numită des comandă „plumbing”, despre care citim mai multe în [Plumbing și porcelain](git-internals.md#101-plumbing-and-porcelain)), numită `ls-remote`.
Comanda asta nu se folosește în general în lucrul de zi cu zi cu Git, dar e utilă ca să ne arate ce referințe există pe server.

Dacă rulăm comanda asta pe repository-ul „blink” pe care l-am folosit mai devreme, primim o listă cu toate branch-urile, tag-urile și celelalte referințe din repository.

```console
$ git ls-remote https://github.com/schacon/blink
10d539600d86723087810ec636870a504f4fee4d	HEAD
10d539600d86723087810ec636870a504f4fee4d	refs/heads/master
6a83107c62950be9453aac297bb0193fd743cd6e	refs/pull/1/head
afe83c2d1a70674c9505cc1d8b7d380d5e076ed3	refs/pull/1/merge
3c8d735ee16296c242be7a9742ebfbc2665adec1	refs/pull/2/head
15c9f4f80973a2758462ab2066b6ad9fe8dcf03d	refs/pull/2/merge
a5a7751a33b7e86c5e9bb07b26001bb17d775d1a	refs/pull/4/head
31a45fc257e8433c8d8804e3e848cf61c9d3166c	refs/pull/4/merge
```

Sigur, dacă ești în repository-ul tău și rulezi `git ls-remote origin` sau cu orice remote vrei să verifici, îți va arăta ceva asemănător.

Dacă repository-ul e pe GitHub și ai Pull Request-uri deschise, vei primi referințele astea, care încep cu `refs/pull/`.
Practic, sunt branch-uri, dar, pentru că nu sunt sub `refs/heads/`, în mod normal nu le primești când clonezi sau faci fetch de pe server. În mod normal, fetch-ul le ignoră.

Sunt două referințe pentru fiecare Pull Request: cea care se termină în `/head` arată exact spre același commit ca ultimul commit din branch-ul Pull Request-ului.
Deci, dacă cineva deschide un Pull Request în repository-ul nostru, iar branch-ul lui se numește `bug-fix` și arată spre commit-ul `a5a775`, atunci în repository-ul **nostru** nu vom avea un branch `bug-fix` (pentru că ăla e în fork-ul lui), dar *vom avea* `pull/<pr#>/head`, care arată spre `a5a775`.
Asta înseamnă că putem aduce destul de ușor, dintr-o singură mișcare, toate branch-urile de Pull Request, fără să trebuiască să adăugăm o grămadă de remote-uri.

Acum, ai putea face ceva de genul să faci fetch direct la referință.

```console
$ git fetch origin refs/pull/958/head
From https://github.com/libgit2/libgit2
 * branch            refs/pull/958/head -> FETCH_HEAD
```

Asta îi spune lui Git: „Conectează-te la remote-ul `origin` și descarcă ref-ul numit `refs/pull/958/head`.”
Git ascultă bucuros, descarcă tot ce-ți trebuie ca să construiești ref-ul ăla și pune un pointer spre commit-ul pe care îl vrei în `.git/FETCH_HEAD`.
Poți continua cu `git merge FETCH_HEAD` într-un branch în care vrei să-l testezi, dar mesajul commit-ului de merge arată cam ciudat.
Și, dacă revizuiești **foarte multe** pull request-uri, devine plictisitor.

Există și o cale să faci fetch la *toate* pull request-urile și să le ții la zi de fiecare dată când te conectezi la remote.
Deschide `.git/config` în editorul tău preferat și caută remote-ul `origin`.
Ar trebui să arate cam așa:

```ini
[remote "origin"]
    url = https://github.com/libgit2/libgit2
    fetch = +refs/heads/*:refs/remotes/origin/*
```

Linia care începe cu `fetch =` e un „refspec”.
E un mod de a pune în corespondență nume de pe remote cu nume din folderul tău local `.git`.
Ăsta, în particular, îi spune lui Git: „lucrurile de pe remote care sunt sub `refs/heads` trebuie să ajungă în repository-ul meu local sub `refs/remotes/origin`”.
Poți modifica secțiunea asta ca să adaugi încă un refspec:

```ini
[remote "origin"]
    url = https://github.com/libgit2/libgit2.git
    fetch = +refs/heads/*:refs/remotes/origin/*
    fetch = +refs/pull/*/head:refs/remotes/origin/pr/*
```

Ultima linie îi spune lui Git: „Toate ref-urile care arată ca `refs/pull/123/head` trebuie stocate local ca `refs/remotes/origin/pr/123`.”
Acum, dacă salvezi fișierul și dai un `git fetch`:

```console
$ git fetch
# …
 * [new ref]         refs/pull/1/head -> origin/pr/1
 * [new ref]         refs/pull/2/head -> origin/pr/2
 * [new ref]         refs/pull/4/head -> origin/pr/4
# …
```

Acum toate pull request-urile de pe remote sunt reprezentate local prin ref-uri care se poartă cam ca branch-urile de urmărire; sunt doar de citit și se actualizează când faci fetch.
Așa e foarte ușor să încerci local codul dintr-un pull request:

```console
$ git checkout pr/2
Checking out files: 100% (3769/3769), done.
Branch pr/2 set up to track remote branch pr/2 from origin.
Switched to a new branch 'pr/2'
```

Cei cu ochi de vultur dintre voi vor observa `head` de la finalul părții de remote a refspec-ului.
Pe partea GitHub mai există și un ref `refs/pull/#/merge`, care reprezintă commit-ul care ar rezulta dacă ai apăsa butonul „merge” de pe site.
Asta îți permite să testezi merge-ul chiar înainte să apeși butonul.

#### Pull Request-uri pe Pull Request-uri {#pull-requests-on-pull-requests}

Nu doar că poți deschide Pull Request-uri care țintesc branch-ul principal sau `master`, ci poți deschide un Pull Request care țintește orice branch din rețea.
De fapt, poți ținti chiar și alt Pull Request.

Dacă vezi un Pull Request care merge în direcția bună și ai o idee de schimbare care depinde de el, sau nu ești sigur că e o idee bună, sau pur și simplu nu ai drept de push în branch-ul țintă, poți deschide un Pull Request direct către el.

Când deschizi un Pull Request, în partea de sus a paginii e o căsuță care spune în ce branch ceri să se facă pull și din ce branch.
Dacă apeși butonul „Edit” (modifică) din dreapta căsuței, poți schimba nu doar branch-urile, ci și fork-ul.

![Schimbi manual fork-ul și branch-ul țintă ale Pull Request-ului](pictures/maint-04-target.png "Figura 117. Schimbi manual fork-ul și branch-ul țintă ale Pull Request-ului")

Aici poți spune destul de ușor să se facă merge la noul tău branch în alt Pull Request sau în alt fork al proiectului.

### Mențiuni și notificări {#mentions-and-notifications}

GitHub are și un sistem de notificări încorporat, destul de drăguț, care îți poate prinde bine când ai întrebări sau ai nevoie de părerea anumitor persoane sau echipe.

În orice comentariu poți începe să scrii caracterul `@`, iar GitHub va începe să completeze automat cu numele și numele de utilizator ale oamenilor care sunt colaboratori sau contributori în proiect.

![Începe să scrii @ ca să pomenești pe cineva](pictures/maint-05-mentions.png "Figura 118. Începe să scrii @ ca să pomenești pe cineva")

Poți pomeni și un utilizator care nu e în lista aia, dar de multe ori completarea automată te ajută să mergi mai repede.

Odată ce publici un comentariu cu o mențiune a unui utilizator, utilizatorul ăla primește o notificare.
Asta înseamnă că poate fi un mod foarte eficient de a aduce oameni în discuții, în loc să-i pui să verifice ei din când în când.
Foarte des, în Pull Request-urile de pe GitHub, oamenii îi aduc pe alții din echipa sau din compania lor ca să revizuiască un Issue sau un Pull Request.

Dacă cineva e pomenit într-un Pull Request sau Issue, devine „abonat” la el și va primi în continuare notificări de fiecare dată când se întâmplă ceva acolo.
Vei fi abonat la ceva și dacă l-ai deschis tu, dacă urmărești repository-ul (watching) sau dacă ai comentat la el.
Dacă nu mai vrei să primești notificări, pe pagină e un buton „Unsubscribe” (dezabonează-te) pe care îl poți apăsa ca să nu mai primești noutăți despre el.

![Dezabonarea de la un Issue sau Pull Request](pictures/maint-06-unsubscribe.png "Figura 119. Dezabonarea de la un Issue sau Pull Request")

#### Pagina de notificări {#the-notifications-page}

Când pomenim aici de „notificări” în legătură cu GitHub, ne referim la un anumit mod prin care GitHub încearcă să ia legătura cu tine când se întâmplă ceva, și le poți configura în câteva feluri diferite.
Dacă mergi în tabul „Notification center” (centrul de notificări) din pagina de setări, vezi câteva dintre opțiunile pe care le ai.

![Opțiunile din Notification center](pictures/maint-07-notifications.png "Figura 120. Opțiunile din Notification center")

Cele două variante sunt să primești notificări prin „Email” și prin „Web” și poți alege una dintre ele, niciuna sau pe amândouă, atât pentru când participi activ la ceva, cât și pentru activitatea din repository-urile pe care le urmărești.

##### Notificările web {#web-notifications}

Notificările web există doar pe GitHub și le poți verifica doar pe GitHub.
Dacă ai opțiunea asta bifată în preferințe și primești o notificare, vei vedea un mic punct albastru peste iconița de notificări din partea de sus a ecranului, cum se vede în [Notification center](#maint-08-notifications-page).

![Notification center](pictures/maint-08-notifications-page.png "Figura 121. Notification center")

Dacă dai clic pe ea, vezi o listă cu toate lucrurile despre care ai primit notificări, grupate pe proiecte.
Poți filtra doar notificările unui anumit proiect dând clic pe numele lui în bara laterală din stânga.
Poți și să confirmi că ai văzut o notificare dând clic pe iconița cu bifă de lângă oricare notificare, sau să confirmi *toate* notificările dintr-un proiect dând clic pe bifa din capul grupului.
Lângă fiecare bifă mai e și un buton de mute (amuțește), pe care îl poți apăsa ca să nu mai primești alte notificări despre lucrul ăla.

Toate uneltele astea sunt foarte utile când ai de gestionat un număr mare de notificări.
Mulți utilizatori avansați ai GitHub pur și simplu opresc de tot notificările pe email și își gestionează toate notificările din ecranul ăsta.

##### Notificările pe email {#email-notifications-1}

Notificările pe email sunt celălalt mod prin care poți gestiona notificările de la GitHub.
Dacă le ai pornite, primești câte un email pentru fiecare notificare.
Am văzut exemple în [Comentarii trimise ca notificări pe email](#blink-04-email) și în [Notificare pe email despre un Pull Request nou](#maint-01-email).
Emailurile vor fi și grupate corect în fire de discuție, ceea ce e frumos dacă folosești un client de email care grupează pe fire.

În antetele emailurilor pe care ți le trimite GitHub sunt incluse și destul de multe metadate, care pot fi foarte utile ca să-ți setezi filtre și reguli personalizate.

De exemplu, dacă ne uităm la antetele reale ale emailului trimis lui Tony, cel din [Notificare pe email despre un Pull Request nou](#maint-01-email), vedem următoarele printre informațiile trimise:

```mbox
To: tonychacon/fade <fade@noreply.github.com>
Message-ID: <tonychacon/fade/pull/1@github.com>
Subject: [fade] Wait longer to see the dimming effect better (#1)
X-GitHub-Recipient: tonychacon
List-ID: tonychacon/fade <fade.tonychacon.github.com>
List-Archive: https://github.com/tonychacon/fade
List-Post: <mailto:reply+i-4XXX@reply.github.com>
List-Unsubscribe: <mailto:unsub+i-XXX@reply.github.com>,...
X-GitHub-Recipient-Address: tchacon@example.com
```

Sunt câteva lucruri interesante aici.
Dacă vrei să evidențiezi sau să redirecționezi emailurile pentru proiectul ăsta anume sau chiar pentru un anumit Pull Request, informația din `Message-ID` îți dă toate datele, în formatul `<user>/<project>/<type>/<id>`.
Dacă ar fi fost un issue, de exemplu, câmpul `<type>` ar fi fost „issues” în loc de „pull”.

Câmpurile `List-Post` și `List-Unsubscribe` înseamnă că, dacă ai un client de email care le înțelege, poți scrie ușor pe listă sau te poți dezabona („Unsubscribe”) de la fir.
Practic, ar fi același lucru cu a apăsa butonul „mute” din versiunea web a notificării sau „Unsubscribe” chiar pe pagina Issue-ului sau a Pull Request-ului.

Mai merită spus că, dacă ai pornite și notificările pe email, și cele web și citești versiunea pe email a notificării, versiunea web va fi și ea marcată ca citită, dacă ai imaginile permise în clientul de email.

### Fișiere speciale {#special-files}

Există câteva fișiere speciale pe care GitHub le observă dacă se află în repository-ul tău.

### README {#readme}

Primul e fișierul `README`, care poate fi în aproape orice format pe care GitHub îl recunoaște ca text.
De exemplu, poate fi `README`, `README.md`, `README.asciidoc` etc.
Dacă GitHub vede un fișier `README` în sursele tale, îl afișează pe pagina principală a proiectului.

Multe echipe folosesc fișierul ăsta ca să țină în el toate informațiile relevante despre proiect pentru cineva care poate e nou în repository sau în proiect.
În general, asta include lucruri ca:

- La ce folosește proiectul
- Cum îl configurezi și cum îl instalezi
- Un exemplu de cum îl folosești sau cum îl pornești
- Licența sub care e oferit proiectul
- Cum contribui la el

Pentru că GitHub afișează fișierul ăsta, poți pune în el imagini sau linkuri, ca să fie mai ușor de înțeles.

### CONTRIBUTING {#contributing}

Celălalt fișier special pe care îl recunoaște GitHub e fișierul `CONTRIBUTING`.
Dacă ai un fișier numit `CONTRIBUTING`, cu orice extensie, GitHub va afișa [Deschiderea unui Pull Request când există un fișier CONTRIBUTING](#maint-09-contrib) când cineva începe să deschidă un Pull Request.

![Deschiderea unui Pull Request când există un fișier CONTRIBUTING](pictures/maint-09-contrib.png "Figura 122. Deschiderea unui Pull Request când există un fișier CONTRIBUTING")

Ideea e că poți spune anumite lucruri pe care le vrei sau nu le vrei într-un Pull Request trimis proiectului tău.
Așa, s-ar putea ca oamenii chiar să citească regulile înainte să deschidă Pull Request-ul.

### Administrarea proiectului {#project-administration}

În general, nu sunt multe lucruri administrative pe care le poți face cu un singur proiect, dar sunt câteva care te-ar putea interesa.

#### Cum schimbi branch-ul implicit {#changing-the-default-branch}

Dacă folosești ca branch implicit alt branch decât „master”, pe care vrei ca oamenii să deschidă Pull Request-uri sau pe care să-l vadă implicit, poți schimba asta în pagina de setări a repository-ului, în tabul „Options” (opțiuni).

![Schimbi branch-ul implicit al unui proiect](pictures/maint-10-default-branch.png "Figura 123. Schimbi branch-ul implicit al unui proiect")

Schimbi pur și simplu branch-ul implicit din meniu și, de atunci încolo, el va fi cel implicit pentru toate operațiile importante, inclusiv branch-ul la care se face checkout implicit când cineva clonează repository-ul.

#### Cum transferi un proiect {#transferring-a-project}

Dacă vrei să transferi un proiect altui utilizator sau unei organizații de pe GitHub, în josul aceluiași tab „Options” din pagina de setări a repository-ului e o opțiune „Transfer ownership” (transferă proprietatea) care îți permite asta.

![Transferi un proiect altui utilizator GitHub sau unei organizații](pictures/maint-11-transfer.png "Figura 124. Transferi un proiect altui utilizator GitHub sau unei organizații")

E util dacă renunți la un proiect și cineva vrea să-l preia sau dacă proiectul tău crește și vrei să-l muți într-o organizație.

Asta nu doar mută repository-ul, împreună cu toți cei care îl urmăresc (watchers) și cu toate stelele (stars), în alt loc, ci face și o redirecționare de la URL-ul tău spre noul loc.
Redirecționează și clonările și fetch-urile din Git, nu doar cererile web.

## 6.4 Cum administrezi o organizație {#64-managing-an-organization}

Pe lângă conturile de un singur utilizator, GitHub are ceea ce se numește organizații (Organizations).
La fel ca la conturile personale, conturile de organizație au un namespace în care stau toate proiectele lor, dar multe alte lucruri sunt diferite.
Conturile astea reprezintă un grup de oameni care dețin împreună proiecte și există multe unelte prin care gestionezi subgrupuri ale acestor oameni.
În mod normal, conturile astea sunt folosite de grupuri open source (cum ar fi „perl” sau „rails”) sau de companii (cum ar fi „google” sau „twitter”).

### Bazele organizațiilor {#organization-basics}

O organizație se creează destul de ușor; dă clic pe iconița „+” din dreapta sus a oricărei pagini GitHub și alege „New organization” (organizație nouă) din meniu.

![Opțiunea „New organization” din meniu](pictures/neworg.png "Figura 125. Opțiunea „New organization” din meniu")

Mai întâi trebuie să-i dai un nume organizației și să dai o adresă de email care să fie principalul punct de contact al grupului.
Apoi poți invita alți utilizatori să fie coproprietari ai contului, dacă vrei.

Urmează pașii ăștia și în curând vei fi proprietarul unei organizații nou-nouțe.
La fel ca la conturile personale, organizațiile sunt gratuite dacă tot ce plănuiești să ții acolo va fi open source.

Ca proprietar într-o organizație, când faci fork la un repository, vei putea alege să-i faci fork în namespace-ul organizației tale.
Când creezi repository-uri noi, le poți crea fie sub contul tău personal, fie sub oricare dintre organizațiile în care ești proprietar.
Mai urmărești automat („watch”) orice repository nou creat sub organizațiile astea.

La fel ca în [Avatarul tău](#your-avatar), poți încărca un avatar pentru organizația ta, ca s-o personalizezi puțin.
Tot ca la conturile personale, organizația are o pagină principală care listează toate repository-urile tale și pe care o pot vedea și alți oameni.

Acum hai să vedem câteva dintre lucrurile care sunt puțin diferite la un cont de organizație.

### Echipele {#teams}

Organizațiile sunt legate de oameni prin echipe (teams), care sunt pur și simplu o grupare de conturi de utilizator și de repository-uri din organizație, plus felul de acces pe care îl au acei oameni în acele repository-uri.

De exemplu, să zicem că firma ta are trei repository-uri: `frontend`, `backend` și `deployscripts`.
Ai vrea ca programatorii tăi de HTML/CSS/JavaScript să aibă acces la `frontend` și poate la `backend`, iar oamenii de la Operations să aibă acces la `backend` și la `deployscripts`.
Echipele fac asta ușor, fără să trebuiască să gestionezi colaboratorii pentru fiecare repository în parte.

Pagina organizației îți arată un dashboard simplu cu toate repository-urile, utilizatorii și echipele din organizația asta.

![Pagina organizației](pictures/orgs-01-page.png "Figura 126. Pagina organizației")

Ca să-ți gestionezi echipele, poți da clic pe bara laterală Teams din dreapta paginii din [Pagina organizației](#orgs-01-page).
Asta te duce pe o pagină pe care o poți folosi ca să adaugi membri în echipă, să adaugi repository-uri echipei sau să gestionezi setările și nivelurile de acces ale echipei.
Fiecare echipă poate avea acces doar de citire, de citire și scriere sau administrativ la repository-uri.
Poți schimba nivelul ăsta dând clic pe butonul „Settings” din [Pagina echipei](#orgs-02-teams).

![Pagina echipei](pictures/orgs-02-teams.png "Figura 127. Pagina echipei")

Când inviți pe cineva într-o echipă, primește un email care îl anunță că a fost invitat.

În plus, `@mentions` (mențiunile) de echipă, cum ar fi `@acmecorp/frontend`, funcționează cam la fel ca la utilizatorii individuali, doar că atunci **toți** membrii echipei sunt abonați la fir.
E util dacă vrei atenția cuiva dintr-o echipă, dar nu știi exact pe cine să întrebi.

Un utilizator poate face parte din oricâte echipe, așa că nu te limita la echipe doar pentru controlul accesului.
Echipele pe interese anume, ca `ux`, `css` sau `refactoring`, sunt utile pentru anumite feluri de întrebări, iar altele, ca `legal` și `colorblind`, pentru un fel complet diferit.

### Jurnalul de audit {#audit-log}

Organizațiile le dau proprietarilor și acces la toate informațiile despre ce s-a întâmplat în organizație.
Poți merge în tabul „Audit Log” (jurnal de audit) și poți vedea ce evenimente au avut loc la nivelul organizației, cine le-a făcut și în ce loc din lume.

![Audit log-ul](pictures/orgs-03-audit.png "Figura 128. Audit log-ul")

Poți și să filtrezi după anumite tipuri de evenimente, anumite locuri sau anumite persoane.

## 6.5 Cum automatizezi GitHub prin scripturi {#65-scripting-github}

Am trecut acum prin toate funcțiile și fluxurile de lucru importante ale GitHub, dar orice grup sau proiect mare va avea personalizări pe care ar vrea să le facă sau servicii externe pe care ar vrea să le integreze.

Din fericire pentru noi, GitHub se lasă destul de ușor modificat (hackable) în multe feluri.
În secțiunea asta vedem cum folosești sistemul de hook-uri al GitHub și API-ul lui ca să facem GitHub să meargă cum vrem noi.

### Servicii și hook-uri {#services-and-hooks}

Secțiunea Hooks and Services din administrarea unui repository GitHub e cel mai ușor mod de a face GitHub să lucreze cu sisteme externe.

#### Serviciile {#services}

Mai întâi ne uităm la servicii (Services).
Atât integrările prin hook-uri, cât și cele prin servicii se găsesc în secțiunea Settings a repository-ului tău, unde ne-am uitat mai devreme cum adaugi colaboratori și cum schimbi branch-ul implicit al proiectului.
În tabul „Webhooks and Services” vei vedea ceva ca în [Secțiunea de configurare a serviciilor și hook-urilor](#scripting-01-services).

![Secțiunea de configurare a serviciilor și hook-urilor](pictures/scripting-01-services.png "Figura 129. Secțiunea de configurare a serviciilor și hook-urilor")

Sunt zeci de servicii din care poți alege, cele mai multe fiind integrări cu alte sisteme comerciale și open source.
Cele mai multe sunt pentru servicii de integrare continuă (Continuous Integration), sisteme de urmărire a bug-urilor și a issue-urilor, sisteme de chat și sisteme de documentație.
Vom trece prin configurarea unuia foarte simplu, hook-ul Email.
Dacă alegi „email” din meniul „Add Service” (adaugă serviciu), primești un ecran de configurare ca în [Configurarea serviciului de email](#scripting-02-email-service).

![Configurarea serviciului de email](pictures/scripting-02-email-service.png "Figura 130. Configurarea serviciului de email")

În cazul ăsta, dacă apăsăm butonul „Add service”, adresa de email pe care am dat-o va primi un email de fiecare dată când cineva dă push în repository.
Serviciile pot asculta multe tipuri diferite de evenimente, dar cele mai multe ascultă doar evenimentele de push și apoi fac ceva cu datele respective.

Dacă folosești un sistem pe care ai vrea să-l integrezi cu GitHub, ar trebui să verifici aici dacă există deja o integrare ca serviciu.
De exemplu, dacă folosești Jenkins ca să rulezi teste pe codul tău, poți activa integrarea de serviciu Jenkins, care vine încorporată, ca să pornească o rulare de teste de fiecare dată când cineva dă push în repository-ul tău.

#### Hook-urile {#hooks}

Dacă ai nevoie de ceva mai specific sau vrei să faci integrarea cu un serviciu sau un site care nu e în lista asta, poți folosi în schimb sistemul de hook-uri, mai general.
Hook-urile de repository ale GitHub sunt destul de simple.
Dai un URL, iar GitHub va trimite (post) un payload HTTP (conținutul cererii) la URL-ul ăla, la orice eveniment vrei.

În general, funcționează așa: îți pui la punct un mic serviciu web care ascultă după payload-uri de hook GitHub și apoi face ceva cu datele când le primește.

Ca să activezi un hook, apeși butonul „Add webhook” (adaugă webhook) din [Secțiunea de configurare a serviciilor și hook-urilor](#scripting-01-services).
Asta te duce pe o pagină care arată ca în [Configurarea unui web hook](#scripting-03-webhook).

![Configurarea unui web hook](pictures/scripting-03-webhook.png "Figura 131. Configurarea unui web hook")

Configurarea unui web hook e destul de simplă.
În cele mai multe cazuri, doar introduci un URL și o cheie secretă și apeși „Add webhook”.
Ai câteva opțiuni pentru evenimentele pentru care vrei ca GitHub să-ți trimită un payload. Implicit primești un payload doar pentru evenimentul `push`, când cineva dă push la cod nou în orice branch al repository-ului tău.

Hai să vedem un mic exemplu de serviciu web pe care l-ai putea pune la punct ca să se ocupe de un web hook.
Vom folosi framework-ul web Sinatra, pentru Ruby, pentru că e destul de concis și ar trebui să vezi ușor ce facem.

Să zicem că vrem să primim un email dacă o anumită persoană dă push într-un anumit branch al proiectului nostru și modifică un anumit fișier.
Am putea face asta destul de ușor cu un cod de genul ăsta:

```ruby
require 'sinatra'
require 'json'
require 'mail'

post '/payload' do
  push = JSON.parse(request.body.read) # parse the JSON

  # gather the data we're looking for
  pusher = push["pusher"]["name"]
  branch = push["ref"]

  # get a list of all the files touched
  files = push["commits"].map do |commit|
    commit['added'] + commit['modified'] + commit['removed']
  end
  files = files.flatten.uniq

  # check for our criteria
  if pusher == 'schacon' &&
     branch == 'ref/heads/special-branch' &&
     files.include?('special-file.txt')

    Mail.deliver do
      from     'tchacon@example.com'
      to       'tchacon@example.com'
      subject  'Scott Changed the File'
      body     "ALARM"
    end
  end
end
```

Aici luăm payload-ul JSON pe care ni-l trimite GitHub și căutăm în el cine a dat push, în ce branch a dat push și ce fișiere au fost atinse în toate commit-urile trimise.
Apoi verificăm asta după criteriile noastre și trimitem un email dacă se potrivește.

Ca să dezvolți și să testezi așa ceva, ai o consolă de dezvoltator drăguță chiar pe ecranul unde configurezi hook-ul.
Poți vedea ultimele livrări pe care GitHub a încercat să le facă pentru webhook-ul ăla.
Pentru fiecare hook poți intra în detalii: când a fost livrat, dacă a reușit și corpul și antetele atât ale cererii, cât și ale răspunsului.
Asta face incredibil de ușor să-ți testezi și să-ți depanezi hook-urile.

![Informații de depanare pentru un web hook](pictures/scripting-04-webhook-debug.png "Figura 132. Informații de depanare pentru un web hook")

Cealaltă funcție grozavă aici e că poți livra din nou oricare dintre payload-uri, ca să-ți testezi ușor serviciul.

Pentru mai multe informații despre cum scrii webhook-uri și despre toate tipurile de evenimente pe care le poți asculta, mergi la documentația GitHub pentru programatori, la <https://docs.github.com/en/webhooks-and-events/webhooks/about-webhooks>.

### API-ul GitHub {#the-github-api}

Serviciile și hook-urile îți dau un mod de a primi notificări push despre evenimentele care au loc în repository-urile tale, dar ce faci dacă ai nevoie de mai multe informații despre evenimentele astea?
Ce faci dacă trebuie să automatizezi ceva, cum ar fi adăugarea de colaboratori sau etichetarea issue-urilor?

Aici îți prinde bine API-ul GitHub.
GitHub are o mulțime de endpoint-uri de API prin care poți face automat aproape orice poți face pe site.
În secțiunea asta învățăm cum te autentifici și te conectezi la API, cum comentezi la un issue și cum schimbi starea unui Pull Request prin API.

### Folosirea de bază {#basic-usage}

Cel mai simplu lucru pe care îl poți face e o cerere GET simplă la un endpoint care nu cere autentificare.
Asta ar putea fi un utilizator sau informații doar de citit despre un proiect open source.
De exemplu, dacă vrem să aflăm mai multe despre un utilizator numit „schacon”, putem rula ceva de genul ăsta:

```javascript
$ curl https://api.github.com/users/schacon
{
  "login": "schacon",
  "id": 70,
  "avatar_url": "https://avatars.githubusercontent.com/u/70",
# …
  "name": "Scott Chacon",
  "company": "GitHub",
  "following": 19,
  "created_at": "2008-01-27T17:19:28Z",
  "updated_at": "2014-06-10T02:37:23Z"
}
```

Sunt o mulțime de endpoint-uri ca ăsta, prin care iei informații despre organizații, proiecte, issue-uri, commit-uri, cam despre orice poți vedea public pe GitHub.
Poți folosi API-ul chiar și ca să afișezi Markdown oarecare sau ca să găsești un șablon de `.gitignore`.

```javascript
$ curl https://api.github.com/gitignore/templates/Java
{
  "name": "Java",
  "source": "*.class

# Mobile Tools for Java (J2ME)
.mtj.tmp/

# Package Files #
*.jar
*.war
*.ear

# virtual machine crash logs, see https://www.java.com/en/download/help/error_hotspot.xml
hs_err_pid*
"
}
```

### Cum comentezi la un issue {#commenting-on-an-issue}

Totuși, dacă vrei să faci o acțiune pe site, cum ar fi să comentezi la un Issue sau Pull Request, sau dacă vrei să vezi conținut privat sau să lucrezi cu el, va trebui să te autentifici.

Există mai multe feluri de a te autentifica.
Poți folosi autentificarea de bază (basic authentication), doar cu numele de utilizator și parola, dar în general e o idee mai bună să folosești un token personal de acces (personal access token).
Îl poți genera din tabul „Applications” (aplicații) al paginii tale de setări.

![Generează-ți tokenul de acces din tabul „Applications” al paginii tale de setări](pictures/scripting-05-access-token.png "Figura 133. Generează-ți tokenul de acces din tabul „Applications” al paginii tale de setări")

Te va întreba ce permisiuni (scopes) vrei pentru tokenul ăsta și o descriere.
Ai grijă să dai o descriere bună, ca să știi liniștit că poți șterge tokenul când scriptul sau aplicația ta nu mai e folosită.

GitHub îți arată tokenul o singură dată, așa că ai grijă să-l copiezi.
Acum îl poți folosi ca să te autentifici în script, în loc să folosești un nume de utilizator și o parolă.
E bine, pentru că poți limita ce vrei să faci cu el, iar tokenul poate fi revocat.

Mai are și avantajul că îți crește limita de cereri (rate limit).
Fără autentificare, ești limitat la 60 de cereri pe oră.
Dacă te autentifici, poți face până la 5.000 de cereri pe oră.

Așa că hai să-l folosim ca să lăsăm un comentariu la unul dintre issue-urile noastre.
Să zicem că vrem să lăsăm un comentariu la un anumit issue, Issue-ul #6.
Ca să facem asta, trebuie să facem o cerere HTTP POST la `repos/<user>/<repo>/issues/<num>/comments`, cu tokenul pe care tocmai l-am generat pus în antetul Authorization.

```javascript
$ curl -H "Content-Type: application/json" \
       -H "Authorization: token TOKEN" \
       --data '{"body":"A new comment, :+1:"}' \
       https://api.github.com/repos/schacon/blink/issues/6/comments
{
  "id": 58322100,
  "html_url": "https://github.com/schacon/blink/issues/6#issuecomment-58322100",
  ...
  "user": {
    "login": "tonychacon",
    "id": 7874698,
    "avatar_url": "https://avatars.githubusercontent.com/u/7874698?v=2",
    "type": "User",
  },
  "created_at": "2014-10-08T07:48:19Z",
  "updated_at": "2014-10-08T07:48:19Z",
  "body": "A new comment, :+1:"
}
```

Acum, dacă mergi la issue-ul respectiv, vezi comentariul pe care tocmai l-am publicat cu succes, ca în [Un comentariu publicat prin API-ul GitHub](#scripting-06-comment).

![Un comentariu publicat prin API-ul GitHub](pictures/scripting-06-comment.png "Figura 134. Un comentariu publicat prin API-ul GitHub")

Poți folosi API-ul ca să faci cam orice poți face pe site: să creezi și să setezi milestone-uri (etape), să atribui oameni la Issue-uri și Pull Request-uri, să creezi și să schimbi etichete (labels), să accesezi datele commit-urilor, să creezi commit-uri și branch-uri noi, să deschizi, să închizi sau să faci merge la Pull Request-uri, să creezi și să modifici echipe, să comentezi pe linii de cod dintr-un Pull Request, să cauți pe site și așa mai departe.

### Cum schimbi starea unui Pull Request {#changing-the-status-of-a-pull-request}

Mai e un ultim exemplu la care ne uităm, pentru că e foarte util dacă lucrezi cu Pull Request-uri.
Fiecare commit poate avea asociate una sau mai multe stări (statuses) și există un API ca să adaugi și să interoghezi starea asta.

Cele mai multe servicii de integrare continuă și de testare folosesc API-ul ăsta ca să reacționeze la push-uri testând codul trimis, apoi raportează înapoi dacă commit-ul respectiv a trecut toate testele.
L-ai putea folosi și ca să verifici dacă mesajul de commit e formatat cum trebuie, dacă cel care a trimis codul a respectat toate regulile tale de contribuție, dacă commit-ul a fost semnat valid, orice altceva.

Să zicem că pui în repository-ul tău un webhook care apelează un mic serviciu web care caută un șir `Signed-off-by` în mesajul de commit.

```ruby
require 'httparty'
require 'sinatra'
require 'json'

post '/payload' do
  push = JSON.parse(request.body.read) # parse the JSON
  repo_name = push['repository']['full_name']

  # look through each commit message
  push["commits"].each do |commit|

    # look for a Signed-off-by string
    if /Signed-off-by/.match commit['message']
      state = 'success'
      description = 'Successfully signed off!'
    else
      state = 'failure'
      description = 'No signoff found.'
    end

    # post status to GitHub
    sha = commit["id"]
    status_url = "https://api.github.com/repos/#{repo_name}/statuses/#{sha}"

    status = {
      "state"       => state,
      "description" => description,
      "target_url"  => "http://example.com/how-to-signoff",
      "context"     => "validate/signoff"
    }
    HTTParty.post(status_url,
      :body => status.to_json,
      :headers => {
        'Content-Type'  => 'application/json',
        'User-Agent'    => 'tonychacon/signoff',
        'Authorization' => "token #{ENV['TOKEN']}" }
    )
  end
end
```

Sperăm că e destul de ușor de urmărit.
În handler-ul ăsta de web hook ne uităm prin fiecare commit tocmai trimis cu push, căutăm șirul „Signed-off-by” în mesajul de commit și, la final, trimitem prin HTTP POST starea la endpoint-ul de API `/repos/<user>/<repo>/statuses/<commit_sha>`.

În cazul ăsta, poți trimite o stare („success”, „failure”, „error”), o descriere a ce s-a întâmplat, un URL țintă la care utilizatorul poate merge pentru mai multe informații și un „context”, pentru cazul în care sunt mai multe stări pentru același commit.
De exemplu, un serviciu de testare poate da o stare, iar un serviciu de validare ca ăsta poate da și el o stare. Câmpul „context” e cel prin care se deosebesc.

Dacă cineva deschide un Pull Request nou pe GitHub și hook-ul ăsta e configurat, s-ar putea să vezi ceva ca în [Starea commit-ului prin API](#scripting-07-status).

![Starea commit-ului prin API](pictures/scripting-07-status.png "Figura 135. Starea commit-ului prin API")

Acum vezi o mică bifă verde lângă commit-ul care are un șir „Signed-off-by” în mesaj și un X roșu la cel în care autorul a uitat să semneze.
Mai vezi și că Pull Request-ul ia starea ultimului commit de pe branch și te avertizează dacă e un eșec.
E foarte util dacă folosești API-ul ăsta pentru rezultatele testelor, ca să nu faci merge din greșeală la ceva al cărui ultim commit pică testele.

### Octokit {#octokit}

Deși în exemplele astea am făcut aproape totul prin `curl` și cereri HTTP simple, există mai multe biblioteci open source care fac API-ul ăsta disponibil într-un mod mai idiomatic.
La momentul scrierii cărții, printre limbajele suportate sunt Go, Objective-C, Ruby și .NET.
Vezi <https://github.com/octokit> pentru mai multe informații despre ele, pentru că se ocupă de mare parte din HTTP în locul tău.

Sperăm că uneltele astea te pot ajuta să personalizezi și să modifici GitHub ca să meargă mai bine cu fluxurile tale de lucru.
Pentru documentația completă a întregului API, precum și pentru ghiduri pentru sarcinile obișnuite, vezi <https://docs.github.com/>.

## 6.6 Rezumat {#66-summary}

Acum ești un utilizator GitHub.
Știi cum să-ți faci un cont, cum să administrezi o organizație, cum să creezi repository-uri și să dai push în ele, cum să contribui la proiectele altora și cum să accepți contribuții de la alții.
În capitolul următor, vei învăța unelte mai puternice și sfaturi pentru situații complicate, care te vor face cu adevărat un maestru Git (Git master).
