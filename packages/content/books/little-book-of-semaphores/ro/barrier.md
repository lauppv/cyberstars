# 17 Barieră {#17-barrier}

Să ne întoarcem la problema rendezvous din Secțiunea [14](rendezvous.md). O limită a soluției pe care am prezentat-o este că nu funcționează cu mai mult de două thread-uri.

Provocare: Generalizează soluția pentru rendezvous. Fiecare thread ar trebui să ruleze codul următor:

```text numbers title="Barrier code"
rendezvous
critical point
```

Cerința de sincronizare este ca niciun thread să nu execute `critical point` până când toate thread-urile n-au executat `rendezvous`.

Poți presupune că există $n$ thread-uri și că această valoare e păstrată într-o variabilă, `n`, accesibilă din toate thread-urile.

Când sosesc primele $n-1$ thread-uri, ele ar trebui să se blocheze până sosește al $n$-lea thread, moment în care toate thread-urile pot continua.

## 17.1 Indiciu pentru barieră {#171-barrier-hint}

Pentru multe dintre problemele din această carte voi da indicii prezentând variabilele pe care le-am folosit în soluția mea și explicând rolul lor.

```text numbers title="Barrier hint"
n = the number of threads
count = 0
mutex = Semaphore(1)
barrier = Semaphore(0)
```

`count` ține socoteala câte thread-uri au sosit. `mutex` oferă acces exclusiv la `count`, ca thread-urile să-l poată incrementa în siguranță.

`barrier` este blocat (zero sau negativ) până sosesc toate thread-urile; apoi ar trebui să fie deblocat (1 sau mai mult).

## 17.2 Barieră: o non-soluție {#172-barrier-non-solution}

Mai întâi voi prezenta o soluție care nu e chiar corectă, pentru că e util să examinăm soluții greșite și să ne dăm seama ce nu merge.

```text numbers title="Barrier non-solution"
rendezvous

mutex.wait()
    count = count + 1
mutex.signal()

if count == n: barrier.signal()

barrier.wait()

critical point
```

Pentru că `count` este protejat de un mutex, el numără thread-urile care trec. Primele $n-1$ thread-uri așteaptă când ajung la barieră, care inițial este blocată. Când sosește al $n$-lea thread, acesta deblochează bariera.

Provocare: Ce nu e în regulă cu această soluție?

## 17.3 Deadlock \#2 {#173-deadlock-2}

Problema este un deadlock.

De exemplu, imaginează-ți că $n=5$ și că 4 thread-uri așteaptă la barieră. Valoarea semaforului este numărul de thread-uri din coadă, cu semn schimbat, adică -4.

Când al 5-lea thread semnalizează bariera, unul dintre thread-urile care așteaptă are voie să continue, iar semaforul este incrementat la -3.

Dar apoi nimeni nu mai semnalizează semaforul și niciunul dintre celelalte thread-uri nu poate trece de barieră. Acesta este un al doilea exemplu de deadlock.

Provocare: Produce acest cod întotdeauna un deadlock? Poți găsi o cale de execuție prin acest cod care să *nu* ducă la deadlock?

Provocare: Rezolvă problema.

## 17.4 Soluția pentru barieră {#174-barrier-solution}

În sfârșit, iată o barieră care funcționează:

```text numbers title="Barrier solution"
rendezvous

mutex.wait()
    count = count + 1
mutex.signal()

if count == n: barrier.signal()

barrier.wait()
barrier.signal()

critical point
```

Singura schimbare este încă un `signal` după așteptarea la barieră. Acum, fiecare thread care trece semnalizează semaforul, ca următorul thread să poată trece.

Acest pattern, un `wait` și un `signal` imediat unul după altul, apare destul de des încât să aibă un nume; se numește **turnichet** (turnstile), pentru că lasă câte un singur thread să treacă și poate fi blocat ca să nu lase pe niciunul.

În starea lui inițială (zero), turnichetul este blocat. Al $n$-lea thread îl deblochează și apoi toate cele $n$ thread-uri trec prin el.

Poate părea periculos să citim valoarea lui `count` în afara mutex-ului. În acest caz nu e o problemă, dar în general probabil nu e o idee bună. Vom face ordine aici peste câteva pagini, dar până atunci, poate vrei să te gândești la aceste întrebări: După al $n$-lea thread, în ce stare este turnichetul? Există vreo cale prin care bariera să fie semnalizată de mai multe ori?

## 17.5 Deadlock \#3 {#175-deadlock-3}

Pentru că doar un thread o dată poate trece prin mutex și doar un thread o dată poate trece prin turnichet, poate părea rezonabil să punem turnichetul în interiorul mutex-ului, așa:

```text numbers title="Bad barrier solution"
rendezvous

mutex.wait()
    count = count + 1
    if count == n: barrier.signal()

    barrier.wait()
    barrier.signal()
mutex.signal()

critical point
```

Se dovedește că e o idee proastă, pentru că poate produce un deadlock.

Imaginează-ți că primul thread intră în mutex și apoi se blochează când ajunge la turnichet. Pentru că mutex-ul este blocat, niciun alt thread nu poate intra, așa că condiția `count==n` nu va fi niciodată adevărată și nimeni nu va debloca vreodată turnichetul.

În acest caz deadlock-ul e destul de evident, dar arată o sursă obișnuită de deadlock-uri: blocarea la un semafor în timp ce ții un mutex.
