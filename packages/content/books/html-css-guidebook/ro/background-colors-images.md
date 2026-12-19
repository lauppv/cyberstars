# Culori și imagini de fundal {#background-colors--images}

Fie că e o culoare simplă, un model care se repetă sau o imagine mare, impunătoare, CSS îți permite să pui fundaluri proprii în spatele oricărui conținut HTML și îți oferă foarte multe opțiuni de personalizare.

## Culoarea de fundal {#background-color}

Poți adăuga o culoare de fundal aproape oricărui element HTML cu proprietatea `background-color`, urmată de o definiție de culoare validă (vezi [ghidul despre definirea culorilor în CSS](css-color-definitions.md)).

Culorile de fundal stau în spatele textului, al pozelor sau al oricărui alt conținut și se întind până la limitele elementului, inclusiv peste padding-ul aplicat.

```demo
{
  "html": "<div class=\"background-color-example\">I have a background-color</div>",
  "css": ".background-color-example {\n\tbackground-color: salmon;\n\tcolor: white;\n\tpadding: 1rem;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În demo-ul de mai sus, încearcă să schimbi culoarea de fundal folosind alte culori cu nume, culori hexazecimale sau culori rgb.

## Imaginea de fundal {#background-image}

Poți aplica o imagine de fundal cu proprietatea `background-image` și o referință la calea pozei.

Implicit, o imagine de fundal:

- Se repetă pe ambele axe, x și y.
- Este aliniată în colțul din stânga sus al elementului.
- Are dimensiunea reală a fișierului cu poza.

```demo
{
  "html": "<div class=\"background-image-example\">I have a background-image. Note how it repeats.</div>",
  "css": ".background-image-example {\n\tbackground-image: url(\"images/tulip.gif\");\n\tpadding: 5rem 1rem;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În demo-ul de mai sus, încearcă să înlocuiești URL-ul pozei cu o altă poză pe care o găsești pe internet. Fii atent la felul în care mărimea pozei îi schimbă comportamentul. Ce se întâmplă când folosești o poză foarte mică? Dar una foarte mare?

## Background Repeat {#background-repeat}

Implicit, imaginile de fundal se repetă în ambele direcții dacă nu sunt destul de mari ca să umple tot spațiul disponibil. Cu proprietatea `background-repeat` poți face ca o imagine de fundal să se repete doar într-o direcție sau în cealaltă, ori să nu se repete deloc.

#### repeat-x {#repeat-x}

```demo
{
  "html": "<div class=\"background-repeat-x-example\">My background image only repeats horizontally (the x-axis).</div>",
  "css": ".background-repeat-x-example {\n\tbackground-image: url(\"images/circle.png\");\n\tbackground-repeat: repeat-x;\n\tpadding: 5rem 1rem;\n}",
  "tab": "css"
}
```

#### repeat-y {#repeat-y}

```demo
{
  "html": "<div class=\"background-repeat-y-example\">My background image only repeats horizontally (the x-axis).</div>",
  "css": ".background-repeat-y-example {\n\tbackground-image: url(\"images/circle.png\");\n\tbackground-repeat: repeat-y;\n\tpadding: 5rem 1rem;\n}",
  "tab": "css"
}
```

#### no-repeat {#no-repeat}

```demo
{
  "html": "<div class=\"background-no-repeat-example\">My background image only repeats horizontally (the x-axis).</div>",
  "css": ".background-no-repeat-example {\n\tbackground-image: url(\"images/circle.png\");\n\tbackground-repeat: no-repeat;\n\tpadding: 5rem 1rem;\n}",
  "tab": "css"
}
```

## Background Position {#background-position}

Observă în exemplele de mai sus că, implicit, o imagine de fundal este poziționată în colțul din stânga sus al elementului căruia i se aplică. Poți schimba asta cu proprietatea `background-position`. Ea primește două valori: o poziție pe axa x și o poziție pe axa y.

#### Cuvinte cheie {#keywords}

Cel mai simplu mod de a da valori pentru `background-position` este să folosești cuvintele cheie disponibile: `left`, `right`, `top`, `bottom` sau `center`. Fiecare se comportă cum te-ai aștepta.

```demo
{
  "html": "<div class=\"background-position-keyword-example\">My background image is positioned on the right side, and centered on the vertical axis.</div>",
  "css": ".background-position-keyword-example {\n\tbackground-image: url(\"images/circle.png\");\n\tbackground-position: right center;\n\tbackground-repeat: no-repeat;\n\tpadding: 5rem 1rem;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În exemplul de mai sus, încearcă să schimbi valorile proprietății `background-position`. Ce se întâmplă când folosești `left` sau `center` ca primă valoare? Ce se întâmplă când folosești `bottom` sau `top` ca a doua valoare? Dar dacă dai o singură valoare?

#### Măsuri {#measurements}

Poți da și valori exacte, cu orice unitate de măsură CSS potrivită. Pozițiile se măsoară de la stânga și de sus.

```demo
{
  "html": "<div class=\"background-position-measurement-example\">My background image is positioned 40% of the distance from the left edge and 2rem down from the top.</div>",
  "css": ".background-position-measurement-example {\n\tbackground-image: url(\"images/circle.png\");\n\tbackground-position: 40% 2rem;\n\tbackground-repeat: no-repeat;\n\tpadding: 5rem 1rem;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În exemplul de mai sus, încearcă diferite valori de măsură pentru proprietatea `background-position`. Joacă-te cu diferite tipuri de unități și cu diferite numere.

## Background Attachment {#background-attachment}

Implicit, o imagine de fundal se mișcă odată cu elementul căruia i se aplică. Dacă derulezi pagina și partea de sus a elementului se mută, se mută și partea de sus a imaginii de fundal. Poți schimba comportamentul acesta cu proprietatea `background-attachment`. Cu valoarea `fixed`, imaginea de fundal rămâne fixată pe loc în timp ce elementul alunecă mai departe, ceea ce permite efecte de tip parallax.

```demo
{
  "html": "<div class=\"background-attachment-example\">My background image stays put while I move on scroll.</div>\n\n<p>Additional text so we can scroll. Additional text so we can scroll. Additional text so we can scroll. Additional text so we can scroll. Additional text so we can scroll. Additional text so we can scroll. Additional text so we can scroll. Additional text so we can scroll. Additional text so we can scroll. Additional text so we can scroll. Additional text so we can scroll. Additional text so we can scroll. Additional text so we can scroll. Additional text so we can scroll. Additional text so we can scroll. Additional text so we can scroll.</p>",
  "css": ".background-attachment-example {\n\tbackground-image: url(\"images/intersection.png\");\n\tbackground-attachment: fixed;\n\tpadding: 5rem 1rem;\n}",
  "tab": "css"
}
```

## Background Size {#background-size}

Implicit, o imagine de fundal are exact dimensiunile în pixeli ale fișierului cu poza. Totuși, poți schimba asta în mai multe feluri cu proprietatea `background-size`.

#### Cuvinte cheie {#keywords-1}

Există câteva cuvinte cheie cu care poți scala imaginile de fundal.

##### contain {#contain}

`contain` scalează o poză astfel încât să se vadă toată în interiorul elementului.

```demo
{
  "html": "<div class=\"background-contain-example\">The whole background image is visible.</div>",
  "css": ".background-contain-example {\n\tbackground-image: url(\"images/tulip.gif\");\n\tbackground-size: contain;\n\tpadding: 5rem 1rem;\n}",
  "tab": "css"
}
```

##### cover {#cover}

`cover` scalează o poză astfel încât elementul să fie mereu acoperit în întregime.

```demo
{
  "html": "<div class=\"background-cover-example\">The background image covers the whole element. (Note that it is scaled to the point of pixelation - Something to look out for.)</div>",
  "css": ".background-cover-example {\n\tbackground-image: url(\"images/tulip.gif\");\n\tbackground-size: cover;\n\tpadding: 5rem 1rem;\n}",
  "tab": "css"
}
```

#### Dimensiuni numerice {#numerical-size-measurements}

Proprietatea `background-size` se poate folosi și cu orice dimensiune numerică potrivită. Valorile se citesc *lățime*, apoi *înălțime*.

> **Ai grijă** când folosești valori numerice pentru dimensiune. Dacă nu le aplici corect, pot face ca o poză să fie întinsă, ca în exemplul de mai jos.

```demo
{
  "html": "<div class=\"background-size-numerical-example\">My background image is half my width and 4rem tall.</div>",
  "css": ".background-size-numerical-example {\n\tbackground-image: url(\"images/tulip.gif\");\n\tbackground-size: 50% 4rem;\n\tpadding: 5rem 1rem;\n}",
  "tab": "css"
}
```

## Lecție video {#video-lesson}

Demonstrația video de mai jos e complet interactivă. O poți opri oricând ca să modifici direct codul, apoi o pornești din nou de unde ai rămas.

[Urmărește lecția video](https://scrimba.com/s0utqj)

## Exercițiu {#practice-exercise}

[Fă testul pe site-ul Guidebook](https://htmlandcssguidebook.com/quizzes/css-backgrounds)

## Resurse {#resource-links}

- [Unealtă pentru codificarea fundalurilor SVG](https://yoksel.github.io/url-encoder/)
- [Hero Patterns \| Fundaluri SVG](https://www.heropatterns.com/)
- [Unsplash \| Poze gratuite](https://unsplash.com/)
