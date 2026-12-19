# Introducere {#introduction}

> Credem că facem sistemul pentru scopurile noastre. Credem că îl facem după chipul nostru... Dar calculatorul nu seamănă cu adevărat cu noi. E o proiecție a unei părți foarte subțiri din noi înșine: partea dedicată logicii, ordinii, regulii și clarității.
>
> Ellen Ullman, *Close to the Machine: Technophilia and Its Discontents* (Aproape de mașină: tehnofilia și nemulțumirile ei)

![Desen cu o șurubelniță lângă o placă de circuit cam de aceeași mărime](pictures/chapter_picture_00.jpg)

Aceasta e o carte despre cum dai instrucțiuni calculatoarelor. Azi, calculatoarele sunt cam la fel de obișnuite ca șurubelnițele, dar sunt ceva mai complicate, iar să le faci să facă ce vrei tu nu e mereu ușor.

Dacă treaba pe care o ai pentru calculator e una obișnuită și bine înțeleasă, cum ar fi să-ți arate emailul sau să se poarte ca un calculator de buzunar, poți deschide aplicația potrivită și te poți apuca de lucru. Dar pentru treburi unice sau fără un capăt clar, de multe ori nu există o aplicație potrivită.

Aici poate intra în joc programarea. *Programarea* înseamnă să construiești un *program*, un set de instrucțiuni precise care îi spun unui calculator ce să facă. Pentru că sunt niște bestii proaste și pedante, programarea calculatoarelor e, în fond, plictisitoare și frustrantă.

Din fericire, dacă treci peste asta și poate chiar ajungi să te bucuri de rigoarea de a gândi în termeni cu care se descurcă niște mașini proaste, programarea poate aduce multe satisfacții. Îți permite să faci în câteva secunde lucruri care ar dura *o veșnicie* de mână. E un fel de a-ți face unealta, calculatorul, să facă lucruri pe care nu le putea face înainte. Pe deasupra, e un joc minunat de rezolvat puzzle-uri și de gândire abstractă.

Cea mai mare parte a programării se face cu limbaje de programare. Un *limbaj de programare* e un limbaj construit artificial, folosit ca să dai instrucțiuni calculatoarelor. E interesant că cel mai eficient mod pe care l-am găsit de a comunica cu un calculator împrumută atât de mult din felul în care comunicăm unii cu alții. Ca limbile oamenilor, limbajele calculatoarelor permit ca cuvintele și expresiile să fie combinate în feluri noi, așa că poți exprima mereu idei noi.

La un moment dat, interfețele bazate pe limbaj, cum erau promptul BASIC și cel DOS din anii 1980 și 1990, erau principalul fel de a lucra cu calculatoarele. Pentru folosirea de zi cu zi, ele au fost în mare parte înlocuite de interfețe vizuale, care se învață mai ușor, dar oferă mai puțină libertate. Totuși, dacă știi unde să cauți, limbajele sunt încă acolo. Unul dintre ele, *JavaScript*, e inclus în fiecare browser modern, deci e disponibil pe aproape orice dispozitiv.

Cartea asta va încerca să te facă să cunoști limbajul destul de bine cât să faci cu el lucruri utile și amuzante.

## Despre programare {#on-programming}

Pe lângă JavaScript, voi prezenta și principiile de bază ale programării. Se pare că programarea e grea. Regulile de bază sunt simple și clare, dar programele construite pe ele tind să devină destul de complexe încât să-și aducă propriile reguli și propria complexitate. Într-un fel, îți construiești propriul labirint și te poți pierde ușor în el.

Vor fi momente când cititul acestei cărți ți se va părea teribil de frustrant. Dacă ești nou în programare, vei avea mult material nou de digerat. Mare parte din acest material va fi apoi *combinat* în feluri care îți cer să faci legături în plus.

Depinde de tine să depui efortul necesar. Când îți e greu să urmărești cartea, nu trage concluzii pripite despre ce poți tu. Ești în regulă. Trebuie doar să continui. Ia o pauză, recitește o parte din material și ai grijă să citești și să înțelegi programele de exemplu și exercițiile. Să înveți e muncă grea, dar tot ce înveți e al tău și îți va ușura învățatul de mai departe.

