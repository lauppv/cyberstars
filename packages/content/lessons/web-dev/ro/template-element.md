Gândește-te la o formă de prăjituri. N-o mănânci și nu stă pe farfurie. Așteaptă în sertar și, de fiecare dată când îți trebuie o prăjitură, o apeși în aluat și primești una nouă, mereu cu aceeași formă. Azi vei face o formă de prăjituri pentru o pagină web.

## Un card pentru fiecare navă

Stația vrea o pagină nouă: o listă cu navele din apropierea ei. Fiecare navă primește un card cu numele ei, clasa ei și ce face acum. Dar câte nave sunt? Azi trei, mâine șapte. Nu poți scrie cardurile de mână, pentru că nu știi câte vor fi și ce vor spune.

În curând, un script va încărca navele și va face câte un card pentru fiecare. Pentru asta, trebuie să știe cum arată un card. Scrii asta o singură dată, în HTML.

## `<template>`

`<template>` ține HTML pe care browserul îl citește, dar **nu-l arată**. Așteaptă în pagină, ca forma de prăjituri în sertar:

```html preview
<h1>Nave</h1>
<p>Aici vin navele.</p>

<!-- show -->
<template id="sablon-nava">
  <article class="nava">
    <h2>Numele navei</h2>
    <p>Clasa</p>
  </article>
</template>
<!-- /show -->
```

Ce vezi? Doar titlul și paragraful. Cardul din `<template>` nu e pe pagină: niciun „Numele navei”, nicio „Clasa”. Browserul îl are pregătit, și atât.

Textul dinăuntru, ca „Numele navei”, arată doar ce unde merge. Când un script face un card din șablon, pune numele adevărat în locul lui.

Un șablon poate fi oriunde în pagină. Dar pune-l lângă locul unde vor merge copiile lui, ca să-l găsești ușor.

## Strică-l intenționat

Scrie cardul fără `<template>` în jurul lui:

```html preview
<h1>Nave</h1>
<p>Aici vin navele.</p>

<!-- show -->
<article class="nava">
  <h2>Numele navei</h2>
  <p>Clasa</p>
</article>
<!-- /show -->
```

Acum cardul apare, cu „Numele navei” pe el, ca și cum o navă s-ar numi așa. Un vizitator ar crede că pagina e stricată. De asta cardul așteaptă într-un șablon.

Apoi încearcă să ascunzi un `<div>` în schimb, cu `hidden`. Nici el nu apare, dar e un element adevărat al paginii, iar un script care caută fiecare card îl găsește și pe el. Un șablon nu face parte din pagină până nu-l copiază un script.

---

## Misiune: Pagina trackerului

**Ce vei vedea**: o pagină nouă, `tracker.html`, care arată ca celelalte pagini. Are headerul cu numele stației și butonul Menu, un titlu ca „Starship Tracker”, o propoziție scurtă, apoi footerul. Încă nu apare nicio navă, doar textul paginii.

Echipajul vrea să urmărească navele din apropierea stației. Le va vedea pe o pagină nouă: **trackerul**. Navele vin mai târziu. Azi, pagina se pregătește pentru ele.

- `tracker.html` e o pagină întreagă, ca celelalte: în engleză, cu un nume pentru tab-ul ei, cu `style.css`-ul site-ului, `theme.js` și `menu.js`.
- Are același header și același footer ca fiecare pagină, iar conținutul ei e în `<main>`, cu un singur titlu cel mai mare.
- Meniul ei se deschide de la butonul Menu.
- În partea ei principală, adaugă o listă goală cu id-ul `ships` și un șablon cu id-ul `ship-template`.
- Șablonul ține un card: un element de listă cu clasa `ship`.
- În el, în ordinea asta: numele navei (clasa `ship-name`), clasa ei (clasa `ship-class`) și starea ei (clasa `ship-status`).
- Fiecare are un text care arată unde vine cel adevărat.
- Meniul fiecărei pagini are un link la `tracker.html`, și pe pagina comandantului.

Cardul e un element de listă, pentru că și copiile lui merg în listă.
