```message
Lukas: Repository nou, aceleași obiceiuri. Configurează-l cum îți place înainte să începi.
Oliver: Și când ești gata, mi-ar plăcea un review la branch-ul meu leaderboard-v2. Deschide-l într-un folder doar al lui, ca main-ul tău să rămână pe loc.
```

Setup-ul tău, într-un singur loc:

- setări pe trei niveluri: system, `--global` pentru tine, local pentru un repository;
- alias-uri pentru comenzile pe care le scrii toată ziua;
- hook-uri, ținute în repository și pornite cu `core.hooksPath`;
- worktree-uri, ca să ai două branch-uri deschise deodată.

---

## Misiune: Gata de lucru

1. Pornește hook-urile echipei, din `hooks/`, pentru repository-ul ăsta.
2. Fă un alias global `unstage` pentru `restore --staged` și folosește-l ca să scoți
   `secrets.txt` din următorul commit.
3. Deschide branch-ul lui Oliver, `leaderboard-v2`, într-un worktree în `~/review`, iar
   aici rămâi pe `main`.

**Rezultat așteptat**

Hook-urile sunt pornite, `git unstage` există și a scos `secrets.txt` din următorul
commit (fișierul e tot acolo), iar `~/review` e un worktree pe `leaderboard-v2`.
