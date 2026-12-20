# Buguri și erori {#bugs-and-errors}

> Depanarea e de două ori mai grea decât scrierea codului de la bun început. Prin urmare, dacă scrii codul cât de ingenios poți, nu ești, prin definiție, destul de deștept ca să-l depanezi.
>
> Brian Kernighan și P.J. Plauger, *The Elements of Programming Style* (Elementele stilului de programare)

![Ilustrație cu diverse insecte și un miriapod](pictures/chapter_picture_8.jpg)

Defectele din programele de calculator se numesc de obicei *buguri* (în engleză, „gândaci”). Programatorii se simt bine când și le închipuie ca pe niște gâze mici care pur și simplu se strecoară în munca noastră. În realitate, desigur, noi înșine le punem acolo.

Dacă un program e gândire cristalizată, putem împărți bugurile, cam așa, în cele cauzate de gânduri încurcate și cele cauzate de greșeli strecurate când transformi un gând în cod. Primul fel e în general mai greu de diagnosticat și de reparat decât al doilea.

## Limbajul {#language}

Calculatorul ne-ar putea semnala automat multe greșeli, dacă ar ști destul despre ce încercăm să facem. Dar aici lejeritatea lui JavaScript e o piedică. Felul în care înțelege variabilele și proprietățile e destul de vag încât rareori va prinde greșelile de scriere înainte să ruleze efectiv programul. Și chiar și atunci, te lasă să faci fără să se plângă niște lucruri evident absurde, cum ar fi să calculezi `true * "monkey"`.

Există totuși lucruri de care JavaScript se plânge. Dacă scrii un program care nu respectă gramatica limbajului, calculatorul se va plânge imediat. Alte lucruri, cum ar fi să apelezi ceva care nu e funcție sau să cauți o proprietate pe o valoare nedefinită, vor face să fie raportată o eroare atunci când programul încearcă să facă acțiunea respectivă.

De multe ori însă, calculul tău absurd va produce doar `NaN` (not a number, „nu e un număr”) sau o valoare nedefinită, iar programul merge mai departe fericit, convins că face ceva cu sens. Greșeala se va arăta abia mai târziu, după ce valoarea greșită a trecut prin mai multe funcții. S-ar putea să nu declanșeze deloc o eroare, ci doar să facă, pe tăcute, ca rezultatul programului să fie greșit. Să găsești sursa unor astfel de probleme poate fi greu.

Procesul de găsire a greșelilor (bugurilor) din programe se numește *depanare* (debugging).

## Modul strict {#strict-mode}

JavaScript poate fi făcut *puțin* mai strict dacă activezi *modul strict*. Asta se face punând stringul `"use strict"` la începutul unui fișier sau al corpului unei funcții. Iată un exemplu:

```javascript
function canYouSpotTheProblem() {
  "use strict";
  for (counter = 0; counter < 10; counter++) {
    console.log("Happy happy");
  }
}

canYouSpotTheProblem();
// → ReferenceError: counter is not defined
```

Codul din clase și din module (despre care vom vorbi în [Capitolul 10](modules.md)) e automat strict. Vechiul comportament nestrict mai există doar pentru că s-ar putea ca un cod vechi să depindă de el, iar cei care proiectează limbajul se străduiesc mult să nu strice niciun program existent.

În mod normal, când uiți să pui `let` în fața variabilei, ca la `counter` din exemplu, JavaScript creează pe tăcute o variabilă globală și o folosește pe aceea. În modul strict, în schimb, e raportată o eroare. Asta e foarte util. Trebuie spus totuși că nu funcționează când variabila respectivă există deja undeva în scope. În cazul acela, bucla va suprascrie tot pe tăcute valoarea variabilei.

O altă schimbare din modul strict e că variabila `this` are valoarea `undefined` în funcțiile care nu sunt apelate ca metode. Când faci un astfel de apel în afara modului strict, `this` se referă la obiectul scope-ului global, un obiect ale cărui proprietăți sunt variabilele globale. Așa că, dacă din greșeală apelezi greșit o metodă sau un constructor în modul strict, JavaScript va da o eroare imediat ce încearcă să citească ceva din `this`, în loc să scrie fericit în scope-ul global.

