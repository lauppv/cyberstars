# Tranziții și animații CSS {#css-transitions--animation}

Pe lângă designul vizual static al conținutului unui site, CSS poate să pună acel conținut în mișcare, ca să fie mai interactiv și mai interesant. **Tranzițiile** permit o animație lină între două stări, iar **animațiile cu cadre cheie** (keyframe animations) pot crea efecte vizuale în mișcare mai complexe.

## Tranziții {#transitions}

Ori de câte ori proprietățile CSS ale unui element se schimbă între două stări (de exemplu, când ții mouse-ul deasupra unui link), poți folosi proprietatea `transition` ca să adaugi o tranziție cu o anumită durată între aceste stări. Doar proprietățile care au valori continue (cum e o măsură sau o culoare) pot avea tranziții. Proprietățile cu valori discrete (cum sunt display sau text-decoration) nu pot avea tranziții.

`transition` este o **proprietate prescurtată** (shorthand) pentru:

- `transition-property`, care stabilește **ce proprietăți** vor avea tranziție. Cuvântul cheie `all` poate fi folosit ca tranziția să se aplice tuturor proprietăților posibile.
- `transition-duration`, care setează **cât timp** durează tranziția, de obicei în secunde (s) sau milisecunde (ms).
- `transition-timing-function`, care stabilește **ritmul în care se produce schimbarea** pe durata dată, fie constant (linear), fie accelerând treptat și apoi încetinind (ease). Câteva cuvinte cheie posibile pentru funcția de timp:
  - `linear` (implicit): o viteză constantă, care nu se schimbă.
  - `ease`: pornește încet, accelerează, apoi încetinește din nou.
  - `ease-in`: pornește încet, apoi accelerează.
  - `ease-out`: pornește repede, apoi încetinește.
- `transition-delay`, care setează **cât timp trebuie să aștepte browserul** înainte să facă tranziția. Tot în secunde sau milisecunde.

Ordinea valorilor pentru proprietatea prescurtată `transition` este: `transition: [transition-property] [transition-duration] [transition-timing-function (optional)] [transition-delay (optional)]`

**Pentru fiecare stare finală trebuie definită o tranziție separată.** În exemplul de mai jos, asta înseamnă că ne trebuie o tranziție pe starea de hover și alta pe starea implicită, pentru momentul când hoverul se termină și elementul revine la normal.

