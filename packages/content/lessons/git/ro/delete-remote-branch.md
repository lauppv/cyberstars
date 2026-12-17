```message
Maya: Am făcut merge la branch-ul tău search în main, pe server. Mersi! Te rog fă curat după el: branch-ul poate să dispară, de pe server și de pe calculatorul tău.
```

Dacă ștergi un branch pe calculatorul tău, copia de pe server rămâne, și invers. Un
branch de pe server se șterge cu un push:

```bash
git push origin --delete scores-table
```

Încearcă în locul de joacă. În repo-ul lui de exerciții, branch-ul tău `scores-table` e
pe server, iar Maya l-a unit în `main`-ul serverului:

```playground
merged-on-server
```

```text
To /home/student/server/practice.git
 - [deleted]         scores-table
```

Branch-ul tău se șterge ca înainte, cu `git branch -d`. Ține minte, `-d` verifică dacă
munca e unită, fie în branch-ul pe care îl urmărește, fie în cel pe care ești. Așa că
adu întâi `main` la zi, apoi șterge branch-ul de pe `main`:

```bash
git switch main
git pull
git branch -d scores-table
```

După pull, `git branch -d scores-table` răspunde `Deleted branch scores-table`. Dacă
`-d` spune că branch-ul e "not fully merged", oprește-te și uită-te: de obicei
înseamnă că `main`-ul tău nu are încă merge-ul.

---

## Misiune: Curățenie după merge

Fă curat după merge-ul Mayei: `search` trebuie să dispară de pe calculatorul tău și de pe server, iar `main`-ul tău trebuie să aibă merge-ul Mayei.

**Rezultat așteptat**

`main`-ul tău e la fel cu cel de pe server, cu merge-ul Mayei, iar `search` nu mai există nici pe calculatorul tău, nici pe server.