> Când acțiunea nu mai aduce folos, adună informații; când informațiile nu mai aduc folos, dormi.
>
> Ursula K. Le Guin, *The Left Hand of Darkness* (Mâna stângă a întunericului)

Un program e multe lucruri. E o bucată de text scrisă de un programator, e forța care conduce calculatorul să facă ce face, sunt date în memoria calculatorului și, în același timp, controlează acțiunile făcute asupra acestei memorii. Comparațiile care încearcă să asemene programele cu obiecte cunoscute de obicei nu se potrivesc. Una care pare potrivită la suprafață e să compari un program cu o mașinărie. De obicei sunt implicate multe părți separate și, ca să meargă totul, trebuie să ne gândim la felurile în care aceste părți se leagă între ele și contribuie la funcționarea întregului.

Un calculator e o mașină fizică ce găzduiește aceste mașini nemateriale. Calculatoarele în sine pot face doar lucruri prostește de simple. Motivul pentru care sunt atât de utile e că fac aceste lucruri cu o viteză incredibil de mare. Un program poate combina ingenios un număr enorm de astfel de acțiuni simple ca să facă lucruri foarte complicate.

Un program e o clădire din gânduri. Nu costă nimic să-l construiești, nu cântărește nimic și crește ușor sub mâinile noastre care tastează. Dar, pe măsură ce un program crește, crește și complexitatea lui. Arta programării e arta de a construi programe care nu-l încurcă pe programator. Cele mai bune programe sunt cele care reușesc să facă ceva interesant și totuși rămân ușor de înțeles.

Unii programatori cred că această complexitate se ține cel mai bine sub control folosind în programele lor doar un set mic de tehnici bine înțelese. Au scris reguli stricte („bune practici”) care spun ce formă ar trebui să aibă programele și au grijă să rămână în mica lor zonă sigură.

Asta nu e doar plictisitor, e și ineficient. Problemele noi cer adesea soluții noi. Domeniul programării e tânăr, încă se dezvoltă rapid și e destul de variat cât să aibă loc pentru abordări cu totul diferite. Sunt multe greșeli teribile pe care le poți face când proiectezi un program și ar trebui să le faci măcar o dată, ca să le înțelegi. Simțul pentru cum arată un program bun se dezvoltă cu practica, nu se învață dintr-o listă de reguli.

## De ce contează limbajul {#why-language-matters}

La început, când s-a născut informatica, nu existau limbaje de programare. Programele arătau cam așa:

```text
00110001 00000000 00000000
00110001 00000001 00000001
00110011 00000001 00000010
01010001 00001011 00000010
00100010 00000010 00001000
01000011 00000001 00000000
01000001 00000001 00000001
00010000 00000010 00000000
01100010 00000000 00000000
```

Acesta e un program care adună numerele de la 1 la 10 și afișează rezultatul: `1 + 2 + ... + 10 = 55`. Ar putea rula pe o mașină simplă, imaginară. Ca să programezi primele calculatoare, trebuia să pui în poziția corectă șiruri mari de comutatoare sau să dai găuri în benzi de carton și să le dai calculatorului. Îți poți imagina cât de plictisitor era acest procedeu și cât de ușor era să greșești. Chiar și programele simple cereau multă isteție și disciplină. Cele complexe erau aproape de neconceput.

Desigur, să introduci de mână aceste tipare misterioase de biți (unii și zerouri) îi dădea programatorului un sentiment profund că e un vrăjitor puternic. Iar asta trebuie să valoreze ceva când vine vorba de mulțumirea la locul de muncă.

Fiecare linie din programul de mai sus conține o singură instrucțiune. În cuvinte, ar putea fi scrisă așa:

1. Pune numărul 0 în locația de memorie 0.
2. Pune numărul 1 în locația de memorie 1.
3. Pune valoarea din locația de memorie 1 în locația de memorie 2.
4. Scade numărul 11 din valoarea din locația de memorie 2.
5. Dacă valoarea din locația de memorie 2 e numărul 0, continuă cu instrucțiunea 9.
6. Adună valoarea din locația de memorie 1 la locația de memorie 0.
7. Adună numărul 1 la valoarea din locația de memorie 1.
8. Continuă cu instrucțiunea 3.
9. Afișează valoarea din locația de memorie 0.

