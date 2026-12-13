```message
Oliver: Clasamentul vine acum din baza de date, așa că leaderboard.txt nu mai folosește la nimic. Te rog șterge-l din repository, într-un commit separat.
```

Să ștergi un fișier urmărit e o schimbare ca oricare alta: trebuie să-i faci commit,
altfel fișierul rămâne în repository. **git rm** șterge fișierul și pune ștergerea
în staging, într-un singur pas:

```bash
git rm old-page.html
git commit -m "Remove the old page"
```

Dacă îl ștergi în alt fel (`rm`, un manager de fișiere), `git status` îl arată ca
`deleted:`, dar nu în staging. Atunci `git add old-page.html` (da, `add`, pentru un
fișier care nu mai există) sau `git rm old-page.html` pune ștergerea în staging.

Fișierul dispare din folder și din commit-urile următoare, niciodată din istoric:
`git show` pe un commit mai vechi încă îl are și l-ai putea aduce înapoi, cum arată
o parte de mai târziu.

`git rm --cached` e altă unealtă: nu mai urmărește un fișier, dar îl păstrează în
folder. Și ea vine mai târziu.

---

## Misiune: Ștergi clasamentul

Șterge `leaderboard.txt` din repository într-un commit care face doar asta.

**Rezultat așteptat**

Cel mai nou commit șterge `leaderboard.txt` și nu schimbă nimic altceva, iar fișierul
nu mai e în folder.
