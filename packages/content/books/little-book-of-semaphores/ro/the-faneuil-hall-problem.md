# 46 Problema Faneuil Hall {#46-the-faneuil-hall-problem}

Această problemă a fost scrisă de Grant Hutchins, care s-a inspirat de la o prietenă care a depus Jurământul de cetățenie la Faneuil Hall, în Boston.

„Există trei feluri de thread-uri: imigranți, spectatori și un judecător. Imigranții trebuie să stea la coadă, să se înregistreze și apoi să se așeze. La un moment dat, judecătorul intră în clădire. Cât timp judecătorul este în clădire, nimeni nu poate intra, iar imigranții nu pot pleca. Spectatorii pot pleca. Odată ce toți imigranții s-au înregistrat, judecătorul poate confirma naturalizarea. După confirmare, imigranții își ridică certificatele de cetățenie americană. Judecătorul pleacă la un moment dat după confirmare. Spectatorii pot intra acum din nou, ca înainte. După ce își primesc certificatele, imigranții pot pleca.”

Ca să facem aceste cerințe mai precise, să dăm thread-urilor niște funcții de executat și să punem constrângeri asupra acestor funcții.

- Imigranții trebuie să apeleze `enter`, `checkIn`, `sitDown`, `swear`, `getCertificate` și `leave`.

- Judecătorul apelează `enter`, `confirm` și `leave`.

- Spectatorii apelează `enter`, `spectate` și `leave`.

- Cât timp judecătorul este în clădire, nimeni nu poate face `enter`, iar imigranții nu pot face `leave`.

- Judecătorul nu poate face `confirm` până când toți imigranții care au apelat `enter` n-au apelat și `checkIn`.

- Imigranții nu pot face `getCertificate` până când judecătorul n-a executat `confirm`.

## 46.1 Indiciu pentru problema Faneuil Hall {#461-faneuil-hall-problem-hint}

```text numbers title="Faneuil Hall problem hint"
noJudge = Semaphore(1)
entered = 0
checked = 0
mutex = Semaphore(1)
confirmed = Semaphore(0)
```

`noJudge` servește drept turnichet pentru imigranții și spectatorii care intră; el protejează și `entered`, care numără imigranții din sală. `checked` numără imigranții care s-au înregistrat; este protejat de `mutex`.

`confirmed` semnalizează că judecătorul a executat `confirm`.

## 46.2 Soluția pentru problema Faneuil Hall {#462-faneuil-hall-problem-solution}

Iată codul imigranților:

```text numbers title="Faneuil Hall problem solution (immigrant)"
noJudge.wait()
enter()
entered++
noJudge.signal()

mutex.wait()
checkIn()
checked++

if judge == 1 and entered == checked:
    allSignedIn.signal()              # and pass the mutex
else:
    mutex.signal()

sitDown()
confirmed.wait()

swear()
getCertificate()

noJudge.wait()
leave()
noJudge.signal()
```

Imigranții trec printr-un turnichet când intră; cât timp judecătorul este în sală, turnichetul e blocat.

După ce intră, imigranții trebuie să obțină `mutex` ca să se înregistreze și să actualizeze `checked`. Dacă așteaptă un judecător, ultimul imigrant care se înregistrează semnalizează `allSignedIn` și îi predă mutex-ul judecătorului.

Iată codul judecătorului:

```text numbers title="Faneuil Hall problem solution (judge)"
noJudge.wait()
mutex.wait()

enter()
judge = 1

if entered > checked:
    mutex.signal()
    allSignedIn.wait()               # and get the mutex back.

confirm()
confirmed.signal(checked)
entered = checked = 0

leave()
judge = 0

mutex.signal()
noJudge.signal()
```

Judecătorul ține `noJudge` ca să-i oprească pe imigranți și pe spectatori să intre, și `mutex` ca să poată accesa `entered` și `checked`.