Deși asta se citește deja mai ușor decât supa de biți, e tot destul de neclar. Ajută dacă folosim nume în loc de numere pentru instrucțiuni și pentru locațiile de memorie.

```text
  Set “total” to 0.
  Set “count” to 1.
[loop]
  Set “compare” to “count”.
  Subtract 11 from “compare”.
  If “compare” is 0, continue at [end].
  Add “count” to “total”.
  Add 1 to “count”.
  Continue at [loop].
[end]
  Output “total”.
```

Vezi acum cum funcționează programul? Primele două linii dau valorile de început pentru două locații de memorie: `total` va fi folosită ca să construim rezultatul calculului, iar `count` va ține minte numărul la care ne uităm acum. Liniile care folosesc `compare` sunt probabil cele mai încurcate. Programul vrea să vadă dacă `count` e egal cu 11, ca să decidă dacă se poate opri. Pentru că mașina noastră imaginară e destul de primitivă, poate verifica doar dacă un număr e zero și poate lua o decizie pe baza asta. Așa că folosește locația de memorie numită `compare` ca să calculeze valoarea lui `count - 11` și ia o decizie pe baza acestei valori. Următoarele două linii adună valoarea lui `count` la rezultat și cresc `count` cu 1 de fiecare dată când programul decide că `count` nu e încă 11.

Iată același program în JavaScript:

```javascript
let total = 0, count = 1;
while (count <= 10) {
  total += count;
  count += 1;
}
console.log(total);
// → 55
```

Această versiune ne mai aduce câteva îmbunătățiri. Cel mai important, nu mai trebuie să spunem cum vrem ca programul să sară înainte și înapoi. Construcția `while` se ocupă de asta. Ea continuă să execute blocul de sub ea (pus între acolade) cât timp condiția primită e adevărată. Condiția aceea e `count <= 10`, adică „numărul e mai mic sau egal cu 10”. Nu mai trebuie să creăm o valoare temporară și s-o comparăm cu zero, care era doar un detaliu neinteresant. O parte din puterea limbajelor de programare e că se pot ocupa ele de detaliile neinteresante în locul nostru.

La sfârșitul programului, după ce construcția `while` s-a terminat, operația `console.log` e folosită ca să scrie rezultatul.

În fine, iată cum ar putea arăta programul dacă am avea la îndemână operațiile `range` și `sum`, care creează o colecție de numere dintr-un interval și, respectiv, calculează suma unei colecții de numere:

```javascript
console.log(sum(range(1, 10)));
// → 55
```

Morala poveștii e că același program poate fi exprimat în feluri lungi și scurte, greu și ușor de citit. Prima versiune a programului era extrem de neclară, pe când ultima e aproape o propoziție în engleză: `log` the `sum` of the `range` of numbers from 1 to 10 (afișează suma intervalului de numere de la 1 la 10). (Vom vedea în [capitolele următoare](data-structures-objects-and-arrays.md) cum se definesc operații ca `sum` și `range`.)

Un limbaj de programare bun îl ajută pe programator, pentru că îl lasă să vorbească la un nivel mai înalt despre acțiunile pe care trebuie să le facă un calculator. Te ajută să lași deoparte detaliile, îți dă cărămizi comode (cum sunt `while` și `console.log`), te lasă să-ți definești propriile cărămizi (cum sunt `sum` și `range`) și face ca aceste cărămizi să se combine ușor.

## Ce e JavaScript? {#what-is-javascript}

JavaScript a apărut în 1995, ca un mod de a adăuga programe în paginile web din browserul Netscape Navigator. De atunci, limbajul a fost adoptat de toate celelalte browsere grafice importante. A făcut posibile aplicațiile web moderne, adică aplicațiile cu care poți lucra direct, fără să reîncarci pagina la fiecare acțiune. JavaScript e folosit și în site-urile mai tradiționale, ca să aducă diferite forme de interactivitate și isteție.

E important de reținut că JavaScript nu are aproape nimic de-a face cu limbajul de programare numit Java. Numele asemănător a fost inspirat mai degrabă de motive de marketing decât de judecată sănătoasă. Când a apărut JavaScript, limbajul Java era promovat intens și câștiga popularitate. Cineva s-a gândit că ar fi o idee bună să profite de succesul ăsta. Acum am rămas cu numele.

