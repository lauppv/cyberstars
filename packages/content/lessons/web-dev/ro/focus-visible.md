În lecția despre focus, le-ai dat linkurilor un inel pentru cei care se mișcă cu tasta Tab. Acum dă click pe un link cu mouse-ul: apare și inelul. Pentru cineva cu mouse, un inel după un click arată ca o greșeală. Așa că unele site-uri scot inelul, iar atunci cei cu tastatura nu mai văd unde sunt. Există un răspuns mai bun: un inel doar pentru tastatură.

## `:focus-visible`

```css preview
<style>
  /* show */
  button:focus-visible {
    outline: 3px solid gold;
  }
  /* /show */
</style>
<button>Porneste</button>
<button>Pauza</button>
<button>Opreste</button>
```

Dă click pe un buton cu mouse-ul: niciun inel. Acum apasă Tab: inelul apare pe butonul pe care ești și se mută la fiecare apăsare.

`:focus-visible` înseamnă „are focusul, iar browserul crede că vizitatorul ar trebui să-l vadă”. Browserul decide. După un click, vizitatorul știe unde e. După Tab, are nevoie de inel.

## O căsuță în care scrii

Într-o căsuță în care scrii, inelul apare chiar și după un click:

```css preview
<style>
  /* show */
  input:focus-visible {
    outline: 3px solid gold;
  }
  /* /show */
</style>
<label for="porecla">Porecla</label>
<input id="porecla" />
<input type="checkbox" id="noutati" />
<label for="noutati">Trimite-mi noutatile clubului</label>
```

Dă click în căsuța pentru poreclă: vezi un inel. Browserul știe că urmează să scrii acolo, așa că arată unde vor merge literele. Acum dă click pe căsuța de bifat: niciun inel. Apasă Shift+Tab: inelul se întoarce la căsuța pentru poreclă. Apasă Tab: focusul merge din nou la căsuța de bifat, iar de data asta inelul apare.

## Strică-l intenționat

Folosește în schimb `:focus`:

```css preview
<style>
  /* show */
  button:focus {
    outline: 3px solid gold;
  }
  /* /show */
</style>
<button>Porneste</button>
<button>Pauza</button>
<button>Opreste</button>
```

Dă click pe un buton: inelul apare și rămâne până dai click în altă parte. Cu `:focus-visible`, cei cu mouse nu primesc inelul ăsta.

Și ca în lecția despre focus: nu scoate niciodată inelul cu `outline: none`. Fără el, cineva cu tastatura nu vede unde e.

---

## Misiune: Un inel pentru tastatură

**Ce vei vedea**: dă click în căsuța pentru nume și apasă Tab. Căsuța pentru email primește un inel gros, într-o culoare aleasă de tine. Dă click cu mouse-ul pe un buton rotund sau pe butonul Clear the form: niciun inel.

Formularul tău de rezervare folosește inelul subțire al browserului, greu de văzut pe pagina albastru-noapte.

- O căsuță, lista de zboruri, căsuța pentru note sau un buton la care ajungi cu Tab primește un inel (un outline).
- Inelul e gros de cel puțin 2 pixeli, într-un stil ales de tine, nu cel al browserului.
- Un click cu mouse-ul pe un buton rotund, pe o căsuță de bifat sau pe un buton nu desenează niciun inel.
