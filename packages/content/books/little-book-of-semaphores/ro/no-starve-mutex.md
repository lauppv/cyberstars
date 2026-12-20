# 24 Mutex fără înfometare {#24-no-starve-mutex}

În secțiunea anterioară am tratat ceea ce voi numi **înfometare pe categorii**, în care o categorie de thread-uri (cititorii) lasă o altă categorie (scriitorii) să rămână blocată la nesfârșit. La un nivel mai de bază, trebuie să tratăm problema **înfometării unui thread**, adică posibilitatea ca un thread să aștepte la nesfârșit în timp ce altele merg mai departe.

Pentru majoritatea aplicațiilor concurente, înfometarea este inacceptabilă, așa că impunem cerința de **așteptare limitată** (bounded waiting), care înseamnă că timpul cât un thread așteaptă la un semafor (sau oriunde altundeva, de fapt) trebuie să fie finit, iar asta trebuie să se poată demonstra.

În parte, înfometarea ține de planificator. De fiecare dată când mai multe thread-uri sunt gata să ruleze, planificatorul decide care dintre ele sau, pe un procesor paralel, care set de thread-uri ajunge să ruleze. Dacă un thread nu este planificat niciodată, va fi înfometat, orice am face cu semafoarele.

Așa că, ca să putem spune ceva despre înfometare, trebuie să pornim de la câteva presupuneri despre planificator. Dacă suntem dispuși să facem o presupunere puternică, putem presupune că planificatorul folosește unul dintre numeroșii algoritmi despre care se poate demonstra că impun așteptarea limitată. Dacă nu știm ce algoritm folosește planificatorul, ne putem descurca cu o presupunere mai slabă:

> Proprietatea 1: dacă există un singur thread gata să ruleze, planificatorul trebuie să-l lase să ruleze.

Dacă putem presupune Proprietatea 1, atunci putem construi un sistem despre care se poate demonstra că nu are înfometare. De exemplu, dacă numărul de thread-uri este finit, atunci niciun program care conține o barieră nu poate avea înfometare, pentru că până la urmă toate thread-urile în afară de unul vor aștepta la barieră, iar în acel moment ultimul thread trebuie să ruleze.

În general, însă, nu e banal să scrii programe fără înfometare dacă nu facem presupunerea mai puternică:

> Proprietatea 2: dacă un thread este gata să ruleze, atunci timpul cât așteaptă până rulează este limitat.

În discuția de până acum am presupus implicit Proprietatea 2 și vom continua s-o facem. Pe de altă parte, ar trebui să știi că multe sisteme existente folosesc planificatoare care nu garantează strict această proprietate.

Chiar și cu Proprietatea 2, înfometarea își arată din nou fața urâtă când introducem semafoarele. În definiția semaforului am spus că, atunci când un thread execută `signal`, unul dintre thread-urile care așteaptă este trezit. Dar nu am spus niciodată care. Ca să putem spune ceva despre înfometare, trebuie să facem presupuneri despre comportamentul semafoarelor.

Cea mai slabă presupunere care face posibilă evitarea înfometării este:

> Proprietatea 3: dacă există thread-uri care așteaptă la un semafor când un thread execută `signal`, atunci unul dintre thread-urile care așteaptă trebuie să fie trezit.

Această cerință poate părea evidentă, dar nu este banală. Are ca efect interzicerea unui anumit comportament problematic, și anume un thread care semnalizează un semafor în timp ce alte thread-uri așteaptă, apoi continuă să ruleze, așteaptă la același semafor și primește propriul semnal! Dacă așa ceva ar fi posibil, nu am putea face nimic ca să împiedicăm înfometarea.

Cu Proprietatea 3 devine posibil să evităm înfometarea, dar chiar și pentru ceva atât de simplu ca un mutex, nu e ușor. De exemplu, imaginează-ți trei thread-uri care rulează codul următor:

```text numbers title="Mutex loop"
while True:
    mutex.wait()
    # critical section 
    mutex.signal()
```

Instrucțiunea `while` este o buclă infinită; cu alte cuvinte, imediat ce un thread iese din secțiunea critică, se întoarce la început și încearcă din nou să obțină mutex-ul.

