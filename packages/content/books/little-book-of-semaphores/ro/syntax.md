# 10 Sintaxă {#10-syntax}

În majoritatea mediilor de programare, o implementare a semafoarelor este disponibilă ca parte a limbajului de programare sau a sistemului de operare. Implementările diferite oferă uneori posibilități ușor diferite și de obicei cer o sintaxă diferită.

În această carte voi folosi un pseudolimbaj simplu ca să arăt cum funcționează semafoarele. Sintaxa pentru a crea un semafor nou și a-l inițializa este

```text numbers title="Semaphore initialization syntax"
fred = Semaphore(1)
```

Funcția `Semaphore` este un constructor; ea creează și returnează un Semaphore nou. Valoarea inițială a semaforului este dată ca parametru constructorului.

Operațiile semaforului au nume diferite în medii diferite. Cele mai obișnuite variante sunt

```text numbers title="Semaphore operations"
fred.increment()
fred.decrement()    
```

și

```text numbers title="Semaphore operations"
fred.signal()
fred.wait() 
```

și

```text numbers title="Semaphore operations"
fred.V()
fred.P()    
```

Poate surprinde că există atâtea nume, dar există un motiv. `increment` și `decrement` descriu ce *fac* operațiile. `signal` și `wait` descriu la ce *sunt folosite* de obicei. Iar `V` și `P` au fost numele originale propuse de Dijkstra, care și-a dat seama, înțelept, că un nume fără sens e mai bun decât un nume înșelător[^1].

Consider celelalte perechi înșelătoare pentru că `increment` și `decrement` nu pomenesc posibilitatea de a bloca și de a trezi, iar semafoarele sunt adesea folosite în moduri care nu au nicio legătură cu `signal` și `wait`.

Dacă ții neapărat la nume cu sens, aș sugera acestea:

```text numbers title="Semaphore operations"
fred.increment_and_wake_a_waiting_process_if_any()
fred.decrement_and_block_if_the_result_is_negative()    
```

Nu cred că lumea va adopta prea curând vreunul dintre aceste nume. Până atunci, aleg (mai mult sau mai puțin arbitrar) să folosesc `signal` și `wait`.

[^1]: Dacă vorbești olandeză, `V` și `P` nu sunt complet fără sens.
