Nicio teorie nouă, doar o provocare care folosește JavaScript-ul din partea asta: citirea unei căsuțe, evenimentele `input` și `change`, `submit` și `preventDefault`, `trim`, `includes` și prietenii lui, `slice` și `indexOf`, expresiile regulate și `test`, `pattern`, un mesaj lângă căsuța lui, `setCustomValidity`, `aria-describedby` și `aria-invalid`.

De data asta, nimeni nu-ți spune ce rânduri să scrii. Citește de ce are nevoie pasagerul și pune totul cap la cap singur. Când nu ești sigur cum să faci o parte, deschide din nou lecția din care vine.

---

## Misiune: Ajutor cu ecusonul

**Ce vei vedea**: scrie `OS482` în căsuța pentru numărul ecusonului, apoi apasă Tab ca să treci la căsuța următoare. Chiar sub căsuța pentru numărul ecusonului, pagina spune:

```text
Two capital letters and four digits, like OS4821
```

Întoarce-te, schimbă-l în `OS4821` și ieși din nou din căsuță: mesajul a dispărut.

Browserul refuză un număr de ecuson greșit, dar doar când pasagerul dă click pe **Book my seat**, iar bula lui dispare după o clipă. Stația vrea ca, imediat ce pasagerul iese din căsuța pentru numărul ecusonului, ea să se explice singură, în cuvinte care rămân.

- Imediat după căsuța pentru numărul ecusonului, adaugă un element cu id-ul `badge-error`. E gol când se deschide pagina.
- Când pasagerul iese din căsuța pentru numărul ecusonului cu un număr care nu e două litere mari și patru cifre, spune `Two capital letters and four digits, like OS4821`.
- Când pasagerul iese din căsuță cu un număr corect, mesajul dispare.
- Un cititor de ecran citește mesajul odată cu căsuța pentru numărul ecusonului.
- Un cititor de ecran aude că o căsuță e greșită cât timp apare mesajul, și doar atunci.
- Tot restul formularului și al tichetului merge ca înainte.

Un formular refuzat de browser nu primește niciodată evenimentul `submit`.
