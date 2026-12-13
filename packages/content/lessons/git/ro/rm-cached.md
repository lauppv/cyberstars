```message
Diego: Of. Săptămâna trecută am făcut commit la config.local și în el e parola mea de la baza de date. Îl poți scoate din proiect? Am nevoie în continuare de fișier pe calculatorul meu.
Lukas: Și ai grijă să nu-i mai facă nimeni commit.
```

`.gitignore` merge doar pentru fișierele pe care Git încă nu le urmărește. Un fișier
care e deja într-un commit rămâne urmărit, chiar dacă îi adaugi numele în `.gitignore`.

Ca Git să nu-l mai urmărească, îl scoți din repository, dar nu și din folder:

```bash
git rm --cached secrets.txt
```

`--cached` înseamnă „doar din zona de staging”. Fără el, `git rm` șterge fișierul și
din folderul tău. Scoaterea e pusă în staging, așa că următorul commit scoate fișierul
din proiect. Adaugă-i numele în `.gitignore` în același commit, ca să nu se întoarcă
din greșeală.

### Commit-urile vechi încă îl au

Fișierul rămâne în commit-urile vechi. Oricine le poate deschide și îl poate citi. Cu
o parolă adevărată, singura rezolvare sigură e să schimbi parola. Se poate rescrie tot
istoricul, dar e o treabă mare pentru toată echipa, iar parola a fost deja văzută.

---

## Misiune: Rămâne la tine

Scoate `config.local` din proiect, dar lasă-l în folderul tău. Fă ca Git să-l ignore de
acum înainte și fă commit la ambele schimbări.

**Rezultat așteptat**

`config.local` e tot în folder, commit-ul tău nou îl scoate din proiect, iar
`git status` spune că folderul de lucru e curat.
