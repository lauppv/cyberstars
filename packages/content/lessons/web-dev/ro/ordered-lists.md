Pașii unei rețete vin într-o ordine fixă. Spargi ouăle înainte să le bați și le bați înainte să ajungă în tigaie. Schimbă ordinea a doi pași și prăjitura nu iese. De asta pașii unei rețete au numere.

## `<ol>`

Când ordinea contează, folosește un `ol`: o **ordered list**, adică listă ordonată. Elementele ei sunt `li`-uri, ca într-un `ul`:

```html preview
<ol>
  <li>Sparge ouale</li>
  <li>Bate-le</li>
  <li>Toarna-le in tigaie</li>
</ol>
```

Browserul numerotează singur elementele.

## Nu scrie niciodată numerele

Să zicem că ai uitat un pas și îl adaugi la mijloc:

```html preview
<ol>
  <li>Sparge ouale</li>
  <li>Adauga un varf de sare</li>
  <li>Bate-le</li>
  <li>Toarna-le in tigaie</li>
</ol>
```

Fiecare număr de după el crește singur cu unu. Dacă ai fi scris „1.”, „2.”, „3.” în elemente, ar fi trebuit să repari de mână fiecare număr.

## `ul` sau `ol`?

Întreabă-te: dacă aș schimba locul a două elemente, ar fi greșit?

- O listă de cumpărături, membrii unui club: nu. Folosește `ul`.
- Pași, un top zece, un program în ordine: da. Folosește `ol`.

## Strică-l intenționat

Scrie chiar tu numerele, într-un `ol`:

```html preview
<ol>
  <li>1. Sparge ouale</li>
  <li>2. Bate-le</li>
</ol>
```

Acum fiecare număr apare de două ori. `ol`-ul își numerotează deja elementele.

---

## Misiune: Rutina de dimineață

**Ce vei vedea**: pe `crew.html`, după lista echipajului, o parte Morning Routine cu pași numerotați. De exemplu:

```text
Morning Routine

1. Check the oxygen readings
2. Water the greenhouse
3. Report to the commander
```

În fiecare dimineață, echipajul face aceleași lucruri, în aceeași ordine. Membrii noi ai echipajului trebuie să le știe.

- Adaugă o parte numită Morning Routine, cu un titlu la același nivel cu Crew.
- Chiar sub titlul ei, rutina e o listă numerotată.
- Lista are cel puțin trei pași.
