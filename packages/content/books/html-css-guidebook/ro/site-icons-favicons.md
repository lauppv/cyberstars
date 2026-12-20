# Iconițele site-ului (favicons) {#site-icons-favicons}

Un mod simplu de a da unui site o identitate mai puternică în ochii utilizatorilor este să adaugi o iconiță care apare în tabul browserului, în unele rezultate de căutare și în alte locuri unde site-ul trebuie recunoscut dintr-o privire. Iconița asta se numește **favicon**.

## Cum creezi un favicon {#creating-a-favicon}

În ziua de azi, toate browserele importante acceptă ca favicon poze în format PNG. Poza ar trebui să fie pătrată (192px × 192px e o mărime bună). E o idee bună să numești fișierul `favicon.png` și să-l pui în folderul rădăcină al site-ului.

Mai ține minte că pozele PNG suportă transparența, deci poți crea o poză rotundă sau cu altă formă care nu e dreptunghiulară, iar fundalul se va vedea prin ea.

## Cum folosești un favicon pe un site {#using-a-favicon-on-a-site}

Cea mai sigură metodă de a-i spune browserului despre un favicon este să-l legi în `head`-ul fiecărui document HTML, la fel cum legăm fișierele CSS:

```html
<link rel="icon" href="favicon.png" type="image/png">
```

*Această simplă linie de cod îi spune browserului despre faviconul tău și că este un PNG.*
