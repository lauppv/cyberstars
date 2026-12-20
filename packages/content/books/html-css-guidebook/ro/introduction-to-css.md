# Introducere în CSS {#introduction-to-css}

CSS este un limbaj prin care stabilești **designul** sau **aspectul** conținutului unui site. Asta înseamnă că orice alegere de natură vizuală, inclusiv tipografia, culorile, layoutul, animația și toate preocupările de acest fel, ține de CSS. HTML nu se ocupă de aceste lucruri și se concentrează în schimb pe definirea înțelesului și a structurii conținutului.

## Fișiere CSS {#css-files}

Poți scrie CSS și în interiorul unui document HTML, fie în head, într-un element `style`, fie într-un atribut `style` pus direct pe un anumit element. Totuși, niciuna dintre aceste metode nu e o practică bună și amândouă anulează, până la urmă, multe dintre punctele forte ale CSS. Cel mai bine este să folosești un fișier CSS separat, pe care îl împart toate paginile HTML ale unui site.

> Cel mai bine este să folosești un **fișier CSS separat**, pe care îl împart toate paginile HTML ale unui site.

Pentru asta, mai întâi creezi fișierul CSS. Îl poți numi cum vrei, atâta timp cât are extensia „.css”. Nume des folosite sunt *style.css* și *main.css*. Unii dezvoltatori își pun fișierul CSS într-un subfolder, dar asta nu aduce vreun avantaj anume.

Apoi trebuie să le spui tuturor fișierelor HTML unde să caute fișierul CSS. Pentru asta, adaugi un element `link` în `head`-ul fiecărui document HTML. Apoi pui calea către fișierul CSS în atributul `href`. Linkul trebuie să aibă și atributul `rel="stylesheet"`. Pus cap la cap, codul ar trebui să arate cam așa:

```html
<link href="style.css" rel="stylesheet">
```

## Sintaxă {#syntax}

![Diagramă cu părțile unui set de reguli CSS](images/css-diagram.png "Părțile unui set de reguli CSS și o declarație CSS din el.")

### Selectori {#selectors}

Când scrii CSS, mai întâi identifici ce HTML trebuie să primească anumite stiluri. Acest identificator se numește **selector**. Selectorii pot ținti HTML după element, după numele clasei sau prin alte metode, mai complexe. Pentru mai multe informații, vezi articolul [Selectori CSS](css-selectors.md). După selector, o pereche de acolade (`{}`) cuprinde codul de stil pe care vrei să-l aplici acelui selector.

Un selector cu acoladele lui ar putea arăta așa:

```css
div {

}
```

### Declarații {#declarations}

Codul scris între acolade este format din **declarații**, numite și *reguli*. Fiecare declarație spune cum trebuie să se comporte un anumit aspect al stilului pentru elementele selectate. O declarație este formată dintr-o **proprietate**, adică aspectul designului pe care îl stabilești, pusă în pereche cu o **valoare**, adică comportamentul exact pe care îl vrei pentru acea proprietate. Proprietățile și valorile sunt despărțite prin două puncte (`:`), iar după valoare urmează un punct și virgulă (`;`) care încheie declarația.

O declarație (pereche proprietate / valoare) ar putea arăta așa:

```css
font-weight: bold;
```

Deci, când punem totul cap la cap, un selector împreună cu o declarație arată așa:

```css
div {
	font-weight: bold;
}
```

Poți avea oricâte declarații ai nevoie pentru un selector. Prin convenție, de obicei se scrie o singură declarație pe rând.

Deci, când punem totul cap la cap, un selector împreună cu mai multe declarații arată așa:

```css
div {
	color: #333;
	font-weight: bold;
	text-align: center;
}
```

Observă că declarațiile sunt scrise în ordinea alfabetică a proprietăților. Asta ajută la păstrarea ordinii și face ușor de găsit o anumită proprietate.

## Cascada {#the-cascade}

„C”-ul din „CSS” vine de la **cascadă** (cascade). Cascada se referă la felul în care declarațiile CSS pot înlocui alte declarații și la felul în care declarațiile pot fi *moștenite* de descendenții unui element.

### Ordinea declarațiilor {#order-of-declarations}

Primul lucru important de știut este că CSS, ca și limba engleză, se citește de sus în jos. Asta înseamnă că, dacă toți ceilalți factori sunt egali și două declarații intră în conflict, browserul o va folosi pe cea mai de jos în pagină. De exemplu:

> În general, declarația care vine **ultima** este cea care va fi **folosită**.

```css
div {
	font-size: 17px;
	font-size: 1.5rem; /*This overrides the previous declaration*/
}
										
div {
	font-size: 130%; /*This overrides both previous declarations*/
}
```

### Specificitate {#specificity}

Totuși, unii *selectori* sunt mai puternici decât alții și pot câștiga un conflict indiferent de ordine. Ierarhia puterii selectorilor se numește **specificitate**. Cu cât un element este mai specific, cu atât câștigă mai ușor un conflict. De exemplu, un selector de clasă este mai specific decât un selector de element. Hai să vedem cum funcționează:

