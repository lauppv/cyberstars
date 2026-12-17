Un log crește la capăt: fiecare eveniment nou este o nouă ultimă linie. Așa că atunci
când ceva se strică, cele mai noi evenimente sunt ultimele linii, iar **tail** este
prima comandă pe care o scriu oamenii.

`tail` afișează ultimele 10 linii ale unui fișier, iar `-n` alege câte:

Încearcă în folderul de exercițiu de mai jos:

```playground
last
```

```bash
tail -n 3 orders.log
```

```text
10:41 order 5521 paid
10:44 order 5522 paid
10:45 order 5523 cancelled
```

Cele mai noi trei comenzi, ultima jos. `orders.log` are 14 linii; scrie
`tail orders.log` ca să le vezi pe ultimele zece.

Încă două moduri de a-l folosi:

| Comandă            | Face                                                                                  |
| ------------------ | ------------------------------------------------------------------------------------- |
| `tail -n +20 file` | afișează de la linia 20 până la capăt                                                 |
| `tail -f file`     | ține fișierul deschis și afișează fiecare linie nouă când e scrisă; Ctrl+C îl oprește |

În folderul de exercițiu, `tail -n +12 orders.log` afișează liniile 12-14: aceleași trei
comenzi. Cu `tail -f` adminii urmăresc un server în timp real. Îi trebuie un ecran care rămâne
deschis, așa că nu se potrivește cu terminalul de aici.

O linie din logul de acces al unui server web spune cine a cerut (o adresă), când, ce
pagină și ce a răspuns serverul: `200` înseamnă OK, `403` interzis, `404` negăsit.

---

## Misiune: A observat cineva?

Contul stagiarului a tot cerut pagini de pe site-ul băncii. Arată ultimele 20 de linii
din logul de acces al serverului web, cele mai noi evenimente, și vezi dacă serverul
l-a lăsat să intre.

**Rezultat așteptat**

Pe ecran sunt ultimele 20 de linii ale logului de acces și nimic altceva.