După ce a fost adoptat și în afara Netscape, s-a scris un document standard care descrie cum ar trebui să funcționeze limbajul JavaScript, ca diferitele programe care spuneau că suportă JavaScript să se poată asigura că oferă cu adevărat același limbaj. Acesta se numește standardul ECMAScript, după organizația Ecma International, care s-a ocupat de standardizare. În practică, termenii ECMAScript și JavaScript pot fi folosiți unul în locul celuilalt. Sunt două nume pentru același limbaj.

Unii spun lucruri *teribile* despre JavaScript. Multe dintre ele sunt adevărate. Când a trebuit să scriu ceva în JavaScript pentru prima dată, am ajuns repede să-l detest. Accepta aproape orice tastam, dar îl interpreta într-un fel complet diferit de ce voiam să spun. Desigur, asta avea mult de-a face cu faptul că habar n-aveam ce fac, dar e și o problemă reală aici: JavaScript e ridicol de îngăduitor cu ce permite. Ideea din spatele acestui design era că ar face programarea în JavaScript mai ușoară pentru începători. În realitate, mai mult îți face mai grea găsirea problemelor din programe, pentru că sistemul nu ți le arată.

Totuși, această flexibilitate are și avantajele ei. Lasă loc pentru tehnici imposibile în limbaje mai rigide și face posibil un stil de programare plăcut, informal. După ce am învățat limbajul cum trebuie și am lucrat cu el o vreme, am ajuns chiar să-mi *placă* JavaScript.

Au existat mai multe versiuni de JavaScript. ECMAScript 3 a fost versiunea suportată pe scară largă în perioada în care JavaScript a ajuns să domine, cam între 2000 și 2010. În acest timp se lucra la o versiune 4 ambițioasă, care plănuia o serie de îmbunătățiri și extinderi radicale ale limbajului. S-a dovedit că e greu, politic vorbind, să schimbi atât de radical un limbaj viu, folosit pe scară largă, iar lucrul la versiunea 4 a fost abandonat în 2008. În 2009 a apărut o versiune 5, mult mai puțin ambițioasă, care a adus doar câteva îmbunătățiri necontroversate. În 2015 a apărut versiunea 6, o actualizare majoră care a inclus câteva dintre ideile plănuite pentru versiunea 4. De atunci am avut în fiecare an actualizări noi, mici.

Faptul că JavaScript evoluează înseamnă că browserele trebuie să țină pasul mereu. Dacă folosești un browser mai vechi, s-ar putea să nu suporte toate funcționalitățile. Cei care proiectează limbajul au grijă să nu facă schimbări care ar putea strica programele existente, așa că browserele noi pot rula în continuare programe vechi. În cartea asta folosesc versiunea din 2024 a JavaScript.

Browserele web nu sunt singurele platforme pe care se folosește JavaScript. Unele baze de date, cum sunt MongoDB și CouchDB, folosesc JavaScript ca limbaj de scripting și de interogare. Mai multe platforme pentru programarea aplicațiilor desktop și a serverelor, mai ales proiectul Node.js (subiectul [Capitolului 20](nodejs.md)), oferă un mediu în care poți programa în JavaScript în afara browserului.

## Codul și ce faci cu el {#code-and-what-to-do-with-it}

*Codul* e textul din care sunt făcute programele. Cele mai multe capitole din această carte conțin destul de mult cod. Cred că cititul și scrisul de cod sunt părți de neînlocuit din învățarea programării. Încearcă să nu treci doar cu privirea peste exemple. Citește-le cu atenție și înțelege-le. La început poate merge greu și poate fi derutant, dar îți promit că te vei prinde repede. La fel e și cu exercițiile. Nu presupune că le-ai înțeles până nu ai scris de fapt o soluție care funcționează.

Îți recomand să-ți încerci soluțiile la exerciții într-un interpretor de JavaScript adevărat. Așa vei afla imediat dacă ce faci funcționează și sper că vei fi tentat să experimentezi și să mergi mai departe de exerciții.

