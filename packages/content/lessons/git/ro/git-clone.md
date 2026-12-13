```message
Lukas: Bun venit în setup-ul adevărat! Până acum ai avut propria ta copie a proiectului. De azi o împărțim toți prin serverul nostru. Mai întâi, ia-ți copia de pe server: e la ~/server/cyberstars.git.
```

O echipă ține o copie a repository-ului pe un **server** la care ajunge oricine:
GitHub, GitLab sau serverul firmei. Fiecare programator are pe calculatorul lui o
copie completă, lucrează acolo și își trimite commit-urile pe server când sunt gata.

Ca să-ți iei copia, **clonezi** repository-ul:

```bash
git clone https://github.com/example/shop.git
```

Git face un folder cu numele repository-ului, `shop`, descarcă în el fiecare commit și
fiecare branch și trece pe branch-ul principal. Copia ta e un repository complet: tot
istoricul e pe calculatorul tău, nu doar cele mai noi fișiere.

### Unde e serverul

Într-o echipă adevărată, serverul are o adresă ca cea de mai sus. În cursul ăsta,
serverul echipei e un folder din home-ul tău, `~/server/cyberstars.git`, iar Git
vorbește cu el la fel:

```bash
git clone ~/server/shop.git
```

Un repository care se termină în `.git` e un repository **bare**: are istoricul, dar
nu are folder de lucru, pentru că nimeni nu lucrează direct pe server. Folderul pe
care Git îl face pentru copia ta nu mai are `.git` la final.

Poți da folderului alt nume, ca al doilea argument:
`git clone ~/server/shop.git my-shop`.

---

## Misiune: Copia ta

Clonează repository-ul echipei din `~/server/cyberstars.git` într-un folder numit
`cyberstars`, în folderul tău home.

**Rezultat așteptat**

`cyberstars` are fișierele echipei, iar `git log` acolo arată cele șase commit-uri ale
lor.
