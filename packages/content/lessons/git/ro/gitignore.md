```message
Lukas: Serverul scrie fișiere de log în proiect, iar .env conține parola bazei de date. Niciunul nu trebuie să ajungă vreodată într-un commit. Poți face ca Git să nu le mai arate?
```

Unele fișiere stau în folderul proiectului, dar nu trebuie să ajungă niciodată în
istoric: loguri pe care le scrie aplicația, fișiere cu parole, lucruri pe care le face
calculatorul tău. Git le poate ignora.

Le scrii într-un fișier numit **.gitignore**, în rădăcina repository-ului, câte un
tipar pe rând:

```text
*.tmp
build/
secrets.txt
```

- `secrets.txt` ignoră fișierul ăsta, în orice folder;
- `*.tmp` ignoră orice fișier al cărui nume se termină în `.tmp`. `*` înseamnă „orice
  caractere”;
- `build/` ignoră un folder întreg.

Un fișier ignorat dispare din `git status`, iar `git add .` îl sare. Fișierul e tot în
folder, doar că Git nu se mai uită la el.

`.gitignore` e și el un fișier obișnuit și îi faci commit. Așa toată echipa ignoră
aceleași fișiere.

### Faci fișierul

Îl poți scrie în panoul de fișiere de lângă terminal sau chiar din terminal: `printf`
scrie text într-un fișier, iar `\n` începe un rând nou:

```bash
printf '*.tmp\nbuild/\n' > .gitignore
```

Apoi verifici cu `git status`: ce ai listat a dispărut, iar `.gitignore` apare ca fișier
nou.

---

## Misiune: Nevăzute

Fă ca Git să ignore toate fișierele de log ale proiectului, oriunde ar fi, și `.env`.
Fă commit la `.gitignore`.

**Rezultat așteptat**

`git status` spune că folderul de lucru e curat, iar commit-ul tău nou conține
`.gitignore` și nimic altceva.
