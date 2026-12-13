```message
Lukas: Site-ul live rulează codul din "Add the deploy script", ăla e ultimul pe care l-am pus live. Ce commit-uri s-au mai făcut de atunci? Alea pleacă data viitoare.
```

Două commit-uri cu `..` între ele formează un **interval** (range): `A..B` înseamnă
commit-urile la care ajungi din B, dar nu din A. Într-un istoric drept, asta înseamnă
„după A, până la B”.

```bash
git log --oneline HEAD~3..HEAD
```

```text
4396105 Update the README
463c462 Add dark mode
d9be63c Fix the footer colour
```

Commit-ul din stânga e lăsat pe dinafară, cel din dreapta e inclus. Dacă nu scrii
partea din dreapta, Git folosește HEAD: `4382e73..` e `4382e73..HEAD`.

Intervalele răspund la întrebări ca „ce e nou de la ultimul release?” sau „ce are
branch-ul ăsta și main nu are?”, pe care le vei întâlni la branch-uri.

---

## Misiune: Ce pleacă data viitoare

Afișează commit-urile făcute după `Add the deploy script`, până la cel mai nou, fiecare
pe un rând.

**Rezultat așteptat**

Commit-urile de după ultimul deploy, cel mai nou primul, fără commit-ul de deploy.
