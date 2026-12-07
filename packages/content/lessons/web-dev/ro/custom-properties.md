Clasa ta scrie o piesă de teatru, iar numele eroului apare în ea de cincizeci de ori: „Sam”. Cu o zi înainte de spectacol, profesoara spune că eroul se numește acum „Alex”. Treci prin toate cele cincizeci de replici și ratezi două. Dacă piesa ar fi spus o singură dată, sus, „eroul: Sam”, și apoi peste tot „eroul”, ai fi schimbat un singur rând. Și CSS poate numi o valoare o singură dată.

## Aceeași culoare, de multe ori

`style.css`-ul tău scrie albastrul închis al paginii în multe reguli: pagina, headerul, textul de pe butoanele galbene. Ca să-l schimbi, ar trebui să le găsești pe fiecare.

## `--nume`: o proprietate personalizată

O **proprietate personalizată** (în engleză, custom property) e o proprietate pe care o inventezi tu. Numele ei începe cu două liniuțe, `--`, și ține orice valoare:

```css
html {
  --brand: #e63946;
}
```

Singură, nu schimbă nimic pe pagină. E o valoare cu un nume, care așteaptă să fie folosită.

## `var()`: o folosești

`var()` pune valoarea unei proprietăți personalizate acolo unde o scrii:

```css preview
<style>
  /* show */
  html {
    --brand: #e63946;
  }

  h1 {
    color: var(--brand);
  }

  button {
    background-color: var(--brand);
    color: white;
    border: none;
    padding: 8px 16px;
  }
  /* /show */
</style>
<h1>Magazin de animale</h1>
<button type="button">Cumpara acum</button>
```

Titlul și butonul sunt amândouă roșii. Acum schimbă `#e63946` în `#2a9d8f`: amândouă se fac verzi deodată. O valoare, scrisă o dată, folosită de două ori.

## De ce pe `html`

O proprietate personalizată se **moștenește**, ca `color`: elementul care o are o dă mai departe la tot ce e în el. `html` ține toată pagina, așa că fiecare regulă a paginii poate folosi o proprietate pusă acolo. Pe multe site-uri vei vedea `:root` în loc de `html`. Pentru o pagină web e același element.

## Strică-l intenționat

Uită liniuțele din `var()`: `color: var(brand);`. Browserul nu știe nicio proprietate numită `brand`, așa că aruncă tot rândul, iar titlul ia culoarea pe care ar avea-o fără el. Apoi scrie `var(--Brand)`, cu B mare. Proprietăților personalizate le pasă de literele mari, așa că `--Brand` nu e `--brand` și nu se schimbă nimic nici de data asta.

---

## Misiune: Culorile site-ului, numite o dată

**Ce vei vedea**: site-ul arată exact ca acum. Dar în partea de sus a `style.css`, cele șase culori principale sunt scrise o singură dată, fiecare cu un nume, iar fiecare regulă care folosește una dintre ele îi folosește numele.

Stația vrea să încerce într-o zi alte culori pe site. Azi, albastrul închis, galbenul și celelalte sunt scrise în multe locuri.

- Pe rădăcina paginii, `html`, șase proprietăți personalizate țin culorile site-ului:
  - `--page-bg`: fundalul paginii (`#0b1d3a`);
  - `--text`: textul (`#f0f4ff`);
  - `--card-bg`: fundalul cardurilor (`#13294f`);
  - `--accent`: galbenul (`#ffd166`);
  - `--heading`: albastrul titlurilor (`#8ecbff`);
  - `--link`: verdele linkurilor (`#5fd3c6`).
- Fiecare regulă din `style.css` care folosește una dintre culorile astea folosește în locul ei proprietatea ei personalizată.
- Asta înseamnă pagina și headerul ei, textul și paragrafele, titlurile cele mai mari și numerele cardurilor, titlurile, linkurile și fiecare card: al echipajului, al wiki-ului, al paginii de bord și zilele săptămânii.
- Site-ul arată ca înainte.

Treci prin `style.css` de sus până jos și caută fiecare dintre cele șase culori.
