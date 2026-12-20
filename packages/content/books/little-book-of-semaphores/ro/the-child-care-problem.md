# 43 Problema creșei {#43-the-child-care-problem}

Max Hailperin a scris această problemă pentru manualul lui *Operating Systems and Middleware* ([Hailperin 2006](references.md)). La o creșă, regulamentele statului cer să fie mereu prezent un adult pentru fiecare trei copii.

Provocare: Scrie cod pentru thread-urile copii și thread-urile adulți care impune această constrângere într-o secțiune critică.

## 43.1 Indiciu pentru creșă {#431-child-care-hint}

Hailperin sugerează că poți rezolva *aproape* complet această problemă cu un singur semafor.

```text numbers title="Child care hint"
multiplex = Semaphore(0)
```

`multiplex` numără jetoanele disponibile, unde fiecare jeton permite unui thread copil să intre. Când intră, adulții semnalizează `multiplex` de trei ori; când pleacă, fac `wait` de trei ori. Dar soluția aceasta are o problemă.

Provocare: care este problema?

## 43.2 Non-soluție pentru creșă {#432-child-care-non-solution}

Iată cum arată codul adulților în non-soluția lui Hailperin:

```text numbers title="Child care non-solution (adult)"
multiplex.signal(3)

# critical section

multiplex.wait()
multiplex.wait()
multiplex.wait()
```

Problema este un posibil deadlock. Imaginează-ți că în creșă sunt trei copii și doi adulți. Valoarea lui `multiplex` este 3, deci oricare dintre adulți ar trebui să poată pleca. Dar dacă ambii adulți încep să plece în același timp, s-ar putea să-și împartă jetoanele disponibile și să se blocheze amândoi.

Provocare: rezolvă problema cu o schimbare minimă.

## 43.3 Soluția pentru creșă {#433-child-care-solution}

Un mutex adăugat rezolvă problema:

```text numbers title="Child care solution (adult)"
multiplex.signal(3)

# critical section

mutex.wait()
    multiplex.wait()
    multiplex.wait()
    multiplex.wait()
mutex.signal()
```

Acum cele trei operații `wait` sunt atomice. Dacă sunt disponibile trei jetoane, thread-ul care obține mutex-ul va lua toate cele trei jetoane și va ieși. Dacă sunt disponibile mai puține jetoane, primul thread se va bloca în mutex, iar thread-urile care vin după el vor sta la coadă la mutex.

## 43.4 Problema extinsă a creșei {#434-extended-child-care-problem}

O particularitate a acestei soluții este că un thread adult care așteaptă să plece poate împiedica thread-urile copii să intre.

Imaginează-ți că sunt 4 copii și doi adulți, deci valoarea multiplex-ului este 2. Dacă unul dintre adulți încearcă să plece, va lua două jetoane și apoi se va bloca așteptându-l pe al treilea. Dacă sosește un thread copil, el va aștepta, deși ar avea voie să intre. Din punctul de vedere al adultului care încearcă să plece, asta poate fi în regulă, dar dacă vrei să folosești creșa la capacitate maximă, nu e.

Provocare: scrie o soluție la această problemă care evită așteptarea inutilă.

Indiciu: gândește-te la dansatorii din Secțiunea [19](queue.md).

## 43.5 Indiciu pentru problema extinsă a creșei {#435-extended-child-care-hint}

Iată variabilele pe care le-am folosit în soluția mea:

```text numbers title="Extended child care hint"
children = adults = waiting = leaving = 0
mutex = Semaphore(1)
childQueue = Semaphore(0)
adultQueue = Semaphore(0)
```

`children`, `adults`, `waiting` și `leaving` țin evidența numărului de copii, de adulți, de copii care așteaptă să intre și de adulți care așteaptă să plece; sunt protejate de `mutex`.

Copiii așteaptă la `childQueue` ca să intre, dacă e nevoie. Adulții așteaptă la `adultQueue` ca să plece.

## 43.6 Soluția pentru problema extinsă a creșei {#436-extended-child-care-solution}

Soluția aceasta este mai complicată decât soluția elegantă a lui Hailperin, dar e în mare parte o combinație de pattern-uri pe care le-am mai văzut: o tabelă de marcaj, două cozi și „O fac eu pentru tine”.

Iată codul copiilor:

```text numbers title="Extended child care solution (child)"
mutex.wait()
    if children < 3 * adults:
        children++
        mutex.signal()
    else:
        waiting++
        mutex.signal()
        childQueue.wait()

# critical section

mutex.wait()
    children--
    if leaving and children <= 3 * (adults-1):
        leaving--
        adults--
        adultQueue.signal() 
mutex.signal()
```

Când intră, copiii verifică dacă sunt destui adulți și fie (1) incrementează `children` și intră, fie (2) incrementează `waiting` și se blochează. Când ies, verifică dacă există un thread adult care așteaptă să plece și îl semnalizează dacă se poate.

Iată codul adulților:

```text numbers title="Extended child care solution (adult)"
mutex.wait()
    adults++
    if waiting:
        n = min(3, waiting)
        childQueue.signal(n)
        waiting -= n
        children += n
mutex.signal()

# critical section

mutex.wait()
    if children <= 3 * (adults-1):
        adults--
        mutex.signal()
    else:
        leaving++
        mutex.signal()
        adultQueue.wait() 
```

Când intră, adulții semnalizează copiii care așteaptă, dacă există. Înainte să plece, verifică dacă rămân destui adulți. Dacă da, decrementează `adults` și ies. Altfel incrementează `leaving` și se blochează. Cât timp un thread adult așteaptă să plece, el contează ca unul dintre adulții din secțiunea critică, deci pot intra copii în plus.
