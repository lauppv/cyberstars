Într-o aplicație de chat, scrii un mesaj și apeși Send. Pagina nu se albește ca să se încarce din nou: mesajul tău apare pur și simplu în chat. Multe formulare de pe web merg așa. Scriptul răspunde imediat, iar pagina rămâne unde e.

## Ce face browserul singur

Multe evenimente vin cu ceva ce browserul face singur după ele: **acțiunea implicită**. Un click pe un link deschide linkul. Evenimentul `submit` al unui formular trimite formularul și părăsește pagina. Întâi rulează ascultătorul tău, apoi are loc acțiunea implicită.

## `event.preventDefault()`

`event.preventDefault()` îi spune browserului: „de data asta, nu-ți face acțiunea implicită”. Într-un ascultător de `submit`, oprește trimiterea formularului:

```html preview
<form id="inscriere">
  <label for="porecla">Porecla</label>
  <input id="porecla" name="porecla" required />
  <button type="submit">Intra</button>
</form>
<p id="nota"></p>
<script>
  const porecla = document.querySelector("#porecla");
  const nota = document.querySelector("#nota");

  document.querySelector("#inscriere").addEventListener("submit", (event) => {
    event.preventDefault();
    nota.textContent = `Bine ai venit in club, ${porecla.value}!`;
  });
</script>
```

Scrie `Racheta` și dă click pe **Intra**. Pagina spune `Bine ai venit in club, Racheta!`, iar sub ea nu apare niciun rând `Formularul a fost trimis`: formularul n-a fost trimis. Acum scriptul hotărăște ce se întâmplă. (Mai încolo în curs, un script va trimite singur răspunsurile la server, fără să părăsească pagina.)

## Browserul tot verifică

`preventDefault` oprește trimiterea, nu și verificările browserului. Golește căsuța și dă click pe **Intra**. Browserul își arată mesajul: căsuța e obligatorie. A refuzat formularul înainte de orice eveniment `submit`, așa că pagina nu urează bun venit nimănui.

## Strică-l intenționat

Uită parantezele:

```js
event.preventDefault;
```

Dă click pe **Intra**. Pagina arată urarea de bun venit, iar apoi rândul de sub ea spune `Formularul a fost trimis: porecla=Racheta`. Nu apare nici vreo eroare. Fără paranteze, rândul doar numește funcția, iar nimic n-o apelează. `preventDefault()` are nevoie de `()` ca să ruleze.

---

## Misiune: Rezervat!

**Ce vei vedea**: scrie `Ida Moreau` și un email, alege zborul `SL-102` și o dată, apoi dă click pe **Book my seat**. Sub butoane, pagina spune:

```text
Seat booked for Ida Moreau on SL-102
```

Iar în consolă nu apare niciun rând `Formularul a fost trimis`.

Formularul tău încă pleacă la serverul stației când e trimis. Stația vrea ca pagina să-i răspundă pasagerului imediat, iar formularul să nu fie trimis.

- Formularul nu mai e trimis.
- În schimb, un element cu id-ul `confirmation`, sub butoanele formularului, spune `Seat booked for`, numele scris, `on` și codul zborului ales.
- Când browserul refuză formularul, `#confirmation` rămâne gol.
