```message
Sofia: Cineva a schimbat clasamentul ieri și acum grace are cu 100 de puncte mai mult. A fost intenționat? Te poți uita ce a făcut commit-ul ăla?
```

`git log` afișează lista de commit-uri. **git show** deschide unul: id-ul, autorul,
data și mesajul lui, apoi schimbările lui, în aceeași formă ca la `git diff`.

Fără id, arată cel mai nou commit:

```bash
git show
```

Dă-i un id, scurt sau lung, ca să deschizi oricare altul:

```bash
git show 4f1c2d9
```

Poți și să numeri înapoi de unde ești. **HEAD** e commit-ul pe care ești, iar `~`
merge înapoi: `HEAD~1` e commit-ul dinaintea lui, `HEAD~2` cel dinaintea aceluia.

```bash
git show HEAD~1
```

E util pentru că nu trebuie să copiezi un id: „cel dinaintea ultimului” e mereu
`HEAD~1`.

---

## Misiune: În commit-ul clasamentului

Deschide commit-ul care a schimbat clasamentul, cel dinaintea celui mai nou commit
al tău, și uită-te ce a schimbat.

**Rezultat așteptat**

Vezi autorul și mesajul commit-ului, iar în schimbările lui scorul vechi al lui
grace șters și scorul ei nou adăugat.
