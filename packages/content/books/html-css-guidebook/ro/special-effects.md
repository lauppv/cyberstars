# Efecte speciale {#special-effects}

În CSS există mai multe proprietăți făcute pentru a crea anumite efecte vizuale interesante. Printre ele sunt colțurile rotunjite și umbrele.

## Două feluri de umbre {#two-kinds-of-shadows}

În CSS, poți adăuga umbre fie cutiei exterioare a unui element, cu `box-shadow`, fie direct textului, cu `text-shadow`. Sintaxa valorii este identică la amândouă.

## Box Shadow {#box-shadow}

`box-shadow` pune o umbră pe cutia exterioară a unui element (cutia invizibilă din spatele elementului, care devine vizibilă când aplici `background-color`).

Proprietatea primește mai mulți termeni pentru valoare, în ordinea următoare:

1. `[x-offset]`. Cât de mult e deplasată umbra pe axa orizontală. Numerele pozitive mută umbra la dreapta, iar cele negative o mută la stânga.
2. `[y-offset]`. Cât de mult e deplasată umbra pe axa verticală. Numerele pozitive mută umbra în jos, iar cele negative o mută în sus.
3. `[blur amount]`. Cât de estompată sau încețoșată e umbra la margini. Valorile mai mari dau o margine mai încețoșată. Fără valoare, umbra are o margine netă.
4. `[spread amount]`. Valorile pozitive fac umbra să crească mai mare decât cutia elementului. Valorile negative o fac să se micșoreze. Fără valoare, umbra are aceeași mărime ca a cutiei elementului.
5. `[color]`. Stabilește culoarea umbrei.
6. `inset`. Dacă pui acest cuvânt cheie, umbra va fi pusă **în interiorul** cutiei elementului.

```demo
{
  "html": "<h2>Heading 2</h2>",
  "css": "h2 {\n\tbox-shadow: 3px 3px 2px cornflowerblue;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În exemplul de mai sus, vezi dacă îți dai seama cum să faci marginea umbrei mai încețoșată. Poți face umbra mai mare în ansamblu? Încearcă să schimbi culoarea. Ce se întâmplă dacă adaugi cuvântul cheie `inset` la sfârșitul valorii?

## Text Shadow {#text-shadow}

La fel, `text-shadow` pune o umbră direct în spatele literelor textului.

Ca și `box-shadow`, `text-shadow` primește mai mulți termeni pentru valoare, în ordinea următoare: `[x-offset] [y-offset] [blur amount] [color]`. Valorile `[spread]` și `inset` **nu se pot folosi** pentru `text-shadow`.

```demo
{
  "html": "<h2>Heading 2</h2>",
  "css": "h2 {\n\ttext-shadow: 3px 3px 2px cornflowerblue;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> Poți deplasa umbra astfel încât să stea sus și la stânga textului, în loc de jos și la dreapta? Poți elimina încețoșarea umbrei, ca să aibă o margine netă?

## Colțuri rotunjite {#rounded-corners}

Proprietatea CSS `border-radius` îți permite să faci colțuri rotunjite la cutia unui element. Orice border sau fundal al elementului va respecta colțurile rotunjite.

`border-radius` acceptă orice valoare de măsură, care stabilește cât de mult sunt rotunjite colțurile. Această singură proprietate este de fapt o prescurtare pentru `border-top-left-radius`, `border-top-right-radius`, `border-bottom-right-radius` și `border-bottom-left-radius`, fiecare în parte. Fiind o prescurtare, un număr diferit de valori are un înțeles diferit:

- **O valoare:** toate cele patru colțuri.
- **Două valori:** stânga sus și dreapta jos împreună, dreapta sus și stânga jos împreună.
- **Trei valori:** stânga sus, dreapta sus și stânga jos împreună, dreapta jos.
- **Patru valori:** stânga sus, dreapta sus, dreapta jos, stânga jos (în ordinea acelor de ceasornic, pornind din stânga sus).

```demo
{
  "html": "<div class=\"one-value\">\n\tDiv with one value for all corners\n</div>\n\n<div class=\"four-value\">\n\tDiv with separate values for each corner\n</div>",
  "css": ".one-value {\n\tbackground-color: cornflowerblue;\n\tborder-radius: .75rem; /*Used on all four corners*/\n\tmargin-bottom: 1rem;\n\tpadding: 1rem;\n}\n\n.four-value {\n\tbackground-color: lightsalmon;\n\tborder-radius: .75rem 25px 5% 3em; /*top-left, top-right, bottom-right, bottom-left*/\n\tpadding: 2rem;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În demo-ul de mai sus, îți dai seama cum să rotunjești colțurile primei cutii destul de mult încât să formeze un oval adevărat? Poți face ca doar colțul din stânga sus al celei de-a doua cutii să fie ascuțit?

## Lecție video {#video-lesson}

Dintre subiectele din acest capitol, videoclipul acesta acoperă doar `box-shadow` și `text-shadow`.

Demonstrația video de mai jos e complet interactivă. O poți opri oricând ca să modifici direct codul, apoi o pornești din nou de unde ai rămas.

[Urmărește lecția video](https://scrimba.com/s0p2hs)

## Exercițiu {#practice-exercise}

[Fă testul pe site-ul Guidebook](https://htmlandcssguidebook.com/quizzes/css-effects)

## Unelte {#tool-links}

- [Generator de box-shadow](https://cssgenerator.org/box-shadow-css-generator.html)
- [Generator de text-shadow](https://cssgenerator.org/text-shadow-css-generator.html)
