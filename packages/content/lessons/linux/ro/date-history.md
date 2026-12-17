Orice notiță despre un incident începe cu momentul în care s-a întâmplat. **date** afișează
data și ora:

Încearcă în terminalul de exercițiu de mai jos:

```playground
date
```

```bash
date
```

```text
Mon Nov 30 09:14:02 UTC 2026
```

Răspunsul tău e data și ora la care îl rulezi, în UTC, fusul orar pe care îl folosesc
serverele.

După un `+` îți alegi singur forma, cu coduri care încep cu `%`:

| Cod            | Afișează                           |
| -------------- | ---------------------------------- |
| `%Y` `%m` `%d` | anul, luna, ziua: `2026` `11` `30` |
| `%H:%M`        | orele și minutele                  |
| `%F`           | toată data ca `2026-11-30`         |
| `%A`           | numele zilei                       |

```playground
layout
```

```bash
date +%F
```

Afișează data de azi în acea formă. Încearcă și `date +%A` și `date +%H:%M`, apoi
`history`: fiecare comandă pe care ai scris-o aici, numerotată.

`2026-11-30` se sortează corect ca text, de aceea e forma de folosit în numele de fișiere.

**history** listează comenzile pe care le-ai scris în acest terminal, numerotate.
`history 5` le arată doar pe ultimele cinci. `!42` rulează din nou comanda cu numărul 42,
iar `!!` pe ultima: util, dar citește întâi ce va rula.

---

## Misiune: Notează

Începe notițele nopții:

1. Salvează data de azi, în forma `YYYY-MM-DD`, în `~/.cache-sync/notes/today.txt`.
2. Uită-te înapoi la ultimele zece comenzi pe care le-ai scris.

**Rezultat așteptat**

`.cache-sync/notes/today.txt` conține data de azi ca `YYYY-MM-DD`, făcută de `date`, iar
ultimele tale zece comenzi au fost pe ecran.
