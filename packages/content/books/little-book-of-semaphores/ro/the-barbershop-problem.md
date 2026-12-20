# 29 Problema frizeriei {#29-the-barbershop-problem}

Problema frizeriei originală a fost propusă de Dijkstra. O variantă a ei apare în *Operating Systems Concepts* (Concepte de sisteme de operare) de Silberschatz și Galvin ([Silberschatz and Galvin 1997](references.md)).

> O frizerie are o sală de așteptare cu $n$ scaune și sala frizerului, cu scaunul de frizer. Dacă nu are clienți de servit, frizerul se culcă. Dacă un client intră în frizerie și toate scaunele sunt ocupate, clientul pleacă. Dacă frizerul e ocupat, dar sunt scaune libere, clientul se așază pe unul dintre ele. Dacă frizerul doarme, clientul îl trezește. Scrie un program care să coordoneze frizerul și clienții.

Ca problema să fie puțin mai concretă, am adăugat următoarele informații:

- Thread-urile client trebuie să apeleze o funcție numită `getHairCut`.

- Dacă un thread client ajunge când frizeria e plină, poate apela `balk`, care nu se mai întoarce.

- Thread-ul frizer trebuie să apeleze `cutHair`.

- Când frizerul apelează `cutHair`, trebuie să existe exact un thread care apelează simultan `getHairCut`.

Scrie o soluție care garantează aceste constrângeri.

## 29.1 Indiciu pentru frizerie {#291-barbershop-hint}

```text numbers title="Barbershop hint"
n = 4
customers = 0
mutex = Semaphore(1)
customer = Semaphore(0)
barber = Semaphore(0)
customerDone = Semaphore(0)
barberDone = Semaphore(0)
```

`n` este numărul total de clienți care pot fi în frizerie: trei în sala de așteptare și unul pe scaun.

`customers` numără clienții din frizerie; este protejată de `mutex`.

Frizerul așteaptă la `customer` până când un client intră în frizerie, apoi clientul așteaptă la `barber` până când frizerul îl semnalizează să ia loc.

După tuns, clientul semnalizează `customerDone` și așteaptă la `barberDone`.

## 29.2 Soluția pentru frizerie {#292-barbershop-solution}

Soluția aceasta combină o tabelă de marcaj și două rendezvous-uri[^1]. Iată codul pentru clienți:

```text numbers title="Barbershop solution (customer)"
mutex.wait()
    if customers == n:
        mutex.signal()
        balk()
    customers += 1
mutex.signal()

customer.signal()
barber.wait()

# getHairCut()

customerDone.signal()
barberDone.wait()

mutex.wait()
    customers -= 1
mutex.signal()
```

Dacă în frizerie sunt $n$ clienți, orice client care sosește apelează imediat `balk`. Altfel, fiecare client semnalizează `customer` și așteaptă la `barber`.

Iată codul pentru frizer:

```text numbers title="Barbershop solution (barber)"
customer.wait()
barber.signal()

# cutHair()

customerDone.wait()
barberDone.signal()
```

De fiecare dată când un client semnalizează, frizerul se trezește, semnalizează `barber` și tunde un client. Dacă sosește alt client cât timp frizerul e ocupat, atunci la următoarea iterație frizerul va trece de semaforul `customer` fără să adoarmă.

Numele `customer` și `barber` urmează convenția de denumire pentru un rendezvous, așa că `customer.wait()` înseamnă „așteaptă un client”, nu „clienții așteaptă aici”.

Al doilea rendezvous, cu `customerDone` și `barberDone`, garantează că tunsul s-a terminat înainte ca frizerul să ia bucla de la capăt și să lase următorul client în secțiunea critică.

Soluția aceasta este în [`sync_code/barber.py`](https://github.com/AllenDowney/LittleBookOfSemaphores/blob/master/code/sync_code/barber.py).

[^1]: Pluralul lui „rendezvous” e rar, iar dicționarele nu sunt toate de acord care e. O altă posibilitate este ca pluralul să se scrie tot „rendezvous”, dar cu „s”-ul final pronunțat.
