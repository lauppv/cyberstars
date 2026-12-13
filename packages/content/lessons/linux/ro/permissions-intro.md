Fiecare fișier spune cine ce are voie să facă cu el. `ls -l` arată asta, în prima coloană:

```bash
ls -l
```

```text
-rwxr-xr-x 1 ana staff 220 Mar 3 10:02 build.sh
-rw-r----- 1 ana staff 940 Mar 3 10:05 notes.txt
drwx------ 2 ana staff 4096 Mar 3 10:07 private
```

Primul caracter e felul: `-` un fișier, `d` un folder, `l` un link. Apoi vin trei grupe de
câte trei litere:

| Litere           | Pentru                                             |
| ---------------- | -------------------------------------------------- |
| primul `rwx`     | **utilizatorul** care deține fișierul (aici `ana`) |
| al doilea `rwx`  | **grupul** căruia îi aparține (`staff`)            |
| al treilea `rwx` | **ceilalți**: toți ceilalți                        |

În fiecare grupă, `r` înseamnă citire (read), `w` scriere, adică schimbare (write), `x`
rulare (execute). Un `-` înseamnă că acel drept lipsește. Așa că `-rw-r-----` se citește:
proprietarul poate citi și schimba fișierul, grupul poate doar să-l citească, ceilalți nu
pot face nimic.

La un folder literele înseamnă ceva mai mult: `r` îi listează numele, `w` adaugă sau
șterge fișiere din el, iar `x` te lasă să intri, cu `cd` sau printr-o cale.

După litere vin proprietarul și grupul, mărimea, ora ultimei schimbări și numele.

---

## Misiune: Ușa deschisă

Joburile adminilor stau în `halvenor/ops/jobs`, iar notițele lor spun că unul dintre ele
are permisiuni pe care nu le-a reparat nimeni. Uită-te la listarea lungă a acelui folder
și găsește **scriptul pe care orice utilizator al serverului îl poate schimba**.
Copiază-l, doar pe el, în `~/.cache-sync/proof`.

**Rezultat așteptat**

Listarea lungă a folderului de joburi e pe ecran, iar singurul script pe care îl poate
schimba oricine e copiat în `.cache-sync/proof`, singur.
