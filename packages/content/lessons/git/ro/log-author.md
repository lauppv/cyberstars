```message
Maya: Mâine e review-ul lui Oliver și aș vrea să văd tot ce a pus în commit-uri. Îmi poți arăta doar commit-urile lui?
```

Istoricul echipei a crescut: optsprezece commit-uri de la șase oameni. Să-l citești
pe tot ca să găsești munca unei singure persoane durează. `git log` poate
**filtra** istoricul, iar primul filtru e autorul:

```bash
git log --author=Camille
```

`--author` păstrează commit-urile al căror autor are acel text în nume sau în email,
așa că merg și `Camille`, și `Laurent`, și `camille@example.com`. Literele mari și
mici contează: `camille` găsește doar emailul.

Orice filtru se combină cu celelalte opțiuni ale lui `git log`. Cu `--oneline`,
fiecare commit e pe un rând:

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