De exemplu, uită-te la codul următor, care apelează o funcție constructor fără cuvântul cheie `new`, așa că `this` al ei *nu* se va referi la un obiect nou construit:

```javascript
function Person(name) { this.name = name; }
let ferdinand = Person("Ferdinand"); // oops
console.log(name);
// → Ferdinand
```

Apelul greșit către `Person` a reușit, dar a returnat o valoare nedefinită și a creat variabila globală `name`. În modul strict, rezultatul e altul.

```javascript
"use strict";
function Person(name) { this.name = name; }
let ferdinand = Person("Ferdinand"); // forgot new
// → TypeError: Cannot set property 'name' of undefined
```

Ni se spune imediat că ceva e în neregulă. Asta e util.

Din fericire, constructorii creați cu notația `class` se vor plânge întotdeauna dacă sunt apelați fără `new`, așa că problema e mai mică chiar și în modul nestrict.

Modul strict mai face câteva lucruri. Nu te lasă să dai unei funcții mai mulți parametri cu același nume și scoate de tot anumite funcționalități problematice ale limbajului (cum ar fi instrucțiunea `with`, care e atât de greșită încât nu mai vorbim despre ea în această carte).

Pe scurt, să pui `"use strict"` la începutul programului rareori strică și te-ar putea ajuta să observi o problemă.

## Tipuri {#types}

Unele limbaje vor să știe tipurile tuturor variabilelor și expresiilor tale înainte să ruleze măcar programul. Îți vor spune imediat când un tip e folosit într-un mod inconsecvent. JavaScript se uită la tipuri doar când rulează efectiv programul, și chiar și atunci încearcă de multe ori să convertească implicit valorile în tipul la care se așteaptă, așa că nu te ajută prea mult.

Totuși, tipurile oferă un cadru util ca să vorbim despre programe. Multe greșeli vin din confuzii despre felul de valoare care intră într-o funcție sau iese din ea. Dacă ai informația asta scrisă undeva, ai mai puține șanse să te încurci.

Ai putea adăuga un comentariu ca acesta înaintea funcției `findRoute` din capitolul anterior, ca să-i descrii tipul:

```javascript
// (graph: Object, from: string, to: string) => string[]
function findRoute(graph, from, to) {
  // ...
}
```

Există mai multe convenții diferite pentru a adnota programele JavaScript cu tipuri.

Un lucru despre tipuri e că trebuie să aducă o complexitate proprie ca să poată descrie destul cod încât să fie utile. Care crezi că ar fi tipul funcției `randomPick`, care returnează un element aleator dintr-un array? Ar trebui să introduci o *variabilă de tip*, *T*, care poate ține locul oricărui tip, ca să-i poți da lui `randomPick` un tip ca `(T[]) → T` (funcție de la un array de *T* la un *T*).

