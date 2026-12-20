# 26 Problema fumătorilor de țigări {#26-cigarette-smokers-problem}

Problema fumătorilor de țigări a fost prezentată inițial de Suhas Patil ([Patil 1971](references.md)), care a susținut că nu poate fi rezolvată cu semafoare. Afirmația vine cu câteva rezerve, dar oricum problema este interesantă și provocatoare.

Sunt implicate patru thread-uri: un agent și trei fumători. Fumătorii repetă la nesfârșit o buclă în care întâi așteaptă ingredientele, apoi fac țigări și le fumează. Ingredientele sunt tutunul, foița și chibriturile.

Presupunem că agentul are o rezervă infinită din toate cele trei ingrediente, iar fiecare fumător are o rezervă infinită dintr-unul dintre ingrediente; adică un fumător are chibrituri, altul are foiță, iar al treilea are tutun.

Agentul alege în mod repetat, la întâmplare, două ingrediente diferite și le pune la dispoziția fumătorilor. În funcție de ingredientele alese, fumătorul care are ingredientul complementar ar trebui să ia ambele resurse și să meargă mai departe.

De exemplu, dacă agentul pune pe masă tutun și foiță, fumătorul cu chibriturile ar trebui să ia ambele ingrediente, să facă o țigară și apoi să-l semnalizeze pe agent.

Ca să explicăm premisa, agentul reprezintă un sistem de operare care alocă resurse, iar fumătorii reprezintă aplicații care au nevoie de resurse. Problema este să ne asigurăm că, dacă sunt disponibile resurse care ar permite uneia sau mai multor aplicații să meargă mai departe, acele aplicații sunt trezite. Invers, vrem să evităm să trezim o aplicație dacă ea nu poate merge mai departe.

Pornind de la această premisă, există trei versiuni ale problemei care apar des în manuale:

**Versiunea imposibilă:**

Versiunea lui Patil impune restricții asupra soluției. În primul rând, nu ai voie să modifici codul agentului. Dacă agentul reprezintă un sistem de operare, are sens să presupunem că nu vrei să-l modifici de fiecare dată când apare o aplicație nouă. A doua restricție este că nu poți folosi instrucțiuni condiționale sau un tablou de semafoare. Cu aceste constrângeri problema nu poate fi rezolvată, dar, cum observă Parnas, a doua restricție este destul de artificială ([Parnas 1975](references.md)). Cu constrângeri ca acestea, multe probleme devin nerezolvabile.

**Versiunea interesantă:**

Această versiune păstrează prima restricție (nu poți schimba codul agentului), dar renunță la celelalte.

**Versiunea banală:**

În unele manuale, enunțul problemei spune că agentul ar trebui să-l semnalizeze pe fumătorul care trebuie să urmeze, în funcție de ingredientele disponibile. Această versiune a problemei nu e interesantă, pentru că face ca întreaga premisă, ingredientele și țigările, să nu mai conteze. De asemenea, practic vorbind, probabil nu e o idee bună să-i cerem agentului să știe de celelalte thread-uri și de ce așteaptă ele. În sfârșit, această versiune a problemei este pur și simplu prea ușoară.

Firește, ne vom concentra pe versiunea interesantă. Ca să completăm enunțul problemei, trebuie să precizăm codul agentului. Agentul folosește următoarele semafoare:

```text numbers title="Agent semaphores"
agentSem = Semaphore(1)
tobacco = Semaphore(0)
paper = Semaphore(0)
match = Semaphore(0)
```

Agentul este de fapt format din trei thread-uri concurente, Agentul A, Agentul B și Agentul C. Fiecare așteaptă la `agentSem`; de fiecare dată când `agentSem` este semnalizat, unul dintre agenți se trezește și oferă ingrediente semnalizând două semafoare.

```text numbers title="Agent A code"
agentSem.wait()
tobacco.signal()
paper.signal()
```

```text numbers title="Agent B code"
agentSem.wait()
paper.signal()
match.signal()
```

```text numbers title="Agent C code"
agentSem.wait()
tobacco.signal()
match.signal()
```

Problema este grea pentru că soluția firească nu funcționează. Ești tentat să scrii ceva de genul:

```text numbers title="Smoker with matches"
tobacco.wait()
paper.wait()
agentSem.signal()
```

```text numbers title="Smoker with tobacco"
paper.wait()
match.wait()
agentSem.signal()
```

```text numbers title="Smoker with paper"
tobacco.wait()
match.wait()
agentSem.signal()
```

Ce nu e în regulă cu această soluție?

## 26.1 Deadlock \#6 {#261-deadlock-6}

Problema soluției anterioare este posibilitatea unui deadlock. Imaginează-ți că agentul pune pe masă tutun și foiță. Pentru că fumătorul cu chibrituri așteaptă la `tobacco`, s-ar putea să fie deblocat. Dar fumătorul cu tutun așteaptă la `paper`, așa că este posibil (chiar probabil) să fie și el deblocat. Apoi primul thread se va bloca la `paper`, iar al doilea se va bloca la `match`. Deadlock!

## 26.2 Indiciu pentru problema fumătorilor {#262-smokers-problem-hint}

Soluția propusă de Parnas folosește trei thread-uri ajutătoare numite „intermediari” (pushers), care răspund la semnalele agentului, țin evidența ingredientelor disponibile și semnalizează fumătorul potrivit.

Variabilele și semafoarele suplimentare sunt

```text numbers title="Smokers problem hint"
isTobacco = isPaper = isMatch = False
tobaccoSem = Semaphore(0)
paperSem = Semaphore(0)
matchSem = Semaphore(0)
```

Variabilele booleene arată dacă un ingredient este sau nu pe masă. Intermediarii folosesc `tobaccoSem` ca să-l semnalizeze pe fumătorul cu tutun, iar celelalte semafoare la fel.

## 26.3 Soluția pentru problema fumătorilor {#263-smoker-problem-solution}

Iată codul pentru unul dintre intermediari:

```text numbers title="Pusher A"
tobacco.wait()
mutex.wait()
    if isPaper:
        isPaper = False
        matchSem.signal()
    elif isMatch:
        isMatch = False
        paperSem.signal()
    else: 
        isTobacco = True
mutex.signal()
```

Acest intermediar se trezește de fiecare dată când e tutun pe masă. Dacă găsește `isPaper` adevărat, știe că Intermediarul B a rulat deja, așa că îl poate semnaliza pe fumătorul cu chibrituri. La fel, dacă găsește un chibrit pe masă, îl poate semnaliza pe fumătorul cu foiță.

Dar dacă Intermediarul A rulează primul, va găsi atât `isPaper`, cât și `isMatch` false. Nu poate semnaliza niciunul dintre fumători, așa că setează `isTobacco`.

Ceilalți intermediari sunt asemănători. Pentru că intermediarii fac toată munca adevărată, codul fumătorului este banal:

```text numbers title="Smoker with tobacco"
tobaccoSem.wait()
makeCigarette()
agentSem.signal()
smoke()
```

Parnas prezintă o soluție asemănătoare care strânge variabilele booleene, bit cu bit, într-un număr întreg, apoi folosește întregul ca index într-un tablou de semafoare. Așa poate evita instrucțiunile condiționale (una dintre constrângerile artificiale). Codul rezultat este puțin mai concis, dar ce face nu e la fel de evident.
