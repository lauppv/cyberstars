```message
Lukas: Bine ai venit la treaba adevărată! Până acum ai avut propria copie a proiectului. De azi îl împărțim toți prin serverul nostru, în ~/server. Atenție, acolo e încă și site-ul de anul trecut: nu-l mai folosește nimeni.
```

Până acum, repository-ul a stat doar pe calculatorul tău. O echipă adevărată ține o
copie comună a lui pe un **server**, un calculator la care poate ajunge oricine prin
internet. Poate fi un site ca GitHub sau GitLab, sau un calculator al firmei. Fiecare
programator are o copie întreagă pe calculatorul lui, lucrează acolo și își trimite
commit-urile pe server când e gata. Serverul e ca un caiet comun al echipei, iar fiecare
are o copie acasă.

Ca să-ți iei copia, **clonezi** repository-ul. O clonă e o copie exactă:

```bash
git clone https://github.com/example/shop.git
```

Git face un folder cu numele repository-ului, aici `shop`, descarcă în el fiecare commit
și fiecare branch și trece pe branch-ul principal. Copia ta e un repository întreg: tot
istoricul e pe calculatorul tău, nu doar cele mai noi fișiere. Ai putea lucra mai departe
chiar și fără internet.

### Unde e serverul

Într-o echipă adevărată, serverul are o adresă ca cea de mai sus. În cursul ăsta,
serverul echipei e un folder din folderul tău personal, `~/server/cyberstars.git`, iar
Git vorbește cu el la fel:

```bash
git clone ~/server/practice.git
```

Încearcă în locul de joacă. Folderul lui de server ține un repository de exerciții,
`~/server/practice.git`:

```playground
server
```

```text
Cloning into 'practice'...
done.
```

Apoi `ls practice` îi arată fișierele. Un repository al cărui nume se termină în `.git`
e un repository **bare** (gol): are
istoricul, dar nu are folder de lucru, pentru că nimeni nu lucrează chiar pe server.
Folderul pe care Git îl face pentru copia ta pierde `.git` din nume.

Îi poți da folderului alt nume, ca al doilea argument:
`git clone ~/server/practice.git my-practice`.

---

## Misiune: Copia ta

Fă-ți propria copie a repository-ului pe care echipa îl folosește azi, în folderul tău home.

**Rezultat așteptat**

Un folder `cyberstars` are fișierele echipei, iar `git log` acolo arată cele șase commit-uri ale lor.
