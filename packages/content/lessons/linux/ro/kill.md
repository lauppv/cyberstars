Un proces care s-a blocat nu se oprește singur. **kill** îi trimite un **semnal**, un
mesaj care îi cere să se oprească, după PID-ul lui:

În terminalul de exercițiu de mai jos rulează un backup. `pgrep -af backup` îi dă PID-ul;
oprește acel număr, nu 412:

```playground
polite
```

```bash
kill 412
```

`kill` nu afișează nimic. Rulează din nou `pgrep -af backup`: niciun răspuns, backup-ul
s-a încheiat.

Dacă nu spui care, `kill` trimite `TERM`, cererea politicoasă: programul își poate salva
munca și se poate încheia curat. Cele mai multe o fac.

Un program blocat, sau care ignoră `TERM`, are nevoie de `KILL`, pe care programul nu-l
poate prinde sau refuza: sistemul îl încheie imediat.

Terminalul ăsta de exercițiu rulează `/usr/bin/sync-photos --watch`, care ignoră `TERM`.
Găsește-i PID-ul, încearcă întâi un `kill` simplu, iar `pgrep -af sync` arată că încă
rulează. Apoi:

```playground
force
```

```bash
kill -9 412
```

Acum `pgrep -af sync` nu mai găsește nimic: `KILL` l-a încheiat.

`-9` și `-KILL` sunt același semnal. Folosește-l la final: programul nu mai are ocazia să
facă ordine, așa că întâi cere politicos și așteaptă o clipă.

| Comandă       | Face                                          |
| ------------- | --------------------------------------------- |
| `kill PID`    | îi cere să se oprească (`TERM`)               |
| `kill -9 PID` | îl încheie imediat (`KILL`)                   |
| `pkill nume`  | trimite semnalul fiecărui proces cu acel nume |
| `kill -l`     | listează toate semnalele                      |

`pgrep` găsește întâi PID-ul. Contul tău poate opri doar procesele lui; `root` poate opri
orice.

---

## Misiune: Deblochează-l

Exportul clienților atârnă de toată noaptea și ține memoria serverului. Oprește-l. Nu
răspunde la o cerere politicoasă, așa că verifică dacă a dispărut cu adevărat. Serverul web
și coada de mail trebuie să meargă mai departe.

**Rezultat așteptat**

Jobul de export nu mai rulează, încheiat cu `KILL`, iar serverul web și coada de mail încă
rulează.
