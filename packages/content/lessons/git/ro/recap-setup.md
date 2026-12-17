```message
Lukas: Repository nou, aceleași obiceiuri: pornește hook-urile echipei, sunt în hooks/. Și fă-ți aliasul unstage pe care îl are toată lumea, git unstage, pentru restore --staged. Ai pus secrets.txt în staging din greșeală: încearcă-l pe el.
Oliver: Și când ești gata, mi-ar plăcea un review la branch-ul meu leaderboard-v2. Deschide-l într-un folder doar al lui, ~/review, ca main-ul tău să rămână pe loc.
```

Partea asta a fost despre cum faci Git-ul să fie al tău. Pe scurt:

- setări pe trei niveluri: system, `--global` pentru tine și local pentru un singur
  repository;
- alias-uri, nume scurte pentru comenzile pe care le scrii toată ziua;
- hook-uri, scripturi care îți verifică munca, ținute în repository și pornite cu
  `core.hooksPath`;
- worktree-uri, ca să ai două branch-uri deschise deodată, în două foldere.

---

## Misiune: Gata de lucru

Pregătește repository-ul cum a cerut Lukas și deschide branch-ul lui Oliver pentru review, cum a cerut el.

**Rezultat așteptat**

Hook-urile sunt pornite, `git unstage` există și a scos `secrets.txt` din următorul commit (fișierul e tot acolo), iar `~/review` e un worktree pe `leaderboard-v2`, în timp ce tu ești tot pe `main` aici.
