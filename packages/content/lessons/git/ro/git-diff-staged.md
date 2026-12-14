```message
Diego: Am pus în staging un link spre pagina „Despre” în index.html. Îl verifici și îi faci commit? Lasă stilul în pace, Camille încă lucrează la el.
```

În lecția trecută ai văzut că, odată ce o schimbare e în staging, iese din `git diff`.
Atunci cum verifici ce e în cutie înainte s-o închizi? Ceri schimbările din staging:

```bash
git diff --staged
```

Arată schimbările la fel ca `git diff`, cu aceleași rânduri cu `-` și `+`, dar doar
pentru ce e în staging: exact ce va salva următorul `git commit`. `--cached` înseamnă
același lucru ca `--staged`. („Cache” e un alt nume vechi al zonei de staging. Git a
avut câteva.)

Încearcă-le pe amândouă în locul de joacă. În repo-ul lui de exerciții, un rând nou din
`scores.txt` e în staging, iar o culoare nouă din `colours.css` nu e:

```playground
staged-and-not
```

```bash
git diff --staged
```

```text
diff --git a/scores.txt b/scores.txt
index f4b85b4..e6676dc 100644
--- a/scores.txt
+++ b/scores.txt
@@ -1,2 +1,3 @@
 1. sam 300
 2. alex 250
+3. kim 200
```

Doar `scores.txt`, cel din staging. Un `git diff` simplu arată acolo doar `colours.css`,
cel care nu e în staging. Împreună arată toate schimbările:

| Comandă             | Arată                                             |
| ------------------- | ------------------------------------------------- |
| `git diff`          | schimbările din folder, care nu sunt în staging   |
| `git diff --staged` | schimbările din staging, gata de următorul commit |

Să te uiți înainte de commit durează câteva secunde și prinde multe: un rând pe care ai
uitat să-l ștergi, un test pe care nu voiai să-l păstrezi, un fișier intrat din
greșeală.

### Doar ce e în staging

`git commit -m` ia doar ce e în staging. O schimbare pe care n-ai pus-o în staging
rămâne în folder, în afara commit-ului. Exact de asta ai nevoie aici: link-ul lui Diego
intră, stilul Camillei rămâne pe dinafară. (Mai există și `git commit -a`, care pune
întâi în staging fiecare fișier schimbat. Ar lua și munca Camillei, așa că nu-l folosi
aici. Îl cunoști în lecția următoare.)

---

## Misiune: Verifici, apoi faci commit

Uită-te la ce a pus Diego în staging, apoi fă-i commit, doar lui. Munca Camillei din
`style.css` trebuie să rămână în afara commit-ului și să rămână în folder.

**Rezultat așteptat**

Un commit nou făcut de tine (autorul apare ca You) schimbă doar `index.html`, iar
`style.css` are încă schimbările Camillei, fără commit.
