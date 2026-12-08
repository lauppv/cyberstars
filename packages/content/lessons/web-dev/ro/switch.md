Un automat de gustări are un cod pentru fiecare loc: A1 dă apă, A2 dă suc, B1 dă chipsuri. Scrii un cod, iar automatul găsește locul care se potrivește. O singură valoare, multe răspunsuri posibile, fiecare scris lângă codul lui.

## `switch`

`switch` compară o valoare cu o listă de cazuri:

```js
const cod = "A2";
switch (cod) {
  case "A1":
    console.log("Apa");
    break;
  case "A2":
    console.log("Suc");
    break;
  case "B1":
    console.log("Chipsuri");
    break;
  default:
    console.log("Nu exista locul asta");
}
```

```text
Suc
```

Iată cum se citește:

1. `switch (cod)` ia valoarea de comparat: `"A2"`.
2. Fiecare `case` are o valoare. JavaScript compară valoarea din `switch` cu fiecare dintre ele, folosind `===`, de sus în jos, până se potrivește una: `case "A2"`.
3. Rândurile de sub acel caz rulează până la `break`. `break` sare afară din `switch`.
4. `default` rulează când nu se potrivește niciun caz. Schimbă primul rând în `const cod = "C9";`, iar consola spune `Nu exista locul asta`.

Face aceeași treabă ca un șir de `else if` care întreabă `cod === "A1"`, `cod === "A2"` și așa mai departe. Când fiecare întrebare compară aceeași valoare, `switch` se citește mai ușor.

## Într-o pagină

```html preview
<label for="zi">Ziua clubului</label>
<select id="zi">
  <option value="">Alege o zi</option>
  <option value="lun">Luni</option>
  <option value="mie">Miercuri</option>
  <option value="vin">Vineri</option>
</select>
<p>Activitate: <span id="activitate">Alege intai o zi</span></p>
<script>
  const zi = document.querySelector("#zi");
  const activitate = document.querySelector("#activitate");

  zi.addEventListener("change", () => {
    switch (zi.value) {
      case "lun":
        activitate.textContent = "Sah";
        break;
      case "mie":
        activitate.textContent = "Roboti";
        break;
      case "vin":
        activitate.textContent = "Seara de film";
        break;
      default:
        activitate.textContent = "Alege intai o zi";
    }
  });
</script>
```

Alege **Miercuri**: pagina spune `Activitate: Roboti`. Alege din nou **Alege o zi**: nu se potrivește niciun caz, așa că `default` scrie `Alege intai o zi`.

## Strică-l intenționat

Scoate `break` de la `"A2"`:

```js
switch (cod) {
  case "A1":
    console.log("Apa");
    break;
  case "A2":
    console.log("Suc");
  case "B1":
    console.log("Chipsuri");
    break;
  default:
    console.log("Nu exista locul asta");
}
```

```text
Suc
Chipsuri
```

Fără `break`, JavaScript nu se oprește la capătul cazului. Rulează și rândurile cazului următor, fără să-i verifice valoarea, până dă de un `break`. Așa că încheie fiecare caz cu `break`.

---

## Misiune: Încotro?

**Ce vei vedea**: când se deschide pagina, tichetul spune `Going to: No flight yet`. Alege zborul `SL-102`, iar el spune `Going to: Mars Relay`.

Tichetul tău arată codul zborului, ca `SL-102`. Un pasager vrea să citească unde merge.

- Pe tichet, un element cu id-ul `pass-destination` arată unde merge zborul ales, așa cum spune lista.
- `SL-101` e `Moon Base`, `SL-102` e `Mars Relay`, `SL-103` e `Europa Outpost`, `SL-104` e `Lunar Gateway`, iar `SL-105` e `Orbital Yard`.
- Fără niciun zbor ales, spune `No flight yet`: când se deschide pagina și când pasagerul alege din nou **Pick a flight**.
- `#pass-flight` arată în continuare codul.
