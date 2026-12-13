```message
Maya: Mâine e review-ul lui Oliver și aș vrea să văd tot ce a pus în commit-uri. Îmi poți arăta doar commit-urile lui?
```

Istoricul echipei a crescut: optsprezece commit-uri făcute de șase oameni. Să-l citești
pe tot ca să găsești munca unei singure persoane durează. Din fericire, `git log` poate
**filtra** istoricul: arată doar commit-urile care se potrivesc cu ce ceri, ca o sită
care păstrează doar ce vrei. Primul filtru e autorul:

```bash
git log --author=Camille
```

`--author` păstrează commit-urile al căror autor are textul ăsta în nume sau în email.
Așa că `Camille`, `Laurent` (numele ei de familie) și `camille@example.com` îi găsesc
toate commit-urile. Ai grijă la literele mari, pentru că ele contează: `camille` cu `c`
mic nu se potrivește cu numele ei, doar cu emailul, care e scris cu litere mici.

Filtrele se combină cu celelalte opțiuni ale lui `git log`. Cu `--oneline` primești un
rând pe commit:

```bash
git log --oneline --author=Camille
```

```text
d9be63c Fix the footer colour
db5db8e Style the footer
962bf63 Make the title bigger
e359ce6 Add the page style
```

---

## Misiune: Munca lui Oliver

Afișează fiecare commit făcut de Oliver, fiecare pe un rând, și niciunul al altcuiva.

**Rezultat așteptat**

Commit-urile lui Oliver, cel mai nou primul, fiecare pe un rând, cu id-ul scurt și
subiectul.
