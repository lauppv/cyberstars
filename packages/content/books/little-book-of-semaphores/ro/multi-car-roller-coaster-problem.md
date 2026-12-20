# 36 Problema roller coaster-ului cu mai multe vagoane {#36-multi-car-roller-coaster-problem}

Soluția aceasta nu se generalizează la cazul în care există mai mult de un vagon. Ca să facem asta, trebuie să respectăm niște constrângeri în plus:

- Un singur vagon poate fi la îmbarcare la un moment dat.

- Mai multe vagoane pot fi pe pistă în același timp.

- Pentru că vagoanele nu se pot depăși, trebuie să descarce pasagerii în aceeași ordine în care s-au îmbarcat.

- Toate thread-urile dintr-o încărcătură de vagon trebuie să coboare înainte de oricare dintre thread-urile din încărcăturile următoare.

Provocare: modifică soluția de mai devreme ca să trateze constrângerile în plus. Poți presupune că există $m$ vagoane și că fiecare vagon are o variabilă locală numită `i` care conține un identificator între 0 și $m-1$.

## 36.1 Indiciu pentru roller coaster-ul cu mai multe vagoane {#361-multi-car-roller-coaster-hint}

Am folosit două liste de semafoare ca să țin vagoanele în ordine. Una reprezintă zona de îmbarcare, iar cealaltă zona de debarcare. Fiecare listă conține câte un semafor pentru fiecare vagon. În orice moment, doar un semafor din fiecare listă este deblocat, iar asta impune ordinea în care thread-urile pot încărca și descărca. La început sunt deblocate doar semafoarele vagonului 0. Pe măsură ce intră în zona de îmbarcare (sau de debarcare), fiecare vagon așteaptă la propriul semafor; când pleacă, semnalizează următorul vagon din șir.

```text numbers title="Multi-car Roller Coaster hint"
loadingArea = [Semaphore(0) for i in range(m)]
loadingArea[0].signal()
unloadingArea = [Semaphore(0) for i in range(m)]
unloadingArea[0].signal()
```

Funcția `next` calculează identificatorul următorului vagon din secvență (trecând de la $m-1$ înapoi la 0):

```text numbers title="Implementation of next"
def next(i):
    return (i + 1) % m
```

## 36.2 Soluția pentru roller coaster-ul cu mai multe vagoane {#362-multi-car-roller-coaster-solution}

Iată codul modificat pentru vagoane:

```text numbers title="Multi-car Roller Coaster solution (car)"
loadingArea[i].wait()
load()
boardQueue.signal(C)
allAboard.wait()
loadingArea[next(i)].signal()

run()

unloadingArea[i].wait()
unload()
unboardQueue.signal(C)
allAshore.wait()
unloadingArea[next(i)].signal()
```

Codul pentru pasageri rămâne neschimbat.
