```message
Lukas: Site-ul live rulează commit-ul în care am adăugat adresa de deploy. Ce s-a mai făcut de atunci? Asta pleacă la următorul deploy.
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
6a5ac56 Add note4
7b1c3d6 Fix note1
14fb2b9 Add lists/list2
```

Commit-ul din stânga rămâne pe dinafară, iar cel din dreapta e inclus. Dacă lași partea
dreaptă goală, Git folosește HEAD: `14fb2b9..` înseamnă `14fb2b9..HEAD`, „tot ce e după
`14fb2b9`, până unde sunt eu”:

```bash
git log --oneline 14fb2b9..
```

```text
6a5ac56 Add note4
7b1c3d6 Fix note1
```

Intervalele răspund la întrebări ca „ce e nou de la ultima versiune?”. Cu branch-urile,
mai târziu în curs, vor răspunde și la „ce are branch-ul ăsta și `main` nu are?”.

---

## Misiune: Ce pleacă data viitoare

Găsește commit-ul care a adăugat adresa de deploy și afișează toate commit-urile făcute după el, până la cel mai nou, fiecare pe un rând.

**Rezultat așteptat**

Commit-urile de după cel live, cel mai nou primul, fără commit-ul live.
