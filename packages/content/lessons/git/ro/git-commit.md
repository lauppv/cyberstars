```message
Camille: Mersi! file4 e în staging. Faci tu commit-ul? Pune-i numele "Add file4", așa denumim lucrurile aici.
```

În lecția trecută ai pus `file4` în zona de staging, cutia cu lucrurile care intră
în următorul commit. Acum e momentul să închizi cutia și s-o salvezi în istoric. Asta
face **git commit**: ia tot ce e în zona de staging și face din ele un commit nou, o
nouă poză a proiectului.

```bash
git commit -m "Add note4"
```

Un commit are nevoie de patru lucruri. Hai să vedem de unde ia Git fiecare:

- **fișierele**: din zona de staging, și doar de acolo;
- **numele și emailul tău**: din `git config`, pe care l-ai setat în a doua lecție;
- **data**: din ceasul calculatorului;
- **mesajul**: de la tine. E textul de după `-m`.

`-m` vine de la „message” (mesaj). Ghilimelele din jurul mesajului sunt necesare pentru
că are spații în el. Fără `-m`, Git ar deschide un editor de text și ar aștepta să scrii
mesajul acolo. Terminalul ăsta n-are editor de text, așa că dă mereu `-m`.

### Ce răspunde Git

În locul de joacă, `note4` așteaptă în zona de staging a repo-ului de exerciții,
cum l-ai lăsat în lecția trecută. Fă commit-ul acolo:

```playground
staged
```

```text
[main 331d5b9] Add note4
 1 file changed, 1 insertion(+)
 create mode 100644 note4
```

Hai să-l citim:

- `main` e linia de istoric pe care a ajuns commit-ul nou;
- `331d5b9` e id-ul scurt al commit-ului nou. Git tocmai l-a calculat, din commit, cu
  tot cu data și ora, așa că al tău e altul;
- urmează mesajul tău;
- al doilea rând numără ce s-a schimbat: un fișier, un rând adăugat (`+`). Când
  schimbi un rând, Git îl numără ca rândul vechi șters (`-`) și rândul nou adăugat;
- `create mode 100644 note4` spune că fișierul e nou în commit-ul ăsta. Numărul
  e felul fișierului, unul obișnuit: îl poți ignora.

### Un mesaj bun

Echipa îți va citi mesajul în `git log` ani de zile, așa că trebuie să fie ușor de
înțeles:

- spune ce face commit-ul, începând cu un verb: "Add the contact page", "Fix the footer
  link". Nu "changes" sau "stuff", care nu spun nimic nimănui;
- ține-l scurt: un rând, cel mult vreo 50 de caractere;
- un commit, o idee. Două schimbări care n-au legătură între ele înseamnă două
  commit-uri.

### Ce se întâmplă în istoric

Istoricul se poate desena ca niște puncte pe o linie, câte un punct pentru fiecare
commit, cu cel mai nou sus. Când faci un commit, apare sus un punct nou. O linie îl leagă
de punctul de dedesubt, commit-ul care a venit chiar înaintea lui. Git îl numește
**părintele** lui. Fiecare commit își ține minte părintele, și așa formează commit-urile
un lanț, istoricul.

Numele `main` urcă singur la commit-ul tău nou. Stă mereu pe cel mai nou commit al liniei
lui. `HEAD` înseamnă „ești aici”. E pe `main`, așa că urcă odată cu el.

Înainte să rulezi comanda în terminalul tău, încearcă să ghicești cum va arăta istoricul:

```guess
{
  "command": "git commit -m \"Add file4\"",
  "answer": 0,
  "why": "Un commit e un punct nou deasupra celui dinainte, iar main urcă la el. HEAD stă pe main, așa că urcă și el.",
  "choices": [
    {
      "commits": [
        {
          "id": "c4",
          "parents": [
            "c3"
          ],
          "subject": "Add file4"
        },
        {
          "id": "c3",
          "parents": [
            "c2"
          ],
          "subject": "Change file2"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Change file3"
        },
        {
          "id": "c1",
          "parents": [],
          "subject": "Change file1"
        }
      ],
      "branches": {
        "main": "c4"
      },
      "head": "main"
    },
    {
      "commits": [
        {
          "id": "c3",
          "parents": [
            "c2"
          ],
          "subject": "Change file2"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Change file3"
        },
        {
          "id": "c1",
          "parents": [],
          "subject": "Change file1"
        }
      ],
      "branches": {
        "main": "c3"
      },
      "head": "main"
    },
    {
      "commits": [
        {
          "id": "c4",
          "parents": [
            "c3"
          ],
          "subject": "Add file4"
        },
        {
          "id": "c3",
          "parents": [
            "c2"
          ],
          "subject": "Change file2"
        },
        {
          "id": "c2",
          "parents": [
            "c1"
          ],
          "subject": "Change file3"
        },
        {
          "id": "c1",
          "parents": [],
          "subject": "Change file1"
        }
      ],
      "branches": {
        "main": "c3"
      },
      "head": "c4"
    }
  ]
}
```

Și fișierul? Înainte de commit, `git status` arată `file4` la "Changes to be
committed". După commit spune "nothing to commit, working tree clean", pentru că fișierul
e acum în commit.

---

## Misiune: Primul tău commit

Salvează în istoric `file4`, care e deja în staging, cu mesajul `Add file4`.

**Rezultat așteptat**

Git îți răspunde cu numele commit-ului tău nou, iar `git status` spune
"nothing to commit, working tree clean".
