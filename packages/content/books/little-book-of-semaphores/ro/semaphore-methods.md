# 56 Metodele semaforului {#56-semaphore-methods}

În primul rând, metodele semafoarelor din Python se numesc `acquire` și `release`, o alegere perfect rezonabilă, dar după ce am lucrat câțiva ani la cartea asta, m-am obișnuit cu `signal` și `wait`. Din fericire, pot face cum vreau eu, derivând o subclasă din versiunea de Semaphore din modulul `threading`:

```text numbers title="Semaphore name change"
import threading
 
class Semaphore(threading._Semaphore):
    wait = threading._Semaphore.acquire
    signal = threading._Semaphore.release
```

Odată definită această clasă, poți crea și manipula Semaphore-uri folosind sintaxa din această carte.

```text numbers title="Semaphore example"
mutex = Semaphore()
mutex.wait()
mutex.signal()
```
