```message
Oliver: Am făcut review la branch-ul tău quiz. Două lucruri:
Oliver: 1. Titlul paginii zice "Daliy Quiz". Repară-l în Add the quiz page.
Oliver: 2. quiz.js mai are un console.log. Scoate-l în Add the quiz script.
Oliver: Păstrează cele trei commit-uri, fiecare reparat acolo unde îi e locul, ca istoricul să se citească bine. Nu da încă push: îți spun eu când.
```

Al doilea proiect: o **rundă de review**. Înainte ca munca să intre în `main`, un coleg o
citește, cum un prieten îți citește compunerea înainte s-o predai. Ai dat push
branch-ului tău `quiz`, Oliver l-a verificat și îți cere schimbări. În trei lecții îl
repari, îl aduci la zi și îl unești.

Pe GitHub și pe site-uri asemănătoare, asta se întâmplă într-un **pull request**: o
pagină în care ceri echipei să-ți unească branch-ul. Arată commit-urile tale și
schimbările lor, colegii lasă comentarii pe rânduri, iar tu dai push reparațiilor pe
același branch până îl aprobă. Apoi cineva apasă Merge. Aici Oliver îți trimite
comentariile pe chat, dar pașii din Git sunt aceiași.

Fiecare reparație intră în commit-ul căruia îi aparține, cu `--fixup` și `--autosquash`,
cum ai învățat. Cu două reparații, ai grijă la un lucru: fiecare commit nou mută `HEAD`,
așa că `HEAD~2` nu e același commit înainte și după prima reparație. Așa că numește
commit-ul după id-ul lui din `git log --oneline`, sau după mesaj, cu `:/` și începutul
subiectului:

Încearcă în locul de joacă. În repo-ul lui de exerciții, branch-ul tău `lists` are trei
commit-uri, cu două greșeli: primul a scris titlul "Lsits", iar al doilea a lăsat un
`# TODO` după exemplu. Repară titlul cu `sed -i 's/Lsits/Lists/' lessons/lists.md`, apoi:

```playground
two-comments
```

```bash
git commit -a --fixup=":/Add a lesson about lists"
```

Apoi scoate `  # TODO` (`sed -i 's/  # TODO//' lessons/lists.md`) și pune-l în commit cu
`--fixup=":/Add an example list"`. Acum `git log --oneline -5` arată ambele fixup-uri
deasupra:

```text
b7377ef fixup! Add an example list
547ee6c fixup! Add a lesson about lists
0b752e4 Link the lists lesson
23abfea Add an example list
1831c7b Add a lesson about lists
```

Fă ambele reparații, apoi un singur rebase le topește pe amândouă:
`git rebase -i --autosquash main` lasă din nou trei commit-uri, fiecare reparat unde
trebuie.

---

## Misiune: Două comentarii de review

Rezolvă ambele comentarii ale lui Oliver în commit-urile cărora le aparțin. Nu da push.
Ambele fișiere au un singur rând, așa că `echo` le poate scrie din nou.

**Rezultat așteptat**

`quiz` are cele trei commit-uri ale lui peste `main`, în aceeași ordine;
`Add the quiz page` are `Daily Quiz`, iar niciun commit nu are vreun `console.log` în
`quiz.js`.
