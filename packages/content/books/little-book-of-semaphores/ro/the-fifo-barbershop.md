# 30 Frizeria FIFO {#30-the-fifo-barbershop}

În soluția de mai devreme nu există nicio garanție că clienții sunt serviți în ordinea în care sosesc. Până la `n` clienți pot trece de turnichet, pot semnaliza `customer` și pot aștepta la `barber`. Când frizerul semnalizează `barber`, oricare dintre clienți poate continua.

Modifică soluția aceasta astfel încât clienții să fie serviți în ordinea în care trec de turnichet.

Indiciu: poți face referire la thread-ul curent ca `self`, așa că dacă scrii `self.sem = Semaphore(0)`, fiecare thread primește propriul semafor.

## 30.1 Indiciu pentru frizeria FIFO {#301-fifo-barbershop-hint}

Soluția mea folosește o listă de semafoare numită `queue`.

```text numbers title="FIFO barbershop hint"
n = 4
customers = 0
mutex = Semaphore(1)
customer = Semaphore(0)
customerDone = Semaphore(0)
barberDone = Semaphore(0)
queue = []
```

Pe măsură ce trece de turnichet, fiecare thread creează un semafor și îl pune în coadă.

În loc să aștepte la `barber`, fiecare thread așteaptă la propriul semafor. Când se trezește, frizerul scoate un thread din coadă și îl semnalizează.

## 30.2 Soluția pentru frizeria FIFO {#302-fifo-barbershop-solution}

Iată codul modificat pentru clienți:

`{.numberLines .troff mandoc title="FIFO barbershop solution (customer)"}`

Și codul pentru frizeri:

`{.numberLines .troff mandoc title="FIFO barbershop solution (barber)"}`

Observă că frizerul trebuie să ia `mutex` ca să acceseze coada.

Soluția aceasta este în [`sync_code/barber2.py`](https://github.com/AllenDowney/LittleBookOfSemaphores/blob/master/code/sync_code/barber2.py).
