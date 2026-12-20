# Elemente interactive {#interactive-elements}

Unele elemente au interactivitate încorporată, adică **fac ceva** când le folosești. Un exemplu des întâlnit sunt linkurile, care răspund când ții mouse-ul deasupra sau dai clic, dar există câteva elemente noi care oferă alte feluri de interactivitate.

## Details și summary {#details--summary}

Făcute pentru ceea ce se numește de obicei un widget „acordeon”, elementele `details` și `summary`, folosite împreună, arată o bucată de conținut de introducere, un „rezumat” (summary), care se poate deschide ca să arate conținutul cu „detalii” (details). Aceste elemente sunt utile în situații ca o pagină de întrebări frecvente, unde utilizatorii trebuie să poată parcurge și înțelege repede multă informație.

```demo
{
  "html": "<details>\n\t<summary>How much wood could a woodchuck chuck?</summary>\n\n\t<p>A woodchuck would chuck as much wood as a woodchuck could chuck</p>\n\n</details>",
  "css": ""
}
```

> [!TIP] Încearcă
> În exemplul de mai sus, încearcă să schimbi textul care apare când elementul e închis. Încearcă să schimbi textul care apare când elementul e deschis. Încearcă să adaugi încă un paragraf, care să apară doar când elementul e deschis. Pentru un experiment mai ambițios, încearcă să adaugi un al doilea element `details`, cu propriul conținut pentru starea închisă și cea deschisă.

## Dialog {#dialog}

Noul element `dialog` e pentru conținutul care apare peste pagină, în ceea ce se numește de obicei o fereastră modală (modal) sau un lightbox. Când e deschis, acoperă conținutul obișnuit al paginii.

Elementul `dialog` e ascuns implicit, dar poate fi afișat cu atributul `open`, așa: `<dialog open>`. De obicei, un `dialog` se deschide și se închide cu puțin javascript, care leagă evenimentul de deschidere de un buton sau de alt element.

```demo
{
  "html": "<button id=\"open-dialog\" type=\"button\">Open Dialog</button>\n\n<dialog id=\"dialog-demo\">\n\tDialog content!\n</dialog>\n\n<!-- This should come just before the closing body tag -->\n<script> \n\tconst modal = document.getElementById(\"dialog-demo\");\n\tconst open = document.getElementById(\"open-dialog\");\n\n\topen.addEventListener(\"click\", () => {\n\t\tmodal.showModal();\n\t});\n\n\tmodal.addEventListener(\"click\", event => {\n\t\tif (event.target === modal) {\n\t\tmodal.close(\"cancelled\");\n\t\t}\n\t});\n</script>",
  "css": ""
}
```

## Lecție video {#video-lesson}

Demonstrația video de mai jos e complet interactivă. O poți opri oricând ca să modifici direct codul, apoi o pornești din nou de unde ai rămas.

[Urmărește lecția video](https://scrimba.com/s0skf8)

## Resurse {#resource-links}

- [Câteva încercări practice cu elementul dialog](https://css-tricks.com/some-hands-on-with-the-html-dialog-element/)
