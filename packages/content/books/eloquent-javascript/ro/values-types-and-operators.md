# Valori, tipuri și operatori {#values-types-and-operators}

> Sub suprafața mașinii, programul se mișcă. Fără efort, se extinde și se contractă. În mare armonie, electronii se împrăștie și se regrupează. Formele de pe monitor nu sunt decât unde pe apă. Esența rămâne, nevăzută, dedesubt.
>
> Maestrul Yuan-Ma, *The Book of Programming* (Cartea programării)

![Ilustrație cu o mare de puncte întunecate și luminoase (biți), cu insule în ea](pictures/chapter_picture_1.jpg)

În lumea calculatorului există doar date. Poți citi date, poți modifica date, poți crea date noi, dar despre ce nu e dată nu se poate vorbi. Toate aceste date sunt stocate ca șiruri lungi de biți și, de aceea, sunt în fond la fel.

*Biții* sunt orice fel de lucruri cu două valori, descrise de obicei ca zerouri și unu. În calculator, ei iau forme ca o sarcină electrică mare sau mică, un semnal puternic sau slab ori un punct lucios sau mat pe suprafața unui CD. Orice informație discretă poate fi redusă la un șir de zerouri și unu și, deci, reprezentată în biți.

De exemplu, putem scrie numărul 13 în biți. Merge la fel ca un număr zecimal, dar în loc de 10 cifre diferite avem doar 2, iar ponderea fiecărei cifre crește de 2 ori de la dreapta la stânga. Iată biții care formează numărul 13, cu ponderile cifrelor scrise sub ei:

```text
   0   0   0   0   1   1   0   1
 128  64  32  16   8   4   2   1
```

Acesta e numărul binar 00001101. Cifrele lui diferite de zero înseamnă 8, 4 și 1, iar adunate dau 13.

## Valori {#values}

Imaginează-ți o mare de biți, un ocean întreg. Un calculator modern obișnuit are peste 100 de miliarde de biți în memoria volatilă (memoria de lucru). Memoria nevolatilă (hard diskul sau ce ține locul lui) are de obicei încă câteva ordine de mărime în plus.

Ca să putem lucra cu atâția biți fără să ne pierdem, îi împărțim în bucăți care reprezintă fragmente de informație. Într-un mediu JavaScript, aceste bucăți se numesc *valori*. Deși toate valorile sunt făcute din biți, ele au roluri diferite. Fiecare valoare are un tip care îi stabilește rolul. Unele valori sunt numere, altele sunt bucăți de text, altele sunt funcții și așa mai departe.

Ca să creezi o valoare, e de ajuns să-i rostești numele. E comod. Nu trebuie să aduni materiale de construcție pentru valorile tale și nici să plătești pentru ele. Doar ceri una și, *fâșșș*, o ai. Desigur, valorile nu apar chiar din nimic. Fiecare trebuie stocată undeva și, dacă vrei să folosești un număr uriaș de valori în același timp, s-ar putea să rămâi fără memorie. Din fericire, asta e o problemă doar dacă ai nevoie de toate deodată. Imediat ce nu mai folosești o valoare, ea se risipește și îi lasă în urmă biții, ca să fie reciclați drept material de construcție pentru următoarea generație de valori.

Restul acestui capitol prezintă elementele de bază ale programelor JavaScript, adică tipurile simple de valori și operatorii care pot lucra cu ele.

## Numere {#numbers}

Valorile de tip *number* sunt, fără surprize, valori numerice. Într-un program JavaScript, se scriu așa:

```javascript
13
```

Dacă folosești asta într-un program, în memoria calculatorului va apărea tiparul de biți al numărului 13.

JavaScript folosește un număr fix de biți, mai exact 64, ca să stocheze o singură valoare numerică. Cu 64 de biți poți face doar un număr limitat de tipare, deci și numărul de numere diferite care pot fi reprezentate e limitat. Cu *N* cifre zecimale poți reprezenta 10ᴺ numere. La fel, cu 64 de cifre binare poți reprezenta 2⁶⁴ numere diferite, adică cam 18 trilioane (un 18 urmat de 18 zerouri). E mult.

