```message
Sofia: Cineva a schimbat file3 ieri și acum scrie altceva în el. A fost intenționat? Te poți uita ce a făcut commit-ul ăla?
```

`git log` îți dă lista de commit-uri, ca un cuprins de carte. **git show** deschide unul
dintre ele, ca atunci când deschizi cartea la o pagină. Arată id-ul, autorul, data și
mesajul commit-ului, apoi ce a schimbat, cu aceleași rânduri cu `-` și `+` ca la
`git diff`.

Încearcă în locul de joacă, pe repo-ul de exerciții. Fără nimic după el, `git show`
deschide cel mai nou commit:

```playground
practice
```

```bash
git show
```

```text
commit d962b8f446b68f540ff7c86f7d62ccf603f03198
Author: Maya Thompson <maya@example.com>
Date:   Fri Feb 6 12:10:00 2026 +0000

    Add note4

diff --git a/note4 b/note4
new file mode 100644
index 0000000..1312ff3
--- /dev/null
+++ b/note4
@@ -0,0 +1 @@
+pay the rent
```

Partea de sus e commit-ul, cum îl arată `git log`. Partea de jos e diff-ul lui:
`note4` e un fișier nou (`new file mode`, și `/dev/null` ca versiune veche, adică
„nimic”), iar singurul lui rând e adăugat.

Dă-i un id, scurt sau întreg, ca să deschidă orice alt commit. `git show a9aeef2`
deschide commit-ul Sofiei, care a adăugat `note2`:

```bash
git show a9aeef2
```

### Numărând înapoi

E plictisitor să copiezi id-uri și e ușor să greșești unul. Așa că Git te lasă și să
numeri înapoi de unde ești. **HEAD** e numele locului în care ești acum, aici
cel mai nou commit. Adaugă `~` și un număr ca să mergi înapoi: `HEAD~1` e un commit
înainte de HEAD, iar `HEAD~2` e cu două commit-uri înainte.

```bash
git show HEAD~2
```

În locul de joacă, `HEAD~2` e `f988d98`, commit-ul care a schimbat `note1`, iar
`HEAD~1` e cel dintre ele. Deci „commit-ul de dinaintea ultimului” e mereu `HEAD~1`,
oricare i-ar fi id-ul.

---

## Misiune: În commit-ul din file3

Deschide commit-ul care a schimbat `file3`, cel dinaintea celui mai nou commit al tău,
și uită-te ce a schimbat.

**Rezultat așteptat**

Vezi autorul și mesajul commit-ului, iar în schimbările lui rândul vechi din `file3`
șters și cel nou adăugat.
