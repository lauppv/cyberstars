# 57 Crearea thread-urilor {#57-creating-threads}

Cealaltă particularitate a modulului `threading` care mă enervează este interfața pentru crearea și pornirea thread-urilor. Modul obișnuit cere argumente cu nume și doi pași:

```text numbers title="Thread example (standard way)"
import threading

def function(x, y, z):
    print x, y, z

thread = threading.Thread(target=function, args=[1, 2, 3])
thread.start()
```

În acest exemplu, crearea thread-ului nu are niciun efect imediat. Dar când apelezi `start`, thread-ul nou execută funcția țintă cu argumentele date. Asta e grozav dacă ai nevoie să faci ceva cu thread-ul înainte să pornească, dar mie aproape niciodată nu-mi trebuie. Și mi se par stângace argumentele cu nume `target` și `args`.

Din fericire, putem rezolva ambele probleme cu patru linii de cod.

```text numbers title="Cleaned-up Thread class"
class Thread(threading.Thread):
    def __init__(self, t, *args):
        threading.Thread.__init__(self, target=t, args=args)
        self.start()
```

Acum putem crea thread-uri cu o interfață mai plăcută, iar ele pornesc automat:

```text numbers title="Thread example (my way)"
thread = Thread(function, 1, 2, 3)
```

Asta se pretează și la un idiom care îmi place, anume să creezi mai multe Thread-uri cu o list comprehension:

```text numbers title="Multiple thread example"
threads = [Thread(function, i, i, i) for i in range(10)]
```
