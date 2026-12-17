Două versiuni ale unui fișier, de sute de linii fiecare, și undeva câteva diferă. **diff**
găsește acele linii pentru tine:

Încearcă în folderul de exercițiu de mai jos:

```playground
compare
```

```bash
diff old.txt new.txt
```

```text
3c3
< port = 80
---
> port = 8080
7d6
< debug = on
```

Citește fiecare bloc după titlul lui: `3c3` înseamnă că linia 3 din primul fișier a fost
schimbată (**c**hanged) în linia 3 din al doilea. `7d6` înseamnă că linia 7 a fost
ștearsă (**d**eleted; ar fi venit după linia 6 din al doilea fișier); `a` înseamnă linii
adăugate (**a**dded). Liniile cu `<` vin din primul fișier, cele cu `>` din al doilea.

Când `diff` nu afișează nimic, fișierele sunt la fel.

| Opțiune | Face                                                                                                         |
| ------- | ------------------------------------------------------------------------------------------------------------ |
| `-u`    | așezarea „unificată”, cu `-` și `+` și câteva linii în jurul fiecărei schimbări, cea folosită la code review |
| `-q`    | spune doar dacă fișierele diferă                                                                             |
| `-r`    | compară două foldere, fișier cu fișier                                                                       |

Încearcă `diff -q old.txt new.txt` pe aceleași două fișiere: `Files old.txt and new.txt differ`.
Apoi `diff -u old.txt new.txt`: liniile schimbate primesc `-` și `+`, cu liniile din jurul
lor.

---

## Misiune: Înainte de audit

`payments.conf` a fost schimbat în noaptea dinaintea auditului. O copie de dinainte e în
backup-uri: `backups/daily/payments.conf.bak`. Arată ce s-a schimbat între backup și
fișierul de azi, în așezarea simplă a lui diff.

**Rezultat așteptat**

`diff`-ul simplu dintre backup și `payments.conf`-ul de azi e pe ecran: fiecare linie care
s-a schimbat, a plecat sau a venit.
