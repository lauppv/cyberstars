Comanzi o carte online și vine coletul. Îl deschizi, iar înăuntru e un bilet: „Ne pare rău, cartea s-a epuizat.” Coletul a ajuns, deci livrarea a mers, dar n-ai primit ce ai cerut. Un răspuns de la `fetch` poate fi ca biletul ăsta.

## Un răspuns poate fi o eroare

`fetch` îți dă un răspuns de fiecare dată când celălalt calculator răspunde, chiar și când răspunde „n-am nimic pentru tine” (`404`) sau „sunt stricat acum” (`500`). Promise-ul lui dă greș doar când nu vine deloc niciun răspuns.

Așa că un script care citește fiecare răspuns ca date dă de necaz. API-ul de exersat are o adresă care dă mereu greș, ca s-o poți încerca:

```text
https://cyberstars.app/api/practice/broken
```

Deschide-o într-un tab. Răspunde `{"error": "The tracker is down for repairs. Try again later."}`: un obiect, nu o listă de nave. Un `for...of` peste el aruncă o eroare: `ships is not iterable`.

## `response.ok`

Fiecare răspuns are `ok`: `true` pentru un status de la 200 la 299 și `false` pentru orice altceva. Verifică-l înainte să citești datele:

```js
const raspuns = await fetch("https://school.example/news");
if (!raspuns.ok) {
  randStiri.textContent = `Azi nu sunt stiri: ${raspuns.status}`;
  return;
}
const stiri = await raspuns.json();
```

`return` încheie funcția chiar acolo, așa că nimic de după el nu rulează la o eroare.

Cu două răspunsuri de la `Promise.all`, amândouă trebuie să fie ok. `find` îți dă primul care nu e:

```js
const esuat = raspunsuri.find((raspuns) => !raspuns.ok);
```

`esuat` e `undefined` când totul a mers bine, iar dacă nu, e răspunsul care a dat greș, cu `status`-ul lui.

## Strică-l intenționat

Scrie verificarea, dar uită `return`. Rândul spune eroarea, apoi scriptul merge mai departe și citește eroarea ca date, iar consola arată `ships is not iterable`. Apoi verifică doar primul răspuns. Când răspunsul echipajului dă greș, trackerul arată navele și „undefined crew members”.

---

## Misiune: În reparații

**Ce vei vedea**: când un răspuns e o eroare, ca `500`, rândul spune:

```text
The tracker didn't answer: 500
```

Nu apar carduri și nici rândul echipajului, iar consola nu arată nicio eroare.

Trackerul ar trebui să vadă când API-ul de exersat răspunde cu o eroare și să spună asta.

- Când răspunsul pentru nave sau cel pentru echipaj nu e ok, `loadShips` scrie în `#tracker-status` `The tracker didn't answer: `, apoi statusul răspunsului aceluia.
- Apoi se oprește acolo.
- Când amândouă sunt ok, trackerul își arată cardurile și rândurile ca înainte.

Fără `return`, funcția merge mai departe după verificare.
