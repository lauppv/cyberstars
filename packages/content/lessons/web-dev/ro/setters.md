La ghișeul unei biblioteci, nu pui tu cărțile pe rafturi. Le predai, iar bibliotecara le verifică întâi: e a noastră, lipsește vreo pagină, pe ce raft merge? Abia apoi e pusă cartea la locul ei. Și o valoare poate avea un ghișeu ca ăsta.

## Date dezordonate

API-urile nu sunt mereu ordonate. Un rol poate veni ca `"  Pilot  "`, cu spații în jurul lui, sau ca `""`, gol. Scris așa cum e, panoul echipajului ar arăta `Orion,   Pilot` sau `Lyra, `. L-ai putea curăța în panou. Dar atunci fiecare altă pagină care folosește un membru al echipajului trebuie să-și amintească să-l curețe și ea.

## Un setter

Un **setter** e o metodă care rulează când o valoare e **scrisă**. Scrie `set` în fața ei. Primește noua valoare ca parametru și decide ce păstrează:

```js
class Elev {
  get porecla() {
    return this._porecla;
  }

  set porecla(valoare) {
    const curata = String(valoare ?? "").trim();
    this._porecla = curata === "" ? "Fara porecla" : curata;
  }
}

const ana = new Elev();
ana.porecla = "  Ani ";
console.log(ana.porecla);
ana.porecla = "";
console.log(ana.porecla);
```

```text
Ani
Fara porecla
```

`ana.porecla = ...` arată ca o atribuire simplă, dar rulează setterul. Valoarea curățată e păstrată sub alt nume, `_porecla`, iar getterul cu același nume o dă înapoi. Un setter vine aproape mereu cu getterul lui.

Și `this.porecla = porecla` din constructor trece prin setter. Așa că un obiect nou e curat de la început și rămâne curat după fiecare schimbare.

## Strică-l intenționat

În setter, scrie `this.porecla = curata;` în loc de `this._porecla`. Scrierea lui `porecla` rulează din nou setterul, care scrie din nou `porecla`, iar și iar. Browserul renunță: `too much recursion`, adică o funcție care se apelează pe ea însăși la nesfârșit. De-asta valoarea e păstrată sub un nume al ei. Apoi scoate getterul. `ana.porecla` e `undefined`, pentru că nu mai rămâne niciun fel de a o citi.

---

## Misiune: Roluri curate

**Ce vei vedea**: dacă API-ul trimite rolul lui Orion ca `"  Pilot  "` și pe al Lyrei ca `""`, panoul echipajului arată `Orion, Pilot` și `Lyra, Crew`.

Panoul echipajului ar trebui să arate fiecare rol curat, orice ar trimite API-ul.

- `CrewMember` are un setter `role`.
- Păstrează rolul fără spațiile de la capete.
- Când nu mai rămâne nimic, păstrează `Crew`.
- `CrewMember` are un getter `role` care dă rolul înapoi.
- Un rol e curățat când e făcut un membru al echipajului și de fiecare dată când e scris mai târziu.
- Cu roluri curate, panoul echipajului arată ca înainte.

Setterul păstrează valoarea sub alt nume, altfel se apelează pe el însuși.
