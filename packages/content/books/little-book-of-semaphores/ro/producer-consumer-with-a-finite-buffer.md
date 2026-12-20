# 22 Producător-consumator cu buffer finit {#22-producer-consumer-with-a-finite-buffer}

În exemplul descris mai sus, cel cu thread-urile care tratează evenimente, buffer-ul partajat este de obicei infinit (mai exact, este limitat de resursele sistemului, cum ar fi memoria fizică și spațiul de swap).

În nucleul sistemului de operare, însă, spațiul disponibil are limite. Buffer-ele pentru lucruri ca cererile către disc și pachetele din rețea au de obicei o dimensiune fixă. În situații ca acestea, avem o constrângere de sincronizare în plus:

- Dacă un producător sosește când buffer-ul este plin, se blochează până când un consumator scoate un element.

Presupune că știm dimensiunea buffer-ului. Să-i spunem `bufferSize`. Pentru că avem un semafor care ține evidența numărului de elemente, ești tentat să scrii ceva de genul

```text numbers title="Broken finite buffer solution"
if items >= bufferSize:
    block()
```

Dar nu putem. Amintește-ți că nu putem verifica valoarea curentă a unui semafor; singurele operații sunt `wait` și `signal`.

Provocare: scrie cod producător-consumator care respectă constrângerea buffer-ului finit.

## 22.1 Indiciu pentru producător-consumator cu buffer finit {#221-finite-buffer-producer-consumer-hint}

Adaugă un al doilea semafor care să țină evidența numărului de locuri libere din buffer.

```text numbers title="Finite-buffer producer-consumer initialization"
mutex = Semaphore(1)
items = Semaphore(0)
spaces = Semaphore(buffer.size())
```

Când un consumator scoate un element, ar trebui să semnalizeze `spaces`. Când sosește un producător, ar trebui să decrementeze `spaces`, moment în care s-ar putea bloca până când următorul consumator semnalizează.

## 22.2 Soluția pentru producător-consumator cu buffer finit {#222-finite-buffer-producer-consumer-solution}

Iată o soluție.

```text numbers title="Finite buffer consumer solution"
items.wait()
mutex.wait()
    event = buffer.get()
mutex.signal()
spaces.signal()

event.process()
```

Codul producătorului este simetric, într-un fel:

```text numbers title="Finite buffer producer solution"
event = waitForEvent()

spaces.wait()
mutex.wait()
    buffer.add(event)
mutex.signal()
items.signal()
```

Ca să evite deadlock-ul, producătorii și consumatorii verifică disponibilitatea înainte să obțină mutex-ul. Pentru cea mai bună performanță, eliberează mutex-ul înainte să semnalizeze.