```demo
{
  "html": "<h2 class=\"class\">Heading 2 with a class named \"class\"</h2>",
  "css": ".class {\n\tcolor: blue; /*Wins, even though it comes first*/\n}\n\nh2 {\n\tcolor: red;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În exemplul de mai sus, încearcă să schimbi culoarea pe selectorul `h2`. Are vreun efect? Dacă adaugi o declarație `font-weight` diferită la ambii selectori, care crezi că va fi respectată?

Există prea multe combinații și variante posibile de selectori ca să explorăm aici specificitatea în întregime, dar în general lucrurile funcționează cum te-ai aștepta. Ca să explorezi și să testezi combinații, încearcă [acest calculator de specificitate](https://specificity.keegan.st/).

> Specificitatea este motivul pentru care se recomandă să **nu folosești ID-uri ca selectori**. Sunt prea specifice și pot înlocui stiluri fără să vrei.

### Moștenire {#inheritance}

Unele proprietăți CSS sunt transmise copiilor unui element, un comportament numit **moștenire**. (Ai prins-o?) De exemplu, dacă `text-align: center;` este aplicat unui element `article`, toți copiii lui `article` vor moșteni proprietatea și vor avea textul centrat.

> Doar **unele** proprietăți sunt **moștenite** de descendenții unui element. Dar sunt, în mare, cele la care te-ai aștepta.

Totuși, multe proprietăți *nu* se moștenesc. Deci, dacă adăugăm `border: 1px solid red;` la `article`-ul nostru, copiii lui nu primesc fiecare și ei acel border. Hai să vedem cum funcționează:

```demo
{
  "html": "<article>\n\t\n\t<h2>Heading 2</h2>\n\n\t<p>A paragraph with some text in it. Nice, meaningless text.</p>\n\t\n</article>",
  "css": "article {\n\tborder: 1px solid red; /*Not inherited by children*/\n\ttext-align: center; /*Inherited by children*/\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> În exemplul de mai sus, încearcă să adaugi `color: blue;` la `article`. Este moștenită de copii? Dar dacă adaugi `padding: 1rem;`?

## Stiluri implicite {#default-styles}

Toate browserele au un set de **stiluri implicite**, care se aplică HTML-ului atunci când nu s-au dat alte stiluri. Practic, acesta este CSS încorporat. Orice CSS scrii tu înlocuiește aceste stiluri implicite. Hai să ne uităm la niște HTML fără niciun CSS:

```demo
{
  "html": "<h1>Heading 1</h1>\n\t\n<h2>Heading 2</h2>\n\n<p>A paragraph with some text in it. Nice, meaningless text. La da da da da du dum.</p>",
  "css": "",
  "tab": "css"
}
```

Observă că titlurile apar mai mari și mai îngroșate decât paragraful, deși nu am dat explicit niciun CSS. Asta pentru că folosesc stilurile implicite ale browserului. Chiar și fontul textului și fundalul alb sunt stabilite de stilurile implicite.

> Chiar dacă elementele au **stiluri implicite**, **nu** trebuie să ții cont de ele când alegi elementele HTML. Elementele se aleg după **înțeles**.

E important să știi și că browsere diferite pot avea stiluri implicite diferite, așa că e mai bine să nu te bazezi prea mult pe ele.

## Comentarii în CSS {#comments-in-css}

Uneori vrei să lași notițe pentru tine sau pentru alții în CSS, sau vrei să marchezi secțiuni într-un fișier, sau vrei să dezactivezi temporar o bucată de cod, dar s-o păstrezi pentru mai târziu. Ca să faci asta și să fii sigur că browserul nu încearcă să citească acel conținut ca parte din CSS, trebuie să folosești comentarii.

> **Comentariile** sunt, practic, un mod de a marca textul dintr-un fișier de cod ca **nefiind parte din codul** pe care îl citește browserul.

Comentariile în CSS sunt marcate la început cu o bară oblică urmată de un asterisc (`/*`). Se închid cu un asterisc urmat de o bară oblică (`*/`).

```css
/*This text is ignored by the browser*/
```

Pentru comentarii mai lungi, pe mai multe rânduri, sau pentru comentarii care servesc drept titluri de secțiuni în CSS, se folosesc des *comentariile bloc*, în care rândurile de deschidere și de închidere sunt umplute cu semne egal sau cu asteriscuri:

```css
/*=================================================
One style of multi-line / heading comment.
=================================================*/
										
/**************************************************
Another style of multi-line / heading comment.
This one shows some code that the browser will ignore.
										
h2 {
	color: red;
}
										
**************************************************/
```

E important de reținut că limbaje diferite folosesc formate diferite pentru comentarii. Comentariile CSS nu funcționează în HTML și invers.

## Exercițiu {#practice-exercise}

[Fă testul pe site-ul Guidebook](https://htmlandcssguidebook.com/quizzes/css-intro)

## Resurse {#resource-links}

- [Cum să înveți CSS](https://www.smashingmagazine.com/2019/01/how-to-learn-css/)
