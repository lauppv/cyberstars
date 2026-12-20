# 34 Problema traversării râului {#34-river-crossing-problem}

Problema aceasta vine dintr-un set de probleme scris de Anthony Joseph la U.C. Berkeley, dar nu știu dacă el e autorul original. Seamănă cu problema H$_2$O, în sensul că e un fel ciudat de barieră, care lasă thread-urile să treacă doar în anumite combinații.

Undeva lângă Redmond, Washington, există o barcă cu vâsle folosită atât de hackeri Linux, cât și de angajați Microsoft (iobagi) ca să traverseze un râu. Barca poate lua exact patru persoane; nu pleacă de la mal nici cu mai multe, nici cu mai puține. Ca să fie garantată siguranța pasagerilor, nu e voie să pui un hacker în barcă cu trei iobagi, nici un iobag cu trei hackeri. Orice altă combinație e sigură.

Pe măsură ce urcă în barcă, fiecare thread trebuie să apeleze o funcție numită `board`. Trebuie să garantezi că toate cele patru thread-uri ale fiecărei încărcături de barcă apelează `board` înainte ca vreunul dintre thread-urile următoarei încărcături să o facă.

După ce toate cele patru thread-uri au apelat `board`, exact unul dintre ele trebuie să apeleze o funcție numită `rowBoat`, care arată că acel thread va lua vâslele. Nu contează ce thread apelează funcția, cât timp unul o face.

Nu-ți face griji pentru direcția de deplasare. Presupune că ne interesează doar traficul care merge într-una dintre direcții.

## 34.1 Indiciu pentru traversarea râului {#341-river-crossing-hint}

Iată variabilele pe care le-am folosit în soluția mea:

```text numbers title="River crossing hint"
barrier = Barrier(4)
mutex = Semaphore(1)
hackers = 0
serfs = 0
hackerQueue = Semaphore(0)
serfQueue = Semaphore(0)
local isCaptain = False
```

`hackers` și `serfs` numără hackerii și iobagii care așteaptă să urce. Pentru că sunt amândouă protejate de `mutex`, putem verifica starea ambelor variabile fără să ne facem griji pentru o actualizare nepotrivită. Acesta e încă un exemplu de tabelă de marcaj.

`hackerQueue` și `serfQueue` ne permit să controlăm câți hackeri și câți iobagi trec. Bariera se asigură că toate cele patru thread-uri au apelat `board` înainte ca căpitanul să apeleze `rowBoat`.

`isCaptain` este o variabilă locală care arată ce thread trebuie să apeleze `rowBoat`.

## 34.2 Soluția pentru traversarea râului {#342-river-crossing-solution}

Ideea de bază a acestei soluții este că fiecare thread care sosește actualizează unul dintre contoare și apoi verifică dacă formează un echipaj complet, fie pentru că e al patrulea de felul lui, fie pentru că completează o pereche mixtă de perechi.

Voi prezenta codul pentru hackeri; codul pentru iobagi e simetric (cu excepția, bineînțeles, că e de 1000 de ori mai mare, plin de bug-uri și are un browser web încorporat):

```text numbers title="River crossing solution"
mutex.wait()
    hackers += 1
    if hackers == 4:
        hackerQueue.signal(4)                
    hackers = 0
    isCaptain = True
    elif hackers == 2 and serfs >= 2:
        hackerQueue.signal(2)                
        serfQueue.signal(2)                  
    serfs -= 2
    hackers = 0
    isCaptain = True
    else:
        mutex.signal()      # captain keeps the mutex

hackerQueue.wait()           

board()
barrier.wait()            

if isCaptain:
    rowBoat()
    mutex.signal()          # captain releases the mutex
```

Pe măsură ce trece prin secțiunea de excludere mutuală, fiecare thread verifică dacă un echipaj complet e gata să urce. Dacă da, semnalizează thread-urile potrivite, se declară căpitan și ține mutex-ul ca să le blocheze accesul altor thread-uri până când barca a plecat.

Bariera ține evidența numărului de thread-uri care au urcat. Când sosește ultimul thread, toate thread-urile continuă. Căpitanul a apelat `rowBoat` și apoi (în sfârșit) eliberează mutex-ul.
