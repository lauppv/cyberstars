Completezi un formular lung de înscriere și apeși butonul de jos. Apare un rând roșu: „Ceva nu e bine.” Care căsuță? Derulezi în sus și în jos ca s-o cauți. Un formular bun pune fiecare mesaj chiar lângă căsuța despre care e, ca să vezi imediat ce ai de reparat și unde.

## Un loc pentru mesaj

Dă-i mesajului propriul element, imediat după căsuța lui, gol la început:

```html
<label for="porecla">Porecla</label>
<input id="porecla" name="porecla" required />
<p id="porecla-eroare"></p>
```

Un paragraf gol nu arată nimic. Scriptul scrie în el când răspunsul e greșit.

## Scrie-l și scoate-l

Clubul vrea porecle fără spații în ele. Browserul nu poate verifica asta cu `required`, așa că o face scriptul, când formularul e trimis:

```html preview
<form id="inscriere">
  <label for="porecla">Porecla</label>
  <input id="porecla" name="porecla" required />
  <p id="porecla-eroare"></p>
  <button type="submit">Intra</button>
</form>
<p id="bun-venit"></p>
<script>
  const porecla = document.querySelector("#porecla");
  const poreclaEroare = document.querySelector("#porecla-eroare");
  const bunVenit = document.querySelector("#bun-venit");

  document.querySelector("#inscriere").addEventListener("submit", (event) => {
    event.preventDefault();
    if (porecla.value.includes(" ")) {
      poreclaEroare.textContent = "O porecla nu are spatii";
      bunVenit.textContent = "";
    } else {
      poreclaEroare.textContent = "";
      bunVenit.textContent = `Bine ai venit, ${porecla.value}!`;
    }
  });
</script>
```

Scrie `Racheta Mare` și dă click pe **Intra**. Sub căsuță, pagina spune `O porecla nu are spatii`. Schimb-o în `RachetaMare` și dă click din nou. Mesajul a dispărut, iar pagina spune `Bine ai venit, RachetaMare!`.

`else` face două treburi. Îi urează bun venit vizitatorului și golește mesajul, cu `textContent = ""`. Și `if` face două treburi. Scrie mesajul și golește urarea de bun venit de la o încercare de mai devreme, ca pagina să nu le spună niciodată pe amândouă deodată.

## Strică-l intenționat

Lasă deoparte rândul care golește mesajul:

```js
} else {
  bunVenit.textContent = `Bine ai venit, ${porecla.value}!`;
}
```

Scrie `Racheta Mare` și dă click. Apoi schimb-o în `RachetaMare` și dă click din nou. Pagina spune `Bine ai venit, RachetaMare!` și tot `O porecla nu are spatii` sub căsuță. Vizitatorul a reparat greșeala, dar pagina spune că n-a reparat-o. Când scrii un mesaj, trebuie să-l și scoți.

---

## Misiune: Lângă nume

**Ce vei vedea**: rezervă cu trei spații în loc de nume. Chiar sub căsuța pentru nume, pagina spune `Please write your name`, iar sub butoane nu apare nimic. Scrie `Ida Moreau` și rezervă din nou: mesajul a dispărut, iar sub butoane pagina spune `Seat booked for Ida Moreau on SL-102`.

Când un pasager rezervă cu un nume făcut doar din spații, pagina ta spune `Please write your name` sub butoane, departe de căsuța pentru nume. Un pasager s-ar putea să nici nu-l vadă acolo.

- Imediat după căsuța pentru nume, adaugă un element cu id-ul `passenger-error`. E gol când se deschide pagina.
- Spune `Please write your name` când un pasager rezervă cu un nume făcut doar din spații.
- Atunci `#confirmation` e gol, chiar și după o rezervare de mai devreme.
- Când un pasager rezervă cu un nume adevărat, `#passenger-error` e din nou gol.