Cel mai ușor mod de a rula codul de exemplu din carte și de a te juca cu el e să-l cauți în versiunea online a cărții, la [*https://eloquentjavascript.net*](https://eloquentjavascript.net/). Acolo poți da click pe orice exemplu de cod ca să-l modifici, să-l rulezi și să vezi ce afișează. Ca să lucrezi la exerciții, mergi la [*https://eloquentjavascript.net/code*](https://eloquentjavascript.net/code), unde găsești cod de început pentru fiecare exercițiu de programare și poți vedea soluțiile.

Ca să rulezi programele din această carte în afara site-ului ei, trebuie să ai puțină grijă. Multe exemple stau singure în picioare și ar trebui să meargă în orice mediu JavaScript. Dar codul din capitolele de mai târziu e scris de multe ori pentru un anumit mediu (browserul sau Node.js) și poate rula doar acolo. În plus, multe capitole definesc programe mai mari, iar bucățile de cod care apar în ele depind unele de altele sau de fișiere externe. [Sandbox-ul](https://eloquentjavascript.net/code) de pe site are linkuri spre fișiere ZIP care conțin toate scripturile și fișierele de date necesare ca să rulezi codul dintr-un capitol.

## Ce cuprinde cartea {#overview-of-this-book}

Cartea are, cam, trei părți. Primele 12 capitole vorbesc despre limbajul JavaScript. Următoarele șapte capitole sunt despre browsere și despre cum e folosit JavaScript ca să le programezi. La final, două capitole sunt dedicate Node.js, un alt mediu în care poți programa în JavaScript. În carte sunt cinci *capitole-proiect*, care descriu programe de exemplu mai mari, ca să-ți dea un gust al programării adevărate.

Partea despre limbaj începe cu patru capitole care prezintă structura de bază a limbajului JavaScript. Ele vorbesc despre [structurile de control](program-structure.md) (cum e cuvântul `while` pe care l-ai văzut în această introducere), despre [funcții](functions.md) (cum îți scrii propriile cărămizi) și despre [structurile de date](data-structures-objects-and-arrays.md). După ele, vei putea scrie programe simple. Apoi, Capitolele [5](higher-order-functions.md) și [6](the-secret-life-of-objects.md) prezintă tehnici prin care folosești funcții și obiecte ca să scrii cod mai *abstract* și să ții complexitatea sub control.

După un [prim capitol-proiect](project-a-robot.md), în care construim un robot de livrări rudimentar, partea despre limbaj continuă cu capitole despre [tratarea erorilor și repararea bugurilor](bugs-and-errors.md), despre [expresii regulate](regular-expressions.md) (o unealtă importantă când lucrezi cu text), despre [modularitate](modules.md) (încă o apărare împotriva complexității) și despre [programarea asincronă](asynchronous-programming.md) (cum lucrezi cu evenimente care durează). [Al doilea capitol-proiect](project-a-programming-language.md), în care implementăm un limbaj de programare, încheie prima parte a cărții.

A doua parte a cărții, Capitolele [13](javascript-and-the-browser.md) până la [19](project-a-pixel-art-editor.md), descrie uneltele la care are acces JavaScript în browser. Vei învăța să afișezi lucruri pe ecran (Capitolele [14](the-document-object-model.md) și [17](drawing-on-canvas.md)), să răspunzi la ce face utilizatorul ([Capitolul 15](handling-events.md)) și să comunici prin rețea ([Capitolul 18](http-and-forms.md)). Și în această parte sunt două capitole-proiect: construim un [joc de platforme](project-a-platform-game.md) și un [program de desenat cu pixeli](project-a-pixel-art-editor.md).

[Capitolul 20](nodejs.md) descrie Node.js, iar [Capitolul 21](project-skill-sharing-website.md) construiește un mic site web cu această unealtă.

## Convenții de scriere {#typographic-conventions}

În această carte, textul scris cu un font `monospaced` reprezintă părți din programe. Uneori sunt fragmente de sine stătătoare, alteori doar se referă la o parte dintr-un program din apropiere. Programele (ai văzut deja câteva) se scriu așa:

```javascript
function factorial(n) {
  if (n == 0) {
    return 1;
  } else {
    return factorial(n - 1) * n;
  }
}
```

Uneori, ca să arăt ce afișează un program, rezultatul așteptat e scris după el, cu două bare oblice și o săgeată în față.

```javascript
console.log(factorial(8));
// → 40320
```

Baftă!

[Rulează exemplele online](https://eloquentjavascript.net/00_intro.html)