Dacă judecătorul sosește într-un moment în care toți cei care au intrat s-au și înregistrat, poate continua imediat. Altfel, trebuie să cedeze mutex-ul și să aștepte. Când ultimul imigrant se înregistrează și semnalizează `allSignedIn`, se înțelege că judecătorul va primi înapoi mutex-ul.

După ce apelează `confirm`, judecătorul semnalizează `confirmed` câte o dată pentru fiecare imigrant care s-a înregistrat, apoi resetează contoarele (un exemplu de „O fac eu pentru tine”). Apoi judecătorul pleacă și eliberează `mutex` și `noJudge`.

După ce judecătorul semnalizează `confirmed`, imigranții apelează `swear` și `getCertificate` în mod concurent, apoi așteaptă să se deschidă turnichetul `noJudge` înainte să plece.

Codul spectatorilor e simplu; singura constrângere pe care trebuie s-o respecte este turnichetul `noJudge`.

```text numbers title="Faneuil Hall problem solution (spectator)"
noJudge.wait()
enter()
noJudge.signal()

spectate()

leave()
```

Observație: în această soluție, imigranții pot rămâne blocați, după ce își primesc certificatul, de un alt judecător care vine să le ia jurământul imigranților din grupul următor. Dacă se întâmplă asta, s-ar putea să trebuiască să aștepte până se termină încă o ceremonie de depunere a jurământului.

Provocare: modifică această soluție ca să trateze constrângerea suplimentară că, după ce pleacă judecătorul, toți imigranții care au depus jurământul trebuie să plece înainte ca judecătorul să poată intra din nou.

## 46.3 Indiciu pentru problema Faneuil Hall extinsă {#463-extended-faneuil-hall-problem-hint}

Soluția mea folosește următoarele variabile suplimentare:

```text numbers title="Faneuil Hall problem hint"
exit = Semaphore(0)
allGone = Semaphore(0)
```

Cum problema extinsă implică un rendezvous în plus, o putem rezolva cu două semafoare.

Încă un indiciu: mi s-a părut util să folosesc din nou pattern-ul „Predă ștafeta”.

## 46.4 Soluția pentru problema Faneuil Hall extinsă {#464-extended-faneuil-hall-problem-solution}

Jumătatea de sus a acestei soluții este la fel ca înainte. Diferența începe la Linia 21. Aici imigranții așteaptă ca judecătorul să plece.

```text numbers title="Faneuil Hall problem solution (immigrant)"
noJudge.wait()
enter()
entered++
noJudge.signal()

mutex.wait()
checkIn()
checked++

if judge = 1 and entered == checked:
    allSignedIn.signal()              # and pass the mutex
else:
    mutex.signal()

sitDown()
confirmed.wait()

swear()
getCertificate()

exit.wait()                          # and get the mutex
leave()
checked--
if checked == 0:
    allGone.signal()                 # and pass the mutex
else:
    exit.signal()                    # and pass the mutex
```

Pentru judecător, diferența începe la Linia 18. Când judecătorul e gata să plece, nu poate elibera `noJudge`, pentru că asta ar permite să intre mai mulți imigranți și, posibil, alt judecător. În schimb, semnalizează `exit`, ceea ce îi permite unui imigrant să plece, și predă `mutex`.

Imigrantul care primește semnalul decrementează `checked` și apoi predă ștafeta următorului imigrant. Ultimul imigrant care pleacă semnalizează `allGone` și îi dă înapoi mutex-ul judecătorului. Această returnare nu este strict necesară, dar are avantajul frumos că judecătorul eliberează și `mutex`, și `noJudge`, ca să încheie curat faza.

```text numbers title="Faneuil Hall problem solution (judge)"
noJudge.wait()
mutex.wait()

enter()
judge = 1

if entered > checked:
    mutex.signal()
    allSignedIn.wait()               # and get the mutex back.

confirm()
confirmed.signal(checked)
entered = 0

leave()
judge = 0

exit.signal()                       # and pass the mutex
allGone.wait()                      # and get it back
mutex.signal()
noJudge.signal()
```

Codul spectatorilor pentru problema extinsă rămâne neschimbat.
