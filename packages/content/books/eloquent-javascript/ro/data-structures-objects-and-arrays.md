# Structuri de date: obiecte și array-uri {#data-structures-objects-and-arrays}

> De două ori am fost întrebat: „Vă rog, domnule Babbage, dacă introduceți în mașină cifre greșite, vor ieși răspunsurile corecte?” \[...\] Nu sunt în stare să pricep cum trebuie ce fel de încurcătură de idei ar putea provoca o asemenea întrebare.
>
> Charles Babbage, *Passages from the Life of a Philosopher (1864)* (Pasaje din viața unui filosof)

![Ilustrație cu o veveriță lângă un teanc de cărți și o pereche de ochelari. În fundal se văd luna și stele.](pictures/chapter_picture_4.jpg)

Numerele, booleenii și stringurile sunt atomii din care se construiesc structurile de date. Totuși, multe feluri de informații au nevoie de mai mult de un atom. *Obiectele* ne permit să grupăm valori, inclusiv alte obiecte, ca să construim structuri mai complexe.

Programele pe care le-am construit până acum au fost limitate de faptul că lucrau doar cu tipuri de date simple. După ce înveți în acest capitol elementele de bază ale structurilor de date, vei ști destule cât să începi să scrii programe utile.

Capitolul va parcurge un exemplu de programare mai mult sau mai puțin realist și va prezenta noțiunile pe măsură ce se aplică problemei pe care o avem de rezolvat. Codul de exemplu se va baza adesea pe funcții și variabile prezentate mai devreme în carte.

