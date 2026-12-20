# 35 Problema roller coaster-ului {#35-the-roller-coaster-problem}

Problema aceasta vine din *Concurrent Programming* (Programare concurentă) a lui Andrews ([Andrews 1991](references.md)), dar el o atribuie lucrării de master a lui J. S. Herman.

> Să presupunem că există $n$ thread-uri pasager și un thread vagon. Pasagerii așteaptă iar și iar să facă o tură cu vagonul, care poate lua $C$ pasageri, unde $C<n$. Vagonul poate face turul pistei doar când e plin.

Iată câteva detalii în plus:

- Pasagerii trebuie să apeleze `board` și `unboard`.

- Vagonul trebuie să apeleze `load`, `run` și `unload`.

- Pasagerii nu pot urca până când vagonul nu a apelat `load`

- Vagonul nu poate pleca până când nu au urcat $C$ pasageri.

- Pasagerii nu pot coborî până când vagonul nu a apelat `unload`.

Provocare: Scrie cod pentru pasageri și pentru vagon care impune aceste constrângeri.

## 35.1 Indiciu pentru roller coaster {#351-roller-coaster-hint}

```text numbers title="Roller Coaster hint"
mutex = Semaphore(1)
mutex2 = Semaphore(1)
boarders = 0
unboarders = 0
boardQueue = Semaphore(0)
unboardQueue = Semaphore(0)
allAboard = Semaphore(0)
allAshore = Semaphore(0)
```

`mutex` protejează `passengers`, care numără pasagerii care au apelat `board`.

Pasagerii așteaptă la `boardQueue` înainte să urce și la `unboardQueue` înainte să coboare. `allAboard` arată că vagonul e plin.

## 35.2 Soluția pentru roller coaster {#352-roller-coaster-solution}

Iată codul meu pentru thread-ul vagon:

```text numbers title="Roller Coaster solution (car)"
load()
boardQueue.signal(C)
allAboard.wait()

run()

unload()
unboardQueue.signal(C)
allAshore.wait()
```

Când sosește, vagonul semnalizează $C$ pasageri, apoi așteaptă ca ultimul dintre ei să semnalizeze `allAboard`. După ce pleacă în tură, permite ca $C$ pasageri să coboare, apoi așteaptă la `allAshore`.

```text numbers title="Roller Coaster solution (passenger)"
boardQueue.wait()
board()

mutex.wait()
   boarders += 1
   if boarders == C:
       allAboard.signal()
       boarders = 0
mutex.signal()

unboardQueue.wait()
unboard()

mutex2.wait()
   unboarders += 1
   if unboarders == C:
       allAshore.signal()
       unboarders = 0
mutex2.signal()
```

Pasagerii așteaptă vagonul înainte să urce, firește, și așteaptă ca vagonul să se oprească înainte să plece. Ultimul pasager care urcă semnalizează vagonul și resetează contorul de pasageri.