Imaginează-ți că thread-ul A obține mutex-ul, iar thread-urile B și C așteaptă. Când A pleacă, intră B, dar înainte ca B să plece, A face o tură prin buclă și i se alătură lui C la coadă. Când B pleacă, nu există nicio garanție că urmează C. De fapt, dacă urmează A, iar B intră la coadă, ne-am întors în poziția de pornire și putem repeta ciclul la nesfârșit. C este înfometat.

Existența acestui pattern demonstrează că mutex-ul este vulnerabil la înfometare. O soluție la această problemă este să schimbăm implementarea semaforului astfel încât să garanteze o proprietate mai puternică:

> Proprietatea 4: dacă un thread așteaptă la un semafor, atunci numărul de thread-uri care vor fi trezite înaintea lui este limitat.

De exemplu, dacă semaforul folosește o coadă first-in-first-out, atunci Proprietatea 4 este îndeplinită, pentru că atunci când un thread intră la coadă, numărul de thread-uri din fața lui este finit și niciun thread care sosește mai târziu nu poate trece înaintea lui.

Un semafor care are Proprietatea 4 se numește uneori **semafor puternic** (strong semaphore); unul care are doar Proprietatea 3 se numește **semafor slab** (weak semaphore). Am arătat că, cu semafoare slabe, soluția simplă pentru mutex este vulnerabilă la înfometare. De fapt, Dijkstra a emis conjectura că problema mutex-ului nu se poate rezolva fără înfometare folosind doar semafoare slabe.

În 1979, J.M. Morris a infirmat conjectura rezolvând problema, presupunând că numărul de thread-uri este finit ([Morris 1979](references.md)). Dacă te interesează această problemă, secțiunea următoare prezintă soluția lui. Dacă asta nu e ideea ta de distracție, poți pur și simplu să presupui că semafoarele au Proprietatea 4 și să treci la Secțiunea [25](dining-philosophers.md).

Provocare: scrie o soluție la problema excluderii mutuale folosind semafoare slabe. Soluția ta ar trebui să ofere următoarea garanție: odată ce un thread sosește și încearcă să intre în mutex, numărul de thread-uri care pot trece înaintea lui este limitat. Poți presupune că numărul total de thread-uri este finit.

## 24.1 Indiciu pentru mutex-ul fără înfometare {#241-no-starve-mutex-hint}

Soluția lui Morris seamănă cu bariera reutilizabilă din Secțiunea [18](reusable-barrier.md). Folosește două turnichete ca să creeze două săli de așteptare înainte de secțiunea critică. Mecanismul funcționează în două faze. În prima fază, primul turnichet este deschis și al doilea închis, așa că thread-urile se adună în a doua sală. În a doua fază, primul turnichet este închis, așa că nu mai pot intra thread-uri noi, iar al doilea este deschis, așa că thread-urile care sunt deja acolo pot ajunge la secțiunea critică.

Deși în sala de așteptare poate fi un număr oarecare de thread-uri, fiecare dintre ele are garanția că intră în secțiunea critică înaintea oricărui thread care sosește mai târziu.

Iată variabilele pe care le-am folosit în soluție (am schimbat numele folosite de Morris, încercând să fac structura mai clară).

```text numbers title="No-starve mutex hint"
room1 = room2 = 0
mutex = Semaphore(1)
t1 = Semaphore(1)
t2 = Semaphore(0)
```

`room1` și `room2` țin evidența numărului de thread-uri din sălile de așteptare. `mutex` ajută la protejarea contoarelor. `t1` și `t2` sunt turnichetele.

## 24.2 Soluția pentru mutex-ul fără înfometare {#242-no-starve-mutex-solution}

Iată soluția lui Morris.

```text numbers title="Morris's algorithm"
mutex.wait()
    room1 += 1
mutex.signal()
                           
t1.wait()
    room2 += 1
    mutex.wait()
    room1 -= 1

    if room1 == 0: 
        mutex.signal()
    t2.signal()
    else: 
        mutex.signal()
    t1.signal()

t2.wait()
    room2 -= 1

    # critical section

    if room2 == 0:
        t1.signal()
    else:
        t2.signal()
```

