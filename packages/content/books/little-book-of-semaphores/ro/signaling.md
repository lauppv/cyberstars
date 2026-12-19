# 13 Semnalizare {#13-signaling}

Probabil cea mai simplă folosire a unui semafor este **semnalizarea**, adică un thread trimite un semnal altui thread ca să arate că s-a întâmplat ceva.

Semnalizarea face posibil să garantăm că o bucată de cod dintr-un thread va rula înaintea unei bucăți de cod din alt thread; cu alte cuvinte, rezolvă problema serializării.

Să presupunem că avem un semafor numit `sem` cu valoarea inițială 0 și că thread-urile A și B au amândouă acces la el.

```text numbers title="Thread A"
statement a1
sem.signal()
```

```text numbers title="Thread B"
sem.wait()
statement b1
```

Cuvântul `statement` ține locul unei instrucțiuni oarecare din program. Ca să facem exemplul concret, imaginează-ți că `a1` citește o linie dintr-un fișier, iar `b1` afișează linia pe ecran. Semaforul din acest program garantează că thread-ul A a terminat `a1` înainte ca thread-ul B să înceapă `b1`.

Iată cum funcționează: dacă thread-ul B ajunge primul la instrucțiunea `wait`, va găsi valoarea inițială, zero, și se va bloca. Apoi, când thread-ul A semnalizează, thread-ul B continuă.

La fel, dacă thread-ul A ajunge primul la signal, valoarea semaforului va fi incrementată, iar când thread-ul B ajunge la wait, va continua imediat. În ambele cazuri, ordinea lui `a1` și `b1` este garantată.

De la această folosire a semafoarelor vin numele `signal` și `wait`, iar în acest caz numele sunt ușor de ținut minte. Din păcate, vom vedea alte cazuri în care numele ajută mai puțin.

Apropo de nume cu sens, `sem` nu e unul. Când se poate, e o idee bună să-i dai unui semafor un nume care arată ce reprezintă. În acest caz, un nume ca `a1Done` ar fi potrivit, astfel încât `a1done.signal()` să însemne „semnalizează că a1 s-a terminat”, iar `a1done.wait()` să însemne „așteaptă până când a1 s-a terminat”.
