Un întrerupător adevărat face totul singur: îl vezi, îl simți pe întuneric și îl apeși. Un întrerupător desenat pe perete, cu o etichetă pe care scrie „întrerupător”, arată ca unul, dar nu se întâmplă nimic când îl apeși. Pe o pagină web poți și tu să desenezi un buton. E mult mai bine să folosești unul adevărat.

## ARIA

Cititoarele de ecran citesc o pagină cu voce tare pentru oamenii care n-o pot vedea. Spun ce e fiecare lucru: „titlu”, „link”, „buton”. Știu asta din taguri: `<button>` e un buton, iar `<nav>` e un meniu.

**ARIA** e un grup de atribute care îi spun mai multe unui cititor de ecran. Ai folosit deja două: `aria-label` dă un nume, iar `aria-expanded` spune dacă un meniu e deschis. Încă unul, `role`, spune ce **este** un element:

```html
<div role="button">Salveaza</div>
```

Acum un cititor de ecran spune „Salveaza, buton”. Dar asta e tot ce face `role`.

## Un rol e doar un cuvânt

Uită-te la cele două într-o pagină. Apasă Tab ca să treci de la unul la altul:

```html preview
<div role="button" onclick="alert('Salvat cu div-ul')">Salveaza (un div)</div>
<button type="button" onclick="alert('Salvat cu butonul')">Salveaza (un buton)</button>
```

Ce se întâmplă?

- Tab sare direct la butonul adevărat. La `div` nu ajunge niciodată: o tastatură nu-l poate folosi deloc.
- Pe butonul adevărat, Enter și Space îl apasă. Pe `div` nu se întâmplă nimic.
- `div`-ul nici măcar nu arată ca ceva de apăsat.

`<button>`-ul adevărat vine cu toate astea: focusul, tastele, aspectul și cuvântul „buton” pentru cititorul de ecran. Ca să-i dai `div`-ului același lucru, ți-ar trebui mai multe atribute și un script, și e ușor să uiți unul. `onclick` e aici doar ca exemplul să fie scurt.

## Întâi HTML

Așa că prima regulă a ARIA e: **nu folosi ARIA când HTML are un tag pentru asta.** Un buton e `<button>`, un link e `<a>`, o listă e `<ul>`, iar un titlu e `<h2>`. ARIA e pentru ce nu poate spune HTML, de exemplu dacă un meniu e deschis chiar acum.

## Strică-l intenționat

Scrie un buton fără `type="button"` într-un formular. Implicit e un buton de trimitere, așa că dacă îl apeși trimite formularul. În afara unui formular nu se trimite nimic. Dar `type="button"` spune clar: butonul ăsta face doar ce îi spune un script.

Apoi încearcă din nou `div`-ul cu tastatura, după ce îi dai un fundal ca să arate ca un buton. Arată cum trebuie, și tot nu ajungi la el. Să arăți ca un buton nu înseamnă să fii unul.

---

## Misiune: Pagina de setări

**Ce vei vedea**: o pagină nouă, `settings.html`, care arată ca celelalte pagini. Are headerul cu numele stației și butonul Menu, un titlu ca „Settings”, apoi o parte cu titlul „Theme” și trei butoane: Light, Dark și System. Apoi footerul.

Vizitatorii vor să aleagă cum arată site-ul stației. O vor face pe o pagină nouă: setările.

- `settings.html` e o pagină întreagă, ca celelalte: în engleză, cu un nume pentru tab-ul ei și cu `style.css`-ul site-ului.
- Are același header și același footer ca fiecare pagină, iar conținutul ei e în `<main>`, cu un singur titlu cel mai mare.
- Meniul ei se deschide de la butonul Menu.
- În partea ei principală, adaugă un titlu, apoi o cutie cu id-ul `theme-buttons`.
- Cutia ține trei butoane adevărate, cu id-urile `theme-light`, `theme-dark` și `theme-system`, care spun `Light`, `Dark` și `System`.
- Poți ajunge la fiecare buton cu tastatura, iar dacă îl apeși nu trimite niciun formular.
- Meniul fiecărei pagini are un link la `settings.html`, și pe pagina comandantului.

Pagina comandantului e într-un folder, așa că linkul ei urcă un folder.