Memoria calculatoarelor era pe vremuri mult mai mică, iar oamenii foloseau de obicei grupuri de 8 sau 16 biți ca să-și reprezinte numerele. Era ușor să provoci din greșeală un *overflow* (o depășire) la numere atât de mici, adică să ajungi la un număr care nu încăpea în numărul de biți avut. Azi, chiar și calculatoarele care îți încap în buzunar au memorie din belșug, așa că poți folosi liniștit bucăți de 64 de biți și trebuie să-ți faci griji de overflow doar când lucrezi cu numere cu adevărat astronomice.

Totuși, nu toate numerele întregi mai mici de 18 trilioane încap într-un număr JavaScript. Biții aceia stochează și numere negative, așa că un bit arată semnul numărului. O problemă mai mare e reprezentarea numerelor care nu sunt întregi. Pentru asta, o parte din biți sunt folosiți ca să stocheze poziția virgulei zecimale. Cel mai mare număr întreg care poate fi stocat de fapt e mai degrabă pe la 9 biliarde (15 zerouri), ceea ce e tot plăcut de uriaș.

Numerele cu zecimale se scriu cu punct:

```javascript
9.81
```

Pentru numere foarte mari sau foarte mici, poți folosi și notația științifică: adaugi un *e* (de la *exponent*), urmat de exponentul numărului.

```javascript
2.998e8
```

Asta înseamnă 2,998 × 10⁸ = 299.800.000.

Calculele cu numere întregi (în engleză, *integers*) mai mici decât cele 9 biliarde de mai sus sunt garantat mereu exacte. Din păcate, calculele cu numere cu zecimale în general nu sunt. Așa cum π (pi) nu poate fi scris exact cu un număr finit de cifre zecimale, multe numere pierd din precizie când au doar 64 de biți în care să fie stocate. E păcat, dar asta creează probleme practice doar în situații anume. Important e să știi de asta și să tratezi numerele cu zecimale din calculator ca aproximări, nu ca valori exacte.

### Aritmetică {#arithmetic}

Principalul lucru pe care îl faci cu numerele e aritmetica. Operațiile aritmetice, cum sunt adunarea sau înmulțirea, iau două valori numerice și produc din ele un număr nou. Iată cum arată în JavaScript:

```javascript
100 + 4 * 11
```

Simbolurile `+` și `*` se numesc *operatori*. Primul înseamnă adunare, iar al doilea înmulțire. Dacă pui un operator între două valori, îl aplici acelor valori și obții o valoare nouă.

Înseamnă exemplul acesta „Adună 4 și 100, apoi înmulțește rezultatul cu 11” sau înmulțirea se face înainte de adunare? Cum probabil ai ghicit, înmulțirea se face prima. Ca la matematică, poți schimba asta dacă pui adunarea între paranteze.

```javascript
(100 + 4) * 11
```

Pentru scădere există operatorul `-`. Împărțirea se face cu operatorul `/`.

Când operatorii apar împreună fără paranteze, ordinea în care sunt aplicați e stabilită de *precedența* (prioritatea) operatorilor. Exemplul arată că înmulțirea vine înaintea adunării. Operatorul `/` are aceeași precedență ca `*`. La fel, `+` și `-` au aceeași precedență. Când mai mulți operatori cu aceeași precedență apar unul lângă altul, ca în `1 - 2 + 1`, ei sunt aplicați de la stânga la dreapta: `(1 - 2) + 1`.

Nu-ți face prea multe griji cu aceste reguli de precedență. Când nu ești sigur, pune pur și simplu paranteze.

Mai există un operator aritmetic, pe care s-ar putea să nu-l recunoști imediat. Simbolul `%` e folosit pentru operația *rest*. `X % Y` e restul împărțirii lui `X` la `Y`. De exemplu, `314 % 100` dă `14`, iar `144 % 12` dă `0`. Operatorul rest are aceeași precedență ca înmulțirea și împărțirea. Vei vedea des acest operator numit și *modulo*.

### Numere speciale {#special-numbers}

În JavaScript există trei valori speciale care sunt considerate numere, dar nu se poartă ca numerele obișnuite. Primele două sunt `Infinity` și `-Infinity`, care reprezintă infinitul pozitiv și cel negativ. `Infinity - 1` e tot `Infinity` și așa mai departe. Totuși, nu te baza prea mult pe calculele cu infinit. Nu sunt corecte matematic și te duc repede la următorul număr special: `NaN`.

