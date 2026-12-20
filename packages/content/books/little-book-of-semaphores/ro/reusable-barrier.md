# 18 Barieră reutilizabilă {#18-reusable-barrier}

Adesea, un grup de thread-uri care cooperează face o serie de pași într-o buclă și se sincronizează la o barieră după fiecare pas. Pentru așa ceva avem nevoie de o barieră reutilizabilă, care se blochează singură după ce au trecut prin ea toate thread-urile.

Provocare: Rescrie soluția pentru barieră astfel încât, după ce au trecut toate thread-urile, turnichetul să fie din nou blocat.

## 18.1 Barieră reutilizabilă: non-soluția \#1 {#181-reusable-barrier-non-solution-1}

Încă o dată, vom porni de la o încercare simplă de soluție și o vom îmbunătăți treptat:

```text numbers title="Reusable barrier non-solution"
rendezvous

mutex.wait()
    count += 1
mutex.signal()

if count == n: turnstile.signal()

turnstile.wait()
turnstile.signal()

critical point

mutex.wait()
    count -= 1
mutex.signal()

if count == 0: turnstile.wait()
```

Observă că codul de după turnichet este cam același cu codul dinaintea lui. Din nou, trebuie să folosim mutex-ul ca să protejăm accesul la variabila partajată `count`. Tragic însă, acest cod nu e chiar corect.

Provocare: Care este problema?

## 18.2 Barieră reutilizabilă: problema \#1 {#182-reusable-barrier-problem-1}

Există un punct cu probleme la linia 7 din codul de mai sus.

Dacă al $n-1$-lea thread este întrerupt în acest punct și apoi al $n$-lea thread trece prin mutex, ambele thread-uri vor găsi că `count==n` și ambele vor semnaliza turnichetul. De fapt, e chiar posibil ca *toate* thread-urile să semnalizeze turnichetul.

La fel, la linia 18 e posibil ca mai multe thread-uri să facă `wait`, ceea ce va produce un deadlock.

Provocare: Rezolvă problema.

## 18.3 Barieră reutilizabilă: non-soluția \#2 {#183-reusable-barrier-non-solution-2}

Această încercare repară greșeala de mai sus, dar rămâne o problemă greu de observat.

```text numbers title="Reusable barrier non-solution"
rendezvous

mutex.wait()
    count += 1
    if count == n: turnstile.signal()
mutex.signal()

turnstile.wait()
turnstile.signal()

critical point

mutex.wait()
    count -= 1
    if count == 0: turnstile.wait()
mutex.signal()
```

În ambele cazuri, verificarea se face în interiorul mutex-ului, ca un thread să nu poată fi întrerupt după ce a schimbat contorul și înainte să-l verifice.

Tragic, acest cod *tot* nu e corect. Ține minte că această barieră va fi într-o buclă. Așa că, după ce execută ultima linie, fiecare thread se va întoarce la rendezvous.

Provocare: Găsește problema și rezolv-o.

## 18.4 Indiciu pentru bariera reutilizabilă {#184-reusable-barrier-hint}

Așa cum e scris acum, acest cod permite unui thread grăbit să treacă prin al doilea mutex, apoi să facă bucla și să treacă prin primul mutex și prin turnichet, luând practic un tur de avans față de celelalte thread-uri.

Ca să rezolvăm problema, putem folosi două turnichete.

```text numbers title="Reusable barrier hint"
turnstile = Semaphore(0)
turnstile2 = Semaphore(1)
mutex = Semaphore(1)
```

La început primul este blocat, iar al doilea este deschis. Când toate thread-urile ajung la primul, îl blocăm pe al doilea și îl deblocăm pe primul. Când toate thread-urile ajung la al doilea, îl blocăm din nou pe primul, ceea ce face sigură întoarcerea thread-urilor la început, și apoi îl deschidem pe al doilea.

## 18.5 Soluția pentru bariera reutilizabilă {#185-reusable-barrier-solution}

```text numbers title="Reusable barrier solution"
# rendezvous

mutex.wait()
    count += 1
    if count == n:
        turnstile2.wait()       # lock the second
        turnstile.signal()      # unlock the first
mutex.signal()

turnstile.wait()                # first turnstile
turnstile.signal()

# critical point

mutex.wait()
    count -= 1
    if count == 0: 
        turnstile.wait()         # lock the first
        turnstile2.signal()      # unlock the second
mutex.signal()

turnstile2.wait()                # second turnstile
turnstile2.signal()
```

Această soluție se numește uneori **barieră în două faze**, pentru că le obligă pe toate thread-urile să aștepte de două ori: o dată ca să sosească toate thread-urile și încă o dată ca toate thread-urile să execute secțiunea critică.

Din păcate, această soluție este tipică pentru majoritatea codului de sincronizare netrivial: e greu să fii sigur că o soluție este corectă. Adesea există un mod subtil în care o anumită cale prin program poate produce o eroare.

