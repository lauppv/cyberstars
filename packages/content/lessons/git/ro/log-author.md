```message
Maya: Mâine e review-ul lui Oliver și aș vrea să văd tot ce a pus în commit-uri. Îmi poți arăta doar commit-urile lui?
```

Istoricul echipei a crescut: optsprezece commit-uri făcute de șase oameni. Să-l citești
pe tot ca să găsești munca unei singure persoane durează. Din fericire, `git log` poate
**filtra** istoricul: arată doar commit-urile care se potrivesc cu ce ceri, ca o sită
care păstrează doar ce vrei.

Încearcă fiecare filtru în locul de joacă. Repo-ul lui de exerciții are zece commit-uri
făcute de cinci oameni:

```playground
history
```

Primul filtru e autorul:

```bash
git log --author=Sofia
```

`--author` păstrează commit-urile al căror autor are textul ăsta în nume sau în email.
Așa că `Sofia`, `Rossi` (numele ei de familie) și `sofia@example.com` îi găsesc toate
commit-urile. Ai grijă la literele mari, pentru că ele contează: `sofia` cu `s` mic nu
se potrivește cu numele ei, doar cu emailul, care e scris cu litere mici.

Filtrele se combină cu celelalte opțiuni ale lui `git log`. Cu `--oneline` primești un
rând pe commit:

```bash
git log --oneline --author=Sofia
```

```text
670c6ab Fix the heading colour
018aa37 Add the colours
```

---

## Misiune: Munca lui Oliver

Afișează fiecare commit făcut de Oliver, fiecare pe un rând, și niciunul al altcuiva.

**Rezultat așteptat**

Commit-urile lui Oliver, cel mai nou primul, fiecare pe un rând, cu id-ul scurt și
subiectul.
