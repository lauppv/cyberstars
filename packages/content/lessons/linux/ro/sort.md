O listă fără nicio ordine se citește greu și se compară și mai greu. **sort** afișează
liniile unui fișier în ordine, implicit alfabetic:

```bash
sort fruits.txt
```

```text
apple
banana
cherry
```

Fișierul în sine nu se schimbă: `sort` doar afișează. Salvezi ordinea cu `>` sau cu `-o`:

```bash
sort fruits.txt > fruits-sorted.txt
```

Opțiuni pentru ordine:

| Opțiune | Face                                  |
| ------- | ------------------------------------- |
| `-r`    | invers: de la Z la A                  |
| `-f`    | nu ține cont de literele mari și mici |

`sort` citește și dintr-un pipe, ceea ce îl pune la mijlocul multor pipeline-uri:
`grep ... | sort | head`.

---

## Misiune: Cine are cheie

`ops/access-list.txt` listează pe toți cei care au acces la serverele Halvenor, fără
nicio ordine. Fă două lucruri din ea:

1. Salvează toată lista, sortată de la A la Z, în `~/.cache-sync/proof/staff-sorted.txt`.
2. Arată pe ecran singurul nume care vine **ultimul** în alfabet, singur.

**Rezultat așteptat**

`.cache-sync/proof/staff-sorted.txt` conține fiecare nume, de la A la Z, iar ecranul
arată ultimul nume din alfabet, găsit cu `sort`.
