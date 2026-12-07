Îți treci telefonul o singură dată pe modul întunecat și fiecare aplicație pe care o deschizi după aceea e întunecată, din primul ei ecran. Nimeni nu vrea să vadă întâi o străfulgerare albă, apoi aspectul întunecat. O temă aleasă pe o pagină a unui site ar trebui să meargă la fel: pe fiecare pagină, din prima clipă.

## Un script pentru fiecare pagină

Știi să împarți un script între pagini: fiecare pagină încarcă `menu.js`. O temă are nevoie de același lucru: un script mic pe care îl încarcă fiecare pagină și care pune clasa temei salvate pe `<html>`.

## Înainte să apară pagina

`defer` așteaptă până e citită toată pagina, și e bine pentru majoritatea scripturilor. Dar un script care pune culorile ar trebui să ruleze **înainte** ca browserul să deseneze ceva. Altfel, vizitatorul vede o clipă pagina în culorile greșite, apoi în cele bune: o străfulgerare.

Un script în `<head>` **fără** `defer` rulează imediat, în timp ce browserul citește head-ul, înainte să existe body-ul. Încă nu poate atinge body-ul, dar nici n-are nevoie: `<html>` e deja acolo.

```html
<head>
  <meta charset="UTF-8" />
  <script src="aspect.js"></script>
  <link rel="stylesheet" href="style.css" />
</head>
```

```js
const alegere = localStorage.getItem("aspect");
if (alegere === "insorit") {
  document.querySelector("html").classList.add("insorit");
}
```

Ține un astfel de script mic și rapid: pagina îl așteaptă.

## Propriile variabile

Toate scripturile unei pagini își împart variabilele când sunt scrise la început. Dacă două scripturi de pe aceeași pagină au amândouă un `const page`, al doilea se oprește cu `SyntaxError: Identifier 'page' has already been declared`. Un script care rulează pe fiecare pagină nu poate ști numele din toate celelalte scripturi. Pune-i codul între acolade, `{ ... }`, ca variabilele lui să rămână în bloc, cum ai văzut în lecția despre scope.

## Alegerea bate dispozitivul

O temă salvată ca `dark` trebuie să câștige în fața unui dispozitiv în modul deschis. Așa că site-ul are nevoie și de o clasă `dark`. Ea dă înapoi culorile întunecate și, ca `light`, e mai puternică decât media query-ul.

## Strică-l intenționat

Încarcă scriptul temei cu `defer`. Tema vine tot, dar abia după ce e citită pagina. Pe un telefon lent, vizitatorul vede întâi culorile dispozitivului, apoi un salt la tema salvată. Apoi uită scriptul pe o pagină: doar pagina aceea ignoră alegerea, iar site-ul pare stricat acolo.

---

## Misiune: Tema peste tot

**Ce vei vedea**: alege Light pe pagina de setări și pagina de setări se face deschisă imediat. Deschide pagina principală, echipajul, pagina comandantului: toate deschise, din prima lor clipă. Alege System și fiecare pagină urmează din nou dispozitivul.

O temă aleasă pe pagina de setări apare doar acolo. Tot site-ul ar trebui s-o urmeze, pe fiecare pagină, și după o reîncărcare.

- Un script nou, `theme.js`, e încărcat în `<head>`-ul fiecărei pagini, și al paginii comandantului.
- E încărcat fără `defer`, ca să ruleze înainte să apară pagina.
- Citește setările salvate. Când tema lor e `light` sau `dark`, pune clasa aceea pe `<html>`.
- Variabilele lui nu se ciocnesc cu ale altor scripturi.
- Clasa `dark` dă site-ului culorile lui întunecate și câștigă în fața unui dispozitiv în modul deschis, cum câștigă `light` în fața unuia întunecat.
- Pe pagina de setări, alegerea unei teme pune imediat clasa ei pe `<html>`, și doar clasa aceea.
- System, sau uitarea setărilor, nu lasă nicio clasă de temă.

Când nu e nimic salvat, `JSON.parse(null)` dă `null`.
