```message
Lukas: Am mutat serverul azi-noapte, acum e în ~/server. Copia ta îl caută încă în locul vechi, deci fetch și push nu vor merge. Poți să repari asta? Păstrează numele origin, ca toată lumea.
```

Să scrii de fiecare dată adresa întreagă a unui server ar fi obositor. Așa că
repository-ul tău dă fiecărui server cu care vorbește un nume scurt, ca un contact din
telefon. Acestea se numesc **remote-uri**: „remote” înseamnă departe. Când clonezi, Git
adaugă unul pentru tine, numit **origin**, care arată spre serverul de pe care ai
clonat.

`git remote -v` le arată, cu adresele lor (`-v` vine de la „verbose”, adică spune mai
mult):

Iată-l în locul de joacă, într-o copie clonată de pe serverul de exerciții:

```playground
cloned
```

```bash
git remote -v
```

```text
origin	/home/student/server/practice.git (fetch)
origin	/home/student/server/practice.git (push)
```

Fiecare remote apare de două ori: o dată pentru a lua commit-uri de la el (fetch) și o
dată pentru a-i trimite commit-uri (push). De obicei ambele sunt aceeași adresă. Aici e un folder, `~/server/practice.git`, scris
întreg, cu tot cu folderul tău personal.

Ca să adaugi un remote, dă-i un nume și o adresă:

```bash
git remote add origin https://github.com/example/shop.git
```

De acum, `origin` înseamnă adresa aceea în fiecare comandă. Numele `origin` e doar un
obicei, dar unul atât de puternic încât fiecare ghid și fiecare coleg se așteaptă la el.

`git remote remove <name>` scoate un remote, iar `git remote set-url <name> <address>`
îi schimbă adresa.

---

## Misiune: Din nou în legătură

Fă ca repository-ul tău `cyberstars` să vorbească din nou cu serverul echipei, sub numele `origin`.

**Rezultat așteptat**

`git remote -v` arată `origin` cu adresa nouă a serverului, și e singurul remote.
