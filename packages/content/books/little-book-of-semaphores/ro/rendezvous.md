# 14 Rendezvous {#14-rendezvous}

Provocare: Generalizează pattern-ul semnalizării astfel încât să funcționeze în ambele sensuri. Thread-ul A trebuie să-l aștepte pe thread-ul B și invers. Cu alte cuvinte, dat fiind acest cod

```text numbers title="Thread A"
statement a1
statement a2
```

```text numbers title="Thread B"
statement b1
statement b2
```

vrem să garantăm că `a1` se întâmplă înainte de `b2` și `b1` se întâmplă înainte de `a2`. Când îți scrii soluția, ai grijă să precizezi numele și valorile inițiale ale semafoarelor (un mic indiciu aici).

Soluția ta nu ar trebui să impună prea multe constrângeri. De exemplu, nu ne interesează ordinea lui `a1` și `b1`. În soluția ta, oricare ordine ar trebui să fie posibilă.

Această problemă de sincronizare are un nume; este un rendezvous (o întâlnire). Ideea este că două thread-uri își dau întâlnire într-un punct al execuției și niciunul nu are voie să continue până nu au ajuns amândouă.

## 14.1 Indiciu pentru rendezvous {#141-rendezvous-hint}

Sunt șanse mari să fi găsit o soluție, dar dacă nu, iată un indiciu. Creează două semafoare, numite `aArrived` și `bArrived`, și inițializează-le pe amândouă cu zero.

Așa cum sugerează numele, `aArrived` arată dacă thread-ul A a ajuns la rendezvous, iar `bArrived` la fel pentru B.

## 14.2 Soluția pentru rendezvous {#142-rendezvous-solution}

Iată soluția mea, pornind de la indiciul de mai sus:

```text numbers title="Thread A"
statement a1
aArrived.signal()
bArrived.wait()
statement a2
```

```text numbers title="Thread B"
statement b1
bArrived.signal()
aArrived.wait()
statement b2
```

Lucrând la problema de mai sus, poate ai încercat ceva de genul:

```text numbers title="Thread A"
statement a1
bArrived.wait()
aArrived.signal()
statement a2
```

```text numbers title="Thread B"
statement b1
bArrived.signal()
aArrived.wait()
statement b2
```

Și această soluție funcționează, deși probabil e mai puțin eficientă, pentru că s-ar putea să treacă de la A la B o dată mai mult decât e nevoie.

Dacă A ajunge primul, îl așteaptă pe B. Când ajunge B, îl trezește pe A și poate trece imediat la `wait`-ul lui, caz în care se blochează, lăsându-l pe A să ajungă la `signal`-ul lui, după care ambele thread-uri pot continua.

Gândește-te la celelalte căi posibile prin acest cod și convinge-te că în toate cazurile niciun thread nu poate continua până nu au ajuns amândouă.

## 14.3 Deadlock \#1 {#143-deadlock-1}

Din nou, lucrând la problema de mai sus, poate ai încercat ceva de genul:

```text numbers title="Thread A"
statement a1
bArrived.wait()
aArrived.signal()
statement a2
```

```text numbers title="Thread B"
statement b1
aArrived.wait()
bArrived.signal()
statement b2
```

Dacă da, sper că ai renunțat repede la ea, pentru că are o problemă serioasă. Presupunând că A ajunge primul, se va bloca la `wait`-ul lui. Când ajunge B, se va bloca și el, pentru că A n-a apucat să semnalizeze `aArrived`. În acest moment, niciun thread nu poate continua și nici nu va putea vreodată.

Această situație se numește **deadlock** (blocaj reciproc) și, evident, nu este o rezolvare reușită a problemei de sincronizare. În acest caz greșeala e evidentă, dar adesea posibilitatea unui deadlock e mai greu de observat. Vom vedea mai multe exemple mai târziu.
