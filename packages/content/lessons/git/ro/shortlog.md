```message
Maya: Pentru ședința echipei: câte commit-uri a făcut fiecare dintre noi? Pune-i primii pe cei care au cele mai multe.
```

**git shortlog** grupează istoricul după autor. Cu `-s` arată doar câte commit-uri a
făcut fiecare, iar `-n` îi pune primii pe cei cu cele mai multe:

```bash
git shortlog -sn HEAD
```

Dă-i branch-ul sau commit-ul de la care să numere, aici `HEAD`. Fără el,
`git shortlog` citește în schimb un log de la intrare, iar în terminalul ăsta
intrarea e goală, așa că nu afișează nimic.

Fără `-s`, arată mesajele de commit ale fiecărei persoane sub numele ei, un rezumat
rapid pentru notele unui release. Și celelalte filtre merg:
`git shortlog -sn --since=2026-03-14
HEAD` numără doar ultimele zile.

Numărul de commit-uri spune puțin despre câtă muncă a făcut cineva. Commit-urile
mici și clare sunt un lucru bun, așa că citește-l ca pe o imagine a istoricului, nu
ca pe un scor.

---

## Misiune: Commit-uri pe persoană

Arată câte commit-uri a făcut fiecare persoană, cele mai multe primele.

**Rezultat așteptat**

Câte un rând pentru fiecare persoană, cu numărul ei de commit-uri, cele mai multe
primele.