Înainte să intre în secțiunea critică, un thread trebuie să treacă de două turnichete. Aceste turnichete împart codul în trei „camere”. Camera 1 este formată din liniile 2–8. Camera 2 este formată din liniile 6–18. Camera 3 este restul. Vorbind mai liber, contoarele `room1` și `room2` țin evidența numărului de thread-uri din fiecare cameră.

Contorul `room1` este protejat de `mutex` în modul obișnuit, dar paza pentru `room2` este împărțită între `t1` și `t2`. La fel, răspunderea pentru accesul exclusiv la secțiunea critică le implică atât pe `t1`, cât și pe `t2`. Ca să intre în secțiunea critică, un thread trebuie să-l țină pe unul sau pe celălalt, dar nu pe amândouă. Apoi, înainte să iasă, renunță la cel pe care îl are.

Ca să înțelegi cum funcționează această soluție, începe prin a urmări un singur thread de la un capăt la altul. Când ajunge la linia 8, ține `mutex` și `t1`. Odată ce verifică `room1`, care este 0, poate elibera `mutex` și apoi poate deschide al doilea turnichet, `t2`. Prin urmare, nu așteaptă la linia 17 și poate decrementa în siguranță `room2` și intra în secțiunea critică, pentru că orice thread-uri care vin după el trebuie să aștepte la coadă la `t1`. Când iese din secțiunea critică, găsește `room2 = 0` și eliberează `t1`, ceea ce ne aduce înapoi la starea inițială.

Desigur, situația e mai interesantă dacă există mai mult de un thread. În acest caz, este posibil ca, atunci când thread-ul din frunte ajunge la linia 8, alte thread-uri să fi intrat în sala de așteptare și să aștepte la coadă la `t1`. Pentru că `room1 > 0`, thread-ul din frunte lasă `t2` blocat și semnalizează în schimb `t1`, ca să-i permită unui thread care vine după el să intre în Camera 2. Pentru că `t2` este încă blocat, niciun thread nu poate intra în Camera 3.

Până la urmă (pentru că numărul de thread-uri este finit), un thread va ajunge la linia 8 înainte ca alt thread să intre în Camera 1, caz în care va deschide `t2`, permițându-le thread-urilor de acolo să treacă în Camera 3. Thread-ul care deschide `t2` continuă să țină `t1`, așa că, dacă vreunul dintre thread-urile din frunte face o tură prin buclă, se va bloca la linia 5.

Pe măsură ce fiecare thread iese din Camera 3, semnalizează `t2`, permițându-i altui thread să iasă din Camera 2. Când ultimul thread iese din Camera 2, lasă `t2` blocat și deschide `t1`, ceea ce ne aduce înapoi la starea inițială.

Ca să vezi cum evită această soluție înfometarea, ajută să te gândești la funcționarea ei în două faze. În prima fază, thread-urile se înregistrează în Camera 1, incrementează `room1` și apoi trec în cascadă în Camera 2, câte unul. Singurul mod de a ține `t2` blocat este să existe un șir continuu de thread-uri care trec prin Camera 1. Pentru că numărul de thread-uri este finit, șirul trebuie să se termine până la urmă, moment în care `t1` rămâne blocat și `t2` se deschide.

În a doua fază, thread-urile trec în cascadă în Camera 3. Pentru că în Camera 2 este un număr finit de thread-uri și nu mai pot intra thread-uri noi, până la urmă pleacă ultimul thread, moment în care `t2` se blochează și `t1` se deschide.

La sfârșitul primei faze știm că nu există thread-uri care așteaptă la `t1`, pentru că `room1 = 0`. Iar la sfârșitul celei de-a doua faze știm că nu există thread-uri care așteaptă la `t2`, pentru că `room2 = 0`.

Cu un număr finit de thread-uri, înfometarea este posibilă doar dacă un thread poate face o tură prin buclă și îl poate depăși pe altul. Dar mecanismul cu două turnichete face asta imposibil, așa că înfometarea este imposibilă.

Morala acestei povești este că, cu semafoare slabe, e foarte greu să împiedici înfometarea, chiar și pentru cele mai simple probleme de sincronizare. În restul acestei cărți, când discutăm despre înfometare, vom presupune semafoare puternice.
