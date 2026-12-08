Nicio teorie nouă, doar o provocare care folosește JavaScript-ul din partea asta: funcțiile săgeată, valorile implicite, domeniul variabilelor, `style`, bubbling-ul, `closest`, un script pentru fiecare pagină și `aria-expanded`. Are nevoie și de CSS-ul din partea asta, mai ales de `position`, și de `keydown` de la formularul de îmbarcare.

De data asta, nimeni nu-ți spune ce rânduri să scrii. Citește de ce are nevoie vizitatorul și pune totul cap la cap singur. Când nu ești sigur cum să faci o parte, deschide din nou lecția din care vine.

---

## Misiune: Un meniu care se deschide dintr-un buton

**Ce vei vedea**: deschide orice pagină. Headerul arată numele stației și butonul Menu, fără niciun link. Dă click pe **Menu**: cele cinci linkuri se deschid unul sub altul, imediat sub header, peste pagină. Pagina de sub ele nu se mișcă. Apasă Escape sau dă click undeva pe pagină: meniul se închide.

Pe un telefon, meniul încă ocupă loc în partea de sus a fiecărei pagini. Majoritatea site-urilor își țin meniul închis în spatele unui buton și îl deschid peste pagină doar când vizitatorul îl cere.

- Pe fiecare pagină, meniul pornește închis.
- `#menu-button` îl deschide și îl închide, iar `aria-expanded`-ul lui spune mereu care dintre ele.
- Când e deschis, linkurile meniului stau unul sub altul, sub header și peste pagină.
- Pagina nu se mișcă atunci când se deschide meniul.
- Meniul are propriul fundal, așa că pagina nu se vede prin el.
- Escape închide meniul, oriunde ar fi focusul, inclusiv pe un link din meniu.
- Și un click pe pagină, în afara headerului, îl închide.
- O pagină fără buton tot nu arată nicio eroare.
- Tot restul merge ca înainte: headerul lipit sus, Back to top, cardurile wiki-ului.

Click-ul pe buton urcă și el până la pagină.
