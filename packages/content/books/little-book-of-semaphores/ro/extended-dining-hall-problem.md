# 48 Problema extinsă a cantinei {#48-extended-dining-hall-problem}

Problema cantinei devine ceva mai dificilă dacă adăugăm încă un pas. Când vin la masă, studenții apelează `getFood`, `dine` și apoi `leave`. După ce a apelat `getFood` și înainte să apeleze `dine`, un student este considerat „gata de mâncat”. La fel, după ce a apelat `dine`, un student este considerat „gata de plecare”.

Se aplică aceeași constrângere de sincronizare: un student nu poate sta niciodată singur la o masă. Un student este considerat că stă singur dacă fie

- apelează `dine` când nu mai e nimeni altcineva la masă și nimeni gata de mâncat, fie

- toți ceilalți care au apelat `dine` apelează `leave` înainte ca el să termine `dine`.

Provocare: scrie cod care impune aceste constrângeri.

## 48.1 Indiciu pentru Problema extinsă a cantinei {#481-extended-dining-hall-problem-hint}

Iată variabilele pe care le-am folosit în soluția mea:

```text numbers title="Extended Dining Hall problem hint"
readyToEat = 0
eating = 0
readyToLeave = 0
mutex = Semaphore(1)
okToSit = Semaphore(0)
okToLeave = Semaphore(0)
```

`readyToEat`, `eating` și `readyToLeave` sunt contoare, toate protejate de `mutex`.

Dacă un student se află într-o situație în care nu poate continua, așteaptă la `okToSit` sau la `okToLeave` până când alt student schimbă situația și semnalizează.

Am mai folosit o variabilă proprie fiecărui thread, numită `hasMutex`, ca să țin evidența dacă un thread deține sau nu mutex-ul.

## 48.2 Soluția pentru Problema extinsă a cantinei {#482-extended-dining-hall-problem-solution}

Din nou, dacă analizăm constrângerile, ne dăm seama că există o singură situație în care un student gata de mâncat trebuie să aștepte: dacă nu mănâncă nimeni și nimeni altcineva nu e gata de mâncat. Iar singura ieșire este să sosească altcineva gata de mâncat.

```text numbers title="Extended Dining Hall problem solution"
getFood()

mutex.wait()
readyToEat++
if eating == 0 and readyToEat == 1:
    mutex.signal()
    okToSit.wait()
elif eating == 0 and readyToEat == 2:
    okToSit.signal()
    readyToEat -= 2
    eating += 2
    mutex.signal()
else:
    readyToEat--
    eating++
    if eating == 2 and readyToLeave == 1:
        okToLeave.signal()
        readyToLeave--
    mutex.signal()

dine()

mutex.wait()
eating--
readyToLeave++
if eating == 1 and readyToLeave == 1:
    mutex.signal()
    okToLeave.wait()
elif eating == 0 and readyToLeave == 2:
    okToLeave.signal()
    readyToLeave -= 2
    mutex.signal()
else:
    readyToLeave--
    mutex.signal()

leave()
```

Ca în soluția anterioară, am folosit pattern-ul „O fac eu pentru tine”, ca un student care așteaptă să nu trebuiască să obțină din nou mutex-ul.

Principala diferență dintre această soluție și cea anterioară este că primul student care ajunge la o masă goală trebuie să aștepte, iar al doilea student le permite amândurora să continue. În ambele cazuri, nu trebuie să verificăm dacă sunt studenți care așteaptă să plece, pentru că nimeni nu poate pleca de la o masă goală!