Ca să fie și mai rău, testarea unei implementări a soluției nu ajută prea mult. Eroarea poate apărea foarte rar, pentru că calea anume care o produce poate cere o combinație de împrejurări spectaculos de ghinionistă. Astfel de erori sunt aproape imposibil de reprodus și de depanat cu mijloacele obișnuite.

Singura alternativă este să examinezi codul cu atenție și să „demonstrezi” că este corect. Pun „demonstrezi” între ghilimele pentru că nu vreau să spun neapărat că trebuie să scrii o demonstrație formală (deși există fanatici care încurajează o asemenea nebunie).

Felul de demonstrație la care mă gândesc este mai informal. Putem profita de structura codului și de idiomurile pe care le-am dezvoltat ca să enunțăm, și apoi să demonstrăm, o serie de afirmații de nivel intermediar despre program. De exemplu:

1.  Doar al $n$-lea thread poate bloca sau debloca turnichetele.

2.  Înainte ca un thread să poată debloca primul turnichet, trebuie să-l închidă pe al doilea, și invers; prin urmare e imposibil ca un thread să ia un avans mai mare de un turnichet față de celelalte.

Găsind afirmațiile potrivite pe care să le enunți și să le demonstrezi, poți uneori găsi o cale scurtă să te convingi pe tine (sau pe un coleg sceptic) că codul tău e fără cusur.

## 18.6 Turnichet preîncărcat {#186-preloaded-turnstile}

Un lucru bun la un turnichet este că e o componentă versatilă, pe care o poți folosi în tot felul de soluții. Un dezavantaj însă este că obligă thread-urile să treacă unul câte unul, ceea ce poate produce mai multe schimbări de context decât e nevoie.

În soluția pentru bariera reutilizabilă, putem simplifica soluția dacă thread-ul care deblochează turnichetul îl preîncarcă cu destule semnale cât să lase să treacă exact numărul potrivit de thread-uri[^1].

Sintaxa pe care o folosesc aici presupune că `signal` poate primi un parametru care spune numărul de semnale. Nu e ceva standard, dar ar fi ușor de implementat cu o buclă. Singurul lucru de ținut minte este că semnalele multiple nu sunt atomice; adică thread-ul care semnalizează poate fi întrerupt în buclă. Dar în acest caz asta nu e o problemă.

```text numbers title="Reusable barrier solution"
# rendezvous

mutex.wait()
    count += 1
    if count == n:
        turnstile.signal(n)      # unlock the first
mutex.signal()

turnstile.wait()                 # first turnstile

# critical point

mutex.wait()
    count -= 1
    if count == 0:
        turnstile2.signal(n)     # unlock the second
mutex.signal()

turnstile2.wait()                # second turnstile
```

Când sosește al $n$-lea thread, el preîncarcă primul turnichet cu câte un semnal pentru fiecare thread. Când al $n$-lea thread trece de turnichet, „ia ultimul jeton” și lasă turnichetul din nou blocat.

Același lucru se întâmplă la al doilea turnichet, care este deblocat când ultimul thread trece prin mutex.

## 18.7 Obiecte barieră {#187-barrier-objects}

E firesc să încapsulăm o barieră într-un obiect. Voi împrumuta sintaxa Python pentru definirea unei clase:

```text numbers title="Barrier class"
class Barrier:
    def __init__(self, n):
        self.n = n
        self.count = 0
        self.mutex = Semaphore(1)
        self.turnstile = Semaphore(0)
        self.turnstile2 = Semaphore(0)

    def phase1(self):
        self.mutex.wait()
            self.count += 1
            if self.count == self.n:
                self.turnstile.signal(self.n) 
        self.mutex.signal()
        self.turnstile.wait()            

    def phase2(self):
        self.mutex.wait()
            self.count -= 1
            if self.count == 0:
                self.turnstile2.signal(self.n)
        self.mutex.signal()
        self.turnstile2.wait()

    def wait(self):
        self.phase1()
        self.phase2()
```

Metoda `__init__` rulează când creăm un obiect `Barrier` nou și inițializează variabilele de instanță. Parametrul `n` este numărul de thread-uri care trebuie să apeleze `wait` înainte ca bariera să se deschidă.

Variabila `self` se referă la obiectul pe care lucrează metoda. Pentru că fiecare obiect barieră are propriul mutex și propriile turnichete, `self.mutex` se referă la mutex-ul anume al obiectului curent.

Iată un exemplu care creează un obiect `Barrier` și așteaptă la el:

```text numbers title="Barrier interface"
barrier = Barrier(n)        # initialize a new barrier
barrier.wait()              # wait at a barrier
```

Opțional, codul care folosește o barieră poate apela `phase1` și `phase2` separat, dacă e altceva de făcut între ele.

[^1]: Mulțumiri lui Matt Tesch pentru această soluție!
