```message
Sofia: Cineva a schimbat clasamentul ieri și acum grace are cu 100 de puncte mai mult. A fost intenționat? Te poți uita ce a făcut commit-ul ăla?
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
commit 017afad00a318ce8e2b54bf933d391fbc3753202
Author: Oliver Bennett <oliver@example.com>
Date:   Thu Feb 5 15:45:00 2026 +0000

    Add a lesson about loops

diff --git a/lessons/loops.md b/lessons/loops.md
new file mode 100644
index 0000000..70db10f
--- /dev/null
+++ b/lessons/loops.md
@@ -0,0 +1,3 @@
+# Loops
+
+A for loop repeats code.
```

Partea de sus e commit-ul, cum îl arată `git log`. Partea de jos e diff-ul lui:
`lessons/loops.md` e un fișier nou (`new file mode`, și `/dev/null` ca versiune veche,
adică „nimic”), iar toate cele trei rânduri ale lui sunt adăugate.

Dă-i un id, scurt sau întreg, ca să deschidă orice alt commit. `git show 018aa37`
deschide commit-ul Sofiei, care a adăugat `colours.css`:

```bash
git show 018aa37
```

### Numărând înapoi

E plictisitor să copiezi id-uri și e ușor să greșești unul. Așa că Git te lasă și să
numeri înapoi de unde ești. Cunoști **HEAD** din panou: e locul în care ești acum, aici
cel mai nou commit. Adaugă `~` și un număr ca să mergi înapoi: `HEAD~1` e un commit
înainte de HEAD, iar `HEAD~2` e cu două commit-uri înainte.

```bash
git show HEAD~2
```

În locul de joacă, `HEAD~2` e `bea0828`, commit-ul care a adăugat scorurile, iar
`HEAD~1` e cel dintre ele. Deci „commit-ul de dinaintea ultimului” e mereu `HEAD~1`,
oricare i-ar fi id-ul.

---

## Misiune: În commit-ul clasamentului

Deschide commit-ul care a schimbat clasamentul, cel dinaintea celui mai nou commit
al tău, și uită-te ce a schimbat.

**Rezultat așteptat**

Vezi autorul și mesajul commit-ului, iar în schimbările lui scorul vechi al lui
grace șters și scorul ei nou adăugat.
