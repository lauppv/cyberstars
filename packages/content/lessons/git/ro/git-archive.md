```message
Lukas: Pagina de descărcare are nevoie de versiunea 2.0 într-un singur fișier: ~/cyberstars-2.0.tar.gz, cu totul într-un folder cyberstars-2.0. Doar fișierele site-ului, fără .git.
Lukas: După aia despachetează-l în ~/check și uită-te, înainte să-l pun online.
```

Ca oamenii să poată descărca o versiune, o împachetezi într-un singur fișier. Dacă ai
împacheta folderul de mână, ai lua ce e în el chiar acum: schimbările tale care nu sunt
în commit, fișierele pe care Git le ignoră și chiar `.git`. **git archive** împachetează
în schimb un commit, exact cum a fost pus în commit:

```bash
git archive --format=tar.gz --prefix=cyberstars-2.0/ -o ~/cyberstars-2.0.tar.gz v2.0
```

E o comandă lungă, așa că iat-o bucată cu bucată:

| Bucata                       | Înseamnă                                         |
| ---------------------------- | ------------------------------------------------ |
| `--format=tar.gz`            | un fișier tar comprimat cu gzip (merge și `zip`) |
| `--prefix=cyberstars-2.0/`   | fiecare fișier în folderul ăsta, terminat cu `/` |
| `-o ~/cyberstars-2.0.tar.gz` | unde să-l scrie                                  |
| `v2.0`                       | ce commit: un tag, un branch sau un id           |

Un fișier `.tar.gz` înseamnă multe fișiere puse laolaltă (tar) și apoi micșorate (gzip),
ca o arhivă zip. Ca să-l despachetezi, folosește `tar` cu `-x` (extrage), `-z` (gzip),
`-f` (fișierul) și `-C` pentru folderul în care despachetezi, care trebuie să existe:

```bash
mkdir ~/check
tar -xzf ~/cyberstars-2.0.tar.gz -C ~/check
```

---

## Misiune: Versiunea 2.0 de descărcat

Fă `~/cyberstars-2.0.tar.gz` din tag-ul `v2.0`, cu fiecare fișier într-un folder
`cyberstars-2.0`. Despachetează-l în `~/check`.

**Rezultat așteptat**

Arhiva există, iar `~/check/cyberstars-2.0` are site-ul cum era la `v2.0`: `VERSION`
zice `2.0.0`, fără `search.html` venit mai târziu, fără schimbarea ta fără commit și
fără `.git`.
