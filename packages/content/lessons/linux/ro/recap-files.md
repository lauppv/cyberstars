Tot ce schimbă fișiere, într-un singur tabel:

| Comandă                      | Face                                             |
| ---------------------------- | ------------------------------------------------ |
| `mkdir -p a/b`               | creează foldere, și pe cele care lipsesc pe drum |
| `touch f`                    | creează un fișier gol sau îi mută ora la acum    |
| `cp f g`, `cp -r d e`        | copiază un fișier, un folder cu tot ce are în el |
| `mv f g`                     | redenumește sau mută un fișier sau un folder     |
| `rm f`, `rmdir d`, `rm -r d` | șterge un fișier, un folder gol, un folder plin  |
| `*.log`, `?`, `[ab]`         | multe nume într-un model, înlocuit de shell      |
| `ln -s target name`          | un al doilea nume care duce la țintă             |

Te uiți înainte să schimbi: întâi `ls`, apoi comanda, apoi iar `ls`.

---

## Misiune: De la zero

Începi acest server de la nimic: nu există încă `.cache-sync`. Construiește-l cum spune
misiunea și nu lăsa nimic altceva în el:

- `.cache-sync/notes/todo.txt`: un fișier gol.
- `.cache-sync/proof/cache-0001.tmp` și `cache-0002.tmp`: copii ale primei și celei de-a
  doua jumătăți a notiței lui Owen Pryce.
- `.cache-sync/proof/cache-0003.tmp`: o copie a listei de conturi liniștite.
- `.cache-sync/pay.conf`: un link către configurația de plăți a Halvenor.

Originalele rămân unde sunt.

**Rezultat așteptat**

`.cache-sync` conține exact ce spune lista, fiecare copie identică cu originalul ei, și
nimic altceva.
