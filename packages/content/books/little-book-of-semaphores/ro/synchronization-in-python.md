# 49 Sincronizare în Python {#49-synchronization-in-python}

Folosind pseudocod, am evitat unele dintre detaliile urâte ale sincronizării din lumea reală. În acest capitol ne vom uita la cod de sincronizare adevărat în Python; în capitolul următor ne vom uita la C.

Python oferă un mediu de multithreading destul de plăcut, cu tot cu obiecte Semaphore. Are câteva ciudățenii, dar în Anexa [Cod mai curat pentru thread-urile Python](cleaning-up-python-threads.md) există niște cod de curățare care face lucrurile ceva mai bune.

Iată un exemplu simplu:

```text numbers
from threading_cleanup import *

class Shared:
    def __init__(self):
        self.counter = 0

def child_code(shared):
    while True:
        shared.counter += 1
        print shared.counter
        time.sleep(0.5)

shared = Shared()
children = [Thread(child_code, shared) for i in range(2)]
for child in children: child.join()
```

Prima linie rulează codul de curățare din Anexa [Cod mai curat pentru thread-urile Python](cleaning-up-python-threads.md); voi lăsa această linie afară din celelalte exemple.

`Shared` definește un tip de obiect care va conține variabilele partajate. Și variabilele globale sunt partajate între thread-uri, dar nu vom folosi niciuna în aceste exemple. Variabilele care sunt locale în sensul că sunt declarate într-o funcție sunt locale și în sensul că sunt specifice fiecărui thread.

Codul copiilor este o buclă infinită care incrementează `counter`, afișează valoarea nouă și apoi doarme 0,5 secunde.

Thread-ul părinte creează `shared` și doi copii, apoi așteaptă ca copiii să se termine (ceea ce, în cazul acesta, nu se va întâmpla).
