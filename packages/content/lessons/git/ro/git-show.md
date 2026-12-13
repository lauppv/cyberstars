```message
Sofia: Cineva a schimbat clasamentul ieri și acum grace are cu 100 de puncte mai mult. A fost intenționat? Te poți uita ce a făcut commit-ul ăla?
```

`git log` îți dă lista de commit-uri, ca un cuprins de carte. **git show** deschide unul
dintre ele, ca atunci când deschizi cartea la o pagină. Arată id-ul, autorul, data și
mesajul commit-ului, apoi ce a schimbat, cu aceleași rânduri cu `-` și `+` ca la
`git diff`.

Fără nimic după el, deschide cel mai nou commit:

```bash
git show
```

Dă-i un id, scurt sau întreg, ca să deschidă orice alt commit:

```bash
git show 4f1c2d9
```

### Numărând înapoi

E plictisitor să copiezi id-uri și e ușor să greșești unul. Așa că Git te lasă și să
numeri înapoi de unde ești. Cunoști **HEAD** din panou: e locul în care ești acum, aici
cel mai nou commit. Adaugă `~` și un număr ca să mergi înapoi: `HEAD~1` e un commit
înainte de HEAD, iar `HEAD~2` e cu două commit-uri înainte.

```bash
git show HEAD~1
```

Deci „commit-ul de dinaintea ultimului” e mereu `HEAD~1`, oricare i-ar fi id-ul.

---

## Misiune: În commit-ul clasamentului

Deschide commit-ul care a schimbat clasamentul, cel dinaintea celui mai nou commit
al tău, și uită-te ce a schimbat.

**Rezultat așteptat**

Vezi autorul și mesajul commit-ului, iar în schimbările lui scorul vechi al lui
grace șters și scorul ei nou adăugat.
