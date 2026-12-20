# 42 Problema barului de sushi {#42-the-sushi-bar-problem}

Problema aceasta a fost inspirată de o problemă propusă de Kenneth Reek ([Reek 2004](references.md)). Imaginează-ți un bar de sushi cu 5 locuri. Dacă sosești când e un loc liber, te poți așeza imediat. Dar dacă sosești când toate cele 5 locuri sunt ocupate, înseamnă că toți cei de acolo mănâncă împreună și va trebui să aștepți să plece tot grupul înainte să te așezi.

Provocare: scrie codul pentru clienții care intră și ies din barul de sushi, astfel încât să fie respectate aceste cerințe.

## 42.1 Indiciu pentru barul de sushi {#421-sushi-bar-hint}

Iată variabilele pe care le-am folosit:

```text numbers title="Sushi bar hint"
eating = waiting = 0
mutex = Semaphore(1)
block = Semaphore(0)
must_wait = False
```

`eating` și `waiting` țin socoteala numărului de thread-uri care stau la bar și, respectiv, care așteaptă. `mutex` protejează ambele contoare. `must_wait` arată că barul este (sau a fost) plin, așa că clienții care sosesc trebuie să se blocheze la `block`.

## 42.2 Barul de sushi: o non-soluție {#422-sushi-bar-non-solution}

Iată o soluție greșită pe care Reek o folosește ca să ilustreze una dintre dificultățile acestei probleme.

```text numbers title="Sushi bar non-solution"
mutex.wait()
if must_wait:
    waiting += 1
    mutex.signal()
    block.wait()

    mutex.wait()      # reacquire mutex
    waiting -= 1

eating += 1
must_wait = (eating == 5)
mutex.signal()

# eat sushi

mutex.wait()
eating -= 1
if eating == 0:
    n = min(5, waiting)
    block.signal(n)
    must_wait = False
mutex.signal()
```

Provocare: ce nu e în regulă cu această soluție?

## 42.3 Barul de sushi: de ce nu e o soluție {#423-sushi-bar-non-solution}

Problema este la linia 7. Dacă un client sosește când barul e plin, trebuie să renunțe la mutex cât timp așteaptă, ca alți clienți să poată pleca. Când pleacă ultima clientă, ea semnalizează `block`, ceea ce trezește cel puțin o parte dintre clienții care așteaptă, și resetează `must_wait`.

Dar când clienții se trezesc, trebuie să ia înapoi mutex-ul, iar asta înseamnă că trebuie să se întreacă cu thread-urile noi care sosesc. Dacă sosesc thread-uri noi și iau primele mutex-ul, ar putea ocupa toate locurile înaintea thread-urilor care așteptau. Nu e doar o chestiune de nedreptate; e posibil ca mai mult de 5 thread-uri să fie în secțiunea critică în același timp, ceea ce încalcă constrângerile de sincronizare.

Reek dă două soluții pentru această problemă, care apar în următoarele două secțiuni.

Provocare: vezi dacă poți găsi două soluții corecte diferite!

Indiciu: niciuna dintre soluții nu folosește variabile în plus.

## 42.4 Soluția \#1 pentru barul de sushi {#424-sushi-bar-solution-1}

Singurul motiv pentru care un client care așteaptă trebuie să ia din nou mutex-ul este ca să actualizeze starea lui `eating` și `waiting`, așa că un mod de a rezolva problema este ca actualizarea s-o facă clientul care pleacă, care are deja mutex-ul.

```text numbers title="Sushi bar solution #1"
mutex.wait()
if must_wait:
    waiting += 1
    mutex.signal()
    block.wait()
else:
    eating += 1
    must_wait = (eating == 5)
    mutex.signal()

# eat sushi

mutex.wait()
eating -= 1
if eating == 0:
    n = min(5, waiting)
    waiting -= n
    eating += n
    must_wait = (eating == 5)
    block.signal(n)
mutex.signal()
```

Când ultimul client care pleacă eliberează mutex-ul, `eating` a fost deja actualizat, așa că noii clienți care sosesc văd starea corectă și se blochează dacă e nevoie. Reek numește acest pattern „O fac eu pentru tine” (I’ll do it for you), pentru că thread-ul care pleacă face o treabă care, logic, pare să țină de thread-urile care așteaptă.

Un dezavantaj al acestei abordări este că e ceva mai greu de confirmat că starea este actualizată corect.

## 42.5 Soluția \#2 pentru barul de sushi {#425-sushi-bar-solution-2}

Soluția alternativă a lui Reek se bazează pe ideea, contraintuitivă, că putem transfera un mutex de la un thread la altul! Cu alte cuvinte, un thread poate lua un lock, iar alt thread îl poate elibera. Atât timp cât ambele thread-uri înțeleg că lock-ul a fost transferat, nu e nimic greșit în asta.

```text numbers title="Sushi bar solution #2"
mutex.wait()
if must_wait:
    waiting += 1
    mutex.signal()
    block.wait()     # when we resume, we have the mutex
    waiting -= 1

eating += 1
must_wait = (eating == 5)
if waiting and not must_wait:
    block.signal()            # and pass the mutex
else:
    mutex.signal()

# eat sushi

mutex.wait()
eating -= 1
if eating == 0: must_wait = False

if waiting and not must_wait:
    block.signal()            # and pass the mutex
else:
    mutex.signal()
```

Dacă la bar sunt mai puțin de 5 clienți și nu așteaptă nimeni, un client care intră doar incrementează `eating` și eliberează mutex-ul. Al cincilea client setează `must_wait`.

Dacă `must_wait` este setat, clienții care intră se blochează până când ultimul client de la bar resetează `must_wait` și semnalizează `block`. Se înțelege că thread-ul care semnalizează renunță la mutex, iar thread-ul care aștepta îl primește. Ține minte însă că acesta e un invariant înțeles de programator și documentat în comentarii, dar nu impus de semantica semafoarelor. E treaba noastră să-l respectăm.

Când thread-ul care aștepta își reia execuția, înțelegem că are mutex-ul. Dacă mai așteaptă alte thread-uri, el semnalizează `block`, ceea ce, din nou, predă mutex-ul unui thread care așteaptă. Procesul continuă, fiecare thread predând mutex-ul următorului, până nu mai sunt scaune libere sau nu mai sunt thread-uri care așteaptă. În ambele cazuri, ultimul thread eliberează mutex-ul și se duce să se așeze.

Reek numește acest pattern „Predă ștafeta” (Pass the baton), pentru că mutex-ul este predat de la un thread la următorul ca o ștafetă într-o cursă de ștafetă. Un lucru bun la această soluție este că e ușor de confirmat că actualizările lui `eating` și `waiting` sunt consecvente. Un dezavantaj este că e mai greu de confirmat că mutex-ul este folosit corect.
