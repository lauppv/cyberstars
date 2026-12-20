# 37 Problema căutare-inserare-ștergere {#37-the-search-insert-delete-problem}

Aceasta vine din *Concurrent Programming* (Programare concurentă) a lui Andrews ([Andrews 1991](references.md)).

> Trei feluri de thread-uri au acces comun la o listă simplu înlănțuită: căutători, inseratori și ștergători. Căutătorii doar examinează lista; prin urmare pot rula în mod concurent unii cu alții. Inseratorii adaugă elemente noi la sfârșitul listei; inserările trebuie să se excludă mutual, ca să nu se poată ca doi inseratori să insereze elemente noi cam în același timp. Totuși, o inserare se poate desfășura în paralel cu oricâte căutări. În sfârșit, ștergătorii scot elemente de oriunde din listă. Cel mult un proces ștergător poate accesa lista la un moment dat, iar ștergerea trebuie să se excludă mutual și cu căutările și inserările.

Provocare: scrie cod pentru căutători, inseratori și ștergători care impune acest fel de excludere mutuală pe categorii, în trei direcții.

## 37.1 Indiciu pentru căutare-inserare-ștergere {#371-search-insert-delete-hint}

```text numbers title="Search-Insert-Delete hint"
insertMutex = Semaphore(1)
noSearcher = Semaphore(1)
noInserter = Semaphore(1)
searchSwitch = Lightswitch()
insertSwitch = Lightswitch()
```

`insertMutex` garantează că un singur inserator e în secțiunea lui critică la un moment dat. `noSearcher` și `noInserter` arată (surpriză) că nu există căutători și nici inseratori în secțiunile lor critice; un ștergător trebuie să le țină pe amândouă ca să intre.

`searchSwitch` și `insertSwitch` sunt folosite de căutători și de inseratori ca să-i excludă pe ștergători.

## 37.2 Soluția pentru căutare-inserare-ștergere {#372-search-insert-delete-solution}

Iată soluția mea:

```text numbers title="Search-Insert-Delete solution (searcher)"
searchSwitch.wait(noSearcher)
# critical section
searchSwitch.signal(noSearcher)
```

Singurul lucru de care un căutător trebuie să-și facă griji e un ștergător. Primul căutător care intră ia `noSearcher`; ultimul care iese îl eliberează.

```text numbers title="Search-Insert-Delete solution (inserter)"
insertSwitch.wait(noInserter)
insertMutex.wait()
# critical section
insertMutex.signal()
insertSwitch.signal(noInserter)
```

La fel, primul inserator ia `noInserter`, iar ultimul care iese îl eliberează. Pentru că se întrec pentru semafoare diferite, căutătorii și inseratorii pot fi în secțiunea lor critică în același timp. Dar `insertMutex` garantează că un singur inserator e în cameră la un moment dat.

```text numbers title="Search-Insert-Delete solution (deleter)"
noSearcher.wait()
noInserter.wait()
# critical section
noInserter.signal()
noSearcher.signal()
```

Pentru că ștergătorul ține atât `noSearcher`, cât și `noInserter`, are garantat accesul exclusiv. Bineînțeles, de fiecare dată când vedem un thread care ține mai mult de un semafor, trebuie să verificăm dacă nu apar deadlock-uri. Încercând câteva scenarii, ar trebui să te poți convinge că soluția aceasta nu are deadlock.

Pe de altă parte, ca multe probleme de excludere pe categorii, și aceasta e predispusă la înfometare. Așa cum am văzut în problema cititori-scriitori, uneori putem atenua problema dând prioritate unei categorii de thread-uri după criterii specifice aplicației. Dar în general e greu să scrii o soluție eficientă (una care permite gradul maxim de concurență) care să evite înfometarea.
