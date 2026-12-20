# 32 Problema lui Moș Crăciun {#32-the-santa-claus-problem}

Această problemă vine din *Operating Systems* (Sisteme de operare) a lui William Stallings ([Stallings 2000](references.md)), dar el o atribuie lui John Trono de la St. Michael’s College din Vermont.

> Moș Crăciun doarme în atelierul lui de la Polul Nord și poate fi trezit doar fie (1) de toți cei nouă reni, întorși din vacanța din Pacificul de Sud, fie (2) de unii dintre spiriduși, care au dificultăți cu făcutul jucăriilor; ca Moș Crăciun să poată dormi puțin, spiridușii îl pot trezi doar când trei dintre ei au probleme. Cât timp trei spiriduși își rezolvă problemele, orice alți spiriduși care vor să-l viziteze pe Moș Crăciun trebuie să aștepte ca aceștia să se întoarcă. Dacă Moș Crăciun se trezește și găsește trei spiriduși așteptând la ușa atelierului, iar pe deasupra s-a întors și ultimul ren de la tropice, Moș Crăciun a hotărât că spiridușii pot aștepta până după Crăciun, pentru că e mai important să-și pregătească sania. (Se presupune că renii nu vor să plece de la tropice, așa că rămân acolo până în ultimul moment posibil.) Ultimul ren care sosește trebuie să-l cheme pe Moș Crăciun, în timp ce ceilalți așteaptă într-o colibă încălzită înainte să fie înhămați la sanie.

Iată câteva specificații în plus:

- După ce sosește al nouălea ren, Moș Crăciun trebuie să apeleze `prepareSleigh`, iar apoi toți cei nouă reni trebuie să apeleze `getHitched`.

- După ce sosește al treilea spiriduș, Moș Crăciun trebuie să apeleze `helpElves`. Simultan, toți cei trei spiriduși trebuie să apeleze `getHelp`.

- Toți cei trei spiriduși trebuie să apeleze `getHelp` înainte să intre alți spiriduși (să incrementeze contorul de spiriduși).

Moș Crăciun trebuie să ruleze într-o buclă, ca să poată ajuta multe grupuri de spiriduși. Putem presupune că sunt exact 9 reni, dar pot exista oricâți spiriduși.

## 32.1 Indiciu pentru problema lui Moș Crăciun {#321-santa-problem-hint}

```text numbers title="Santa problem hint"
elves = 0
reindeer = 0
santaSem = Semaphore(0)
reindeerSem = Semaphore(0)
elfTex = Semaphore(1)
mutex = Semaphore(1)
```

`elves` și `reindeer` sunt contoare, ambele protejate de `mutex`. Spiridușii și renii iau `mutex` ca să modifice contoarele; Moș Crăciun îl ia ca să le verifice.

Moș Crăciun așteaptă la `santaSem` până când îl semnalizează fie un spiriduș, fie un ren.

Renii așteaptă la `reindeerSem` până când Moș Crăciun îi semnalizează să intre în țarc și să fie înhămați.

Spiridușii folosesc `elfTex` ca să-i împiedice pe alți spiriduși să intre cât timp trei spiriduși primesc ajutor.

## 32.2 Soluția pentru problema lui Moș Crăciun {#322-santa-problem-solution}

Codul lui Moș Crăciun e destul de simplu. Ține minte că rulează într-o buclă.

```text numbers title="Santa problem solution (Santa)"
santaSem.wait()
mutex.wait()
    if reindeer >= 9:
        prepareSleigh()
    reindeerSem.signal(9)
        reindeer -= 9
    else if elves == 3:
        helpElves()
mutex.signal()
```

Când se trezește, Moș Crăciun verifică care dintre cele două condiții e adevărată și se ocupă fie de reni, fie de spiridușii care așteaptă. Dacă sunt nouă reni care așteaptă, Moș Crăciun apelează `prepareSleigh`, apoi semnalizează `reindeerSem` de nouă ori, permițându-le renilor să apeleze `getHitched`. Dacă sunt spiriduși care așteaptă, Moș Crăciun doar apelează `helpElves`. Spiridușii nu trebuie să-l aștepte pe Moș Crăciun; odată ce semnalizează `santaSem`, pot apela imediat `getHelp`.

Moș Crăciun nu trebuie să decrementeze contorul `elves`, pentru că spiridușii fac asta când pleacă.

Iată codul pentru reni:

```text numbers title="Santa problem solution (reindeer)"
mutex.wait()
    reindeer += 1
    if reindeer == 9:
        santaSem.signal()
mutex.signal()

reindeerSem.wait()
getHitched()
```

Al nouălea ren îl semnalizează pe Moș Crăciun și apoi li se alătură celorlalți reni care așteaptă la `reindeerSem`. Când Moș Crăciun semnalizează, toți renii execută `getHitched`.

Codul spiridușilor e asemănător, doar că atunci când sosește al treilea spiriduș, acesta trebuie să le blocheze intrarea celor care vin după, până când primii trei au executat `getHelp`.

```text numbers title="Santa problem solution (elves)"
elfTex.wait()
mutex.wait()
    elves += 1
    if elves == 3:
        santaSem.signal()
    else
        elfTex.signal()
mutex.signal()

getHelp()

mutex.wait()
    elves -= 1
    if elves == 0:
       elfTex.signal()
mutex.signal()
```

Primii doi spiriduși eliberează `elfTex` în același timp în care eliberează `mutex`, dar ultimul spiriduș ține `elfTex`, împiedicându-i pe alți spiriduși să intre până când toți cei trei spiriduși au apelat `getHelp`.

Ultimul spiriduș care pleacă eliberează `elfTex`, permițând următorului grup de spiriduși să intre.
