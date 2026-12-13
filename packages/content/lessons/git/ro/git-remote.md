```message
Lukas: Am mutat serverul aseară și copia ta a uitat unde e. Poți s-o conectezi din nou? Numește-l origin, cum face toată lumea. E la ~/server/cyberstars.git.
```

Repository-ul tău știe serverele cu care vorbește după niște nume scurte, numite
**remote-uri**. Când clonezi, Git adaugă unul pentru tine, numit **origin**, care
arată spre serverul de pe care ai clonat.

`git remote -v` le afișează, cu adresele lor:

```bash
git remote -v
```

```text
origin  https://github.com/example/shop.git (fetch)
origin  https://github.com/example/shop.git (push)
```

Fiecare remote apare de două ori: o dată pentru fetch și o dată pentru push. De
obicei amândouă au aceeași adresă.

Ca să adaugi un remote, îi dai un nume și o adresă:

```bash
git remote add origin https://github.com/example/shop.git
```

Acum `origin` înseamnă adresa asta în orice comandă. Numele `origin` e doar un obicei,
dar unul atât de puternic încât orice ghid și orice coleg se așteaptă la el.

`git remote remove <name>` scoate unul, iar `git remote set-url <name> <address>` îi
schimbă adresa.

---

## Misiune: Din nou conectat

Conectează repository-ul tău `cyberstars` la serverul echipei, la
`~/server/cyberstars.git`, sub numele `origin`.

**Rezultat așteptat**

`git remote -v` arată `origin` cu adresa serverului, pentru fetch și pentru push.
