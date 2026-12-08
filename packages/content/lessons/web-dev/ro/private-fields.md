Casa de marcat a unui magazin are un sertar cu bani. Clienții plătesc la tejghea, iar casiera pune banii în sertar. Nimeni altcineva nu deschide sertarul, și e încuiat, așa că nici nu poate. Tejgheaua e pentru toată lumea. Sertarul e doar pentru magazin.

## Liniuța de jos e doar o rugăminte

Setterul păstrează rolul curățat în `_role`. Liniuța de jos spune „te rog, nu atinge”. Dar e doar o rugăminte. Orice cod poate scrie în continuare `vega._role = "   "` și poate sări peste setter, iar rolul dezordonat e înapoi.

## `#`: câmpuri private

Un nume care începe cu `#` e **privat**: doar codul din clasă îl poate citi sau scrie. Îl declari sus în corpul clasei:

```js
class Elev {
  #porecla;

  get porecla() {
    return this.#porecla;
  }

  set porecla(valoare) {
    const curata = String(valoare ?? "").trim();
    this.#porecla = curata === "" ? "Fara porecla" : curata;
  }
}

const ana = new Elev();
ana.porecla = " Ani";
console.log(ana.porecla);
console.log(Object.keys(ana));
```

```text
Ani
[]
```

Getterul și setterul ajung la `#porecla`, pentru că sunt în clasă. Afară, `Object.keys` nici măcar nu-l arată, iar `ana.#porecla` e o eroare. Singura intrare e setterul, așa că valoarea e mereu curată.

## Strică-l intenționat

Folosește `this.#porecla` în clasă fără să declari `#porecla;` sus. Browserul refuză tot fișierul: un câmp privat trebuie declarat întâi. Apoi încearcă `console.log(ana.#porecla)` în afara clasei. Primești același refuz, înainte să ruleze ceva.

---

## Misiune: Sub cheie

**Ce vei vedea**: panoul echipajului arată exact ca înainte, cu rolurile dezordonate curățate. Din afară, un membru al echipajului arată doar `name`-ul lui. Rolul îl citești și îl scrii în continuare ca `role`.

Rolul curățat ar trebui păstrat unde nimic din afara clasei nu-l poate schimba.

- `CrewMember` păstrează rolul într-un câmp privat, nu în `_role`.
- Getterul și setterul `role` merg ca înainte, așa că panoul echipajului arată la fel.

Un câmp privat îl declari sus în clasă, înainte să-l folosești.
