```message
Lukas: Tag-ul tău v2.1 e pe cel mai nou commit de pe main, Add dark mode. Trebuia să fie pe branch-ul de release, pe Set the version to 2.1.0. Noroc că încă nu i-ai dat push.
Lukas: Pune-l unde trebuie, cu mesajul Release 2.1, și trimite-l pe server.
```

Un tag nu se mută niciodată singur, iar `git tag` refuză un nume deja luat. Așa că, ca
să pui un tag în alt loc, îl ștergi și îl faci din nou, pe commit-ul pe care îl vrei. Dă
commit-ul (sau un branch, pentru cel mai nou commit al lui) imediat după numele
tag-ului:

Încearcă în locul de joacă. În repo-ul lui de exerciții, `v0.2` stă pe cel mai nou
commit al lui `main`, `Add a lesson about lists`, iar locul lui e pe
`Set the version to 0.2.0` al lui `release-0.2`:

```playground
wrong-tag
```

```bash
git tag -d v0.2
git tag -a v0.2 release-0.2 -m "Release 0.2"
```

Ține minte: `git push` trimite branch-uri, niciodată tag-uri. Dă push unui tag după
nume, sau tuturor tag-urilor tale cu `--tags`:

```bash
git push origin v0.2
git push --tags
```

`git log --oneline -1 v0.2` arată pe ce commit stă un tag. În locul de joacă spune
`74c1652 Add a lesson about lists` înainte de reparație și
`6c843ab Set the version to 0.2.0` după ea.

Odată ce un tag e pe server, nu-l mai muta: colegii tăi l-au putut aduce deja, iar Git
nu actualizează un tag pe care îl au. Fă în schimb o versiune nouă, `v2.1.1`. Un tag
trimis din greșeală se șterge de pe server ca un branch: `git push origin --delete v2.1`.

---

## Misiune: Commit-ul potrivit

Pune tag-ul `v2.1` pe cel mai nou commit de pe `release-2.1`, ca tag adnotat cu mesajul
`Release 2.1`, și trimite-l pe server.

**Rezultat așteptat**

Serverul are tag-ul adnotat `v2.1` pe `Set the version to 2.1.0`, cu mesajul
`Release 2.1`.
