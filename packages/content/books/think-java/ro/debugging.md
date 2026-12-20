# Depanare {#debugging}

Deși sunt sugestii de depanare în toată cartea, ne-am gândit că ar fi util să spunem mai multe într-o anexă. Dacă îți vine greu să depanezi, poate vrei să revii la această anexă din când în când.

Cea mai bună strategie de depanare depinde de ce fel de eroare ai:

- **Erorile de compilare** arată că ceva nu e în regulă cu sintaxa programului. Exemplu: lipsește punctul și virgula de la sfârșitul unei instrucțiuni.

- **Erorile la rulare** apar dacă ceva merge prost în timp ce programul rulează. Exemplu: o recursivitate infinită provoacă până la urmă un `StackOverflowError`.

- **Erorile de logică** fac programul să facă ce nu trebuie. Exemplu: o expresie poate să nu fie evaluată în ordinea la care te aștepți.

Secțiunile următoare sunt organizate după tipul de eroare; unele tehnici sunt utile pentru mai multe tipuri.

## 21.1 Erori de compilare {#211-compile-time-errors}

Cea mai bună depanare este cea pe care nu trebuie s-o faci, pentru că eviți de la bun început să faci greșeli. Dezvoltarea incrementală, pe care am prezentat-o în Secțiunea [4.9](methods-and-testing.md#49-incremental-development), te poate ajuta. Cheia este să pornești de la un program care merge și să adaugi câte puțin cod odată. Când apare o eroare, vei avea o idee destul de bună despre unde se află.

Totuși, s-ar putea să ajungi într-una dintre situațiile de mai jos. Pentru fiecare situație avem câteva sugestii despre cum să continui.

### Compilatorul varsă o grămadă de mesaje de eroare. {#the-compiler-is-spewing-error-messages}

Dacă compilatorul raportează 100 de mesaje de eroare, asta nu înseamnă că ai 100 de erori în program. Când compilatorul dă peste o eroare, de multe ori o ia razna pentru o vreme. Încearcă să-și revină și să continue după prima eroare, dar uneori raportează erori care nu există de fapt.

Doar primul mesaj de eroare este cu adevărat de încredere. Îți sugerăm să repari o singură eroare odată și apoi să compilezi din nou programul. S-ar putea să descoperi că un punct și virgulă sau o acoladă „repară” 100 de erori.

### Primesc un mesaj ciudat de la compilator și nu scap de el. {#im-getting-a-weird-compiler-message-and-it-wont-go-away}

În primul rând, citește cu atenție mesajul de eroare. Poate fi scris într-un jargon sec, dar de multe ori ascunde cu grijă un sâmbure de informație.

Dacă nu altceva, mesajul îți va spune în ce loc din program a apărut problema. De fapt, îți spune unde era compilatorul când a observat o problemă, ceea ce nu e neapărat locul unde se află eroarea. Folosește informațiile pe care ți le dă compilatorul ca punct de reper, dar dacă nu vezi nicio eroare acolo unde arată compilatorul, caută mai larg.

În general, eroarea va fi înaintea locului mesajului de eroare, dar în unele cazuri va fi cu totul altundeva. De exemplu, dacă primești un mesaj de eroare la invocarea unei metode, eroarea adevărată poate fi chiar în definiția metodei.

Dacă nu găsești repede eroarea, respiră adânc și uită-te mai larg, la tot programul. Asigură-te că programul este indentat corect; așa e mai ușor să observi erorile de sintaxă.

Acum, începe să cauți erorile de sintaxă obișnuite:

1. Verifică dacă toate parantezele rotunde și pătrate sunt echilibrate și imbricate corect. Toate definițiile de metode ar trebui să fie imbricate într-o definiție de clasă. Toate instrucțiunile programului ar trebui să fie într-o definiție de metodă.

2. Ține minte că literele mari nu sunt același lucru cu literele mici.

3. Verifică dacă ai punct și virgulă la sfârșitul instrucțiunilor (și niciun punct și virgulă după acolade).

4. Asigură-te că fiecare string din cod are ghilimelele pereche. Asigură-te că folosești ghilimele duble pentru stringuri și ghilimele simple pentru caractere.

5. Pentru fiecare instrucțiune de atribuire, asigură-te că tipul din stânga este același cu tipul din dreapta. Asigură-te că expresia din stânga este un nume de variabilă sau altceva căruia îi poți atribui o valoare (precum un element al unui array).

6. Pentru fiecare invocare de metodă, asigură-te că argumentele pe care le dai sunt în ordinea corectă și au tipul corect, și că obiectul pe care invoci metoda are tipul corect.

7. Dacă invoci o metodă care returnează o valoare, asigură-te că faci ceva cu rezultatul. Dacă invoci o metodă void, asigură-te că *nu* încerci să faci ceva cu rezultatul.

8. Dacă invoci o metodă de instanță, asigură-te că o invoci pe un obiect de tipul corect. Dacă invoci o metodă statică din afara clasei în care este definită, asigură-te că specifici numele clasei (folosind notația cu punct).

9. Într-o metodă de instanță, poți să te referi la variabilele de instanță fără să specifici un obiect. Dacă încerci asta într-o metodă statică, cu sau fără `this`, primești un mesaj de felul „non-static variable x cannot be referenced from a static context.”

Dacă nu merge nimic, treci la secțiunea următoare...

### Nu reușesc să-mi compilez programul orice aș face. {#i-cant-get-my-program-to-compile-no-matter-what-i-do}

Dacă compilatorul spune că e o eroare și tu nu o vezi, poate fi pentru că tu și compilatorul nu vă uitați la același cod. Verifică mediul de dezvoltare ca să te asiguri că programul pe care îl editezi este programul pe care îl compilează compilatorul.

Situația asta apare des când ai mai multe copii ale aceluiași program. Poate editezi o versiune a fișierului, dar compilezi o altă versiune.

Dacă nu ești sigur, încearcă să pui o eroare de sintaxă evidentă, intenționată, chiar la începutul programului. Acum compilează din nou. Dacă compilatorul nu găsește eroarea nouă, probabil e ceva în neregulă cu felul în care ai configurat mediul de dezvoltare.

Dacă ai examinat codul cu atenție și ești sigur că compilatorul compilează fișierul sursă corect, e momentul pentru măsuri disperate, **depanarea prin bisecție**:

- Fă o copie de rezervă a fișierului la care lucrezi. Dacă lucrezi la *Bob.java*, fă o copie numită *Bob.java.old*.

- Șterge cam jumătate din codul din *Bob.java*. Încearcă din nou să compilezi.

  - Dacă programul se compilează acum, știi că eroarea e în codul pe care l-ai șters. Adu înapoi cam jumătate din ce ai șters și repetă.

  - Dacă programul tot nu se compilează, eroarea trebuie să fie în codul rămas. Șterge cam jumătate din codul rămas și repetă.

- Odată ce ai găsit și ai reparat eroarea, începe să aduci înapoi codul pe care l-ai șters, puțin câte puțin.

Procesul ăsta e urât, dar merge mai repede decât ai crede și e foarte sigur. Funcționează și pentru alte limbaje de programare!

### Am făcut ce mi-a spus compilatorul, dar tot nu merge. {#i-did-what-the-compiler-told-me-to-do-but-it-still-doesnt-work}

Unele mesaje de eroare vin cu mici sfaturi, precum „class Golfer must be declared abstract. It does not define int compareTo(java.lang.Object) from interface java.lang.Comparable.” Pare că compilatorul îți spune să declari `Golfer` ca o clasă `abstract`, iar dacă citești această carte, probabil nu știi ce înseamnă asta sau cum se face.

Din fericire, compilatorul greșește. Soluția în cazul ăsta este să te asiguri că `Golfer` are o metodă numită `compareTo` care primește un `Object` ca parametru.

Nu lăsa compilatorul să te ducă de nas. Mesajele de eroare îți dau dovezi că ceva nu e în regulă, dar remediile pe care le sugerează nu sunt de încredere.

## 21.2 Erori la rulare {#212-run-time-errors}

Nu e mereu clar ce provoacă o eroare la rulare, dar de multe ori îți poți da seama adăugând instrucțiuni de afișare în program.

### Programul meu se blochează. {#my-program-hangs}

Dacă un program se oprește și pare să nu facă nimic, spunem că „s-a blocat” (în engleză, „hanging”). De multe ori asta înseamnă că a rămas prins într-o buclă infinită sau într-o recursivitate infinită.

- Dacă bănuiești că o anumită buclă este problema, adaugă o instrucțiune de afișare chiar înainte de buclă care spune `"entering the loop"` și încă una chiar după ea care spune `"exiting the loop"`.

  Rulează programul. Dacă primești primul mesaj și nu și pe al doilea, știi unde se împotmolește programul. Mergi la secțiunea intitulată „Buclă infinită”.

- De cele mai multe ori, o recursivitate infinită va face programul să ruleze o vreme și apoi să producă un `StackOverflowError`. Dacă se întâmplă asta, mergi la secțiunea intitulată „Recursivitate infinită”.

  Dacă nu primești un `StackOverflowError`, dar bănuiești că e o problemă cu o metodă recursivă, poți folosi totuși tehnicile din secțiunea despre recursivitatea infinită.

- Dacă niciuna dintre sugestiile de mai sus nu ajută, poate nu înțelegi fluxul de execuție din programul tău. Mergi la secțiunea intitulată „Fluxul de execuție”.

#### Buclă infinită {#infinite-loop}

Dacă crezi că ai o buclă infinită și știi care buclă este, adaugă la sfârșitul buclei o instrucțiune de afișare care arată valorile variabilelor din condiție și valoarea condiției.

De exemplu:

```java
while (x > 0 && y < 0) {
    // do something to x
    // do something to y

    System.out.println("x: " + x);
    System.out.println("y: " + y);
    System.out.println("condition: " + (x > 0 && y < 0));
}
```

Acum, când rulezi programul, vezi trei linii de ieșire la fiecare trecere prin buclă. La ultima trecere prin buclă, condiția ar trebui să fie `false`. Dacă bucla continuă, vei vedea valorile lui `x` și `y` și s-ar putea să-ți dai seama de ce nu sunt actualizate corect.

#### Recursivitate infinită {#infinite-recursion}

De cele mai multe ori, o recursivitate infinită va face programul să arunce un `StackOverflowError`. Dar dacă programul e lent, poate dura mult până se umple stiva.

Dacă știi ce metodă provoacă recursivitatea infinită, verifică dacă are un caz de bază. Ar trebui să existe o condiție care face metoda să returneze fără să facă o invocare recursivă. Dacă nu există, trebuie să regândești algoritmul și să găsești un caz de bază.

Dacă există un caz de bază, dar programul nu pare să ajungă la el, adaugă la începutul metodei o instrucțiune de afișare care arată parametrii.

Acum, când rulezi programul, vezi câteva linii de ieșire de fiecare dată când este invocată metoda și poți vedea valorile parametrilor. Dacă parametrii nu se apropie de cazul de bază, s-ar putea să vezi de ce.

#### Fluxul de execuție {#flow-of-execution}

Dacă nu ești sigur cum trece fluxul de execuție prin programul tău, adaugă instrucțiuni de afișare la începutul fiecărei metode, cu un mesaj precum `"entering method foo"`, unde `foo` este numele metodei. Acum, când rulezi programul, acesta afișează o urmă a fiecărei metode pe măsură ce este invocată.

Poți să afișezi și argumentele pe care le primește fiecare metodă. Când rulezi programul, verifică dacă valorile sunt rezonabile și verifică dacă nu cumva ai făcut una dintre cele mai frecvente greșeli: să dai argumentele în ordinea greșită.

### Când rulez programul, primesc o excepție. {#when-i-run-the-program-i-get-an-exception}

Când apare o excepție, Java afișează un mesaj care conține numele excepției, linia din program unde a apărut excepția și un stack trace. Stack trace-ul conține metoda care rula, metoda care a invocat-o, metoda care a invocat-o pe aceea și așa mai departe.

Primul pas este să examinezi locul din program unde a apărut eroarea și să vezi dacă îți poți da seama ce s-a întâmplat:

**NullPointerException:** Ai încercat să accesezi o variabilă de instanță sau să invoci o metodă pe un obiect care este în acel moment `null`. Ar trebui să afli care variabilă este `null` și apoi să afli cum a ajuns așa.

Ține minte că atunci când declari o variabilă cu un tip array, elementele ei sunt la început `null` până când le atribui o valoare. De exemplu, codul acesta provoacă un `NullPointerException`:

```java
int[] array = new Point[5];
System.out.println(array[0].x);
```

**ArrayIndexOutOfBoundsException:** Indexul pe care îl folosești ca să accesezi un array este fie negativ, fie mai mare decât `array.length - 1`. Dacă poți găsi locul unde e problema, adaugă chiar înaintea lui o instrucțiune de afișare care să arate valoarea indexului și lungimea array-ului. Are array-ul dimensiunea potrivită? Are indexul valoarea potrivită?

Acum mergi înapoi prin program și vezi de unde vin array-ul și indexul. Găsește cea mai apropiată instrucțiune de atribuire și vezi dacă face ce trebuie. Dacă vreunul dintre ele este un parametru, mergi în locul unde este invocată metoda și vezi de unde vin valorile.

**StackOverflowError:** Vezi [Recursivitate infinită](#infinite-recursion).

**FileNotFoundException:** Asta înseamnă că Java nu a găsit fișierul pe care îl căuta. Dacă folosești un mediu de dezvoltare bazat pe proiecte, precum Eclipse, s-ar putea să trebuiască să imporți fișierul în proiect. Altfel, asigură-te că fișierul există și că drumul (path-ul) este corect. Problema asta depinde de sistemul de fișiere, așa că poate fi greu de găsit.

**ArithmeticException:** Ceva a mers prost în timpul unei operații aritmetice; de exemplu, o împărțire la zero.

### Am adăugat atâtea instrucțiuni de afișare încât sunt înecat în ieșire. {#i-added-so-many-print-statements-i-get-inundated-with-output}

Una dintre problemele folosirii instrucțiunilor de afișare pentru depanare este că poți ajunge îngropat în ieșire. Ai două variante: fie simplifici ieșirea, fie simplifici programul.

Ca să simplifici ieșirea, poți să elimini sau să transformi în comentarii instrucțiunile de afișare care nu ajută, sau să le combini, sau să formatezi ieșirea ca să fie mai ușor de înțeles. Pe măsură ce dezvolți un program, ar trebui să scrii cod care produce urme concise și informative despre ce face programul.

Ca să simplifici programul, micșorează problema la care lucrează programul. De exemplu, dacă sortezi un array, sortează un array *mic*. Dacă programul primește date de la utilizator, dă-i cea mai simplă intrare care provoacă eroarea.

De asemenea, curăță codul. Elimină părțile inutile sau experimentale și reorganizează programul ca să fie mai ușor de citit. De exemplu, dacă bănuiești că eroarea e într-o parte a programului imbricată pe multe niveluri, rescrie acea parte cu o structură mai simplă. Dacă bănuiești o metodă mare, împarte-o în metode mai mici și testează-le separat.

Procesul de găsire a celui mai mic caz de test te duce de multe ori la bug. De exemplu, dacă descoperi că un program merge când array-ul are un număr par de elemente, dar nu și când are un număr impar, asta îți dă un indiciu despre ce se întâmplă.

Reorganizarea programului te poate ajuta să găsești bug-uri subtile. Dacă faci o schimbare despre care crezi că nu afectează programul, iar ea îl afectează, asta te poate pune pe urma bug-ului.

## 21.3 Erori de logică {#213-logic-errors}

### Programul meu nu merge. {#my-program-doesnt-work}

Erorile de logică sunt greu de găsit, pentru că compilatorul și interpretorul nu dau nicio informație despre ce e greșit. Doar tu știi ce ar trebui să facă programul și doar tu știi că nu face asta.

Primul pas este să faci legătura dintre cod și comportamentul pe care îl vezi. Ai nevoie de o ipoteză despre ce face programul de fapt. Iată câteva întrebări pe care să ți le pui:

- Există ceva ce programul ar fi trebuit să facă și care nu pare să se întâmple? Găsește secțiunea de cod care face acel lucru și asigură-te că se execută atunci când crezi că ar trebui. Vezi [Fluxul de execuție](#flow-of-execution).

- Se întâmplă ceva ce n-ar trebui? Găsește codul din program care face acel lucru și vezi dacă se execută atunci când n-ar trebui.

- Produce o secțiune de cod un efect neașteptat? Asigură-te că înțelegi codul, mai ales dacă invocă metode din biblioteca Java. Citește documentația acelor metode și încearcă-le cu cazuri de test simple. S-ar putea să nu facă ce crezi tu că fac.

Ca să programezi, ai nevoie de un model mental a ceea ce face codul tău. Dacă nu face ce aștepți, s-ar putea ca problema să nu fie de fapt în program; poate fi în capul tău.

Cel mai bun mod de a-ți corecta modelul mental este să împarți programul în componente (de obicei clasele și metodele) și să le testezi independent. Odată ce găsești nepotrivirea dintre modelul tău și realitate, poți rezolva problema.

Iată câteva erori de logică frecvente pe care să le verifici:

- Ține minte că împărțirea întreagă rotunjește mereu spre zero. Dacă vrei fracții, folosește `double`. Mai general, folosește numere întregi pentru lucrurile care se numără și numere în virgulă mobilă pentru lucrurile care se măsoară.

- Numerele în virgulă mobilă sunt doar aproximative, așa că nu te baza pe faptul că sunt perfect exacte. Probabil n-ar trebui să folosești niciodată operatorul `==` cu `double`-uri. În loc să scrii `if (d == 1.23)`, fă ceva de felul `if (Math.abs(d - 1.23) < .000001)`.

- Când aplici operatorul de egalitate (`==`) pe obiecte, el verifică dacă sunt identice. Dacă voiai să verifici dacă sunt echivalente, ar trebui să folosești în schimb metoda `equals`.

- Implicit, pentru tipurile definite de utilizator, `equals` verifică identitatea. Dacă vrei o altă noțiune de echivalență, trebuie să o suprascrii.

- Moștenirea poate duce la erori de logică subtile, pentru că poți rula cod moștenit fără să-ți dai seama. Vezi [Fluxul de execuție](#flow-of-execution).

### Am o expresie mare și încâlcită și nu face ce aștept. {#ive-got-a-big-hairy-expression-and-it-doesnt-do-what-i-expect}

E în regulă să scrii expresii complexe atâta timp cât sunt ușor de citit, dar pot fi greu de depanat. De multe ori e o idee bună să spargi o expresie complexă într-o serie de atribuiri către variabile temporare:

```java
rect.translate((int) Math.round(0.5 * rect.getWidth()),
               (int) Math.round(0.5 * rect.getHeight()));
```

Exemplul acesta poate fi rescris astfel:

```java
double halfWidth = 0.5 * rect.getWidth();
double halfHeight = 0.5 * rect.getHeight();
int dx = (int) Math.round(halfWidth);
int dy = (int) Math.round(halfHeight);
rect.translate(dx, dy);
```

A doua versiune e mai ușor de citit, în parte pentru că numele variabilelor sunt o documentație în plus. E și mai ușor de depanat, pentru că poți verifica tipurile variabilelor temporare și le poți afișa valorile.

O altă problemă care poate apărea la expresiile mari este că ordinea operațiilor poate să nu fie cea la care te aștepți. De exemplu, ca să calculezi $\frac{x}{2 \pi}$, ai putea scrie asta:

```java
double y = x / 2 * Math.PI;
```

Nu e corect, pentru că înmulțirea și împărțirea au aceeași prioritate și sunt evaluate de la stânga la dreapta. Codul acesta calculează $\frac{x}{2}\pi$.

Dacă nu ești sigur de ordinea operațiilor, verifică documentația sau folosește paranteze ca s-o faci explicită.

```java
double y = x / (2 * Math.PI);
```

Versiunea aceasta este corectă și mai ușor de citit pentru alți oameni care nu au învățat pe de rost ordinea operațiilor.

### Metoda mea nu returnează ce aștept. {#my-method-doesnt-return-what-i-expect}

Dacă ai o instrucțiune return cu o expresie complexă, nu ai ocazia să afișezi valoarea înainte să fie returnată:

```java
public Rectangle intersection(Rectangle a, Rectangle b) {
    return new Rectangle(
        Math.min(a.x, b.x), Math.min(a.y, b.y),
        Math.max(a.x + a.width, b.x + b.width)
            - Math.min(a.x, b.x)
        Math.max(a.y + a.height, b.y + b.height)
            - Math.min(a.y, b.y));
}
```

În loc să scrii totul într-o singură instrucțiune, folosește variabile temporare:

```java
public Rectangle intersection(Rectangle a, Rectangle b) {
    int x1 = Math.min(a.x, b.x);
    int y1 = Math.min(a.y, b.y);
    int x2 = Math.max(a.x + a.width, b.x + b.width);
    int y2 = Math.max(a.y + a.height, b.y + b.height);
    Rectangle rect = new Rectangle(x1, y1, x2 - x1, y2 - y1);
    return rect;
}
```

Acum ai ocazia să afișezi oricare dintre variabilele intermediare înainte de return. Și, refolosind `x1` și `y1`, ai făcut și codul mai scurt.

### Instrucțiunea mea de afișare nu face nimic. {#my-print-statement-isnt-doing-anything}

Dacă folosești metoda `println`, ieșirea este afișată imediat, dar dacă folosești `print` (cel puțin în unele medii), ieșirea este păstrată fără să fie afișată până la următoarea linie nouă. Dacă programul se termină fără să afișeze o linie nouă, s-ar putea să nu vezi niciodată ieșirea păstrată. Dacă bănuiești că se întâmplă asta, schimbă unele sau toate instrucțiunile `print` în `println`.

### Chiar, chiar m-am împotmolit și am nevoie de ajutor. {#im-really-really-stuck-and-i-need-help}

Mai întâi, pleacă de lângă calculator câteva minute. Calculatoarele emit unde care afectează creierul și provoacă următoarele simptome:

- Frustrare și furie.

- Credințe superstițioase („calculatorul mă urăște”) și gândire magică („programul merge doar când îmi pun șapca invers”).

- Strugurii sunt acri („oricum programul ăsta e prost”).

Dacă suferi de vreunul dintre aceste simptome, ridică-te și du-te la o plimbare. Când te-ai liniștit, gândește-te la program. Ce face? Care sunt cauzele posibile ale acestui comportament? Când ai avut ultima dată un program care mergea și ce ai făcut după aceea?

Uneori pur și simplu durează până găsești un bug. Oamenii găsesc des bug-uri când își lasă mintea să hoinărească. Locuri bune pentru găsit bug-uri sunt autobuzul, dușul și patul.

### Nu, chiar am nevoie de ajutor. {#no-i-really-need-help}

Se întâmplă. Chiar și cei mai buni programatori se împotmolesc. Uneori ai nevoie de încă o pereche de ochi. Înainte să chemi pe altcineva, asigură-te că ai încercat tehnicile descrise în această anexă.

Programul tău ar trebui să fie cât se poate de simplu și ar trebui să lucrezi cu cea mai mică intrare care provoacă eroarea. Ar trebui să ai instrucțiuni de afișare în locurile potrivite (iar ieșirea pe care o produc ar trebui să fie de înțeles). Ar trebui să înțelegi problema destul de bine ca s-o poți descrie pe scurt.

Când chemi pe cineva să te ajute, dă-i informațiile de care are nevoie:

- Ce fel de bug este? De compilare, la rulare sau de logică?

- Care a fost ultimul lucru pe care l-ai făcut înainte să apară eroarea? Care au fost ultimele linii de cod pe care le-ai scris sau care este cazul de test care eșuează?

- Dacă bug-ul apare la compilare sau la rulare, care este mesajul de eroare și ce parte a programului indică?

- Ce ai încercat și ce ai aflat?

Până să-i explici problema cuiva, s-ar putea să vezi singur răspunsul. Fenomenul acesta e atât de frecvent încât unii oameni recomandă o tehnică de depanare numită „rubber ducking” (depanarea cu rățușca de cauciuc). Iată cum funcționează:

1. Cumpără o rățușcă de cauciuc obișnuită.

2. Când chiar te-ai împotmolit la o problemă, pune rățușca de cauciuc pe birou în fața ta și spune: „Rățușcă de cauciuc, m-am împotmolit la o problemă. Uite ce se întâmplă...”

3. Explică-i problema rățuștei de cauciuc.

4. Descoperă soluția.

5. Mulțumește-i rățuștei de cauciuc.

Nu glumim, chiar merge! Vezi <https://en.wikipedia.org/wiki/Rubber_duck_debugging>.

### Am găsit bug-ul! {#i-found-the-bug}

Când găsești bug-ul, felul în care îl repari e de obicei evident. Dar nu mereu. Uneori, ce pare a fi un bug e de fapt un semn că nu înțelegi programul sau că algoritmul tău conține o eroare. În aceste cazuri, s-ar putea să trebuiască să regândești algoritmul sau să-ți ajustezi modelul mental. Ia-ți puțin timp departe de calculator ca să te gândești, parcurge de mână cazuri de test sau desenează diagrame care să reprezinte calculul.

După ce repari bug-ul, nu te apuca direct să faci erori noi. Ia-ți un minut să te gândești ce fel de bug a fost, de ce ai făcut greșeala, cum s-a manifestat eroarea și ce ai fi putut face ca s-o găsești mai repede. Data viitoare când vezi ceva asemănător, vei putea găsi bug-ul mai repede. Sau, și mai bine, vei învăța să eviți cu totul acel tip de bug.
