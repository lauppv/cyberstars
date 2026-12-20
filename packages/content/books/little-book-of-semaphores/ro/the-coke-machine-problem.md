# 51 Problema automatului de cola {#51-the-coke-machine-problem}

Programul următor simulează producători și consumatori care adaugă și scot doze de cola dintr-un automat de cola:

```text numbers
import random

class Shared:
    def __init__(self, start=5):
        self.cokes = start

def consume(shared):
    shared.cokes -= 1
    print shared.cokes

def produce(shared):
    shared.cokes += 1
    print shared.cokes

def loop(shared, f, mu=1):
    while True:
        t = random.expovariate(1.0/mu)
        time.sleep(t)
        f(shared)

shared = Shared()
fs = [consume]*2 + [produce]*2 
threads = [Thread(loop, shared, f) for f in fs]
for thread in threads: thread.join()
```

Capacitatea este de 10 doze, iar automatul este la început pe jumătate plin. Deci variabila partajată `cokes` este 5.

Programul creează 4 thread-uri, doi producători și doi consumatori. Toți rulează `loop`, dar producătorii apelează `produce`, iar consumatorii apelează `consume`. Aceste funcții accesează nesincronizat o variabilă partajată, ceea ce e interzis.

La fiecare trecere prin buclă, producătorii și consumatorii dorm o durată aleasă dintr-o distribuție exponențială cu media `mu`. Cum sunt doi producători și doi consumatori, în medie se adaugă două doze pe secundă în automat și se scot două.

Deci în medie numărul de doze este constant, dar pe termen scurt poate varia destul de mult. Dacă rulezi programul o vreme, probabil vei vedea valoarea lui `cokes` coborând sub zero sau urcând peste 10. Desigur, niciuna dintre aceste situații n-ar trebui să se întâmple.

Provocare: adaugă cod în acest program ca să impui următoarele constrângeri de sincronizare:

- Accesul la `cokes` trebuie să fie mutual exclusiv.

- Dacă numărul de doze este zero, consumatorii trebuie să se blocheze până se adaugă o doză.

- Dacă numărul de doze este 10, producătorii trebuie să se blocheze până se scoate o doză.

Poți descărca programul de la

## 51.1 Indiciu pentru automatul de cola {#511-coke-machine-hint}

Iată variabilele partajate pe care le-am folosit în soluția mea:

```text numbers
class Shared:
    def __init__(self, start=5, capacity=10):
        self.cokes = Semaphore(start)
        self.slots = Semaphore(capacity-start)
        self.mutex = Semaphore(1)
```

`cokes` este acum un Semaphore (în loc de un simplu întreg), ceea ce face dificilă afișarea valorii lui. Desigur, n-ar trebui să accesezi niciodată valoarea unui Semaphore, iar Python, în stilul lui obișnuit de băiat cuminte, nu oferă niciuna dintre metodele de trișat pe care le vezi în unele implementări.

Dar s-ar putea să te intereseze că valoarea unui Semaphore este păstrată într-un atribut privat numit `_Semaphore__value`. Și, în caz că nu știi, Python nu impune de fapt nicio restricție la accesarea atributelor private. Desigur, n-ar trebui să-l accesezi niciodată, dar m-am gândit că te-ar putea interesa.

Ahem.

## 51.2 Soluția pentru automatul de cola {#512-coke-machine-solution}

Dacă ai citit restul cărții, n-ar fi trebuit să ai probleme să vii cu ceva cel puțin la fel de bun ca asta:

```text numbers
def consume(shared):
    shared.cokes.wait()
    shared.mutex.wait()
    print shared.cokes.value()
    shared.mutex.signal()
    shared.slots.signal()

def produce(shared):
    shared.slots.wait()
    shared.mutex.wait()
    print shared.cokes._Semaphore__value
    shared.mutex.signal()
    shared.cokes.signal()
```

Dacă rulezi programul o vreme, ar trebui să poți confirma că numărul de doze din automat nu e niciodată negativ sau mai mare decât 10. Deci soluția aceasta pare să fie corectă.

Deocamdată.
