```message
Camille: Ultimul tău commit zice "pgae" și nu are contact.css, așa că pagina n-are stil. Încă nu i-ai dat push, nu? Atunci repară pur și simplu commit-ul ăla.
```

Ai făcut un commit și imediat după ai văzut greșeala: o greșeală de scriere în mesaj sau
un fișier uitat. Cât timp commit-ul e doar al tău, îl poți reface cu
**git commit --amend**. „Amend” înseamnă a corecta:

```bash
git add lessons/index.md
git commit --amend -m "Add a lesson about lists"
```

Git face un commit nou în locul ultimului: tot ce era în el, plus ce e acum în staging,
cu mesajul nou. Commit-ul vechi pleacă de pe branch.

Încearcă în locul de joacă. În repo-ul lui de exerciții, ultimul tău commit se numește
"Add a lesson about lsits", iar `lessons/index.md` a rămas pe dinafară. Așa arată
istoricul lui înainte:

```bash
git log --oneline -2
```

```text
c064b68 Add a lesson about lsits
017afad Add a lesson about loops
```

Rulează cele două comenzi de la începutul lecției. Răspunsul lui Git începe cu id-ul nou și mesajul, apoi numără
ambele fișiere:

```playground
forgot-file
```

```text
 2 files changed, 5 insertions(+)
 create mode 100644 lessons/index.md
 create mode 100644 lessons/lists.md
```

Iar istoricul după:

```bash
git log --oneline -2
```

```text
c7f6c77 Add a lesson about lists
017afad Add a lesson about loops
```

Deasupra lui `Add a lesson about loops` e tot un singur commit, nu două. Mesajul lui e
acum corect, iar id-ul e altul: e un commit nou (al tău primește id-ul lui).

Fără `-m`, Git păstrează mesajul vechi. E util când lipsea doar un fișier.

Ca `git reset`, amend rescrie istoricul: commit-ul nou are un id nou, pentru că id-ul e
calculat din ce conține commit-ul. Așa că corectează doar commit-uri pe care nu le-ai
trimis pe server.

---

## Misiune: Repară ultimul commit

Repară-ți ultimul commit: mesajul lui trebuie să fie `Add the contact page` și
trebuie să conțină și `contact.css`. Trebuie să rămână un singur commit.

**Rezultat așteptat**

`git log` arată `Add the contact page` chiar deasupra lui `Add a footer`, cu
`contact.html` și `contact.css`.
