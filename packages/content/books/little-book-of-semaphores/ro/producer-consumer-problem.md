# 21 Problema producător-consumator {#21-producer-consumer-problem}

În programele cu mai multe thread-uri există adesea o împărțire a muncii între thread-uri. Într-un pattern obișnuit, unele thread-uri sunt producători, iar altele consumatori. Producătorii creează elemente de un anumit fel și le adaugă într-o structură de date; consumatorii scot elementele și le procesează.

Programele conduse de evenimente sunt un exemplu bun. Un „eveniment” este ceva ce se întâmplă și la care programul trebuie să răspundă: utilizatorul apasă o tastă sau mișcă mouse-ul, sosește un bloc de date de pe disc, sosește un pachet din rețea, se termină o operație în curs.

De fiecare dată când apare un eveniment, un thread producător creează un obiect eveniment și îl adaugă în buffer-ul de evenimente. În mod concurent, thread-urile consumator scot evenimente din buffer și le procesează. În acest caz, consumatorii se numesc „event handlers” (cei care tratează evenimentele).

Sunt câteva constrângeri de sincronizare pe care trebuie să le impunem ca acest sistem să funcționeze corect:

- Cât timp un element este adăugat în buffer sau scos din el, buffer-ul este într-o stare inconsistentă. Prin urmare, thread-urile trebuie să aibă acces exclusiv la buffer.

- Dacă un thread consumator sosește cât timp buffer-ul este gol, se blochează până când un producător adaugă un element nou.

Presupune că producătorii execută la nesfârșit următoarele operații:

```text numbers title="Basic producer code"
event = waitForEvent()
buffer.add(event)
```

Presupune, de asemenea, că consumatorii execută următoarele operații:

```text numbers title="Basic consumer code"
event = buffer.get()
event.process()
```

Așa cum am spus mai sus, accesul la buffer trebuie să fie exclusiv, dar `waitForEvent` și `event.process` pot rula în mod concurent.

Provocare: Adaugă instrucțiuni de sincronizare în codul producătorului și al consumatorului ca să impui constrângerile de sincronizare.

## 21.1 Indiciu pentru producător-consumator {#211-producer-consumer-hint}

Iată variabilele pe care ai putea să le folosești:

```text numbers title="Producer-consumer initialization"
mutex = Semaphore(1)
items = Semaphore(0)
local event
```

Fără nicio surpriză, `mutex` asigură accesul exclusiv la buffer. Când `items` este pozitiv, arată numărul de elemente din buffer. Când este negativ, arată numărul de thread-uri consumator care așteaptă la coadă.

`event` este o **variabilă locală**, ceea ce în acest context înseamnă că fiecare thread are propria versiune. Până acum am presupus că toate thread-urile au acces la toate variabilele, dar uneori ne va fi util să atașăm o variabilă fiecărui thread.

Există mai multe feluri în care se poate implementa asta în medii diferite:

- Dacă fiecare thread are propria stivă de execuție, atunci orice variabile alocate pe stivă sunt specifice thread-ului.

- Dacă thread-urile sunt reprezentate ca obiecte, putem adăuga un atribut fiecărui obiect thread.

- Dacă thread-urile au ID-uri unice, putem folosi ID-urile ca index într-un tablou sau într-o tabelă de dispersie (hash table) și putem păstra acolo datele fiecărui thread.

În majoritatea programelor, majoritatea variabilelor sunt locale dacă nu sunt declarate altfel, dar în această carte majoritatea variabilelor sunt partajate, așa că vom presupune că variabilele sunt partajate dacă nu sunt declarate explicit `local`.

## 21.2 Soluția pentru producător-consumator {#212-producer-consumer-solution}

Iată codul producătorului din soluția mea.

```text numbers title="Producer solution"
event = waitForEvent()
mutex.wait()
    buffer.add(event)
    items.signal()
mutex.signal()
```

Producătorul nu trebuie să obțină acces exclusiv la buffer până când nu primește un eveniment. Mai multe thread-uri pot rula `waitForEvent` în mod concurent.

Semaforul `items` ține evidența numărului de elemente din buffer. De fiecare dată când producătorul adaugă un element, semnalizează `items`, incrementându-l cu unu.

Codul consumatorului este asemănător.

```text numbers title="Consumer solution"
items.wait()
mutex.wait()
    event = buffer.get()
mutex.signal()
event.process()
```

Din nou, operația cu buffer-ul este protejată de un mutex, dar înainte să ajungă la ea, consumatorul trebuie să decrementeze `items`. Dacă `items` este zero sau negativ, consumatorul se blochează până când un producător semnalizează.

Deși această soluție este corectă, există ocazia unei mici îmbunătățiri a performanței. Imaginează-ți că există cel puțin un consumator la coadă când un producător semnalizează `items`. Dacă planificatorul îl lasă pe consumator să ruleze, ce se întâmplă mai departe? Se blochează imediat la mutex-ul care este (încă) ținut de producător.

Blocarea și trezirea sunt operații destul de costisitoare; dacă le faci fără rost, poți strica performanța unui program. Așa că probabil ar fi mai bine să rearanjăm producătorul astfel:

```text numbers title="Improved producer solution"
event = waitForEvent()
mutex.wait()
    buffer.add(event)
mutex.signal()
items.signal()
```

Acum nu ne mai obosim să deblocăm un consumator până nu știm că poate merge mai departe (cu excepția cazului rar în care alt producător îi ia înainte la mutex).

Mai e un lucru la această soluție care l-ar putea deranja pe un pedant. În secțiunea cu indiciul am spus că semaforul `items` ține evidența numărului de elemente din coadă. Dar uitându-ne la codul consumatorului, vedem posibilitatea ca mai mulți consumatori să decrementeze `items` înainte ca vreunul dintre ei să obțină mutex-ul și să scoată un element din buffer. Cel puțin pentru puțin timp, `items` ar fi inexact.

Am putea încerca să rezolvăm asta verificând buffer-ul în interiorul mutex-ului:

```text numbers title="Broken consumer solution"
mutex.wait()
    items.wait()
    event = buffer.get()
mutex.signal()
event.process()
```

Aceasta este o idee proastă.

Provocare: de ce?

## 21.3 Deadlock \#4 {#213-deadlock-4}

Dacă un consumator rulează acest cod

```text numbers title="Broken consumer solution"
mutex.wait()
    items.wait()
    event = buffer.get()
mutex.signal()

event.process()
```

poate cauza un deadlock. Imaginează-ți că buffer-ul este gol. Sosește un consumator, obține mutex-ul și apoi se blochează la `items`. Când sosește producătorul, se blochează la `mutex` și sistemul se oprește de tot.

Aceasta este o eroare obișnuită în codul de sincronizare: de fiecare dată când aștepți la un semafor în timp ce ții un mutex, există pericol de deadlock. Când verifici o soluție la o problemă de sincronizare, ar trebui să verifici dacă are acest fel de deadlock.
