# Fonturi web {#web-fonts}

Cum am învățat în capitolul despre [proprietățile CSS de bază](typographic-properties.md), proprietatea `font-family` poate fi folosită ca să alegi fonturile unei pagini web dintre cele instalate pe calculatorul utilizatorului. Dar lumea fonturilor web ne dă mult mai mult control și o selecție mult mai largă de fonturi pentru designurile noastre.

## Bazele fonturilor web {#web-font-basics}

Ca să recapitulăm ce am [învățat deja](web-fonts.md): fonturile pot fi aplicate oricărui element HTML (sau altui selector) cu proprietatea CSS `font-family`. Ca valoare se dă o serie de fonturi, de exemplu `"Times New Roman", Georgia, serif`. Browserul caută pe calculatorul utilizatorului fiecare font, de la stânga la dreapta, să vadă dacă e disponibil. Dacă primul font nu e instalat (Times New Roman), browserul trece la următorul (Georgia), apoi la următorul, prin toate fonturile date. E o practică obișnuită să pui ultima în serie o variantă generică (serif sau sans-serif), ca browserul să poată folosi fontul implicit al sistemului dacă niciunul dintre fonturile date nu e disponibil.

> Folosirea tradițională a proprietății `font-family` caută fonturi instalate pe **calculatorul utilizatorului.**

Motivul pentru care webul s-a bazat tradițional pe *fonturile de sistem*, cele instalate pe calculatorul utilizatorului, în loc să ofere fonturi proprii împreună cu celelalte fișiere ale site-ului, este că fonturile sunt proprietate intelectuală. Dacă un font poate fi descărcat de browser, utilizatorul îl poate păstra ușor fără să plătească pentru el, ceea ce e și ilegal, și dăunător pentru creatorii de fonturi. Zeci de ani, această limitare a însemnat că doar câteva fonturi „sigure pentru web” (web-safe), cele preinstalate de obicei pe majoritatea sistemelor de operare, puteau fi folosite ca să stilizezi site-uri.

## Servicii de fonturi web {#web-font-services}

Din fericire pentru noi, progresele tehnologiei și noile modele de afaceri au adus o nouă epocă de aur a tipografiei pe web, odată cu apariția *serviciilor de fonturi web*. Acestea sunt servicii care oferă fonturi web licențiate și găzduite, care pot fi folosite legal și în siguranță ca să stilizezi un site. Printre cele mai cunoscute servicii de fonturi web sunt [Google Fonts](https://fonts.google.com/) (care are în plus avantajul că e complet gratuit), [Adobe Fonts](https://fonts.adobe.com/) și [Fonts.com](https://www.fonts.com/), dar mai sunt nenumărate altele.

> Serviciile de fonturi web dau acces la biblioteci de **fonturi licențiate**, ca să fie folosite legal pe site-uri.

Aceste servicii îi dau dezvoltatorului site-ului o bucățică scurtă de *cod de încorporare* (embed code), care se pune fie în CSS-ul site-ului, fie în `head`-ul fiecărui fișier HTML. Apoi fontul poate fi aplicat normal cu proprietatea CSS `font-family`. Tot e o idee bună să dai și fonturi de rezervă, în caz că ceva nu merge cu fontul web.

```demo
{
  "html": "<p>This text uses a typeface called Bitter from Google Fonts.</p>",
  "css": "/*Google Fonts CSS Embed Code:*/\n@import url('https://fonts.googleapis.com/css?family=Bitter&display=swap');\n\t\t\t\t\np {\n\tfont-family: Bitter, Times, serif;\n}",
  "tab": "css"
}
```

> [!TIP] Încearcă
> Ce se întâmplă dacă ștergi codul de încorporare de la Google Fonts? Crezi că fontul se va schimba?

## Grosimi și stiluri {#weights--styles}

Nu orice font are stiluri italice sau grosimi bold. Unele fonturi au o singură variantă, iar altele au mai multe grosimi, de la ultra-light la ultra-black, și un stil italic pentru fiecare grosime. Când alegi fonturi de la un furnizor de fonturi web, e important să te asiguri că alegi fonturi care au grosimile și stilurile de care are nevoie designul tău, și să bifezi acele grosimi și stiluri ca să fie incluse în selecția ta.

Reversul medaliei este că fiecare grosime și fiecare stil pe care browserul le descarcă de la un furnizor de fonturi web măresc timpul total de încărcare al paginii, iar prea multe fonturi cu prea multe grosimi și stiluri pot încetini mult încărcarea unei pagini. De aceea e important să fii chibzuit și să incluzi doar grosimile și stilurile absolut necesare designului. Fiecare serviciu de fonturi web are o altă interfață pentru alegerea grosimilor și stilurilor, dar unele dintre cele mai bune au un indicator care îți arată cât de mult vor influența fonturile timpul de încărcare al paginii.

> Când alegi fonturi web, e foarte important să alegi **ce** grosimi și stiluri incluzi.

### Bold fals și italic fals {#fake-bold-and-fake-italic}

Un alt lucru de ținut minte este că unele elemente primesc grosimi sau stiluri din CSS-ul implicit al browserului, cum e boldul aplicat implicit titlurilor sau italicul aplicat elementului `em`. Dacă încarci un font web care n-are stil bold și îl folosești pe un element pus pe bold de stilurile implicite sau de CSS-ul tău, browserul va încerca să *falsifice* un stil bold, îngroșând pur și simplu grosimea disponibilă. La fel, dacă nu există un stil italic pentru un element pus pe italic implicit sau de CSS-ul tău, browserul va încerca să-l falsifice înclinând literele.

> **Boldul sau italicul fals** e o crimă tipografică și nu trebuie lăsat **niciodată** să se întâmple.

Ca să eviți boldul și italicul fals, fie te asiguri că incluzi grosimile sau stilurile necesare pentru fontul pe care îl folosești. Fie setezi manual în CSS grosimea (cu `font-weight`) și / sau stilul (cu `font-style`), ca să se potrivească cu ce *este* disponibil pentru acel font.

## Exercițiu {#practice-exercise}

[Fă testul pe site-ul Guidebook](https://htmlandcssguidebook.com/quizzes/css-webfonts)

## Resurse {#resource-links}

- [O privire practică asupra alegerii fonturilor](http://typecast.com/blog/show-and-tell-a-practical-look-at-choosing-type)
- [Typ.io: inspirație pentru fonturi web](https://typ.io/)
- [Inspirație tipografică din Google Fonts](http://femmebot.github.io/google-type/)
- [Inspirație pentru combinații de fonturi, de la Canva](https://www.canva.com/font-combinations/)

## Unelte {#tool-links}

- [Google Fonts: o bibliotecă gratuită de fonturi web](https://fonts.google.com/)
- [Adobe Fonts](https://fonts.adobe.com/)
- [Fonts.com](https://www.fonts.com/)
