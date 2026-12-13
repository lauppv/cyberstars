```message
Oliver: Clasamentul vine acum din baza de date, așa că leaderboard.txt nu mai folosește la nimic. Te rog șterge-l din repository, într-un commit separat.
```

Să ștergi un fișier pe care Git îl urmărește e o schimbare ca oricare alta: trebuie să
intre într-un commit. Dacă nu intră, fișierul dispare din folderul tău, dar rămâne în
proiect pentru toți ceilalți. **git rm** șterge fișierul și pune ștergerea în staging,
dintr-un singur pas. „rm” vine de la „remove” (a scoate).

```bash
git rm old-page.html
git commit -m "Remove the old page"
```

Dacă ștergi fișierul altfel, cu `rm` sau dintr-un manager de fișiere, `git status` îl
arată ca `deleted:`, dar nu în staging. În panou e un `D` la Modificate. Poți totuși să
pui ștergerea în staging, cu `git rm old-page.html` sau cu `git add old-page.html`. Da,
`add`, pentru un fișier care nu mai există: pui în cutie schimbarea „fișierul ăsta a
fost șters”.

A dispărut fișierul și din istoric? Nu. Dispare din folderul tău și din commit-urile
care vin după. Commit-urile mai vechi îl au încă: `git show` pe unul dintre ele îl
găsește, iar o parte de mai târziu arată cum îl aduci înapoi. Git nu uită.

`git rm --cached` e altceva: nu mai urmărește un fișier, dar îl păstrează în folderul
tău. Vine mai târziu în curs.

---

## Misiune: Ștergi clasamentul

Șterge `leaderboard.txt` din repository într-un commit care face doar asta.

**Rezultat așteptat**

Cel mai nou commit șterge `leaderboard.txt` și nu schimbă nimic altceva, iar fișierul
nu mai e în folder.
