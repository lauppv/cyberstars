# 45 Problema autobuzului Senate {#45-the-senate-bus-problem}

Această problemă s-a inspirat la origine din autobuzul Senate de la Wellesley College. Pasagerii vin într-o stație și așteaptă un autobuz. Când sosește autobuzul, toți pasagerii care așteaptă apelează `boardBus`, dar oricine sosește în timp ce autobuzul se îmbarcă trebuie să aștepte autobuzul următor. Capacitatea autobuzului este de 50 de persoane; dacă așteaptă mai mult de 50 de persoane, unele vor trebui să aștepte autobuzul următor.

Când toți pasagerii care așteptau s-au urcat, autobuzul poate apela `depart`. Dacă autobuzul sosește când nu e niciun pasager, ar trebui să plece imediat.

Provocare: Scrie cod de sincronizare care impune toate aceste constrângeri.

## 45.1 Indiciu pentru problema autobuzului {#451-bus-problem-hint}

Iată variabilele pe care le-am folosit în soluția mea:

```text numbers title="Bus problem hint"
riders = 0
mutex = Semaphore(1)
multiplex = Semaphore(50)
bus = Semaphore(0)
allAboard = Semaphore(0)
```

`mutex` protejează `riders`, care ține evidența numărului de pasageri care așteaptă; `multiplex` are grijă să nu fie mai mult de 50 de pasageri în zona de îmbarcare.

Pasagerii așteaptă la `bus`, care este semnalizat când sosește autobuzul. Autobuzul așteaptă la `allAboard`, care este semnalizat de ultimul student care urcă.

## 45.2 Soluția \#1 pentru problema autobuzului {#452-bus-problem-solution-1}

Iată codul autobuzului. Din nou, folosim pattern-ul „Predă ștafeta”.

```text numbers title="Bus problem solution (bus)"
mutex.wait()
if riders > 0:
    bus.signal()        # and pass the mutex
    allAboard.wait()    # and get the mutex back
mutex.signal()

depart()
```

Când sosește, autobuzul obține `mutex`, ceea ce îi împiedică pe întârziați să intre în zona de îmbarcare. Dacă nu e niciun pasager, pleacă imediat. Altfel, semnalizează `bus` și așteaptă ca pasagerii să urce.

Iată codul pasagerilor:

```text numbers title="Bus problem solution (riders)"
multiplex.wait()
    mutex.wait()
        riders += 1
    mutex.signal()

    bus.wait()              # and get the mutex
multiplex.signal()

boardBus()

riders -= 1
if riders == 0:
    allAboard.signal() 
else:
    bus.signal()            # and pass the mutex
```

Multiplex-ul controlează numărul de pasageri din zona de așteptare, deși, strict vorbind, un pasager nu intră în zona de așteptare până nu incrementează `riders`.

Pasagerii așteaptă la `bus` până sosește autobuzul. Când un pasager se trezește, se înțelege că are mutex-ul. După ce urcă, fiecare pasager decrementează `riders`. Dacă mai așteaptă pasageri, pasagerul care urcă semnalizează `bus` și predă mutex-ul pasagerului următor. Ultimul pasager semnalizează `allAboard` și îi dă mutex-ul înapoi autobuzului.

În final, autobuzul eliberează mutex-ul și pleacă.

Provocare: poți găsi o soluție la această problemă folosind pattern-ul „O fac eu pentru tine”?

## 45.3 Soluția \#2 pentru problema autobuzului {#453-bus-problem-solution-2}

Grant Hutchins a venit cu această soluție, care folosește mai puține variabile decât cea anterioară și nu implică pasarea vreunui mutex de la unul la altul. Iată variabilele:

```text numbers title="Bus problem solution #2 (initialization)"
waiting = 0
mutex = Semaphore(1)
bus = Semaphore(0)
boarded = Semaphore(0)
```

`waiting` este numărul de pasageri din zona de îmbarcare și este protejat de `mutex`. `bus` semnalizează că a sosit autobuzul; `boarded` semnalizează că un pasager s-a urcat.

Iată codul autobuzului.

```text numbers title="Bus problem solution (bus)"
mutex.wait()
n = min(waiting, 50)
for i in range(n):
    bus.signal()
    boarded.wait()

waiting = max(waiting-50, 0)
mutex.signal()

depart()
```

Autobuzul obține `mutex` și îl ține pe toată durata îmbarcării. Bucla semnalizează pe rând fiecare pasager și așteaptă ca acesta să urce. Controlând numărul de semnalizări, autobuzul împiedică urcarea a mai mult de 50 de pasageri.

Când toți pasagerii s-au urcat, autobuzul actualizează `waiting`, ceea ce este un exemplu al pattern-ului „O fac eu pentru tine”.

Codul pasagerilor folosește două pattern-uri simple: un mutex și un rendezvous.

```text numbers title="Bus problem solution (riders)"
mutex.wait()
     waiting += 1
mutex.signal()

bus.wait()
board()
boarded.signal()
```

Provocare suplimentară: dacă pasagerii sosesc în timp ce autobuzul se îmbarcă, s-ar putea să fie deranjați dacă îi pui să aștepte următorul. Poți găsi o soluție care le permite celor întârziați să urce fără să încalce celelalte constrângeri?
