# Introducere în HTML {#html-introduction}

HTML vine de la **HyperText Markup Language**. La nivelul cel mai de bază, HTML e un limbaj care creează **structură** și dă **înțeles** conținutului unei pagini web.

## Un limbaj pentru conținut {#a-language-for-content}

Bucăți diferite de conținut au roluri diferite și înțelesuri diferite. Gândește-te la un articol dintr-o revistă. Poate are un titlu și mai multe subtitluri, poate are liste și sigur are paragrafe. Iar noi putem recunoaște fiecare bucată de conținut după tipul ei. Le-am putea chiar pune etichete:

> HTML e un limbaj despre **conținut** și **înțelesul** lui.

![Text cu etichete pentru părțile lui](images/html-labels.png "Putem pune etichete pe părțile unui bloc de text, după rolul pe care îl au.")

Cam asta face HTML: marchează (de aici vine „M” din „HTML”, de la markup) conținutul, ca să-i dea un tip sau un rol. De fapt, cu HTML putem arăta aceleași înțelesuri pe care le-am arătat mai sus cu etichete:

![Text cu taguri HTML pentru părțile lui](images/html-markup.png "Acest HTML dă aceleași înțelesuri ca etichetele din figura de dinainte.")

Când scriem conținut marcat cu HTML, ca să dăm fiecărei părți rolul corect, creăm un document cu structură și înțeles, pe care browserul îl citește și îl transformă într-o pagină web.

## Elemente {#elements}

Unitatea de bază a înțelesului în HTML este **elementul**. Un element e o bucată de conținut împreună cu înțelesul anume pe care îl are, plus codul cu care e marcată.

Codul care arată unde începe și unde se termină un element se numește **taguri**. Multe elemente au nevoie de două taguri: un tag de deschidere, care arată începutul elementului, și un tag de închidere, care arată sfârșitul lui:

![Schema unui element HTML](images/html-tags.png "Un element HTML cu un tag de deschidere și un tag de închidere.")

De exemplu, un **element paragraf** (`<p>`) are nevoie de un tag de deschidere și unul de închidere, între care pui textul paragrafului:

```html
<p>Text in a paragraph. Paragraphs are simply blocks of related text.</p>
```

*Observă că, atunci când un element conține direct text, de obicei nu se trece pe rând nou între taguri și textul dinăuntru.*

### Elemente unul în altul {#nesting-elements}

Des, elementele cuprind alte elemente și se creează o structură pe niveluri, unul în altul. Pentru asta folosim cuvinte din familie. De exemplu, un element care cuprinde un alt element se numește **părintele** lui, iar elementul aflat în părinte se numește **copil**. Un exemplu simplu e felul în care un **element listă neordonată** (`ul`) este părintele **elementelor de listă** (`li`):

```html
<ul>
	<li>Hats</li>
	<li>Shoes</li>
	<li>Bowties</li>
</ul>
```

*De obicei se folosesc rânduri noi și indentare ca să se vadă cine e în cine.*

### Elemente care se închid singure {#self-closing-elements}

Unele elemente nu au nevoie de tag de închidere, pentru că nu cuprind niciun conținut. Ele se numesc **elemente care se închid singure** (self-closing). De exemplu, elementul `<br>` (de la break, adică rupere), care reprezintă o trecere pe rând nou cu înțeles:

```html
<br>
```

## Semantică {#semantics}

Fiecare element din HTML are un înțeles definit foarte precis. **Semantica** înseamnă să folosești corect elementele, pentru conținutul care se potrivește cu înțelesul lor.

> **Cel mai important** lucru de știut despre HTML este că **elementele se aleg după înțelesul lor**.

Codul semantic e esențial pentru accesibilitate (ca un site să poată fi folosit și de oameni cu alte nevoi), pentru locul în rezultatele motoarelor de căutare, pentru a merge bine cu aplicațiile și extensiile și pentru multe altele.

## Atribute {#attributes}

Uneori vrei să-i dai browserului ceva mai multe informații despre un element. **Atributele** sunt valori în plus, puse pe un element ca să-i adauge funcții sau context. Unele atribute merg doar pe anumite elemente, dar altele sunt mai generale și se pot folosi pe orice element.

Atributele se pun pe un element scriindu-le *în* tagul de deschidere al elementului, după numele elementului, dar înainte de paranteza unghiulară din dreapta:

![Un exemplu de atribut class](images/html-attribute.png "În acest exemplu, un atribut class dă un nume unui element div.")

La elementele care se închid singure, atributele se pun pur și simplu în singurul lor tag:

```html
<img src="image-name.jpg">
```

*Aici, atributul `src` arată fișierul cu poza pe care să-l folosească elementul `img`.*

### Atribute booleene {#boolean-attributes}

Multe atribute au și un nume, și o valoare, dar unele nu au nevoie de valoare: e destul să fie prezente ca să funcționeze. Ele se numesc atribute booleene:

```html
<input required>
```

*Aici, atributul `required` nu are nevoie de valoare: doar prin prezența lui, marchează câmpul din formular ca obligatoriu.*

### Mai multe atribute {#multiple-attributes}

Poți pune pe un singur element câte atribute ai nevoie. Atributele din același tag se despart cu un spațiu:

```html
<input type="text" name="user" disabled>
```

*Acest `input` are trei atribute: `type`, `name` și `disabled`.*

Nu există o ordine anume în care trebuie scrise atributele, dar de obicei se pun primele cele mai importante.

## Fișiere HTML {#html-files}

HTML se scrie de obicei în fișiere `.html`. Un fișier HTML poate avea orice nume, cât timp se termină cu extensia `.html`. E bine să nu folosești niciodată spații sau litere mari în numele fișierelor de pe web, ca să nu încurci browserele. În locul spațiilor, se obișnuiește să se pună liniuțe, în ceea ce se numește, amuzant, „kebab-case” (te prinzi? cuvintele stau înșirate ca pe o frigăruie): `about-our-company.html`

> Fișierul HTML al **paginii principale** a unui site trebuie să se numească mereu **index.html**.

Un fișier HTML poate avea orice nume vrei, dar e important ca pagina principală a unui site să se numească index.html. Asta pentru că un browser care se uită la un nume de domeniu sau la un director (folder) caută singur un fișier numit index.html, ca să-l arate. Dacă nu există un fișier cu numele ăsta, browserele doar fac o listă cu fișierele și directoarele de acolo.

Există un anumit cod, numit de obicei cod schelet (skeleton code), care trebuie să fie în orice document HTML. Ca să afli mai mult, vezi [capitolul despre codul schelet](skeleton-code.md).

## Exercițiu {#practice-exercise}

[Fă testul pe site-ul Guidebook](https://htmlandcssguidebook.com/quizzes/html-intro)