```demo
{
  "html": "<a href=\"\" class=\"transition-example\">Hover over me!</a>",
  "css": ".transition-example {\n\tbackground-color: blue;\n\tcolor: white;\n\tpadding: .5rem;\n\ttransition: background-color 1s linear;\n}\n\n.transition-example:hover {\n\tbackground-color: red;\n\tcolor: blue;\n\tpadding: .5rem 1rem;\n\ttransition: all 1s ease;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În exemplul de mai sus, șterge proprietatea `transition` din starea implicită, apoi ține mouse-ul deasupra linkului în fereastra de previzualizare și ia-l de acolo. Observă că nu mai are tranziție înapoi la starea implicită. Poți să te joci și cu proprietățile care au tranziție.

Observă în exemplul de mai sus că toate proprietățile au tranziție la hover, dar doar `background-image` are tranziție înapoi când hoverul se termină.

## Animații cu cadre cheie {#keyframe-animation}

Cadrele cheie (keyframes) sunt puncte definite pe durata unei animații. Cu animațiile cu cadre cheie putem obține rezultate mult mai complexe decât cu simpla proprietate `transition`.

O animație cu cadre cheie se creează în doi pași. Mai întâi definești animația, pe care apoi o poți folosi și refolosi pe oricâți selectori vrei.

### Definirea animației {#defining-the-animation}

Ca să definești o animație cu cadre cheie, o creezi cu `@keyframes` și un nume ales de tine. Apoi setezi proprietățile CSS de care are nevoie efectul în fiecare punct (cadru cheie) de pe durata animației (de obicei în procente).

```css
@keyframes example-animation {
	0% {
		opacity: 0;
		transform: translatex(-100rem);
	}

	85% {
		transform: translatex(1rem);
	}

	100% {
		opacity: 1;
		transform: translatex(0);
	}
}
```

În exemplul de mai sus, pentru că proprietatea `opacity` nu se schimbă la valoarea `85%`, `opacity` își continuă tranziția între 0% și 100% ca și cum n-ar fi niciun cadru cheie între ele.

### Folosirea animației {#using-the-animation}

Acum că ne-am definit animația, trebuie s-o aplicăm unui selector cu proprietatea `animation`. `animation` este o proprietate prescurtată pentru:

- `animation-name`, care face referire la numele dat când am definit cadrele cheie. În exemplul nostru, „example-animation”.
- `animation-duration`, care, la fel ca `transition-duration`, setează cât timp durează animația. Valorile în procente din definiția cadrelor cheie sunt potrivite astfel încât 0% e la începutul duratei, iar 100% la sfârșit.
- `animation-timing-function`, care, la fel ca `transition-timing-function`, stabilește ritmul în care se desfășoară animația. Câteva cuvinte cheie posibile pentru funcția de timp:
  - `linear` (implicit): o viteză constantă, care nu se schimbă.
  - `ease`: pornește încet, accelerează, apoi încetinește din nou.
  - `ease-in`: pornește încet, apoi accelerează.
  - `ease-out`: pornește repede, apoi încetinește.
- `animation-delay`, care poate seta un timp de așteptare înainte să înceapă animația.

Mai există câteva proprietăți avansate care pot fi folosite pentru animații, dar cele de mai sus acoperă folosirea de bază.

```demo
{
  "html": "<div class=\"keyframes-example\">Hover over me!</div>",
  "css": ".keyframes-example:hover {\n/* name duration timing-function delay */\n\tanimation: example-animation 2s ease .5s;\n}\n\n@keyframes example-animation {\n\t0% {\n\t\topacity: 0;\n\t\ttransform: translatex(-100rem);\n\t}\n\n\t85% {\n\t\ttransform: translatex(1rem);\n\t}\n\n\t100% {\n\t\topacity: 1;\n\t\ttransform: translatex(0);\n\t}\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În exemplul de mai sus, schimbă animația astfel încât textul să treacă printr-o serie de culori. Adaugă mai mulți pași (cadre cheie) ca să folosești mai multe culori.

O animație pornește imediat ce browserul recunoaște selectorul CSS. În exemplul de mai sus, pornește la hover, dar dacă animația e aplicată unui element static, ea pornește când se încarcă pagina. Așa poți crea animații de intrare în pagină.

Merită spus și că poți folosi mai multe animații pe un singur selector, separând declarațiile prin virgulă. Combinat cu animation-delay, asta te ajută să creezi efecte complexe.

```demo
{
  "html": "<div class=\"multiple-keyframes-example\">Hover over me!</div>",
  "css": "@keyframes fade-in {\n\t0% {\n\t\topacity: 0;\n\t}\n\n\t100% {\n\t\topacity: 1;\n\t}\n}\n\n@keyframes pulse {\n\t0% {\n\t\ttransform: scale(1);\n\t}\n\n\t50% {\n\t\ttransform: scale(1.4);\n\t}\n\n\t100% {\n\t\ttransform: scale(1);\n\t}\n}\n\n.multiple-keyframes-example {\n\tbackground-color: orange;\n}\n\n.multiple-keyframes-example:hover {\n\tanimation: fade-in 1.5s linear, pulse .7s ease .7s;\n}",
  "tab": "css"
}
```

## Lecție video {#video-lesson}

Demonstrația video de mai jos e complet interactivă. O poți opri oricând ca să modifici direct codul, apoi o pornești din nou de unde ai rămas.

[Urmărește lecția video](https://scrimba.com/s0t32b)

## Exercițiu {#practice-exercise}

[Fă testul pe site-ul Guidebook](https://htmlandcssguidebook.com/quizzes/css-animation)

## Resurse {#resource-links}

- [Cum să-ți animezi brandul](https://24ways.org/2015/animating-your-brand/)
- [Principiile de mișcare Disney aplicate animațiilor din interfețe](https://uxplanet.org/disneys-motion-principles-in-designing-interface-animations-9ac7707a2b43)

## Unelte {#tool-links}

- [Animista: o unealtă vizuală pentru animații CSS](http://animista.net)
- [Funcții de easing gata făcute](https://easings.net/en)
- [Construiește-ți propriile funcții de easing Cubic Bezier](http://cubic-bezier.com/#.17,.67,.83,.67)
