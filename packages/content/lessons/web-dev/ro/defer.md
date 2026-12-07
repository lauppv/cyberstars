Imaginează-ți că citești o rețetă cu voce tare în timp ce altcineva gătește. Dacă spui „acum amestecă sosul” înainte ca el să facă sosul, nu are cum. Un script poate avea aceeași problemă, dacă rulează înainte să existe pagina pe care lucrează.

## Când rulează un script

Browserul citește o pagină de sus până jos. Când ajunge la un `<script>`, se oprește din citit, rulează scriptul și abia apoi merge mai departe.

De aceea ai pus scriptul la sfârșitul lui `<body>`. Când browserul ajunge acolo, a citit deja toată pagina de deasupra. Un script aproape de început ar rula înainte să existe titlurile, listele și cardurile.

Curând, scripturile tale vor schimba lucruri pe pagină și atunci asta contează mult: un script nu poate schimba un titlu pe care browserul nu l-a citit încă.

## `defer`

Sfârșitul lui `<body>` merge, dar există o cale mai curată. Pune scriptul în `<head>`, cu toate celelalte informații despre pagină, și adaugă `defer`:

```html
<head>
  <meta charset="UTF-8" />
  <title>Clubul de jocuri</title>
  <link rel="stylesheet" href="stil.css" />
  <script src="jocuri.js" defer></script>
</head>
```

`defer` înseamnă „încarcă scriptul acum, dar așteaptă până e citită toată pagina înainte să-l rulezi”. Scriptul stă în head și tot rulează după ce există tot ce e în body.

`defer` e un atribut fără valoare: doar cuvântul. Mai multe scripturi cu `defer` rulează în ordinea în care le scrii.

## Strică-l intenționat

Mută scriptul în head **fără** `defer`. Rulează imediat ce browserul ajunge la el, înainte de body. Deocamdată scriptul tău doar scrie în consolă, așa că nu vei vedea încă nicio diferență. Peste câteva lecții, scriptul tău va schimba pagina. Încearcă din nou atunci și consola se umple de erori.

---

## Misiune: Scripturile în head

**Ce vei vedea**: pagina și consola arată exact ca înainte.

Mută scripturile listei echipajului unde le e locul.

- `crew.html` încarcă `crew.js` din `<head>`, cu `defer`.
- Încarcă și `check.js` din `<head>`, cu `defer`.
- `check.js` vine înaintea lui `crew.js`.
- Consola arată tot `Crew directory loaded` și `All systems go`.
