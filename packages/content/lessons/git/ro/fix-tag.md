```message
Lukas: Tag-ul tău v2.1 e pe cel mai nou commit de pe main, Add dark mode. Trebuia să fie pe branch-ul de release, pe Set the version to 2.1.0. Noroc că încă nu i-ai dat push.
Lukas: Pune-l unde trebuie, cu mesajul Release 2.1, și trimite-l pe server.
```

Un tag nu se mută niciodată singur, iar `git tag` refuză un nume deja folosit. Ca să
pui un tag în altă parte, îl ștergi și îl faci din nou, pe commit-ul pe care îl vrei,
scris după numele tag-ului:

```bash
git tag -d v2.1
git tag -a v2.1 release-2.1 -m "Release 2.1"
```

Tag-urile nu ajung pe server cu `git push`, care trimite branch-uri. Dai push la un tag
după nume, sau la toate tag-urile pe care le ai cu `--tags`:

```bash
git push origin v2.1
git push --tags
```

`git log --oneline -1 v2.1` îți arată pe ce commit e un tag.

Odată ce un tag e pe server, nu-l mai muta: colegii tăi poate l-au luat deja cu fetch,
iar Git nu actualizează un tag pe care îl au. Fă mai bine o versiune nouă, `v2.1.1`. Un
tag trimis din greșeală se șterge de pe server ca un branch:
`git push origin --delete v2.1`.

---

## Misiune: Commit-ul potrivit

Pune tag-ul `v2.1` pe cel mai nou commit de pe `release-2.1`, ca tag adnotat cu mesajul
`Release 2.1`, și trimite-l pe server.

**Rezultat așteptat**

Serverul are tag-ul adnotat `v2.1` pe `Set the version to 2.1.0`, cu mesajul
`Release 2.1`.
