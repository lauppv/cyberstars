# 47 Problema cantinei {#47-dining-hall-problem}

Această problemă a fost scrisă de Jon Pollack la cursul meu de Sincronizare de la Olin College.

Studenții din cantină apelează `dine` și apoi `leave`. După ce a apelat `dine` și înainte să apeleze `leave`, un student este considerat „gata de plecare”.

Constrângerea de sincronizare care se aplică studenților este că, pentru a păstra iluzia de rafinament social, un student nu poate sta niciodată singur la o masă. Un student este considerat că stă singur dacă toți ceilalți care au apelat `dine` apelează `leave` înainte ca el să termine `dine`.

Provocare: scrie cod care impune această constrângere.

## 47.1 Indiciu pentru Problema cantinei {#471-dining-hall-problem-hint}

```text numbers title="Dining Hall problem hint"
eating = 0
readyToLeave = 0
mutex = Semaphore(1)
okToLeave = Semaphore(0)
```

`eating` și `readyToLeave` sunt contoare protejate de `mutex`, deci acesta este obișnuitul pattern al tabelei de marcaj.

Dacă un student e gata de plecare, dar alt student ar rămâne singur la masă, el așteaptă la `okToLeave` până când alt student schimbă situația și semnalizează.

## 47.2 Soluția pentru Problema cantinei {#472-dining-hall-problem-solution}

Dacă analizezi constrângerile, îți vei da seama că există o singură situație în care un student trebuie să aștepte: dacă un student mănâncă și un student vrea să plece. Dar există două feluri de a ieși din această situație: poate sosi alt student să mănânce, sau studentul care mănâncă poate termina.

În ambele cazuri, studentul care semnalizează studentul care așteaptă actualizează contoarele, deci studentul care așteaptă nu trebuie să obțină din nou mutex-ul. Acesta este încă un exemplu al pattern-ului „O fac eu pentru tine”.

```text numbers title="Dining Hall problem solution"
getFood()

mutex.wait()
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

Când un student se înregistrează, dacă vede un student care mănâncă și unul care așteaptă să plece, îl scapă din încurcătură pe cel care așteaptă și decrementează `readyToLeave` în locul lui.

După ce a mâncat, studentul verifică trei cazuri:

- Dacă a mai rămas un singur student care mănâncă, studentul care pleacă trebuie să cedeze mutex-ul și să aștepte.

- Dacă studentul care pleacă vede că îl așteaptă cineva, îl semnalizează pe acela și actualizează contorul pentru amândoi.

- Altfel, doar decrementează `readyToLeave` și pleacă.
