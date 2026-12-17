```message
Oliver: Nimeni nu mai folosește file3. Te rog șterge-l din repository, într-un commit separat.
```

Să ștergi un fișier pe care Git îl urmărește e o schimbare ca oricare alta: trebuie să
intre într-un commit. Dacă nu intră, fișierul dispare din folderul tău, dar rămâne în
proiect pentru toți ceilalți. **git rm** șterge fișierul și pune ștergerea în staging,
dintr-un singur pas. „rm” vine de la „remove” (a scoate).

Încearcă în locul de joacă, pe repo-ul de exerciții, cu `note3` al lui:

```playground
practice
```

```bash
git rm note3
git status
```

```text
On branch main
Changes to be committed:
  (use "git restore --staged <file>..." to unstage)
	deleted:    note3
```

`git rm` răspunde întâi `rm 'note3'`: fișierul a dispărut din folder. Apoi
`git status` arată ștergerea în staging, gata pentru un commit ca
`git commit -m "Remove note3"`.

Dacă ștergi fișierul altfel, cu `rm` sau dintr-un manager de fișiere, `git status` îl
arată ca `deleted:`, dar nu în staging. Poți totuși să pui ștergerea în staging, cu
`git rm note3` sau cu `git add note3`. Da, `add`, pentru un fișier care nu mai există:
pui în cutie schimbarea „fișierul ăsta a fost șters”.

A dispărut fișierul și din istoric? Nu. Dispare din folderul tău și din commit-urile
care vin după. Commit-urile mai vechi îl au încă: `git show` pe unul dintre ele îl
găsește, iar o parte de mai târziu arată cum îl aduci înapoi. Git nu uită.

`git rm --cached` e altceva: nu mai urmărește un fișier, dar îl păstrează în folderul
tău. Vine mai târziu în curs.

---

## Misiune: Ștergi file3

Șterge `file3` din repository într-un commit care face doar asta.

**Rezultat așteptat**

Cel mai nou commit șterge `file3` și nu schimbă nimic altceva, iar fișierul
nu mai e în folder.
