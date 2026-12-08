Ai scris vreodată o notiță pe marginea unei pagini de carte sau un memento pe un post-it lipit pe temă? E pentru tine, nu pentru cei care citesc cartea. Și HTML are notițe de felul ăsta. Se numesc **comentarii**.

## Un comentariu

Un comentariu începe cu `<!--` și se termină cu `-->`. Browserul nu arată nimic din ce e între ele:

```html preview
<h1>Jocurile mele preferate</h1>
<!-- Adauga jocurile noi dupa vacanta de vara -->
<p>Joc sah cu bunicul in fiecare duminica.</p>
```

Notița e în fișier, dar nu și pe pagină. Comentariile sunt pentru oamenii care citesc codul: tu peste o lună sau un prieten care te ajută.

## Ceva oprit pentru o vreme

Un comentariu poate și ascunde o bucată din pagină pentru o vreme, fără s-o ștergi:

```html preview
<p>Joc sah cu bunicul in fiecare duminica.</p>
<!-- <p>Turneu sambata asta!</p> -->
```

Al doilea paragraf e încă în fișier. Ca să-l aduci înapoi, doar scoți `<!--` și `-->`. E util pentru ceva care vine și pleacă, cum ar fi un anunț pentru o săptămână.

Un comentariu poate fi cât de lung vrei, pe multe rânduri, până la `-->`-ul lui.

## Strică-l intenționat

Uită finalul comentariului:

```html preview
<!-- Adauga jocurile noi dupa vacanta de vara
<p>Joc sah cu bunicul in fiecare duminica.</p>
<p>Cand ploua, jucam carti in loc de sah.</p>
```

Acum pagina e goală de la rândul ăla încolo. Fără `-->`, browserul crede că tot restul fișierului e un singur comentariu lung. Dacă o parte din pagina ta dispare deodată, caută un comentariu fără final.

Oricine se uită la codul paginii îți poate citi comentariile. Așa că nu scrie niciodată o parolă sau un secret într-unul.

---

## Misiune: Oprit deocamdată

**Ce vei vedea**: paragraful cu notița pe margine arată doar celelalte cuvinte ale lui. De exemplu:

```text
Next supply ship: Friday.
```

Fișierul tău `index.html` are o notiță pe margine în `<small>` despre taxa de andocare. Taxa urmează să se schimbe, așa că notița nu trebuie să apară deocamdată. Dar o să-ți trebuiască din nou mai târziu, așa că n-o șterge.

- Notița din `<small>` nu mai apare pe pagină.
- Tot restul paginii apare în continuare.
