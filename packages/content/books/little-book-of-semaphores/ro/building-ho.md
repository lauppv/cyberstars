# 33 Construirea H$_2$O {#33-building-h_2o}

Problema aceasta e un clasic al cursului de Sisteme de operare de la U.C. Berkeley de cel puțin un deceniu. Pare să se bazeze pe un exercițiu din *Concurrent Programming* (Programare concurentă) a lui Andrews ([Andrews 1991](references.md)).

Există două feluri de thread-uri, de oxigen și de hidrogen. Ca să asamblăm aceste thread-uri în molecule de apă, trebuie să creăm o barieră care face fiecare thread să aștepte până când o moleculă completă e gata să continue.

Pe măsură ce trece de barieră, fiecare thread trebuie să apeleze `bond`. Trebuie să garantezi că toate thread-urile unei molecule apelează `bond` înainte ca vreunul dintre thread-urile moleculei următoare să o facă.

Cu alte cuvinte:

- Dacă un thread de oxigen ajunge la barieră când nu e prezent niciun thread de hidrogen, trebuie să aștepte două thread-uri de hidrogen.

- Dacă un thread de hidrogen ajunge la barieră când nu e prezent niciun alt thread, trebuie să aștepte un thread de oxigen și încă un thread de hidrogen.

Nu trebuie să ne facem griji că potrivim explicit thread-urile între ele; adică thread-urile nu știu neapărat cu ce alte thread-uri sunt grupate. Esențial e doar ca thread-urile să treacă de barieră în seturi complete; astfel, dacă ne uităm la secvența de thread-uri care apelează `bond` și le împărțim în grupuri de câte trei, fiecare grup trebuie să conțină un thread de oxigen și două de hidrogen.

Provocare: Scrie cod de sincronizare pentru moleculele de oxigen și hidrogen care impune aceste constrângeri.

## 33.1 Indiciu pentru H$_2$O {#331-h_2o-hint}

Iată variabilele pe care le-am folosit în soluția mea:

```text numbers title="Water building hint"
mutex = Semaphore(1)
oxygen = 0
hydrogen = 0
barrier = Barrier(3)
oxyQueue = Semaphore(0)
hydroQueue = Semaphore(0)
```

`oxygen` și `hydrogen` sunt contoare, protejate de `mutex`. `barrier` este locul în care fiecare set de trei thread-uri se întâlnește după ce a apelat `bond` și înainte să lase următorul set de thread-uri să continue.

`oxyQueue` este semaforul la care așteaptă thread-urile de oxigen; `hydroQueue` este semaforul la care așteaptă thread-urile de hidrogen. Folosesc convenția de denumire pentru cozi, așa că `oxyQueue.wait()` înseamnă „intră în coada de oxigen”, iar `oxyQueue.signal()` înseamnă „eliberează un thread de oxigen din coadă”.

## 33.2 Soluția pentru H$_2$O {#332-h_2o-solution}

La început, `hydroQueue` și `oxyQueue` sunt blocate. Când sosește un thread de oxigen, el semnalizează `hydroQueue` de două ori, permițând ca două thread-uri de hidrogen să continue. Apoi thread-ul de oxigen așteaptă să sosească thread-urile de hidrogen.

```text numbers title="Oxygen code"
mutex.wait()
oxygen += 1
if hydrogen >= 2:
    hydroQueue.signal(2)
    hydrogen -= 2
    oxyQueue.signal()
    oxygen -= 1
else:
    mutex.signal()

oxyQueue.wait()
bond()

barrier.wait()
mutex.signal()
```

Pe măsură ce intră, fiecare thread de oxigen ia mutex-ul și verifică tabela de marcaj. Dacă sunt cel puțin două thread-uri de hidrogen care așteaptă, le semnalizează pe două dintre ele și se semnalizează și pe sine, apoi se leagă. Dacă nu, eliberează mutex-ul și așteaptă.

După legare, thread-urile așteaptă la barieră până când toate cele trei thread-uri s-au legat, iar apoi thread-ul de oxigen eliberează mutex-ul. Pentru că există un singur thread de oxigen în fiecare set de trei, avem garanția că semnalizăm `mutex` o singură dată.

Codul pentru hidrogen e asemănător:

```text numbers title="Hydrogen code"
mutex.wait()
hydrogen += 1
if hydrogen >= 2 and oxygen >= 1:
    hydroQueue.signal(2)
    hydrogen -= 2
    oxyQueue.signal()
    oxygen -= 1
else:
    mutex.signal()

hydroQueue.wait()
bond()

barrier.wait()
```

O particularitate neobișnuită a acestei soluții este că punctul de ieșire din mutex e ambiguu. În unele cazuri, thread-urile intră în mutex, actualizează contorul și ies din mutex. Dar când sosește un thread care formează un set complet, el trebuie să păstreze mutex-ul ca să le blocheze accesul thread-urilor care vin după, până când setul curent a apelat `bond`.

După ce apelează `bond`, cele trei thread-uri așteaptă la o barieră. Când bariera se deschide, știm că toate cele trei thread-uri au apelat `bond` și că unul dintre ele ține mutex-ul. Nu știm *care* thread ține mutex-ul, dar nu contează, cât timp doar unul dintre ele îl eliberează. Pentru că știm că există un singur thread de oxigen, îl punem pe el să facă treaba.

Poate părea greșit, pentru că până acum a fost în general adevărat că un thread trebuie să țină un lock ca să-l poată elibera. Dar nu există nicio regulă care să spună că trebuie să fie așa. Acesta e unul dintre acele cazuri în care poate fi înșelător să te gândești la un mutex ca la un jeton pe care thread-urile îl iau și îl eliberează.
