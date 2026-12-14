```message
Lukas: Site-ul live rulează codul din "Add the deploy script", ăla e ultimul pe care l-am pus live. Ce commit-uri s-au mai făcut de atunci? Alea pleacă data viitoare.
```

Lukas vrea să știe ce s-a pus în commit-uri după un anumit commit. Pentru întrebări ca
asta, Git are **intervale** (ranges). Două commit-uri cu `..` între ele fac un interval:
`A..B` înseamnă „commit-urile la care ajungi pornind de la B, dar nu de la A”. Să ajungi
la un commit înseamnă să mergi înapoi spre el, din părinte în părinte. Într-un istoric
drept, înseamnă pur și simplu „tot ce e după A, până la B inclusiv”.

Încearcă în locul de joacă, pe repo-ul de exerciții:

```playground
history
```

```bash
git log --oneline HEAD~3..HEAD
```

```text
a9fe825 Say who to ask for help
1e596ca Fix the hello line
36b2078 Add a lesson about lists
```

Commit-ul din stânga rămâne pe dinafară, iar cel din dreapta e inclus. Dacă lași partea
dreaptă goală, Git folosește HEAD: `36b2078..` înseamnă `36b2078..HEAD`, „tot ce e după
`36b2078`, până unde sunt eu”:

```bash
git log --oneline 36b2078..
```

```text
a9fe825 Say who to ask for help
1e596ca Fix the hello line
```

Intervalele răspund la întrebări ca „ce e nou de la ultima versiune?”. Cu branch-urile,
mai târziu în curs, vor răspunde și la „ce are branch-ul ăsta și `main` nu are?”.

---

## Misiune: Ce pleacă data viitoare

Afișează commit-urile făcute după `Add the deploy script`, până la cel mai nou, fiecare
pe un rând.

**Rezultat așteptat**

Commit-urile de după ultimul deploy, cel mai nou primul, fără commit-ul de deploy.