Când tipurile unui program sunt cunoscute, calculatorul le poate *verifica* pentru tine, semnalând greșelile înainte să ruleze programul. Există mai multe dialecte de JavaScript care adaugă tipuri în limbaj și le verifică. Cel mai popular se numește [TypeScript](https://www.typescriptlang.org/). Dacă te interesează să aduci mai multă rigoare în programele tale, îți recomand să-l încerci.

În această carte vom folosi în continuare cod JavaScript brut, periculos, fără tipuri.

## Testare {#testing}

Dacă limbajul nu ne ajută prea mult să găsim greșelile, va trebui să le găsim pe calea grea: rulând programul și văzând dacă face ce trebuie.

Să faci asta de mână, iar și iar, e o idee foarte proastă. Nu doar că e enervant, dar tinde să fie și ineficient, pentru că îți ia prea mult timp să testezi totul complet de fiecare dată când faci o schimbare.

Calculatoarele se pricep la treburile repetitive, iar testarea e treaba repetitivă ideală. Testarea automată e procesul prin care scrii un program care testează alt program. Să scrii teste înseamnă puțin mai multă muncă decât să testezi de mână, dar, odată ce ai făcut-o, câștigi un fel de superputere: îți ia doar câteva secunde să verifici că programul tău se poartă în continuare cum trebuie în toate situațiile pentru care ai scris teste. Când strici ceva, vei observa imediat, în loc să dai peste problemă la întâmplare, cândva mai târziu.

Testele au de obicei forma unor programe mici, cu nume, care verifică un anumit aspect al codului tău. De exemplu, un set de teste pentru metoda `toUpperCase` (standard, probabil deja testată de altcineva) ar putea arăta așa:

```javascript
function test(label, body) {
  if (!body()) console.log(`Failed: ${label}`);
}

test("convert Latin text to uppercase", () => {
  return "hello".toUpperCase() == "HELLO";
});
test("convert Greek text to uppercase", () => {
  return "Χαίρετε".toUpperCase() == "ΧΑΊΡΕΤΕ";
});
test("don't convert case-less characters", () => {
  return "مرحبا".toUpperCase() == "مرحبا";
});
```

Testele scrise așa tind să dea un cod destul de repetitiv și stângaci. Din fericire, există programe care te ajută să construiești și să rulezi colecții de teste (*suite de teste*), oferind un limbaj (sub formă de funcții și metode) potrivit pentru a exprima teste și afișând informații utile când un test pică. Acestea se numesc de obicei *test runners* (rulatoare de teste).

Unele coduri sunt mai ușor de testat decât altele. În general, cu cât codul interacționează cu mai multe obiecte externe, cu atât e mai greu să pregătești contextul în care să-l testezi. Stilul de programare arătat în [capitolul anterior](project-a-robot.md), care folosește valori persistente de sine stătătoare în loc de obiecte care se schimbă, tinde să fie ușor de testat.

## Depanare {#debugging}

Odată ce observi că e ceva în neregulă cu programul tău, pentru că se poartă ciudat sau dă erori, următorul pas e să-ți dai seama *care* e problema.

Uneori e evident. Mesajul de eroare va arăta spre o anumită linie din program, iar dacă te uiți la descrierea erorii și la linia aceea de cod, de multe ori vezi problema.

Dar nu întotdeauna. Uneori linia care a declanșat problema e doar primul loc în care o valoare dubioasă, produsă în altă parte, e folosită într-un mod nevalid. Dacă ai rezolvat exercițiile din capitolele anterioare, probabil ai trecut deja prin astfel de situații.

Programul de exemplu de mai jos încearcă să convertească un număr întreg într-un string, într-o bază dată (zecimală, binară și așa mai departe), alegând în mod repetat ultima cifră și apoi împărțind numărul ca să scape de cifra aceasta. Dar rezultatul ciudat pe care îl dă acum sugerează că are un bug.

```javascript
function numberToString(n, base = 10) {
  let result = "", sign = "";
  if (n < 0) {
    sign = "-";
    n = -n;
  }
  do {
    result = String(n % base) + result;
    n /= base;
  } while (n > 0);
  return sign + result;
}
console.log(numberToString(13, 10));
// → 1.5e-3231.3e-3221.3e-3211.3e-3201.3e-3191.3e-3181.3…
```

Chiar dacă vezi deja problema, prefă-te pentru o clipă că n-o vezi. Știm că programul nostru nu merge bine și vrem să aflăm de ce.

Aici trebuie să reziști impulsului de a face schimbări la întâmplare în cod ca să vezi dacă merge mai bine. În schimb, *gândește*. Analizează ce se întâmplă și vino cu o teorie despre de ce s-ar putea întâmpla. Apoi fă observații în plus ca să testezi teoria sau, dacă încă nu ai o teorie, fă observații în plus care să te ajute să ajungi la una.

Să pui câteva apeluri `console.log` bine alese în program e o metodă bună de a afla mai multe despre ce face programul. În cazul ăsta, vrem ca `n` să ia valorile `13`, `1` și apoi `0`. Hai să-i afișăm valoarea la începutul buclei.

```text
13
1.3
0.13
0.013
…
1.5e-323
```

*Aha*. Dacă împarți 13 la 10, nu obții un număr întreg. În loc de `n /= base`, ce vrem de fapt e `n = Math.floor(n / base)`, ca numărul să fie „mutat” corect spre dreapta.

O alternativă la `console.log` pentru a trage cu ochiul la ce face programul e să folosești funcțiile de *debugger* ale browserului. Browserele te lasă să pui un *breakpoint* (punct de oprire) pe o anumită linie din cod. Când execuția programului ajunge la o linie cu breakpoint, se oprește, iar tu poți inspecta valorile variabilelor în acel punct. Nu intru în detalii, pentru că debuggerele diferă de la un browser la altul, dar caută în uneltele pentru dezvoltatori ale browserului tău sau caută pe web instrucțiuni.

Alt fel de a pune un breakpoint e să incluzi în program o instrucțiune `debugger` (formată doar din acel cuvânt cheie). Dacă uneltele pentru dezvoltatori ale browserului sunt active, programul se va opri de fiecare dată când ajunge la o astfel de instrucțiune.

## Propagarea erorilor {#error-propagation}

Din păcate, programatorul nu poate preveni toate problemele. Dacă programul tău comunică în vreun fel cu lumea din afară, se poate să primească input greșit, să fie copleșit de muncă sau să cadă rețeaua.

Dacă programezi doar pentru tine, îți permiți să ignori astfel de probleme până apar. Dar dacă construiești ceva ce va fi folosit de altcineva, de obicei vrei ca programul să facă mai mult decât să crape. Uneori, ce trebuie făcut e să accepți inputul greșit cu calm și să mergi mai departe. În alte cazuri, e mai bine să-i spui utilizatorului ce a mers prost și apoi să renunți. În oricare situație, programul trebuie să facă activ ceva ca răspuns la problemă.

Să zicem că ai o funcție `promptNumber` care îi cere utilizatorului un număr și îl returnează. Ce ar trebui să returneze dacă utilizatorul introduce „portocală”?

O variantă e să o faci să returneze o valoare specială. Alegerile obișnuite pentru astfel de valori sunt `null`, `undefined` sau `-1`.

```javascript
function promptNumber(question) {
  let result = Number(prompt(question));
  if (Number.isNaN(result)) return null;
  else return result;
}

console.log(promptNumber("How many trees do you see?"));
```

Acum, orice cod care apelează `promptNumber` trebuie să verifice dacă a fost citit chiar un număr și, dacă nu, trebuie să-și revină cumva, poate întrebând din nou sau completând o valoare implicită. Sau ar putea returna și el o valoare specială către apelantul *său*, ca să arate că n-a reușit să facă ce i s-a cerut.

În multe situații, mai ales când erorile sunt frecvente și apelantul ar trebui să țină cont explicit de ele, să returnezi o valoare specială e o metodă bună de a semnala o eroare. Are totuși și dezavantaje. În primul rând, ce faci dacă funcția poate deja returna orice fel posibil de valoare? Într-o astfel de funcție, va trebui să faci ceva de genul să împachetezi rezultatul într-un obiect, ca să poți deosebi succesul de eșec, așa cum face metoda `next` din interfața iteratorilor.

```javascript
function lastElement(array) {
  if (array.length == 0) {
    return {failed: true};
  } else {
    return {value: array[array.length - 1]};
  }
}
```

A doua problemă cu returnarea valorilor speciale e că poate duce la cod stângaci. Dacă o bucată de cod apelează `promptNumber` de 10 ori, trebuie să verifice de 10 ori dacă s-a returnat `null`. Iar dacă, atunci când găsește `null`, răspunde returnând pur și simplu tot `null`, cei care apelează funcția vor trebui la rândul lor să verifice asta, și tot așa.

## Excepții {#exceptions}

Când o funcție nu poate continua normal, ce ne-ar *plăcea* de multe ori să facem e să ne oprim din ce facem și să sărim imediat într-un loc care știe cum să se ocupe de problemă. Asta face *tratarea excepțiilor*.

Excepțiile sunt un mecanism prin care codul care dă de o problemă poate *ridica* (sau *arunca*) o excepție. O excepție poate fi orice valoare. Să ridici una seamănă oarecum cu un return dintr-o funcție, dar cu turbo: sare nu doar din funcția curentă, ci și din cele care au apelat-o, tot drumul până jos, la primul apel care a pornit execuția curentă. Asta se numește *desfășurarea stivei* (unwinding the stack). Poate îți amintești de stiva de apeluri de funcții pomenită în [Capitolul 3](functions.md#the-call-stack). O excepție coboară în viteză pe această stivă, eliminând toate contextele de apel pe care le întâlnește.

Dacă excepțiile ar coborî mereu în viteză până la fundul stivei, n-ar fi de mare folos. Ar fi doar un fel nou de a-ți arunca programul în aer. Puterea lor stă în faptul că poți pune „obstacole” de-a lungul stivei, ca să *prinzi* excepția în timp ce coboară. Odată ce ai prins o excepție, poți face ceva cu ea ca să rezolvi problema și apoi să rulezi mai departe programul.

Iată un exemplu:

```javascript
function promptDirection(question) {
  let result = prompt(question);
  if (result.toLowerCase() == "left") return "L";
  if (result.toLowerCase() == "right") return "R";
  throw new Error("Invalid direction: " + result);
}

function look() {
  if (promptDirection("Which way?") == "L") {
    return "a house";
  } else {
    return "two angry bears";
  }
}

try {
  console.log("You see", look());
} catch (error) {
  console.log("Something went wrong: " + error);
}
```

Cuvântul cheie `throw` e folosit ca să ridici o excepție. Prinderea uneia se face punând o bucată de cod într-un bloc `try`, urmat de cuvântul cheie `catch`. Când codul din blocul `try` face să fie ridicată o excepție, se evaluează blocul `catch`, iar numele din paranteze e legat de valoarea excepției. După ce blocul `catch` se termină (sau dacă blocul `try` se termină fără probleme), programul continuă sub întreaga instrucțiune `try/catch`.

În cazul ăsta, am folosit constructorul `Error` ca să creăm valoarea excepției. E un constructor standard din JavaScript care creează un obiect cu o proprietate `message`. Instanțele lui `Error` adună și informații despre stiva de apeluri care exista când a fost creată excepția, așa-numitul *stack trace* (urma stivei). Informația aceasta e păstrată în proprietatea `stack` și poate fi utilă când încerci să depanezi o problemă: ne spune funcția în care a apărut problema și ce funcții au făcut apelul care a eșuat.

Observă că funcția `look` ignoră complet posibilitatea ca `promptDirection` să meargă prost. Acesta e marele avantaj al excepțiilor: codul care tratează erorile e necesar doar în punctul în care apare eroarea și în punctul în care e tratată. Funcțiile dintre ele pot uita complet de ea.

Ei bine, aproape...

## Curățenie după excepții {#cleaning-up-after-exceptions}

Efectul unei excepții e încă un fel de flux de control. Orice acțiune care ar putea provoca o excepție, adică aproape orice apel de funcție și orice acces la o proprietate, ar putea face ca controlul să-ți părăsească brusc codul.

Asta înseamnă că, atunci când codul are mai multe efecte secundare, chiar dacă fluxul de control „obișnuit” arată ca și cum vor avea loc mereu toate, o excepție ar putea împiedica unele dintre ele să se întâmple.

Iată un cod bancar foarte prost:

```javascript
const accounts = {
  a: 100,
  b: 0,
  c: 20
};

function getAccount() {
  let accountName = prompt("Enter an account name");
  if (!Object.hasOwn(accounts, accountName)) {
    throw new Error(`No such account: ${accountName}`);
  }
  return accountName;
}

function transfer(from, amount) {
  if (accounts[from] < amount) return;
  accounts[from] -= amount;
  accounts[getAccount()] += amount;
}
```

Funcția `transfer` mută o sumă de bani dintr-un cont dat în altul, cerând pe parcurs numele celuilalt cont. Dacă primește un nume de cont nevalid, `getAccount` aruncă o excepție.

Dar `transfer` *întâi* scoate banii din cont și *apoi* apelează `getAccount`, înainte să-i adauge în celălalt cont. Dacă e întreruptă de o excepție în acel punct, banii pur și simplu vor dispărea.

Codul acela ar fi putut fi scris ceva mai inteligent, de exemplu apelând `getAccount` înainte să înceapă să mute banii. Dar de multe ori probleme ca aceasta apar în moduri mai subtile. Chiar și funcțiile care nu par să arunce o excepție ar putea s-o facă în împrejurări excepționale sau când conțin o greșeală a programatorului.

O metodă de a rezolva asta e să folosești mai puține efecte secundare. Din nou, ajută un stil de programare care calculează valori noi în loc să schimbe datele existente. Dacă o bucată de cod se oprește la jumătatea creării unei valori noi, nicio structură de date existentă n-a fost stricată, așa că e mai ușor să-ți revii.

Pentru că asta nu e mereu practic, instrucțiunile `try` mai au o funcționalitate: pot fi urmate de un bloc `finally`, fie în locul unui bloc `catch`, fie pe lângă el. Un bloc `finally` spune „orice s-ar *întâmpla*, rulează codul acesta după ce încerci să rulezi codul din blocul `try`.”

```javascript
function transfer(from, amount) {
  if (accounts[from] < amount) return;
  let progress = 0;
  try {
    accounts[from] -= amount;
    progress = 1;
    accounts[getAccount()] += amount;
    progress = 2;
  } finally {
    if (progress == 1) {
      accounts[from] += amount;
    }
  }
}
```

Această versiune a funcției își urmărește progresul și, dacă la ieșire observă că a fost întreruptă într-un punct în care crease o stare incoerentă a programului, repară stricăciunea pe care a făcut-o.

Observă că, deși codul din `finally` rulează când e aruncată o excepție în blocul `try`, nu se amestecă în excepție. După ce rulează blocul `finally`, stiva continuă să se desfășoare.

E greu să scrii programe care funcționează sigur chiar și atunci când excepțiile apar în locuri neașteptate. Mulți oameni pur și simplu nu se obosesc, iar pentru că excepțiile sunt de obicei păstrate pentru împrejurări excepționale, problema poate apărea atât de rar încât nici nu e observată vreodată. Dacă asta e un lucru bun sau unul foarte rău depinde de cât de mult rău va face programul când cedează.

## Prinderea selectivă {#selective-catching}

Când o excepție ajunge tocmai la fundul stivei fără să fie prinsă, se ocupă de ea mediul. Ce înseamnă asta diferă de la un mediu la altul. În browsere, o descriere a erorii e scrisă de obicei în consola JavaScript (la care ajungi din meniul Tools sau Developer al browserului). Node.js, mediul JavaScript fără browser despre care vom vorbi în [Capitolul 20](nodejs.md), e mai atent la coruperea datelor. Oprește tot procesul când apare o excepție netratată.

Pentru greșelile programatorului, să lași eroarea să treacă e de multe ori tot ce poți face mai bine. O excepție netratată e un mod rezonabil de a semnala un program stricat, iar consola JavaScript îți va da, în browserele moderne, niște informații despre ce apeluri de funcții erau pe stivă când a apărut problema.

Pentru problemele care *se știe* că vor apărea în folosirea obișnuită, să crape programul cu o excepție netratată e o strategie groaznică.

Folosirile nevalide ale limbajului, cum ar fi să te referi la o variabilă care nu există, să cauți o proprietate pe `null` sau să apelezi ceva care nu e funcție, vor face și ele să fie ridicate excepții. Și astfel de excepții pot fi prinse.

Când se intră în corpul unui `catch`, tot ce știm e că *ceva* din corpul `try` a provocat o excepție. Dar nu știm *ce* anume sau *ce* excepție a provocat.

JavaScript (o scăpare destul de strigătoare la cer) nu are suport direct pentru prinderea selectivă a excepțiilor: ori le prinzi pe toate, ori nu prinzi niciuna. Asta te tentează să *presupui* că excepția pe care o primești e cea la care te gândeai când ai scris blocul `catch`.

Dar s-ar putea să nu fie. Poate că o altă presupunere a fost încălcată sau poate ai introdus un bug care provoacă o excepție. Iată un exemplu care *încearcă* să tot apeleze `promptDirection` până primește un răspuns valid:

```javascript
for (;;) {
  try {
    let dir = promtDirection("Where?"); // ← typo!
    console.log("You chose ", dir);
    break;
  } catch (e) {
    console.log("Not a valid direction. Try again.");
  }
}
```

Construcția `for (;;)` e un fel de a crea intenționat o buclă care nu se termină singură. Ieșim din buclă doar când primim o direcție validă. Din păcate, am scris greșit `promptDirection`, ceea ce va duce la o eroare de „variabilă nedefinită”. Pentru că blocul `catch` ignoră complet valoarea excepției (`e`), presupunând că știe care e problema, tratează greșit eroarea de variabilă ca pe un semn de input greșit. Asta nu doar că duce la o buclă infinită, dar și „îngroapă” mesajul de eroare util despre variabila scrisă greșit.

Ca regulă generală, nu prinde excepțiile la grămadă decât dacă o faci ca să le „direcționezi” undeva, de exemplu prin rețea, ca să anunți alt sistem că programul nostru a crăpat. Și chiar și atunci, gândește-te bine cum ai putea ascunde informații.

Vrem să prindem un fel *anume* de excepție. Putem face asta verificând în blocul `catch` dacă excepția primită e cea care ne interesează și, dacă nu, aruncând-o din nou. Dar cum recunoaștem o excepție?

Am putea compara proprietatea ei `message` cu mesajul de eroare la care ne întâmplăm să ne așteptăm. Dar e un mod șubred de a scrie cod. Am folosi o informație care e menită oamenilor (mesajul) ca să luăm o decizie în program. Imediat ce cineva schimbă (sau traduce) mesajul, codul nu va mai funcționa.

Mai bine, hai să definim un tip nou de eroare și să folosim `instanceof` ca să-l identificăm.

```javascript
class InputError extends Error {}

function promptDirection(question) {
  let result = prompt(question);
  if (result.toLowerCase() == "left") return "L";
  if (result.toLowerCase() == "right") return "R";
  throw new InputError("Invalid direction: " + result);
}
```

Noua clasă de eroare o extinde pe `Error`. Nu-și definește propriul constructor, ceea ce înseamnă că moștenește constructorul lui `Error`, care așteaptă ca argument un mesaj de tip string. De fapt, nu definește absolut nimic. Clasa e goală. Obiectele `InputError` se poartă ca obiectele `Error`, doar că au o altă clasă, după care le putem recunoaște.

Acum bucla le poate prinde mai atent.

```javascript
for (;;) {
  try {
    let dir = promptDirection("Where?");
    console.log("You chose ", dir);
    break;
  } catch (e) {
    if (e instanceof InputError) {
      console.log("Not a valid direction. Try again.");
    } else {
      throw e;
    }
  }
}
```

Codul acesta va prinde doar instanțele lui `InputError` și va lăsa să treacă excepțiile care n-au legătură. Dacă reintroduci greșeala de scriere, eroarea de variabilă nedefinită va fi raportată cum trebuie.

## Aserțiuni {#assertions}

*Aserțiunile* sunt verificări din interiorul unui program care se asigură că ceva e așa cum ar trebui să fie. Nu sunt folosite ca să trateze situații care pot apărea în funcționarea normală, ci ca să găsească greșelile programatorului.

Dacă, de exemplu, `firstElement` e descrisă ca o funcție care n-ar trebui apelată niciodată pe array-uri goale, am putea s-o scriem așa:

```javascript
function firstElement(array) {
  if (array.length == 0) {
    throw new Error("firstElement called with []");
  }
  return array[0];
}
```

Acum, în loc să returneze pe tăcute undefined (ce primești când citești o proprietate a unui array care nu există), codul acesta îți va arunca zgomotos programul în aer imediat ce îl folosești greșit. Asta face mai puțin probabil ca astfel de greșeli să treacă neobservate și mai ușor să le găsești cauza când apar.

Nu îți recomand să încerci să scrii aserțiuni pentru orice fel posibil de input greșit. Ar fi multă muncă și ar duce la un cod foarte zgomotos. O să vrei să le păstrezi pentru greșelile ușor de făcut (sau pe care te trezești că le faci).

## Rezumat {#summary}

O parte importantă a programării e să găsești, să diagnostichezi și să repari buguri. Problemele pot fi mai ușor de observat dacă ai o suită de teste automate sau dacă adaugi aserțiuni în programe.

De problemele cauzate de factori pe care programul nu-i controlează ar trebui de obicei să te pregătești activ. Uneori, când problema poate fi tratată local, valorile returnate speciale sunt o metodă bună de a ține evidența lor. Altfel, s-ar putea ca excepțiile să fie de preferat.

Aruncarea unei excepții face ca stiva de apeluri să fie desfășurată până la următorul bloc `try/catch` care o cuprinde sau până la fundul stivei. Valoarea excepției va fi dată blocului `catch` care o prinde, iar acesta ar trebui să verifice că e chiar felul de excepție așteptat și apoi să facă ceva cu ea. Ca să te ajute cu fluxul de control imprevizibil cauzat de excepții, poți folosi blocuri `finally`, care asigură că o bucată de cod rulează *mereu* când se termină un bloc.

## Exerciții {#exercises}

### Reîncercare {#retry}

Să zicem că ai o funcție `primitiveMultiply` care în 20 la sută din cazuri înmulțește două numere, iar în celelalte 80 la sută din cazuri ridică o excepție de tipul `MultiplicatorUnitFailure`. Scrie o funcție care o învelește pe această funcție stângace și tot încearcă până când un apel reușește, după care returnează rezultatul.

Ai grijă să tratezi doar excepțiile pe care încerci să le tratezi.

> [!TIP] Indicii
>
> Apelul către `primitiveMultiply` ar trebui neapărat să aibă loc într-un bloc `try`. Blocul `catch` corespunzător ar trebui să arunce din nou excepția când nu e o instanță a lui `MultiplicatorUnitFailure` și să se asigure că apelul e reîncercat când este.
>
> Ca să reîncerci, poți fie să folosești o buclă care se oprește doar când un apel reușește (ca în [exemplul cu `look`](#exceptions) de mai devreme din acest capitol), fie să folosești recursivitatea și să speri că nu primești un șir de eșecuri atât de lung încât să umple stiva (ceea ce e un pariu destul de sigur).

### Cutia încuiată {#the-locked-box}

Uită-te la următorul obiect (destul de artificial):

```javascript
const box = new class {
  locked = true;
  #content = [];

  unlock() { this.locked = false; }
  lock() { this.locked = true;  }
  get content() {
    if (this.locked) throw new Error("Locked!");
    return this.#content;
  }
};
```

E o cutie cu lacăt. În cutie e un array, dar poți ajunge la el doar când cutia e descuiată.

Scrie o funcție numită `withBoxUnlocked` care primește ca argument o valoare de tip funcție, descuie cutia, rulează funcția și apoi se asigură că cutia e încuiată din nou înainte să returneze, indiferent dacă funcția primită ca argument a returnat normal sau a aruncat o excepție.

Pentru puncte în plus, ai grijă ca, dacă apelezi `withBoxUnlocked` când cutia e deja descuiată, cutia să rămână descuiată.

> [!TIP] Indicii
>
> Exercițiul acesta cere un bloc `finally`. Funcția ta ar trebui întâi să descuie cutia și apoi să apeleze funcția primită ca argument din interiorul unui corp `try`. Blocul `finally` de după el ar trebui să încuie cutia din nou.
>
> Ca să te asiguri că nu încuiem cutia când nu era deja încuiată, verifică-i lacătul la începutul funcției și descuie-o și încuie-o doar dacă la început era încuiată.

[Rulează exemplele online](https://eloquentjavascript.net/08_error.html)