Sandbox-ul online al cărții ([*https://eloquentjavascript.net/code*](https://eloquentjavascript.net/code)) îți dă posibilitatea să rulezi cod în contextul unui anumit capitol. Dacă te hotărăști să lucrezi cu exemplele în alt mediu, ai grijă să descarci mai întâi codul complet al acestui capitol de pe pagina sandbox-ului.

## Omul-veveriță (weresquirrel) {#the-weresquirrel}

Din când în când, de obicei între 8 și 10 seara, Jacques se trezește că se transformă într-o mică rozătoare blănoasă, cu coada stufoasă.

Pe de o parte, Jacques se bucură destul de mult că nu are licantropie clasică. Să te transformi într-o veveriță chiar îți face mai puține probleme decât să te transformi în lup. În loc să-și facă griji că-l mănâncă din greșeală pe vecin (*asta* ar fi jenant), își face griji că îl mănâncă pisica vecinului. După ce s-a trezit de două ori pe o creangă periculos de subțire, în coroana unui stejar, gol și dezorientat, s-a apucat să-și încuie noaptea ușile și ferestrele camerei și să pună câteva nuci pe jos, ca să aibă cu ce se ocupa.

Dar Jacques ar prefera să scape de tot de această afecțiune. Faptul că transformarea apare neregulat îl face să bănuiască că ar putea fi declanșată de ceva. O vreme a crezut că se întâmplă doar în zilele în care fusese lângă stejari. Totuși, ocolitul stejarilor nu a rezolvat problema.

Trecând la o abordare mai științifică, Jacques a început să țină un jurnal zilnic cu tot ce face într-o zi și cu faptul că și-a schimbat sau nu forma. Cu aceste date speră să restrângă condițiile care declanșează transformările.

Primul lucru de care are nevoie e o structură de date în care să păstreze aceste informații.

## Seturi de date {#datasets}

Ca să lucrăm cu o bucată de date digitale, trebuie mai întâi să găsim un mod de a o reprezenta în memoria mașinii. Să zicem, de exemplu, că vrem să reprezentăm o colecție cu numerele 2, 3, 5, 7 și 11.

Am putea să fim creativi cu stringurile (la urma urmei, stringurile pot avea orice lungime, deci putem pune multe date în ele) și să folosim `"2 3 5 7 11"` ca reprezentare. Dar asta e incomod. Ar trebui cumva să extragem cifrele și să le transformăm înapoi în numere ca să ajungem la ele.

Din fericire, JavaScript oferă un tip de date făcut special pentru a păstra șiruri de valori. Se numește *array* și se scrie ca o listă de valori între paranteze pătrate, separate prin virgule.

```javascript
let listOfNumbers = [2, 3, 5, 7, 11];
console.log(listOfNumbers[2]);
// → 5
console.log(listOfNumbers[0]);
// → 2
console.log(listOfNumbers[2 - 1]);
// → 3
```

Notația prin care ajungi la elementele dintr-un array folosește tot paranteze pătrate. O pereche de paranteze pătrate pusă imediat după o expresie, cu altă expresie înăuntru, va căuta elementul din expresia din stânga care corespunde *indexului* dat de expresia dintre paranteze.

Primul index al unui array e zero, nu unu, așa că primul element se obține cu `listOfNumbers[0]`. Numărarea de la zero are o lungă tradiție în tehnologie și, în anumite privințe, are mult sens, dar te obișnuiești greu cu ea. Gândește-te la index ca la numărul de elemente pe care le sari, numărând de la începutul array-ului.

## Proprietăți {#properties}

În capitolele trecute am văzut câteva expresii ca `myString.length` (ca să aflăm lungimea unui string) și `Math.max` (funcția care dă maximul). Aceste expresii accesează o *proprietate* a unei valori. În primul caz, accesăm proprietatea `length` a valorii din `myString`. În al doilea, accesăm proprietatea numită `max` din obiectul `Math` (care e o colecție de constante și funcții legate de matematică).

Aproape toate valorile din JavaScript au proprietăți. Excepțiile sunt `null` și `undefined`. Dacă încerci să accesezi o proprietate a uneia dintre aceste nonvalori, primești o eroare:

```javascript
null.length;
// → TypeError: null has no properties
```

Cele două moduri principale de a accesa proprietăți în JavaScript sunt cu punct și cu paranteze pătrate. Atât `value.x`, cât și `value[x]` accesează o proprietate a lui `value`, dar nu neapărat aceeași proprietate. Diferența e în felul în care e interpretat `x`. Când folosești punctul, cuvântul de după punct e chiar numele proprietății. Când folosești paranteze pătrate, expresia dintre paranteze e *evaluată* ca să se obțină numele proprietății. Pe când `value.x` ia proprietatea lui `value` numită „x”, `value[x]` ia valoarea variabilei numite `x` și o folosește, transformată în string, ca nume al proprietății.

Dacă știi că proprietatea care te interesează se numește *color*, scrii `value.color`. Dacă vrei să extragi proprietatea al cărei nume e valoarea păstrată în variabila `i`, scrii `value[i]`. Numele proprietăților sunt stringuri. Pot fi orice string, dar notația cu punct merge doar cu nume care arată ca niște nume valide de variabile, adică încep cu o literă sau cu underscore și conțin doar litere, cifre și underscore. Dacă vrei să accesezi o proprietate numită *2* sau *John Doe*, trebuie să folosești paranteze pătrate: `value[2]` sau `value["John Doe"]`.

Elementele unui array sunt păstrate ca proprietăți ale array-ului, cu numere ca nume de proprietăți. Pentru că nu poți folosi notația cu punct cu numere și, oricum, de obicei vrei să folosești o variabilă care ține indexul, trebuie să folosești notația cu paranteze ca să ajungi la ele.

La fel ca stringurile, array-urile au o proprietate `length` care ne spune câte elemente are array-ul.

## Metode {#methods}

Atât valorile de tip string, cât și array-urile conțin, pe lângă proprietatea `length`, un număr de proprietăți care țin valori de tip funcție.

```javascript
let doh = "Doh";
console.log(typeof doh.toUpperCase);
// → function
console.log(doh.toUpperCase());
// → DOH
```

Fiecare string are o proprietate `toUpperCase`. Când e apelată, returnează o copie a stringului în care toate literele au fost transformate în majuscule. Există și `toLowerCase`, care merge în sens invers.

E interesant că, deși apelul lui `toUpperCase` nu transmite niciun argument, funcția are cumva acces la stringul `"Doh"`, valoarea a cărei proprietate am apelat-o. Vei afla cum funcționează asta în [Capitolul 6](the-secret-life-of-objects.md#methods).

Proprietățile care conțin funcții se numesc de obicei *metode* ale valorii căreia îi aparțin, ca în „`toUpperCase` e o metodă a unui string”.

Exemplul următor arată două metode pe care le poți folosi ca să lucrezi cu array-uri.

```javascript
let sequence = [1, 2, 3];
sequence.push(4);
sequence.push(5);
console.log(sequence);
// → [1, 2, 3, 4, 5]
console.log(sequence.pop());
// → 5
console.log(sequence);
// → [1, 2, 3, 4]
```

Metoda `push` adaugă valori la sfârșitul unui array. Metoda `pop` face invers: scoate ultima valoare din array și o returnează.

Aceste nume cam caraghioase sunt termenii tradiționali pentru operațiile pe o *stivă*. În programare, o stivă e o structură de date care îți permite să împingi (push) valori în ea și să le scoți (pop) din nou în ordinea inversă, așa că lucrul adăugat ultimul e scos primul. Stivele sunt des întâlnite în programare. Poate îți amintești de stiva de apeluri a funcțiilor din [capitolul anterior](functions.md#the-call-stack), care e un exemplu al aceleiași idei.

## Obiecte {#objects}

Înapoi la omul-veveriță. Un set de intrări zilnice din jurnal poate fi reprezentat ca un array, dar intrările nu sunt doar un număr sau un string. Fiecare intrare trebuie să păstreze o listă de activități și o valoare booleană care arată dacă Jacques s-a transformat sau nu în veveriță. Ideal ar fi să le grupăm pe acestea într-o singură valoare și apoi să punem valorile grupate într-un array de intrări din jurnal.

Valorile de tip *obiect* sunt colecții oarecare de proprietăți. Un mod de a crea un obiect e să folosești acolade ca expresie.

```javascript
let day1 = {
  squirrel: false,
  events: ["work", "touched tree", "pizza", "running"]
};
console.log(day1.squirrel);
// → false
console.log(day1.wolf);
// → undefined
day1.wolf = false;
console.log(day1.wolf);
// → false
```

Între acolade scrii o listă de proprietăți separate prin virgule. Fiecare proprietate are un nume urmat de două puncte și de o valoare. Când un obiect e scris pe mai multe linii, indentarea ca în acest exemplu îl face mai ușor de citit. Proprietățile ale căror nume nu sunt nume valide de variabile sau numere valide trebuie puse între ghilimele:

```javascript
let descriptions = {
  work: "Went to work",
  "touched tree": "Touched a tree"
};
```

Asta înseamnă că acoladele au *două* sensuri în JavaScript. La începutul unei instrucțiuni, ele încep un bloc de instrucțiuni. În orice altă poziție, descriu un obiect. Din fericire, rareori e util să începi o instrucțiune cu un obiect între acolade, așa că ambiguitatea dintre cele două nu e o problemă prea mare. Singurul caz în care apare e când vrei să returnezi un obiect dintr-o arrow function scurtă. Nu poți scrie `n => {prop: n}`, pentru că acoladele vor fi interpretate ca un corp de funcție. În schimb, trebuie să pui o pereche de paranteze în jurul obiectului, ca să fie clar că e o expresie.

Dacă citești o proprietate care nu există, primești valoarea `undefined`.

Poți atribui o valoare unei expresii de proprietate cu operatorul `=`. Asta va înlocui valoarea proprietății dacă ea exista deja sau va crea o proprietate nouă în obiect dacă nu exista.

Ca să ne întoarcem pe scurt la modelul nostru în care variabilele sunt tentacule, proprietățile seamănă cu ele. Ele *apucă* valori, dar alte variabile și proprietăți s-ar putea să țină de aceleași valori. Îți poți imagina obiectele ca pe niște caracatițe cu oricâte tentacule, pe fiecare fiind scris un nume.

Operatorul `delete` taie un tentacul unei astfel de caracatițe. E un operator unar care, aplicat unei proprietăți a unui obiect, scoate din obiect proprietatea cu acel nume. Nu e un lucru pe care să-l faci des, dar se poate.

```javascript
let anObject = {left: 1, right: 2};
console.log(anObject.left);
// → 1
delete anObject.left;
console.log(anObject.left);
// → undefined
console.log("left" in anObject);
// → false
console.log("right" in anObject);
// → true
```

Operatorul binar `in`, aplicat unui string și unui obiect, îți spune dacă acel obiect are o proprietate cu acel nume. Diferența dintre a seta o proprietate la `undefined` și a o șterge cu adevărat e că, în primul caz, obiectul încă *are* proprietatea (doar că nu are o valoare prea interesantă), pe când în al doilea caz proprietatea nu mai există și `in` va returna `false`.

Ca să afli ce proprietăți are un obiect, poți folosi funcția `Object.keys`. Dă-i funcției un obiect și ea va returna un array de stringuri, numele proprietăților obiectului:

```javascript
console.log(Object.keys({x: 0, y: 0, z: 2}));
// → ["x", "y", "z"]
```

Există o funcție `Object.assign` care copiază toate proprietățile dintr-un obiect în altul:

```javascript
let objectA = {a: 1, b: 2};
Object.assign(objectA, {b: 3, c: 4});
console.log(objectA);
// → {a: 1, b: 3, c: 4}
```

Array-urile sunt, deci, doar un fel de obiect specializat în păstrarea unor șiruri de lucruri. Dacă evaluezi `typeof []`, rezultatul e `"object"`. Îți poți imagina array-urile ca pe niște caracatițe lungi și turtite, cu toate tentaculele într-un rând ordonat, etichetate cu numere.

Jacques va reprezenta jurnalul pe care îl ține Jacques ca un array de obiecte:

```javascript
let journal = [
  {events: ["work", "touched tree", "pizza",
            "running", "television"],
   squirrel: false},
  {events: ["work", "ice cream", "cauliflower",
            "lasagna", "touched tree", "brushed teeth"],
   squirrel: false},
  {events: ["weekend", "cycling", "break", "peanuts",
            "beer"],
   squirrel: true},
  /* And so on... */
];
```

## Mutabilitate {#mutability}

Vom ajunge curând la programarea propriu-zisă, dar mai întâi mai e o bucată de teorie de înțeles.

Am văzut că valorile de tip obiect pot fi modificate. Tipurile de valori despre care am vorbit în capitolele anterioare, cum sunt numerele, stringurile și booleenii, sunt toate *imutabile*. E imposibil să schimbi valori de aceste tipuri. Le poți combina și poți obține din ele valori noi, dar când iei o anumită valoare de tip string, acea valoare va rămâne mereu la fel. Textul din ea nu poate fi schimbat. Dacă ai un string care conține `"cat"`, alt cod nu poate schimba un caracter din stringul tău ca să scrie `"rat"`.

Obiectele funcționează altfel. Le *poți* schimba proprietățile, așa că o singură valoare de tip obiect poate avea conținut diferit în momente diferite.

Când avem două numere, 120 și 120, le putem considera exact același număr, fie că se referă sau nu la aceiași biți fizici. La obiecte, e o diferență între a avea două referințe la același obiect și a avea două obiecte diferite care conțin aceleași proprietăți. Uită-te la codul următor:

```javascript
let object1 = {value: 10};
let object2 = object1;
let object3 = {value: 10};

console.log(object1 == object2);
// → true
console.log(object1 == object3);
// → false

object1.value = 15;
console.log(object2.value);
// → 15
console.log(object3.value);
// → 10
```

Variabilele `object1` și `object2` apucă *același* obiect, de aceea schimbarea lui `object1` schimbă și valoarea lui `object2`. Se spune că au aceeași *identitate*. Variabila `object3` arată spre un obiect diferit, care la început conține aceleași proprietăți ca `object1`, dar trăiește o viață separată.

Și variabilele pot fi modificabile sau constante, dar asta nu ține de felul în care se comportă valorile lor. Chiar dacă valorile numerice nu se schimbă, poți folosi o variabilă `let` ca să ții socoteala unui număr care se schimbă, schimbând valoarea spre care arată variabila. La fel, deși o variabilă `const` legată de un obiect nu poate fi ea însăși schimbată și va arăta în continuare spre același obiect, *conținutul* acelui obiect se poate schimba.

```javascript
const score = {visitors: 0, home: 0};
// This is okay
score.visitors = 1;
// This isn't allowed
score = {visitors: 1, home: 1};
```

Când compari obiecte cu operatorul `==` din JavaScript, el compară după identitate: va da `true` doar dacă ambele obiecte sunt exact aceeași valoare. Compararea unor obiecte diferite va returna `false`, chiar dacă au proprietăți identice. În JavaScript nu există o operație de comparare „în adâncime” care să compare obiectele după conținut, dar o poți scrie singur (e unul dintre [exercițiile](#deep-comparison) de la sfârșitul acestui capitol).

## Jurnalul licantropului {#the-lycanthropes-log}

Jacques își pornește interpretorul de JavaScript și pregătește mediul de care are nevoie ca să-și țină jurnalul:

```javascript
let journal = [];

function addEntry(events, squirrel) {
  journal.push({events, squirrel});
}
```

Observă că obiectul adăugat în jurnal arată puțin ciudat. În loc să declare proprietăți ca `events: events`, dă doar un nume de proprietate: `events`. E o prescurtare care înseamnă același lucru. Dacă un nume de proprietate din notația cu acolade nu e urmat de o valoare, valoarea lui e luată din variabila cu același nume.

În fiecare seară la ora 10 (sau uneori a doua zi dimineață, după ce coboară de pe raftul de sus al bibliotecii), Jacques notează ziua:

```javascript
addEntry(["work", "touched tree", "pizza", "running",
          "television"], false);
addEntry(["work", "ice cream", "cauliflower", "lasagna",
          "touched tree", "brushed teeth"], false);
addEntry(["weekend", "cycling", "break", "peanuts",
          "beer"], true);
```

Când va avea destule date, are de gând să folosească statistica ca să afle care dintre aceste evenimente ar putea avea legătură cu veverițificările.

*Corelația* e o măsură a dependenței dintre variabile statistice. O variabilă statistică nu e chiar același lucru cu o variabilă din programare. În statistică ai de obicei un set de *măsurători*, iar fiecare variabilă e măsurată la fiecare măsurătoare. Corelația dintre variabile se exprimă de obicei ca o valoare între -1 și 1. O corelație zero înseamnă că variabilele nu au legătură între ele. O corelație de 1 arată că cele două sunt legate perfect. Dacă o știi pe una, o știi și pe cealaltă. Minus 1 înseamnă tot că variabilele sunt legate perfect, dar sunt opuse. Când una e adevărată, cealaltă e falsă.

Ca să calculăm măsura corelației dintre două variabile booleene, putem folosi *coeficientul phi* (*ϕ*). E o formulă care primește un tabel de frecvențe, cu numărul de ori în care au fost observate diferitele combinații ale variabilelor. Rezultatul formulei e un număr între -1 și 1 care descrie corelația.

Am putea lua evenimentul „a mâncat pizza” și să-l punem într-un tabel de frecvențe ca acesta, unde fiecare număr arată de câte ori a apărut acea combinație în măsurătorile noastre.

![Un tabel de doi pe doi, cu variabila pizza pe orizontală și variabila veveriță pe axa verticală. Fiecare celulă arată de câte ori a apărut acea combinație. În 76 de cazuri nu s-a întâmplat niciuna. În 9 cazuri doar pizza a fost adevărată. În 4 cazuri doar veverița a fost adevărată. Și într-un caz au apărut amândouă.](pictures/pizza-squirrel.svg)

Dacă numim acel tabel *n*, putem calcula *ϕ* cu formula următoare:

*ϕ* = (*n*₁₁*n*₀₀ − *n*₁₀*n*₀₁) / √(*n*₁•*n*₀•*n*•₁*n*•₀)

(Dacă în acest moment lași cartea jos ca să te concentrezi pe o amintire groaznică din ora de matematică din clasa a zecea, stai așa! Nu am de gând să te chinui cu pagini nesfârșite de notații criptice. E doar formula asta, deocamdată. Și chiar și cu ea, tot ce facem e s-o transformăm în JavaScript.)

Notația *n*₀₁ arată numărul de măsurători în care prima variabilă (veverițitatea) e falsă (0) și a doua variabilă (pizza) e adevărată (1). În tabelul cu pizza, *n*₀₁ e 9.

Valoarea *n*₁• se referă la suma tuturor măsurătorilor în care prima variabilă e adevărată, adică 5 în tabelul de exemplu. La fel, *n*•₀ se referă la suma măsurătorilor în care a doua variabilă e falsă.

Așa că, pentru tabelul cu pizza, partea de deasupra liniei de fracție (deîmpărțitul) ar fi 1×76−4×9 = 40, iar partea de dedesubt (împărțitorul) ar fi rădăcina pătrată din 5×85×10×80, adică √340.000. Rezultatul e *ϕ* ≈ 0,069, adică foarte mic. Se pare că mâncatul de pizza nu are vreo influență asupra transformărilor.

## Calculul corelației {#computing-correlation}

Putem reprezenta un tabel de doi pe doi în JavaScript cu un array de patru elemente (`[76, 9, 4, 1]`). Am putea folosi și alte reprezentări, cum ar fi un array care conține două array-uri de câte două elemente (`[[76, 9], [4, 1]]`) sau un obiect cu nume de proprietăți ca `"11"` și `"01"`, dar array-ul simplu, „plat”, e ușor de folosit și face ca expresiile care accesează tabelul să fie plăcut de scurte. Vom interpreta indexurile array-ului ca numere binare de doi biți, în care cifra din stânga (cea mai semnificativă) se referă la variabila veveriță, iar cifra din dreapta (cea mai puțin semnificativă) se referă la variabila eveniment. De exemplu, numărul binar `10` se referă la cazul în care Jacques s-a transformat în veveriță, dar evenimentul (să zicem, „pizza”) nu a avut loc. Asta s-a întâmplat de patru ori. Și pentru că `10` în binar e 2 în notația zecimală, vom păstra acest număr la indexul 2 al array-ului.

Aceasta e funcția care calculează coeficientul *ϕ* dintr-un astfel de array:

```javascript
function phi(table) {
  return (table[3] * table[0] - table[2] * table[1]) /
    Math.sqrt((table[2] + table[3]) *
              (table[0] + table[1]) *
              (table[1] + table[3]) *
              (table[0] + table[2]));
}

console.log(phi([76, 9, 4, 1]));
// → 0.068599434
```

E o traducere directă a formulei lui *ϕ* în JavaScript. `Math.sqrt` e funcția pentru rădăcina pătrată, așa cum o oferă obiectul `Math` într-un mediu JavaScript standard. Trebuie să adunăm două câmpuri din tabel ca să obținem câmpuri ca n₁•, pentru că sumele rândurilor sau ale coloanelor nu sunt păstrate direct în structura noastră de date.

Jacques își ține jurnalul timp de trei luni. Setul de date care rezultă e disponibil în [sandbox-ul de cod](https://eloquentjavascript.net/code#4) al acestui capitol ([*https://eloquentjavascript.net/code#4*](https://eloquentjavascript.net/code#4)), unde e păstrat în variabila `JOURNAL`, și într-un [fișier](https://eloquentjavascript.net/code/journal.js) pe care îl poți descărca.

Ca să extragem din jurnal un tabel de doi pe doi pentru un anumit eveniment, trebuie să parcurgem cu o buclă toate intrările și să numărăm de câte ori apare evenimentul în legătură cu transformările în veveriță:

```javascript
function tableFor(event, journal) {
  let table = [0, 0, 0, 0];
  for (let i = 0; i < journal.length; i++) {
    let entry = journal[i], index = 0;
    if (entry.events.includes(event)) index += 1;
    if (entry.squirrel) index += 2;
    table[index] += 1;
  }
  return table;
}

console.log(tableFor("pizza", JOURNAL));
// → [76, 9, 4, 1]
```

Array-urile au o metodă `includes` care verifică dacă o anumită valoare există în array. Funcția o folosește ca să afle dacă numele evenimentului care o interesează face parte din lista de evenimente a unei zile.

Corpul buclei din `tableFor` află în ce căsuță din tabel intră fiecare intrare din jurnal, verificând dacă intrarea conține evenimentul care o interesează și dacă evenimentul se întâmplă odată cu un incident cu veverița. Apoi bucla adună unu la căsuța potrivită din tabel.

Acum avem uneltele de care avem nevoie ca să calculăm corelații individuale. Singurul pas rămas e să găsim o corelație pentru fiecare tip de eveniment care a fost înregistrat și să vedem dacă iese ceva în evidență.

## Bucle pe array-uri {#array-loops}

În funcția `tableFor` e o buclă ca aceasta:

```javascript
for (let i = 0; i < JOURNAL.length; i++) {
  let entry = JOURNAL[i];
  // Do something with entry
}
```

Acest fel de buclă e des întâlnit în JavaScript-ul clasic. Parcurgerea array-urilor element cu element e ceva ce apare des, iar ca s-o faci ai lua un contor de la zero până la lungimea array-ului și ai scoate pe rând fiecare element.

În JavaScript-ul modern există un mod mai simplu de a scrie astfel de bucle:

```javascript
for (let entry of JOURNAL) {
  console.log(`${entry.events.length} events.`);
}
```

Când o buclă `for` folosește cuvântul `of` după definiția variabilei ei, va parcurge elementele valorii date după `of`. Asta merge nu doar pentru array-uri, ci și pentru stringuri și alte câteva structuri de date. Vom vorbi despre *cum* funcționează asta în [Capitolul 6](the-secret-life-of-objects.md).

## Analiza finală {#the-final-analysis}

Trebuie să calculăm o corelație pentru fiecare tip de eveniment care apare în setul de date. Ca să facem asta, trebuie mai întâi să *găsim* fiecare tip de eveniment.

```javascript
function journalEvents(journal) {
  let events = [];
  for (let entry of journal) {
    for (let event of entry.events) {
      if (!events.includes(event)) {
        events.push(event);
      }
    }
  }
  return events;
}

console.log(journalEvents(JOURNAL));
// → ["carrot", "exercise", "weekend", "bread", …]
```

Adăugând în array-ul `events` orice nume de eveniment care nu e deja acolo, funcția strânge fiecare tip de eveniment.

Cu această funcție putem vedea toate corelațiile:

```javascript
for (let event of journalEvents(JOURNAL)) {
  console.log(event + ":", phi(tableFor(event, JOURNAL)));
}
// → carrot:   0.0140970969
// → exercise: 0.0685994341
// → weekend:  0.1371988681
// → bread:   -0.0757554019
// → pudding: -0.0648203724
// And so on...
```

Cele mai multe corelații par să fie aproape de zero. Se pare că mâncatul de morcovi, pâine sau budincă nu declanșează licantropia de veveriță. Transformările *par* totuși să apară ceva mai des în weekend. Hai să filtrăm rezultatele ca să le arătăm doar pe cele cu corelații mai mari de 0,1 sau mai mici de -0,1:

```javascript
for (let event of journalEvents(JOURNAL)) {
  let correlation = phi(tableFor(event, JOURNAL));
  if (correlation > 0.1 || correlation < -0.1) {
    console.log(event + ":", correlation);
  }
}
// → weekend:        0.1371988681
// → brushed teeth: -0.3805211953
// → candy:          0.1296407447
// → work:          -0.1371988681
// → spaghetti:      0.2425356250
// → reading:        0.1106828054
// → peanuts:        0.5902679812
```

Aha! Sunt doi factori cu o corelație clar mai puternică decât restul. Mâncatul de alune are un efect pozitiv puternic asupra șansei de a te transforma în veveriță, pe când spălatul pe dinți are un efect negativ important.

Interesant. Hai să încercăm ceva.

```javascript
for (let entry of JOURNAL) {
  if (entry.events.includes("peanuts") &&
     !entry.events.includes("brushed teeth")) {
    entry.events.push("peanut teeth");
  }
}
console.log(phi(tableFor("peanut teeth", JOURNAL)));
// → 1
```

E un rezultat puternic. Fenomenul apare exact atunci când Jacques mănâncă alune și nu se spală pe dinți. Dacă n-ar fi fost atât de neglijent cu igiena dentară, nici n-ar fi observat vreodată afecțiunea de care suferă.

Știind asta, Jacques se lasă de tot de alune și vede că transformările lui se opresc.

Dar îi ajung doar câteva luni ca să observe că ceva lipsește din acest fel de viață cu totul omenesc. Fără aventurile lui sălbatice, Jacques abia dacă se mai simte viu. Hotărăște că ar prefera să fie animal sălbatic cu normă întreagă. După ce își construiește în pădure o căsuță frumoasă într-un copac și o dotează cu un dozator de unt de arahide și cu o rezervă de unt de arahide pentru zece ani, își schimbă forma pentru ultima oară și trăiește viața scurtă și plină de energie a unei veverițe.

## Mai multă arrayologie {#further-arrayology}

Înainte să termin capitolul, vreau să-ți prezint încă câteva noțiuni legate de obiecte. Încep cu niște metode ale array-urilor care sunt utile în general.

Am văzut [mai devreme](#methods) în acest capitol `push` și `pop`, care adaugă și scot elemente la sfârșitul unui array. Metodele corespunzătoare pentru adăugat și scos lucruri la începutul unui array se numesc `unshift` și `shift`.

```javascript
let todoList = [];
function remember(task) {
  todoList.push(task);
}
function getTask() {
  return todoList.shift();
}
function rememberUrgently(task) {
  todoList.unshift(task);
}
```

Acest program gestionează o coadă de sarcini. Adaugi sarcini la sfârșitul cozii apelând `remember("groceries")`, iar când ești gata să faci ceva, apelezi `getTask()` ca să iei (și să scoți) elementul din fața cozii. Funcția `rememberUrgently` adaugă și ea o sarcină, dar o adaugă în fața cozii, nu în spatele ei.

Ca să caute o anumită valoare, array-urile au o metodă `indexOf`. Metoda caută prin array de la început spre sfârșit și returnează indexul la care a găsit valoarea cerută sau -1 dacă nu a găsit-o. Ca să cauți de la sfârșit în loc de la început, există o metodă asemănătoare numită `lastIndexOf`:

```javascript
console.log([1, 2, 3, 2, 1].indexOf(2));
// → 1
console.log([1, 2, 3, 2, 1].lastIndexOf(2));
// → 3
```

Atât `indexOf`, cât și `lastIndexOf` primesc un al doilea argument opțional, care arată de unde să înceapă căutarea.

O altă metodă de bază a array-urilor e `slice`, care primește un index de început și unul de sfârșit și returnează un array care are doar elementele dintre ele. Indexul de început e inclus, iar cel de sfârșit e exclus.

```javascript
console.log([0, 1, 2, 3, 4].slice(2, 4));
// → [2, 3]
console.log([0, 1, 2, 3, 4].slice(2));
// → [2, 3, 4]
```

Când indexul de sfârșit nu e dat, `slice` va lua toate elementele de după indexul de început. Poți lăsa deoparte și indexul de început, ca să copiezi tot array-ul.

Metoda `concat` poate fi folosită ca să lipești array-uri unul de altul și să creezi un array nou, asemănător cu ce face operatorul `+` pentru stringuri.

Exemplul următor arată atât `concat`, cât și `slice` în acțiune. Primește un array și un index și returnează un array nou, care e o copie a array-ului original fără elementul de la indexul dat:

```javascript
function remove(array, index) {
  return array.slice(0, index)
    .concat(array.slice(index + 1));
}
console.log(remove(["a", "b", "c", "d", "e"], 2));
// → ["a", "b", "d", "e"]
```

Dacă îi dai lui `concat` un argument care nu e array, acea valoare va fi adăugată în array-ul nou ca și cum ar fi un array cu un singur element.

## Stringurile și proprietățile lor {#strings-and-their-properties}

Putem citi proprietăți ca `length` și `toUpperCase` din valorile de tip string. Dar dacă încercăm să adăugăm o proprietate nouă, ea nu rămâne.

```javascript
let kim = "Kim";
kim.age = 88;
console.log(kim.age);
// → undefined
```

Valorile de tip string, număr și boolean nu sunt obiecte și, deși limbajul nu se plânge dacă încerci să le setezi proprietăți noi, de fapt nu păstrează acele proprietăți. Cum am spus mai devreme, astfel de valori sunt imutabile și nu pot fi schimbate.

Dar aceste tipuri au proprietăți incluse în limbaj. Fiecare valoare de tip string are un număr de metode. Unele foarte utile sunt `slice` și `indexOf`, care seamănă cu metodele array-urilor cu același nume:

```javascript
console.log("coconuts".slice(4, 7));
// → nut
console.log("coconut".indexOf("u"));
// → 5
```

O diferență e că `indexOf` al unui string poate căuta un string care conține mai mult de un caracter, pe când metoda corespunzătoare a array-urilor caută doar un singur element:

```javascript
console.log("one two three".indexOf("ee"));
// → 11
```

Metoda `trim` scoate spațiile albe (spații, rânduri noi, taburi și caractere asemănătoare) de la începutul și de la sfârșitul unui string:

```javascript
console.log("  okay \n ".trim());
// → okay
```

Funcția `zeroPad` din [capitolul anterior](functions.md) există și ca metodă. Se numește `padStart` și primește ca argumente lungimea dorită și caracterul de umplere:

```javascript
console.log(String(6).padStart(3, "0"));
// → 006
```

Poți împărți un string la fiecare apariție a altui string cu `split` și îl poți lipi la loc cu `join`:

```javascript
let sentence = "Secretarybirds specialize in stomping";
let words = sentence.split(" ");
console.log(words);
// → ["Secretarybirds", "specialize", "in", "stomping"]
console.log(words.join(". "));
// → Secretarybirds. specialize. in. stomping
```

Un string poate fi repetat cu metoda `repeat`, care creează un string nou ce conține mai multe copii ale stringului original, lipite una de alta:

```javascript
console.log("LA".repeat(3));
// → LALALA
```

Am văzut deja proprietatea `length` a tipului string. Accesarea caracterelor individuale dintr-un string arată ca accesarea elementelor unui array (cu o complicație despre care vom vorbi în [Capitolul 5](higher-order-functions.md#strings-and-character-codes)).

```javascript
let string = "abc";
console.log(string.length);
// → 3
console.log(string[1]);
// → b
```

## Parametri rest {#rest-parameters}

Poate fi util ca o funcție să accepte oricâte argumente. De exemplu, `Math.max` calculează maximul dintre *toate* argumentele pe care le primește. Ca să scrii o astfel de funcție, pui trei puncte înaintea ultimului parametru al funcției, așa:

```javascript
function max(...numbers) {
  let result = -Infinity;
  for (let number of numbers) {
    if (number > result) result = number;
  }
  return result;
}
console.log(max(4, 1, 9, -2));
// → 9
```

Când o astfel de funcție e apelată, *parametrul rest* primește un array care conține toate argumentele rămase. Dacă înaintea lui sunt alți parametri, valorile lor nu fac parte din acel array. Când, ca în `max`, e singurul parametru, va ține toate argumentele.

Poți folosi o notație asemănătoare cu trei puncte ca să *apelezi* o funcție cu un array de argumente.

```javascript
let numbers = [5, 1, 7];
console.log(max(...numbers));
// → 7
```

Asta „împrăștie” (spreads) array-ul în apelul funcției și îi transmite elementele ca argumente separate. Poți include un astfel de array împreună cu alte argumente, ca în `max(9, ...numbers, 2)`.

La fel, notația de array cu paranteze pătrate permite operatorului cu trei puncte să împrăștie alt array în array-ul nou:

```javascript
let words = ["never", "fully"];
console.log(["will", ...words, "understand"]);
// → ["will", "never", "fully", "understand"]
```

Asta merge chiar și în obiectele scrise cu acolade, unde adaugă toate proprietățile din alt obiect. Dacă o proprietate e adăugată de mai multe ori, câștigă ultima valoare adăugată:

```javascript
let coordinates = {x: 10, y: 0};
console.log({...coordinates, y: 5, z: 1});
// → {x: 10, y: 5, z: 1}
```

## Obiectul Math {#the-math-object}

Cum am văzut, `Math` e un sac cu de toate, plin de funcții utile pentru numere, cum sunt `Math.max` (maximul), `Math.min` (minimul) și `Math.sqrt` (rădăcina pătrată).

Obiectul `Math` e folosit ca un container care grupează o mulțime de funcționalități înrudite. Există un singur obiect `Math` și aproape niciodată nu e util ca valoare. Mai degrabă, el oferă un *namespace* (spațiu de nume), ca toate aceste funcții și valori să nu fie nevoite să fie variabile globale.

Prea multe variabile globale „poluează” namespace-ul. Cu cât sunt ocupate mai multe nume, cu atât e mai probabil să suprascrii din greșeală valoarea unei variabile existente. De exemplu, nu e deloc exclus să vrei să numești ceva `max` într-unul dintre programele tale. Pentru că funcția `max` din JavaScript stă bine ascunsă în obiectul `Math`, nu trebuie să-ți faci griji că o suprascrii.

Multe limbaje te opresc, sau măcar te avertizează, când definești o variabilă cu un nume care e deja luat. JavaScript face asta pentru variabilele pe care le-ai declarat cu `let` sau `const`, dar (în mod pervers) nu și pentru variabilele standard și nici pentru cele declarate cu `var` sau `function`.

Înapoi la obiectul `Math`. Dacă ai nevoie de trigonometrie, `Math` te poate ajuta. Conține `cos` (cosinus), `sin` (sinus) și `tan` (tangentă), precum și funcțiile lor inverse, `acos`, `asin` și, respectiv, `atan`. Numărul π (pi), sau măcar cea mai bună aproximare care încape într-un număr JavaScript, e disponibil ca `Math.PI`. E o veche tradiție în programare să scrii numele valorilor constante doar cu majuscule.

```javascript
function randomPointOnCircle(radius) {
  let angle = Math.random() * 2 * Math.PI;
  return {x: radius * Math.cos(angle),
          y: radius * Math.sin(angle)};
}
console.log(randomPointOnCircle(2));
// → {x: 0.3667, y: 1.966}
```

Dacă nu ești familiarizat cu sinusurile și cosinusurile, nu-ți face griji. Le voi explica atunci când le folosim, în [Capitolul 14](the-document-object-model.md#positioning-and-animating).

Exemplul anterior a folosit `Math.random`. E o funcție care returnează un nou număr pseudoaleator între 0 (inclusiv) și 1 (exclusiv) de fiecare dată când o apelezi:

```javascript
console.log(Math.random());
// → 0.36993729369714856
console.log(Math.random());
// → 0.727367032552138
console.log(Math.random());
// → 0.40180766698904335
```

Deși calculatoarele sunt mașini deterministe (reacționează mereu la fel dacă primesc aceleași date de intrare), le poți face să producă numere care par aleatoare. Ca să facă asta, mașina păstrează o valoare ascunsă și, ori de câte ori îi ceri un nou număr aleator, face calcule complicate pe această valoare ascunsă ca să creeze o valoare nouă. Păstrează o valoare nouă și returnează un număr obținut din ea. Așa poate produce numere mereu noi, greu de prezis, într-un fel care *pare* aleator.

Dacă vrem un număr întreg aleator în loc de unul cu zecimale, putem folosi `Math.floor` (care rotunjește în jos la cel mai apropiat număr întreg) pe rezultatul lui `Math.random`:

```javascript
console.log(Math.floor(Math.random() * 10));
// → 2
```

Înmulțind numărul aleator cu 10 obținem un număr mai mare sau egal cu 0 și mai mic decât 10. Pentru că `Math.floor` rotunjește în jos, această expresie va produce, cu șanse egale, orice număr de la 0 la 9.

Mai există funcțiile `Math.ceil` (de la „ceiling”, tavan, care rotunjește în sus la un număr întreg), `Math.round` (la cel mai apropiat număr întreg) și `Math.abs`, care ia valoarea absolută a unui număr, adică face pozitive valorile negative, dar le lasă pe cele pozitive așa cum sunt.

## Destructurare {#destructuring}

Hai să ne întoarcem puțin la funcția `phi`.

```javascript
function phi(table) {
  return (table[3] * table[0] - table[2] * table[1]) /
    Math.sqrt((table[2] + table[3]) *
              (table[0] + table[1]) *
              (table[1] + table[3]) *
              (table[0] + table[2]));
}
```

Unul dintre motivele pentru care funcția asta se citește greu e că avem o variabilă care arată spre array-ul nostru, dar am prefera mult să avem variabile pentru *elementele* array-ului, adică `let n00 = table[0]` și așa mai departe. Din fericire, în JavaScript există un mod scurt de a face asta:

```javascript
function phi([n00, n01, n10, n11]) {
  return (n11 * n00 - n10 * n01) /
    Math.sqrt((n10 + n11) * (n00 + n01) *
              (n01 + n11) * (n00 + n10));
}
```

Asta merge și pentru variabilele create cu `let`, `var` sau `const`. Dacă știi că valoarea pe care o legi de variabile e un array, poți folosi paranteze pătrate ca să „te uiți înăuntrul” valorii și să-i legi conținutul de variabile.

Un truc asemănător merge pentru obiecte, cu acolade în loc de paranteze pătrate.

```javascript
let {name} = {name: "Faraji", age: 23};
console.log(name);
// → Faraji
```

Observă că, dacă încerci să destructurezi `null` sau `undefined`, primești o eroare, la fel cum ai primi dacă ai încerca să accesezi direct o proprietate a acestor valori.

## Acces opțional la proprietăți {#optional-property-access}

Când nu ești sigur dacă o anumită valoare e un obiect, dar vrei totuși să citești o proprietate din ea când este, poți folosi o variantă a notației cu punct: `object?.property`.

```javascript
function city(object) {
  return object.address?.city;
}
console.log(city({address: {city: "Toronto"}}));
// → Toronto
console.log(city({name: "Vera"}));
// → undefined
```

Expresia `a?.b` înseamnă același lucru ca `a.b` când `a` nu e null sau undefined. Când este, rezultatul e `undefined`. Asta poate fi comod când, ca în exemplu, nu ești sigur că o anumită proprietate există sau când o variabilă ar putea ține o valoare undefined.

O notație asemănătoare se poate folosi la accesul cu paranteze pătrate și chiar la apelurile de funcții, punând `?.` în fața parantezelor rotunde sau pătrate:

```javascript
console.log("string".notAMethod?.());
// → undefined
console.log({}.arrayProp?.[0]);
// → undefined
```

## JSON {#json}

Pentru că proprietățile își apucă valoarea în loc s-o conțină, obiectele și array-urile sunt păstrate în memoria calculatorului ca șiruri de biți care țin *adresele* (locul din memorie) conținutului lor. Un array care are în el alt array e format din (cel puțin) o zonă de memorie pentru array-ul interior și alta pentru array-ul exterior, care conține (printre altele) un număr ce reprezintă adresa array-ului interior.

Dacă vrei să salvezi date într-un fișier ca să le folosești mai târziu sau să le trimiți altui calculator prin rețea, trebuie să transformi cumva aceste încâlceli de adrese de memorie într-o descriere care poate fi păstrată sau trimisă. *Ai putea* trimite toată memoria calculatorului, împreună cu adresa valorii care te interesează, presupun, dar nu pare cea mai bună abordare.

Ce putem face e să *serializăm* datele. Asta înseamnă că sunt transformate într-o descriere plată. Un format de serializare popular se numește *JSON* (se pronunță „Jason”), prescurtarea de la JavaScript Object Notation. E folosit pe scară largă pe web ca format de păstrare a datelor și de comunicare, chiar și cu alte limbaje decât JavaScript.

JSON seamănă cu felul în care JavaScript scrie array-urile și obiectele, cu câteva restricții. Toate numele de proprietăți trebuie puse între ghilimele duble și sunt permise doar expresii simple de date (fără apeluri de funcții, variabile sau orice implică un calcul propriu-zis). Comentariile nu sunt permise în JSON.

O intrare din jurnal ar putea arăta așa, reprezentată ca date JSON:

```json
{
  "squirrel": false,
  "events": ["work", "touched tree", "pizza", "running"]
}
```

JavaScript ne dă funcțiile `JSON.stringify` și `JSON.parse` ca să transformăm datele în și din acest format. Prima primește o valoare JavaScript și returnează un string codificat în JSON. A doua primește un astfel de string și îl transformă în valoarea pe care o codifică:

```javascript
let string = JSON.stringify({squirrel: false,
                             events: ["weekend"]});
console.log(string);
// → {"squirrel":false,"events":["weekend"]}
console.log(JSON.parse(string).events);
// → ["weekend"]
```

## Rezumat {#summary}

Obiectele și array-urile ne dau moduri de a grupa mai multe valori într-o singură valoare. Asta ne permite să punem o grămadă de lucruri înrudite într-un sac și să alergăm de colo-colo cu sacul, în loc să cuprindem cu brațele toate lucrurile separate și să încercăm să le ținem pe fiecare în parte.

Cele mai multe valori din JavaScript au proprietăți, excepțiile fiind `null` și `undefined`. Proprietățile sunt accesate cu `value.prop` sau `value["prop"]`. Obiectele folosesc de obicei nume pentru proprietățile lor și păstrează un set mai mult sau mai puțin fix de proprietăți. Array-urile, pe de altă parte, conțin de obicei un număr variabil de valori identice ca idee și folosesc numere (începând de la 0) ca nume ale proprietăților.

În array-uri *există* și câteva proprietăți cu nume, cum sunt `length` și o serie de metode. Metodele sunt funcții care stau în proprietăți și (de obicei) lucrează cu valoarea a cărei proprietate sunt.

Poți parcurge array-urile folosind un fel special de buclă `for`: `for (let element of array)`.

## Exerciții {#exercises}

### Suma unui interval {#the-sum-of-a-range}

[Introducerea](introduction.md) acestei cărți amintea de următoarea expresie ca de un mod frumos de a calcula suma unui interval de numere:

```javascript
console.log(sum(range(1, 10)));
```

Scrie o funcție `range` care primește două argumente, `start` și `end`, și returnează un array care conține toate numerele de la `start` până la `end`, inclusiv `end`.

Apoi scrie o funcție `sum` care primește un array de numere și returnează suma acestor numere. Rulează programul de exemplu și vezi dacă returnează într-adevăr 55.

Ca temă bonus, modifică funcția `range` ca să primească un al treilea argument opțional, care arată „pasul” folosit când se construiește array-ul. Dacă nu e dat niciun pas, elementele ar trebui să crească din unu în unu, ca în comportamentul de dinainte. Apelul `range(1, 10, 2)` ar trebui să returneze `[1, 3, 5, 7, 9]`. Ai grijă să meargă și cu pași negativi, așa încât `range(5, 2, -1)` să producă `[5, 4, 3, 2]`.

> [!TIP] Indicii
>
> Un array se construiește cel mai ușor inițializând mai întâi o variabilă cu `[]` (un array nou, gol) și apelându-i în mod repetat metoda `push` ca să adaugi câte o valoare. Nu uita să returnezi array-ul la sfârșitul funcției.
>
> Pentru că limita de sfârșit e inclusă, va trebui să folosești operatorul `<=` în loc de `<` ca să verifici sfârșitul buclei.
>
> Parametrul pentru pas poate fi un parametru opțional care are implicit (folosind operatorul `=`) valoarea 1.
>
> Ca `range` să înțeleagă pași negativi, probabil cel mai bine e să scrii două bucle separate, una care numără în sus și una care numără în jos, pentru că comparația care verifică dacă bucla s-a terminat trebuie să fie `>=` în loc de `<=` când numeri în jos.
>
> Ar merita poate să folosești și un alt pas implicit, și anume -1, când sfârșitul intervalului e mai mic decât începutul. Așa, `range(5, 2)` returnează ceva cu sens, în loc să rămână blocat într-o buclă infinită. În valoarea implicită a unui parametru te poți referi la parametrii de dinaintea lui.

### Inversarea unui array {#reversing-an-array}

Array-urile au o metodă `reverse` care schimbă array-ul inversând ordinea în care apar elementele lui. Pentru acest exercițiu, scrie două funcții, `reverseArray` și `reverseArrayInPlace`. Prima, `reverseArray`, ar trebui să primească un array ca argument și să producă un array *nou*, care are aceleași elemente în ordine inversă. A doua, `reverseArrayInPlace`, ar trebui să facă ce face metoda `reverse`: să *modifice* array-ul primit ca argument, inversându-i elementele. Niciuna nu are voie să folosească metoda standard `reverse`.

Gândindu-te la notițele despre efecte secundare și funcții pure din [capitolul anterior](functions.md#functions-and-side-effects), care variantă te aștepți să fie utilă în mai multe situații? Care rulează mai repede?

> [!TIP] Indicii
>
> Sunt două moduri evidente de a implementa `reverseArray`. Primul e să parcurgi pur și simplu array-ul de intrare din față în spate și să folosești metoda `unshift` pe array-ul nou ca să inserezi fiecare element la începutul lui. Al doilea e să parcurgi array-ul de intrare de la coadă la cap și să folosești metoda `push`. Ca să parcurgi un array de la coadă la cap ai nevoie de o specificație `for` (cam incomodă), ca `(let i = array.length - 1; i >= 0; i--)`.
>
> Inversarea array-ului pe loc e mai grea. Trebuie să ai grijă să nu suprascrii elemente de care vei avea nevoie mai târziu. Să folosești `reverseArray` sau să copiezi altfel tot array-ul (`array.slice()` e un mod bun de a copia un array) merge, dar e trișat.
>
> Trucul e să *schimbi între ele* primul și ultimul element, apoi al doilea și penultimul și așa mai departe. Poți face asta parcurgând cu o buclă jumătate din lungimea array-ului (folosește `Math.floor` ca să rotunjești în jos. Nu trebuie să atingi elementul din mijloc într-un array cu un număr impar de elemente) și schimbând elementul de la poziția `i` cu cel de la poziția `array.length - 1 - i`. Poți folosi o variabilă locală ca să ții pentru scurt timp unul dintre elemente, să-l suprascrii cu imaginea lui în oglindă și apoi să pui valoarea din variabila locală în locul în care era imaginea în oglindă.

### O listă {#a-list}

Ca grămezi generice de valori, obiectele pot fi folosite ca să construiești tot felul de structuri de date. O structură de date des întâlnită e *lista* (a nu se confunda cu array-urile). O listă e un set de obiecte puse unele în altele, în care primul obiect ține o referință la al doilea, al doilea la al treilea și așa mai departe:

```javascript
let list = {
  value: 1,
  rest: {
    value: 2,
    rest: {
      value: 3,
      rest: null
    }
  }
};
```

Obiectele care rezultă formează un lanț, ca în diagrama următoare:

![O diagramă care arată structura în memorie a unei liste înlănțuite. Sunt 3 celule, fiecare cu un câmp value care ține un număr și un câmp 'rest' cu o săgeată spre restul listei. Săgeata primei celule arată spre a doua celulă, săgeata celei de-a doua spre ultima celulă, iar câmpul 'rest' al ultimei celule ține null.](pictures/linked-list.svg)

Un lucru frumos la liste e că pot avea părți din structură în comun. De exemplu, dacă eu creez două valori noi, `{value: 0, rest: list}` și `{value: -1, rest: list}` (unde `list` se referă la variabila definită mai devreme), ele sunt amândouă liste independente, dar au în comun structura care formează ultimele lor trei elemente. Lista originală e în continuare o listă validă de trei elemente.

Scrie o funcție `arrayToList` care construiește o structură de listă ca cea arătată când primește ca argument `[1, 2, 3]`. Scrie și o funcție `listToArray` care produce un array dintr-o listă. Adaugă funcțiile ajutătoare `prepend`, care primește un element și o listă și creează o listă nouă ce adaugă elementul în fața listei de intrare, și `nth`, care primește o listă și un număr și returnează elementul de la poziția dată din listă (zero fiind primul element) sau `undefined` când nu există un astfel de element.

Dacă n-ai făcut-o deja, scrie și o versiune recursivă a lui `nth`.

> [!TIP] Indicii
>
> O listă se construiește mai ușor de la coadă la cap. Așa că `arrayToList` ar putea parcurge array-ul de la coadă la cap (vezi exercițiul anterior) și, pentru fiecare element, să adauge un obiect în listă. Poți folosi o variabilă locală ca să ții partea din listă construită până acum și o atribuire ca `list = {value: X, rest: list}` ca să adaugi un element.
>
> Ca să parcurgi o listă (în `listToArray` și `nth`), poți folosi o specificație de buclă `for` ca aceasta:
>
> ```javascript
> for (let node = list; node; node = node.rest) {}
> ```
>
> Vezi cum funcționează? La fiecare iterație a buclei, `node` arată spre sublista curentă, iar corpul poate citi proprietatea ei `value` ca să obțină elementul curent. La sfârșitul unei iterații, `node` trece la sublista următoare. Când aceasta e `null`, am ajuns la sfârșitul listei și bucla se termină.
>
> Versiunea recursivă a lui `nth` se va uita, la fel, la o parte tot mai mică din „coada” listei și, în același timp, va număra indexul în jos până ajunge la zero, moment în care poate returna proprietatea `value` a nodului la care se uită. Ca să obții elementul cu numărul zero al unei liste, iei pur și simplu proprietatea `value` a nodului din capul ei. Ca să obții elementul *N* + 1, iei elementul cu numărul *N* al listei din proprietatea `rest` a acestei liste.

### Comparare în adâncime {#deep-comparison}

Operatorul `==` compară obiectele după identitate, dar uneori ai prefera să compari valorile proprietăților lor propriu-zise.

Scrie o funcție `deepEqual` care primește două valori și returnează `true` doar dacă sunt aceeași valoare sau sunt obiecte cu aceleași proprietăți, în care valorile proprietăților sunt egale când sunt comparate cu un apel recursiv al lui `deepEqual`.

Ca să afli dacă valorile ar trebui comparate direct (folosind pentru asta operatorul `===`) sau dacă trebuie comparate proprietățile lor, poți folosi operatorul `typeof`. Dacă el dă `"object"` pentru ambele valori, ar trebui să faci o comparare în adâncime. Dar trebuie să ții cont de o excepție caraghioasă: dintr-un accident istoric, `typeof null` dă și el `"object"`.

Funcția `Object.keys` îți va fi utilă când trebuie să parcurgi proprietățile obiectelor ca să le compari.

> [!TIP] Indicii
>
> Testul prin care afli dacă ai de-a face cu un obiect adevărat va arăta cam așa: `typeof x == "object" && x != null`. Ai grijă să compari proprietățile doar când *ambele* argumente sunt obiecte. În toate celelalte cazuri poți returna imediat rezultatul aplicării lui `===`.
>
> Folosește `Object.keys` ca să parcurgi proprietățile. Trebuie să verifici dacă ambele obiecte au același set de nume de proprietăți și dacă acele proprietăți au valori identice. Un mod de a face asta e să te asiguri că ambele obiecte au același număr de proprietăți (listele de proprietăți au aceeași lungime). Apoi, când parcurgi proprietățile unuia dintre obiecte ca să le compari, asigură-te mereu mai întâi că celălalt chiar are o proprietate cu acel nume. Dacă au același număr de proprietăți și toate proprietățile unuia există și în celălalt, au același set de nume de proprietăți.
>
> Valoarea corectă se returnează din funcție cel mai bine returnând imediat `false` când găsești o nepotrivire și returnând `true` la sfârșitul funcției.

[Rulează exemplele online](https://eloquentjavascript.net/04_data.html)
