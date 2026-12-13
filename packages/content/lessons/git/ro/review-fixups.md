```message
Oliver: Am făcut review la branch-ul tău quiz. Două lucruri:
Oliver: 1. Titlul paginii zice "Daliy Quiz". Repară-l în Add the quiz page.
Oliver: 2. quiz.js mai are un rând cu console.log. Scoate-l în Add the quiz script.
Oliver: Păstrează cele trei commit-uri, fiecare reparat acolo unde îi e locul, ca istoricul să se citească bine. Nu da încă push: îți spun eu când.
```

Al doilea proiect: o **rundă de review**. Ai dat push la branch-ul tău `quiz`, Oliver
i-a făcut review și cere schimbări. În trei lecții îl repari, îl aduci la zi și îi faci
merge.

Fiecare reparație intră în commit-ul căruia îi aparține, cu `--fixup` și
`--autosquash`, cum ai învățat. Cu două fixup-uri, ai grijă la un lucru: fiecare commit
nou mută `HEAD`, așa că `HEAD~2` nu e același commit înainte și după primul fixup.
Numește commit-ul după id-ul lui din `git log --oneline` sau după mesaj, cu `:/` și
începutul subiectului:

```bash
git commit -a --fixup=":/Add the quiz page"
```

Fă ambele fixup-uri, apoi un singur rebase le bagă pe amândouă la locul lor.

---

## Misiune: Două comentarii de review

Rezolvă ambele comentarii ale lui Oliver în commit-urile cărora le aparțin. Nu da push.

**Rezultat așteptat**

`quiz` are cele trei commit-uri ale lui peste `main`, în aceeași ordine;
`Add the quiz page` are `Daily Quiz`, iar niciun commit nu are vreun `console.log` în
`quiz.js`.
