# Elemente semantice {#semantic-elements}

Așa-numitele *elemente semantice* au apărut ca să arate diferențe importante în **înțelesul** conținutului. Puține dintre ele schimbă cât de cât *aspectul* conținutului, dar dacă le folosești, browserele, screen readerele și alte unelte înțeleg mai bine conținutul din ele.

## Header {#header}

A nu se confunda cu `head` sau cu titlurile (`h1`, `h2` etc.): elementul `header` se folosește pentru conținutul de introducere al unei pagini sau al unui `article`. Poate conține lucruri ca titlul, un slogan, informații despre autor și așa mai departe.

Poți folosi mai multe `header` pe o pagină. De exemplu, poate vrei un `header` pentru pagina însăși și încă un header pentru un `article` de pe pagină.

În ciuda numelui, un `header` nu trebuie neapărat să fie în partea de sus a paginii sau a articolului.

## Footer {#footer}

Elementul `footer` se folosește pentru conținut despre cine a făcut o pagină sau un `article` și despre cum a fost făcut. Poate conține lucruri ca data publicării, informații despre autor, linkuri spre conținut înrudit și așa mai departe.

La fel ca la elementul `header`, poți folosi mai multe `footer` pe o pagină. De exemplu, poate vrei un `footer` pentru pagina însăși și încă un footer pentru un `article` de pe pagină.

În ciuda numelui, un `footer` nu trebuie neapărat să fie în partea de jos a paginii sau a articolului.

## Main {#main}

Elementul `main` reprezintă conținutul principal al unei pagini. De aceea, **trebuie folosit o singură dată pe pagină**. E ținta obișnuită pentru cei care folosesc screen readere și vor să sară peste conținutul de introducere și peste navigare, care pot fi, de exemplu, în `header`-ul unei pagini.

Un tipar des întâlnit, deși sigur *nu obligatoriu*, este ca un site să aibă pe fiecare pagină același `header`, cu lucruri ca logoul și `nav`-ul principal, apoi un `main` diferit, cu conținutul fiecărei pagini, apoi același `footer` pe fiecare pagină, cu lucruri ca drepturile de autor sau un meniu de navigare al firmei. Eu îmi închipui tiparul ăsta ca pe un fel de sandviș:

![Tiparul header/main/footer desenat ca un hamburger](images/semantic-burger.png "Un tipar des întâlnit: paginile au un header, apoi un main, apoi un footer.")

## Article {#article}

Elementul `article` înseamnă conținut care ar putea sta singur, ca un document separat. Ca să-ți dai seama, întreabă-te dacă acel conținut ar avea sens pentru cineva căruia i l-ai trimite fără ca el să știe de pe ce site vine. Exemple de conținut care poate folosi un element article: articole (cine s-ar fi gândit), postări pe blog, recenzii, eseuri, comentarii scrise de utilizatori și așa mai departe.

Pentru că un article e o unitate de conținut de sine stătătoare, poate conține cele mai multe dintre celelalte elemente semantice, ca `header`, `footer`, `section`, `aside,` și `nav`. Poate conține și alte articole, puse în el, de exemplu când elementul `article` e folosit pentru comentariile la o postare.

> Ca să hotărăști dacă un article e potrivit, întreabă-te **dacă acel conținut ar avea sens complet singur.**

Elementul `article` trebuie folosit doar pentru conținutul întreg și real pe care îl reprezintă. Cu alte cuvinte, nu trebuie folosit pentru linkurile dintr-o listă de articole sau de postări.

## Section {#section}

Elementul `section` e cel mai puțin specific dintre elementele semantice și reprezintă o secțiune cu o temă comună dintr-o pagină, dintr-o aplicație sau dintr-un `article`. Trebuie folosit doar acolo unde celelalte elemente semantice nu au sens. De exemplu, poate fi un capitol sau o subsecțiune dintr-un `article`, sau o zonă cu un rol anume dintr-o pagină.

Elementul `section` trebuie să aibă **mereu** un titlu firesc, care arată unde începe conținutul lui.

Dacă vrei doar un container pentru stil sau pentru scripturi, folosește în schimb un `div`.

## Aside {#aside}

Elementul `aside` trebuie să conțină conținut secundar sau înrudit cu o pagină sau cu un `article`. Dacă e folosit într-un `article`, conținutul trebuie să fie legat de acel `article`, de exemplu o listă de termeni înrudiți sau o cronologie. Pe o pagină întreagă, poate conține o listă de bloguri recomandate, reclame și așa mai departe.

> Te poți gândi la elementul `aside` ca la un loc pentru conținut *bonus*: ceva în plus, dar care nu e necesar ca să înțelegi.

## Nav {#nav}

Elementul `nav` e destul de simplu și se folosește pentru grupuri de linkuri care sunt navigarea principală a unui site sau a unei pagini. De exemplu: navigarea principală a site-ului, linkurile spre paginile unei liste, un cuprins sau navigarea de tip „fir de pâine” (breadcrumb).

Un element `nav` trebuie să conțină mereu o listă (`ol` sau `ul`) pentru linkuri. Asta îi ajută pe cei care folosesc screen readere, pentru că li se spune numărul de elemente din listă, așa că știu câte linkuri urmează.

De obicei, `nav` nu se folosește pentru liste de articole sau de postări.

```html
<nav>
	<ul>
		<li><a href="index.html">Home</a></li>
		<li><a href="about.html">About</a></li>
	</ul>
</nav>
```

## Figure și figcaption {#figure--figcaption}

Elementul `figure` se folosește pentru o poză, o ilustrație, o schemă, o bucată de cod sau altceva util care ajută la explicarea textului.

> Te poți gândi la `figure` ca la un fel de a spune „de exemplu...”.

E important să ții minte că `figure` nu trebuie folosit pentru poze sau conținut doar decorativ sau suplimentar. Un exemplu foarte bun ar fi un grafic care arată datele despre care vorbește o postare sau o poză care arată o informație importantă. Lucruri ca pozele de banner sau pozele puse doar așa, în treacăt, nu trebuie să folosească `figure`.

E important să știi diferența dintre `figure` și `aside`. Dacă conținutul e legat doar în general și nu ajută anume la înțelegere, folosește `aside`. Dacă e esențial, dar nu contează unde anume stă în curgerea conținutului, folosește `figure`.

> E în regulă să ai un figure fără figcaption, dar orice figcaption trebuie să fie într-un figure.

Elementul `figcaption` se poate folosi pentru o descriere sau o legendă dintr-un `figure`. Nu e obligatoriu ca fiecare `figure` să conțină un `figcaption`. `figcaption` poate fi înainte sau după conținutul principal al unui `figure`. Fiecare `figure` poate avea un singur `figcaption`.

## Lecție video {#video-lesson}

Demonstrația video de mai jos e complet interactivă. O poți opri oricând ca să modifici direct codul, apoi o pornești din nou de unde ai rămas.

[Urmărește lecția video](https://scrimba.com/s0p21v)

## Exercițiu {#practice-exercise}

[Fă testul pe site-ul Guidebook](https://htmlandcssguidebook.com/quizzes/html-semantic)
