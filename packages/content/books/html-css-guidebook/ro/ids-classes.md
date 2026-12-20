# ID-uri și clase {#ids--classes}

ID-urile și clasele sunt amândouă tipuri de atribute HTML cu care poți **da un nume**, ales de tine, elementelor HTML. Numele astea pot fi folosite ca ținte pentru selectorii CSS, pentru linkurile ancoră sau pentru funcții javascript.

## Reguli de folosire {#usage-rules}

Ca orice alt atribut HTML, ID-urile și clasele se pun în tagul de deschidere al unui element HTML și se scriu ca orice atribut. Numele de ID-uri și de clase trebuie scrise **numai cu litere mici** și cu **liniuțe** în loc de spații.

## ID-uri {#ids}

Ce deosebește un ID de o clasă este că un anumit ID **poate fi folosit o singură dată pe pagină**. Ca selector CSS, ID-urile au și o specificitate mult mai mare (într-o luptă cu o clasă, câștigă ID-ul). De aceea, **ID-urile nu ar trebui folosite deloc pentru CSS**, iar în rest trebuie folosite cu mare grijă.

În schimb, ID-urile sunt cel mai bine folosite ca ținte pentru **linkuri ancoră** sau pentru funcții **javascript**.

```html
<h2 id="any-name">Heading Text</h2>
```

## Clase {#classes}

Clasele, în schimb, **pot fi folosite de oricâte ori pe pagină**, pe câte elemente vrei. Ele sunt și felul preferat de a numi elementele pe care le folosești în CSS.

Claselor trebuie să le dai nume care descriu rolul general al conținutului din ele. **Niciodată** nu trebuie numite după stilul sau layoutul pe care îl vor aplica prin CSS. Așa se strică separarea dintre HTML și CSS și pot apărea tot felul de probleme.

> O regulă bună pentru numele claselor e **să fie substantive**.

Imaginează-ți că numești o clasă „red-background” și o folosești ca să pui o culoare de fundal roșie. Mai târziu, hotărăști să refaci designul site-ului, cu fundal albastru. E prea multă muncă să intri în fiecare document HTML și să schimbi numele clasei, așa că doar schimbi stilul aplicat în HTML. Acum ai o clasă numită „red-background” (fundal roșu) care pune o culoare de fundal verde. Nu prea are sens, nu?

```html
<h2 class="reusable-name">Heading Text</h2>

<div class="reusable-name">Div Text</div>
```

```css
.reusable-name {
	background-color: lightblue;
}
```

## Mai multe clase sau ID-uri {#multiple-classes-or-ids}

Poți pune mai multe clase sau ID-uri pe un singur element, **despărțite prin spații**, între ghilimelele atributului.

```html
<h2 class="one-class another-class">Heading Text</h2>

<div ID="one-id another-id">Div Text</div>
```

## Exercițiu {#practice-exercise}

[Fă testul pe site-ul Guidebook](https://htmlandcssguidebook.com/quizzes/html-ids-classes)

## Resurse {#resource-links}

- [CSS cu înțeles (strategii pentru numele claselor)](https://alistapart.com/article/meaningful-css-style-like-you-mean-it)