`NaN` înseamnă „not a number” (nu e un număr), deși *este* o valoare de tip number. Obții acest rezultat când, de exemplu, încerci să calculezi `0 / 0` (zero împărțit la zero), `Infinity - Infinity` sau oricare dintre multe alte operații numerice care nu dau un rezultat cu sens.

## Stringuri {#strings}

Următorul tip de date de bază e *stringul*. Stringurile sunt folosite ca să reprezinte text. Se scriu punând conținutul lor între ghilimele.

```javascript
`Down on the sea`
"Lie on the ocean"
'Float on the ocean'
```

Poți marca stringurile cu ghilimele simple, cu ghilimele duble sau cu backtick-uri, cu condiția ca ghilimelele de la începutul și de la sfârșitul stringului să fie la fel.

Poți pune aproape orice între ghilimele ca JavaScript să facă din el o valoare de tip string. Dar câteva caractere sunt mai dificile. Îți poți imagina că e greu să pui ghilimele între ghilimele, pentru că vor arăta ca sfârșitul stringului. *Liniile noi* (caracterele pe care le obții când apeși Enter) pot fi incluse doar când stringul e pus între backtick-uri (`` ` ``).

Ca să poți include astfel de caractere într-un string, se folosește următoarea notație: un backslash (`\`) în textul dintre ghilimele arată că acel caracter de după el are un sens special. Asta se numește *escaparea* caracterului (escaping). O ghilimea precedată de un backslash nu va încheia stringul, ci va face parte din el. Când după un backslash apare caracterul `n`, el e interpretat ca linie nouă. La fel, un `t` după un backslash înseamnă un caracter tab. Ia stringul următor:

```javascript
"This is the first line\nAnd this is the second"
```

Acesta e textul real din acel string:

```text
This is the first line
And this is the second
```

Desigur, sunt situații în care vrei ca un backslash dintr-un string să fie doar un backslash, nu un cod special. Dacă două backslash-uri vin unul după altul, ele se contopesc și în valoarea stringului rezultat rămâne doar unul. Iată cum poate fi scris stringul „*A newline character is written like `"`\\n`"`.*” (adică „un caracter de linie nouă se scrie ca `"\n"`.”):

```javascript
"A newline character is written like \"\\n\"."
```

Și stringurile trebuie reprezentate ca un șir de biți ca să poată exista în calculator. Felul în care face asta JavaScript se bazează pe standardul *Unicode*. Acest standard dă un număr aproape fiecărui caracter de care ai putea avea vreodată nevoie, inclusiv caracterelor din greacă, arabă, japoneză, armeană și așa mai departe. Dacă avem un număr pentru fiecare caracter, un string poate fi descris printr-un șir de numere. Și exact asta face JavaScript.

Există totuși o complicație: reprezentarea din JavaScript folosește 16 biți pentru fiecare element al stringului, ceea ce poate descrie până la 2¹⁶ caractere diferite. Însă Unicode definește mai multe caractere decât atât, cam de două ori mai multe, în acest moment. Așa că unele caractere, cum sunt multe emoji, ocupă două „poziții de caracter” în stringurile JavaScript. Vom reveni la asta în [Capitolul 5](higher-order-functions.md#strings-and-character-codes).

Stringurile nu pot fi împărțite, înmulțite sau scăzute. Operatorul `+` *poate* fi folosit cu ele, dar nu ca să adune, ci ca să *concateneze*, adică să lipească două stringuri. Linia următoare va produce stringul `"concatenate"`:

```javascript
"con" + "cat" + "e" + "nate"
```

Valorile de tip string au o serie de funcții asociate (*metode*) care pot fi folosite ca să faci alte operații cu ele. Voi spune mai multe despre ele în [Capitolul 4](data-structures-objects-and-arrays.md#methods).

Stringurile scrise cu ghilimele simple sau duble se poartă aproape la fel. Singura diferență e ce fel de ghilimele trebuie să escapezi în ele. Stringurile între backtick-uri, numite de obicei *template literals*, știu câteva trucuri în plus. Pe lângă faptul că se pot întinde pe mai multe linii, pot și să includă alte valori.

```javascript
`half of 100 is ${100 / 2}`
```

Când scrii ceva în `${}` într-un template literal, rezultatul lui va fi calculat, transformat în string și pus în acel loc. Exemplul acesta produce stringul `"half of 100 is 50"`.

## Operatori unari {#unary-operators}

Nu toți operatorii sunt simboluri. Unii se scriu ca niște cuvinte. Un exemplu e operatorul `typeof`, care produce un string cu numele tipului valorii pe care i-o dai.

```javascript
console.log(typeof 4.5)
// → number
console.log(typeof "x")
// → string
```

Vom folosi `console.log` în codul de exemplu ca să arătăm că vrem să vedem rezultatul evaluării unui lucru. (Mai multe despre asta în [capitolul următor](program-structure.md).)

Ceilalți operatori arătați până acum în acest capitol au lucrat toți cu două valori, dar `typeof` ia doar una. Operatorii care folosesc două valori se numesc operatori *binari*, iar cei care iau una se numesc operatori *unari*. Operatorul minus (`-`) poate fi folosit atât ca operator binar, cât și ca operator unar.

```javascript
console.log(- (10 - 2))
// → -8
```

## Valori booleene {#boolean-values}

Adesea e util să ai o valoare care face diferența doar între două posibilități, ca „da” și „nu” sau „pornit” și „oprit”. Pentru asta, JavaScript are tipul *boolean*, care are doar două valori, adevărat și fals, scrise chiar cu cuvintele în engleză, true și false.

### Comparație {#comparison}

Iată un fel de a obține valori booleene:

```javascript
console.log(3 > 2)
// → true
console.log(3 < 2)
// → false
```

Semnele `>` și `<` sunt simbolurile tradiționale pentru „e mai mare decât” și, respectiv, „e mai mic decât”. Sunt operatori binari. Când îi aplici, obții o valoare booleană care spune dacă relația e adevărată în acest caz.

Stringurile pot fi comparate în același fel.

```javascript
console.log("Aardvark" < "Zoroaster")
// → true
```

Felul în care sunt ordonate stringurile e aproximativ alfabetic, dar nu chiar ce te-ai aștepta să vezi într-un dicționar: literele mari sunt mereu „mai mici” decât cele mici, deci `"Z" < "a"`, iar caracterele care nu sunt litere (!, - și așa mai departe) intră și ele în ordonare. Când compară stringuri, JavaScript trece prin caractere de la stânga la dreapta și compară codurile Unicode unul câte unul.

Alți operatori asemănători sunt `>=` (mai mare sau egal cu), `<=` (mai mic sau egal cu), `==` (egal cu) și `!=` (diferit de).

```javascript
console.log("Garnet" != "Ruby")
// → true
console.log("Pearl" == "Amethyst")
// → false
```

În JavaScript există o singură valoare care nu e egală cu ea însăși, și aceea e `NaN` („not a number”).

```javascript
console.log(NaN == NaN)
// → false
```

`NaN` ar trebui să reprezinte rezultatul unui calcul fără sens și, ca atare, nu e egal cu rezultatul niciunui *alt* calcul fără sens.

### Operatori logici {#logical-operators}

Există și câteva operații care pot fi aplicate chiar valorilor booleene. JavaScript are trei operatori logici: *și*, *sau* și *nu* (în engleză *and*, *or* și *not*). Ei pot fi folosiți ca să „raționezi” cu valori booleene.

Operatorul `&&` reprezintă *și* logic. E un operator binar, iar rezultatul lui e adevărat doar dacă ambele valori pe care le primește sunt adevărate.

```javascript
console.log(true && false)
// → false
console.log(true && true)
// → true
```

Operatorul `||` înseamnă *sau* logic. Dă adevărat dacă oricare dintre valorile pe care le primește e adevărată.

```javascript
console.log(false || true)
// → true
console.log(false || false)
// → false
```

*Nu* se scrie ca un semn de exclamare (`!`). E un operator unar care inversează valoarea pe care o primește. `!true` dă `false`, iar `!false` dă `true`.

Când amesteci acești operatori booleeni cu operatori aritmetici și cu alți operatori, nu e mereu evident când ai nevoie de paranteze. În practică, de obicei te descurci dacă știi că, dintre operatorii văzuți până acum, `||` are cea mai mică precedență, apoi vine `&&`, apoi operatorii de comparație (`>`, `==` și așa mai departe) și apoi restul. Ordinea asta a fost aleasă astfel încât, în expresii obișnuite ca aceasta, să fie nevoie de cât mai puține paranteze:

```javascript
1 + 1 == 2 && 10 * 10 > 50
```

Ultimul operator logic la care ne uităm nu e nici unar, nici binar, ci *ternar*: lucrează cu trei valori. Se scrie cu un semn de întrebare și două puncte, așa:

```javascript
console.log(true ? 1 : 2);
// → 1
console.log(false ? 1 : 2);
// → 2
```

Acesta se numește operatorul *condițional* (sau uneori doar *operatorul ternar*, pentru că e singurul operator de felul ăsta din limbaj). Operatorul folosește valoarea din stânga semnului de întrebare ca să decidă pe care dintre celelalte două valori s-o „aleagă”. Dacă scrii `a ? b : c`, rezultatul va fi `b` când `a` e adevărat și `c` în caz contrar.

## Valori goale {#empty-values}

Există două valori speciale, scrise `null` și `undefined`, care sunt folosite ca să arate lipsa unei valori *cu sens*. Ele sunt la rândul lor valori, dar nu poartă nicio informație.

Multe operații din limbaj care nu produc o valoare cu sens dau `undefined` doar pentru că trebuie să dea *o* valoare.

Diferența de sens dintre `undefined` și `null` e un accident al designului JavaScript și de cele mai multe ori nu contează. În cazurile în care chiar trebuie să te ocupi de aceste valori, îți recomand să le tratezi ca fiind în mare parte interschimbabile.

## Conversia automată de tip {#automatic-type-conversion}

În [introducere](introduction.md) am spus că JavaScript face tot ce poate ca să accepte aproape orice program îi dai, chiar și programe care fac lucruri ciudate. Expresiile următoare arată asta foarte bine:

```javascript
console.log(8 * null)
// → 0
console.log("5" - 1)
// → 4
console.log("5" + 1)
// → 51
console.log("five" * 2)
// → NaN
console.log(false == 0)
// → true
```

Când un operator e aplicat unei valori de tipul „greșit”, JavaScript transformă în liniște acea valoare în tipul de care are nevoie, după un set de reguli care adesea nu fac ce vrei sau ce te aștepți. Asta se numește *coerciție de tip* (type coercion). `null` din prima expresie devine `0`, iar `"5"` din a doua expresie devine `5` (din string în număr). Totuși, în a treia expresie, `+` încearcă concatenarea de stringuri înaintea adunării numerice, așa că `1` e transformat în `"1"` (din număr în string).

Când ceva care nu corespunde în mod evident unui număr (cum ar fi `"five"` sau `undefined`) e transformat în număr, obții valoarea `NaN`. Orice alte operații aritmetice cu `NaN` dau tot `NaN`, așa că, dacă te trezești cu așa ceva într-un loc neașteptat, caută conversii de tip făcute din greșeală.

Când compari valori de același tip cu operatorul `==`, rezultatul e ușor de prevăzut: ar trebui să obții adevărat când ambele valori sunt la fel, cu excepția lui `NaN`. Dar când tipurile diferă, JavaScript folosește un set de reguli complicat și derutant ca să decidă ce să facă. În cele mai multe cazuri, încearcă doar să transforme una dintre valori în tipul celeilalte. Însă când `null` sau `undefined` apare de oricare parte a operatorului, rezultatul e adevărat doar dacă ambele părți sunt fiecare fie `null`, fie `undefined`.

```javascript
console.log(null == undefined);
// → true
console.log(null == 0);
// → false
```

Purtarea asta e adesea utilă. Când vrei să verifici dacă o valoare are o valoare reală în loc de `null` sau `undefined`, o poți compara cu `null` folosind operatorul `==` sau `!=`.

Dar dacă vrei să verifici dacă ceva e exact valoarea `false`? Expresii ca `0 == false` și `"" == false` sunt și ele adevărate, din cauza conversiei automate de tip. Când *nu* vrei să aibă loc nicio conversie de tip, există doi operatori în plus: `===` și `!==`. Primul verifică dacă o valoare e *exact* egală cu cealaltă, iar al doilea verifică dacă nu e exact egală. Astfel, `"" === false` e fals, cum te-ai aștepta.

Îți recomand să folosești din prudență operatorii de comparație cu trei caractere, ca să nu te încurce conversii de tip neașteptate. Dar când ești sigur că tipurile de pe ambele părți vor fi aceleași, nu e nicio problemă să folosești operatorii mai scurți.

### Scurtcircuitarea operatorilor logici {#short-circuiting-of-logical-operators}

Operatorii logici `&&` și `||` se ocupă într-un fel aparte de valorile de tipuri diferite. Ei transformă valoarea din stânga lor în boolean ca să decidă ce să facă, dar, în funcție de operator și de rezultatul acestei conversii, returnează fie valoarea *originală* din stânga, fie valoarea din dreapta.

Operatorul `||`, de exemplu, returnează valoarea din stânga lui când aceasta poate fi transformată în adevărat și returnează valoarea din dreapta în caz contrar. Asta are efectul așteptat când valorile sunt booleene și face ceva asemănător pentru valorile de alte tipuri.

```javascript
console.log(null || "user")
// → user
console.log("Agnes" || "user")
// → Agnes
```

Putem folosi această funcționalitate ca să recurgem la o valoare implicită. Dacă ai o valoare care s-ar putea să fie goală, poți pune după ea `||` și o valoare de rezervă. Dacă valoarea de la început poate fi transformată în fals, vei primi în schimb valoarea de rezervă. Regulile de transformare a stringurilor și numerelor în valori booleene spun că `0`, `NaN` și stringul gol (`""`) contează ca fals, iar toate celelalte valori contează ca adevărat. Asta înseamnă că `0 || -1` dă `-1`, iar `"" || "!?"` dă `"!?"`.

Operatorul `??` seamănă cu `||`, dar returnează valoarea din dreapta doar dacă cea din stânga e `null` sau `undefined`, nu și dacă e o altă valoare care poate fi transformată în `false`. De multe ori, asta e preferabil comportamentului lui `||`.

```javascript
console.log(0 || 100);
// → 100
console.log(0 ?? 100);
// → 0
console.log(null ?? 100);
// → 100
```

Operatorul `&&` funcționează asemănător, dar invers. Când valoarea din stânga lui e ceva care se transformă în fals, returnează acea valoare, iar altfel returnează valoarea din dreapta lui.

O altă proprietate importantă a acestor doi operatori e că partea din dreapta lor e evaluată doar când e nevoie. În cazul `true || X`, oricare ar fi `X`, chiar dacă e o bucată de program care face ceva *teribil*, rezultatul va fi adevărat, iar `X` nu e evaluat niciodată. La fel se întâmplă cu `false && X`, care e fals și îl va ignora pe `X`. Asta se numește *evaluare prin scurtcircuitare* (short-circuit evaluation).

Operatorul condițional funcționează asemănător. Dintre a doua și a treia valoare, e evaluată doar cea aleasă.

## Rezumat {#summary}

În acest capitol ne-am uitat la patru tipuri de valori JavaScript: numere, stringuri, booleeni și valori nedefinite. Astfel de valori sunt create când le scrii numele (`true`, `null`) sau valoarea (`13`, `"abc"`).

Poți combina și transforma valori cu operatori. Am văzut operatori binari pentru aritmetică (`+`, `-`, `*`, `/` și `%`), concatenarea stringurilor (`+`), comparație (`==`, `!=`, `===`, `!==`, `<`, `>`, `<=`, `>=`) și logică (`&&`, `||`, `??`), precum și câțiva operatori unari (`-` ca să schimbi semnul unui număr, `!` pentru negația logică și `typeof` ca să afli tipul unei valori) și un operator ternar (`?:`) care alege una din două valori pe baza unei a treia.

Asta îți dă destule informații cât să folosești JavaScript ca pe un calculator de buzunar, dar nu mult mai mult. [Capitolul următor](program-structure.md) va începe să lege aceste expresii în programe simple.

[Rulează exemplele online](https://eloquentjavascript.net/01_values.html)
