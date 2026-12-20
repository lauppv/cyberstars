# Proiect: un limbaj de programare {#project-a-programming-language}

> Evaluatorul, care stabilește înțelesul expresiilor dintr-un limbaj de programare, e doar încă un program.
>
> Hal Abelson și Gerald Sussman, *Structure and Interpretation of Computer Programs* (Structura și interpretarea programelor de calculator)

![Ilustrație cu un ou cu găuri, prin care se văd ouă mai mici înăuntru, care la rândul lor au în ele ouă și mai mici, și tot așa](pictures/chapter_picture_12.jpg)

Să-ți construiești propriul limbaj de programare e surprinzător de ușor (atâta timp cât nu țintești prea sus) și foarte lămuritor.

Principalul lucru pe care vreau să-l arăt în capitolul acesta e că nu e nicio magie în construirea unui limbaj de programare. Am avut des impresia că unele invenții omenești sunt atât de nemaipomenit de ingenioase și de complicate încât n-o să reușesc niciodată să le înțeleg. Dar, cu puțin citit și puțin experimentat, de multe ori se dovedesc destul de banale.

Vom construi un limbaj de programare numit Egg. Va fi un limbaj mic și simplu, dar destul de puternic cât să exprime orice calcul la care te poți gândi. Va permite abstractizare simplă, bazată pe funcții.

## Parsarea {#parsing}

Partea cea mai vizibilă a unui limbaj de programare e *sintaxa* lui, adică notația. Un *parser* e un program care citește o bucată de text și produce o structură de date care reflectă structura programului din acel text. Dacă textul nu formează un program valid, parserul ar trebui să arate eroarea.

Limbajul nostru va avea o sintaxă simplă și uniformă. În Egg, totul e o expresie. O expresie poate fi numele unei variabile, un număr, un string sau o *aplicare*. Aplicările sunt folosite pentru apeluri de funcții, dar și pentru construcții precum `if` sau `while`.

Ca parserul să rămână simplu, stringurile din Egg nu suportă nimic de felul secvențelor cu backslash. Un string e pur și simplu un șir de caractere care nu sunt ghilimele duble, pus între ghilimele duble. Un număr e un șir de cifre. Numele de variabile pot fi formate din orice caracter care nu e spațiu alb și care nu are un înțeles special în sintaxă.

Aplicările se scriu ca în JavaScript, punând paranteze după o expresie, cu oricâte argumente între acele paranteze, despărțite prin virgule.

```text
do(define(x, 10),
   if(>(x, 5),
      print("large"),
      print("small")))
```

Uniformitatea limbajului Egg înseamnă că lucrurile care în JavaScript sunt operatori (cum ar fi `>`) sunt variabile obișnuite în limbajul acesta, aplicate la fel ca alte funcții. Cum sintaxa nu are conceptul de bloc, avem nevoie de o construcție `do` ca să reprezentăm mai multe lucruri făcute unul după altul.

Structura de date pe care parserul o va folosi ca să descrie un program e formată din obiecte-expresie, fiecare cu o proprietate `type` care arată ce fel de expresie e și cu alte proprietăți care îi descriu conținutul.

Expresiile de tipul `"value"` reprezintă stringuri sau numere literale. Proprietatea lor `value` conține stringul sau numărul pe care îl reprezintă. Expresiile de tipul `"word"` sunt folosite pentru identificatori (nume). Astfel de obiecte au o proprietate `name` care păstrează numele identificatorului ca string. În sfârșit, expresiile `"apply"` reprezintă aplicări. Ele au o proprietate `operator`, care trimite la expresia aplicată, și o proprietate `args`, care păstrează un array cu expresiile argumentelor.

Partea `>(x, 5)` din programul de mai sus ar fi reprezentată așa:

```json
{
  type: "apply",
  operator: {type: "word", name: ">"},
  args: [
    {type: "word", name: "x"},
    {type: "value", value: 5}
  ]
}
```

O astfel de structură de date se numește *arbore sintactic*. Dacă îți imaginezi obiectele ca puncte și legăturile dintre ele ca linii între acele puncte, ca în diagrama următoare, structura are formă de arbore. Faptul că expresiile conțin alte expresii, care la rândul lor pot conține alte expresii, seamănă cu felul în care ramurile unui copac se despart și iar se despart.

![O diagramă care arată structura arborelui sintactic pentru programul de exemplu. Rădăcina e etichetată „do” și are doi copii, unul etichetat „define” și unul etichetat „if”. Aceștia, la rândul lor, au alți copii, care le descriu conținutul.](pictures/syntax_tree.svg)

Compară asta cu parserul pe care l-am scris pentru formatul fișierului de configurare în [Capitolul 9](regular-expressions.md#parsing-an-ini-file), care avea o structură simplă: împărțea inputul în linii și le trata pe rând, câte una. O linie putea avea doar câteva forme simple.

Aici trebuie să găsim altă abordare. Expresiile nu sunt împărțite pe linii și au o structură recursivă. Expresiile de aplicare *conțin* alte expresii.

Din fericire, problema asta se rezolvă foarte bine scriind o funcție de parsare recursivă, într-un fel care reflectă natura recursivă a limbajului.

Definim o funcție `parseExpression` care primește un string ca input. Ea returnează un obiect care conține structura de date pentru expresia de la începutul stringului, împreună cu partea din string rămasă după parsarea acestei expresii. Când parsăm subexpresii (argumentul unei aplicări, de exemplu), funcția poate fi apelată din nou, dând expresia argumentului și textul care rămâne. Textul acesta poate conține, la rândul lui, alte argumente sau poate fi paranteza de închidere care încheie lista de argumente.

Aceasta e prima parte a parserului:

```javascript
function parseExpression(program) {
  program = skipSpace(program);
  let match, expr;
  if (match = /^"([^"]*)"/.exec(program)) {
    expr = {type: "value", value: match[1]};
  } else if (match = /^\d+\b/.exec(program)) {
    expr = {type: "value", value: Number(match[0])};
  } else if (match = /^[^\s(),#"]+/.exec(program)) {
    expr = {type: "word", name: match[0]};
  } else {
    throw new SyntaxError("Unexpected syntax: " + program);
  }

  return parseApply(expr, program.slice(match[0].length));
}

function skipSpace(string) {
  let first = string.search(/\S/);
  if (first == -1) return "";
  return string.slice(first);
}
```

Pentru că Egg, ca și JavaScript, permite oricât spațiu alb între elementele lui, trebuie să tăiem în mod repetat spațiile albe de la începutul stringului cu programul. Funcția `skipSpace` ne ajută la asta.

După ce sare peste spațiile de la început, `parseExpression` folosește trei expresii regulate ca să recunoască cele trei elemente atomice pe care le suportă Egg: stringuri, numere și cuvinte. Parserul construiește alt fel de structură de date în funcție de expresia care se potrivește. Dacă inputul nu se potrivește cu niciuna dintre aceste trei forme, nu e o expresie validă, iar parserul aruncă o eroare. Aici folosim constructorul `SyntaxError`. E o clasă de excepții definită de standard, ca `Error`, dar mai specifică.

Apoi tăiem partea care s-a potrivit din stringul cu programul și o dăm, împreună cu obiectul pentru expresie, funcției `parseApply`, care verifică dacă expresia e o aplicare. Dacă da, parsează o listă de argumente între paranteze.

```javascript
function parseApply(expr, program) {
  program = skipSpace(program);
  if (program[0] != "(") {
    return {expr: expr, rest: program};
  }

  program = skipSpace(program.slice(1));
  expr = {type: "apply", operator: expr, args: []};
  while (program[0] != ")") {
    let arg = parseExpression(program);
    expr.args.push(arg.expr);
    program = skipSpace(arg.rest);
    if (program[0] == ",") {
      program = skipSpace(program.slice(1));
    } else if (program[0] != ")") {
      throw new SyntaxError("Expected ',' or ')'");
    }
  }
  return parseApply(expr, program.slice(1));
}
```

Dacă următorul caracter din program nu e o paranteză deschisă, nu avem o aplicare, iar `parseApply` returnează expresia pe care a primit-o. Altfel, sare peste paranteza deschisă și creează obiectul arborelui sintactic pentru această expresie de aplicare. Apoi apelează recursiv `parseExpression` ca să parseze fiecare argument, până găsește o paranteză închisă. Recursivitatea e indirectă: `parseApply` și `parseExpression` se apelează una pe alta.

Pentru că o expresie de aplicare poate fi ea însăși aplicată (ca în `multiplier(2)(1)`), `parseApply` trebuie, după ce a parsat o aplicare, să se apeleze din nou ca să verifice dacă urmează încă o pereche de paranteze.

Asta e tot ce ne trebuie ca să parsăm Egg. O împachetăm într-o funcție `parse` comodă, care verifică că a ajuns la sfârșitul stringului de input după parsarea expresiei (un program Egg e o singură expresie) și care ne dă structura de date a programului.

```javascript
function parse(program) {
  let {expr, rest} = parseExpression(program);
  if (skipSpace(rest).length > 0) {
    throw new SyntaxError("Unexpected text after program");
  }
  return expr;
}

console.log(parse("+(a, 10)"));
// → {type: "apply",
//    operator: {type: "word", name: "+"},
//    args: [{type: "word", name: "a"},
//           {type: "value", value: 10}]}
```

Merge! Nu ne dă informații prea utile când eșuează și nu păstrează linia și coloana la care începe fiecare expresie, ceea ce ar putea fi util mai târziu, la raportarea erorilor, dar e destul de bun pentru ce ne trebuie.

## Evaluatorul {#the-evaluator}

Ce putem face cu arborele sintactic al unui program? Să-l rulăm, desigur! Exact asta face evaluatorul. Îi dai un arbore sintactic și un obiect scope care asociază nume cu valori, iar el va evalua expresia pe care o reprezintă arborele și va returna valoarea pe care o produce aceasta.

```javascript
const specialForms = Object.create(null);

function evaluate(expr, scope) {
  if (expr.type == "value") {
    return expr.value;
  } else if (expr.type == "word") {
    if (expr.name in scope) {
      return scope[expr.name];
    } else {
      throw new ReferenceError(
        `Undefined binding: ${expr.name}`);
    }
  } else if (expr.type == "apply") {
    let {operator, args} = expr;
    if (operator.type == "word" &&
        operator.name in specialForms) {
      return specialForms[operator.name](expr.args, scope);
    } else {
      let op = evaluate(operator, scope);
      if (typeof op == "function") {
        return op(...args.map(arg => evaluate(arg, scope)));
      } else {
        throw new TypeError("Applying a non-function.");
      }
    }
  }
}
```

Evaluatorul are cod pentru fiecare tip de expresie. O expresie cu o valoare literală produce valoarea ei. (De exemplu, expresia `100` se evaluează la numărul 100.) Pentru o variabilă, trebuie să verificăm dacă e chiar definită în scope și, dacă este, să luăm valoarea variabilei.

Aplicările sunt mai complicate. Dacă sunt o formă specială, cum e `if`, nu evaluăm nimic. Doar dăm expresiile argumentelor, împreună cu scope-ul, funcției care se ocupă de forma respectivă. Dacă e un apel obișnuit, evaluăm operatorul, verificăm că e o funcție și o apelăm cu argumentele evaluate.

Folosim valori-funcție obișnuite din JavaScript ca să reprezentăm valorile-funcție din Egg. Vom reveni la asta [mai târziu](#functions), când definim forma specială `fun`.

Structura recursivă a lui `evaluate` seamănă cu structura parserului și amândouă oglindesc structura limbajului însuși. Am putea și să combinăm parserul și evaluatorul într-o singură funcție și să evaluăm în timpul parsării, dar dacă le despărțim așa, programul e mai clar și mai flexibil.

Chiar asta e tot ce trebuie ca să interpretezi Egg. E atât de simplu. Dar, fără să definim câteva forme speciale și să adăugăm câteva valori utile în mediu, nu poți face încă mare lucru cu limbajul acesta.

## Forme speciale {#special-forms}

Obiectul `specialForms` e folosit ca să definim sintaxă specială în Egg. Asociază cuvinte cu funcții care evaluează astfel de forme. Momentan e gol. Hai să adăugăm `if`.

```javascript
specialForms.if = (args, scope) => {
  if (args.length != 3) {
    throw new SyntaxError("Wrong number of args to if");
  } else if (evaluate(args[0], scope) !== false) {
    return evaluate(args[1], scope);
  } else {
    return evaluate(args[2], scope);
  }
};
```

Construcția `if` din Egg așteaptă exact trei argumente. Îl evaluează pe primul și, dacă rezultatul nu e valoarea `false`, îl evaluează pe al doilea. Altfel, se evaluează al treilea. Forma aceasta `if` seamănă mai mult cu operatorul ternar `?:` din JavaScript decât cu `if`-ul din JavaScript. E o expresie, nu o instrucțiune, și produce o valoare, și anume rezultatul celui de-al doilea sau al treilea argument.

Egg se deosebește de JavaScript și prin felul în care tratează valoarea condiției din `if`. Va considera fals doar valoarea `false`, nu și lucruri precum zero sau stringul gol.

Motivul pentru care trebuie să reprezentăm `if` ca formă specială, și nu ca funcție obișnuită, e că toate argumentele unei funcții sunt evaluate înainte ca funcția să fie apelată, în timp ce `if` ar trebui să evalueze *doar* al doilea *sau* al treilea argument, în funcție de valoarea primului.

Forma `while` e asemănătoare.

```javascript
specialForms.while = (args, scope) => {
  if (args.length != 2) {
    throw new SyntaxError("Wrong number of args to while");
  }
  while (evaluate(args[0], scope) !== false) {
    evaluate(args[1], scope);
  }

  // Since undefined does not exist in Egg, we return false,
  // for lack of a meaningful result
  return false;
};
```

O altă piesă de bază e `do`, care execută toate argumentele sale de sus în jos. Valoarea lui e valoarea produsă de ultimul argument.

```javascript
specialForms.do = (args, scope) => {
  let value = false;
  for (let arg of args) {
    value = evaluate(arg, scope);
  }
  return value;
};
```

Ca să putem crea variabile și să le dăm valori noi, creăm și o formă numită `define`. Ea așteaptă un cuvânt ca prim argument și, ca al doilea argument, o expresie care produce valoarea de atribuit acelui cuvânt. Cum `define`, ca orice altceva, e o expresie, trebuie să returneze o valoare. O vom face să returneze valoarea atribuită (exact ca operatorul `=` din JavaScript).

```javascript
specialForms.define = (args, scope) => {
  if (args.length != 2 || args[0].type != "word") {
    throw new SyntaxError("Incorrect use of define");
  }
  let value = evaluate(args[1], scope);
  scope[args[0].name] = value;
  return value;
};
```

## Mediul {#the-environment}

Scope-ul primit de `evaluate` e un obiect cu proprietăți ale căror nume corespund numelor de variabile și ale căror valori corespund valorilor legate de acele variabile. Hai să definim un obiect care să reprezinte scope-ul global.

Ca să putem folosi construcția `if` pe care tocmai am definit-o, trebuie să avem acces la valori booleene. Cum există doar două valori booleene, nu ne trebuie o sintaxă specială pentru ele. Pur și simplu legăm două nume de valorile `true` și `false` și le folosim.

```javascript
const topScope = Object.create(null);

topScope.true = true;
topScope.false = false;
```

Acum putem evalua o expresie simplă care neagă o valoare booleană.

```javascript
let prog = parse(`if(true, false, true)`);
console.log(evaluate(prog, topScope));
// → false
```

Ca să oferim operatorii de bază pentru aritmetică și comparații, vom adăuga în scope și câteva valori-funcție. Ca să păstrăm codul scurt, vom folosi `Function` ca să sintetizăm o grămadă de funcții-operator într-o buclă, în loc să le definim pe fiecare separat.

```javascript
for (let op of ["+", "-", "*", "/", "==", "<", ">"]) {
  topScope[op] = Function("a, b", `return a ${op} b;`);
}
```

E util să avem și un mod de a afișa valori, așa că vom împacheta `console.log` într-o funcție și o vom numi `print`.

```javascript
topScope.print = value => {
  console.log(value);
  return value;
};
```

Asta ne dă destule unelte elementare ca să scriem programe simple. Funcția următoare oferă un mod comod de a parsa un program și de a-l rula într-un scope nou:

```javascript
function run(program) {
  return evaluate(parse(program), Object.create(topScope));
}
```

Vom folosi lanțurile de prototipuri ale obiectelor ca să reprezentăm scope-uri imbricate, astfel încât programul să poată adăuga variabile în scope-ul lui local fără să schimbe scope-ul de la nivelul cel mai de sus.

```javascript
run(`
do(define(total, 0),
   define(count, 1),
   while(<(count, 11),
         do(define(total, +(total, count)),
            define(count, +(count, 1)))),
   print(total))
`);
// → 55
```

Acesta e programul pe care l-am văzut deja de câteva ori, care calculează suma numerelor de la 1 la 10, scris în Egg. E clar mai urât decât programul echivalent în JavaScript, dar nu e rău pentru un limbaj implementat în mai puțin de 150 de linii de cod.

## Funcții {#functions}

Un limbaj de programare fără funcții e un limbaj de programare sărac de-a binelea. Din fericire, nu e greu să adăugăm o construcție `fun`, care tratează ultimul ei argument drept corpul funcției și folosește toate argumentele dinaintea lui drept numele parametrilor funcției.

```javascript
specialForms.fun = (args, scope) => {
  if (!args.length) {
    throw new SyntaxError("Functions need a body");
  }
  let body = args[args.length - 1];
  let params = args.slice(0, args.length - 1).map(expr => {
    if (expr.type != "word") {
      throw new SyntaxError("Parameter names must be words");
    }
    return expr.name;
  });

  return function(...args) {
    if (args.length != params.length) {
      throw new TypeError("Wrong number of arguments");
    }
    let localScope = Object.create(scope);
    for (let i = 0; i < args.length; i++) {
      localScope[params[i]] = args[i];
    }
    return evaluate(body, localScope);
  };
};
```

Funcțiile din Egg au propriul lor scope local. Funcția produsă de forma `fun` creează acest scope local și adaugă în el variabilele pentru argumente. Apoi evaluează corpul funcției în acest scope și returnează rezultatul.

```javascript
run(`
do(define(plusOne, fun(a, +(a, 1))),
   print(plusOne(10)))
`);
// → 11

run(`
do(define(pow, fun(base, exp,
     if(==(exp, 0),
        1,
        *(base, pow(base, -(exp, 1)))))),
   print(pow(2, 10)))
`);
// → 1024
```

## Compilarea {#compilation}

Ce am construit noi e un interpretor. În timpul evaluării, el lucrează direct pe reprezentarea programului produsă de parser.

*Compilarea* e procesul prin care se adaugă încă un pas între parsarea și rularea unui program, pas care transformă programul în ceva ce poate fi evaluat mai eficient, făcând cât mai multă muncă dinainte. De exemplu, în limbajele bine proiectate e evident, la fiecare folosire a unei variabile, la ce variabilă se face referire, fără să rulezi efectiv programul. Asta poate fi folosit ca să nu mai cauți variabila după nume de fiecare dată când e accesată, ci s-o iei direct dintr-o locație de memorie stabilită dinainte.

În mod tradițional, compilarea înseamnă convertirea programului în cod mașină, formatul brut pe care îl poate executa procesorul unui calculator. Dar orice proces care convertește un program într-o altă reprezentare poate fi considerat compilare.

Am putea scrie o altă strategie de evaluare pentru Egg, una care întâi convertește programul într-un program JavaScript, folosește `Function` ca să cheme compilatorul JavaScript pe el și rulează rezultatul. Făcută cum trebuie, asta ar face ca Egg să ruleze foarte repede, rămânând totuși destul de simplu de implementat.

Dacă te interesează subiectul și ești dispus să-i dedici ceva timp, te încurajez să încerci să implementezi un astfel de compilator, ca exercițiu.

## Trișatul {#cheating}

Când am definit `if` și `while`, probabil ai observat că erau niște învelișuri mai mult sau mai puțin banale peste `if` și `while` din JavaScript. La fel, valorile din Egg sunt doar valori JavaScript obișnuite. Să treci prăpastia până la un sistem mai primitiv, cum e codul mașină pe care îl înțelege procesorul, cere mai mult efort, dar felul în care funcționează seamănă cu ce facem aici.

Deși limbajul de jucărie din capitolul acesta nu face nimic ce n-ar putea fi făcut mai bine în JavaScript, *există* situații în care scrierea unor limbaje mici ajută la treburi reale.

Un astfel de limbaj nu trebuie să semene cu un limbaj de programare obișnuit. Dacă JavaScript n-ar veni cu expresii regulate, de exemplu, ai putea să-ți scrii propriul parser și propriul evaluator pentru expresii regulate.

Sau imaginează-ți că construiești un program care face posibilă crearea rapidă de parsere, pornind de la o descriere logică a limbajului pe care trebuie să-l parseze. Ai putea defini o notație anume pentru asta și un compilator care o compilează într-un program parser.

```text
expr = number | string | name | application

number = digit+

name = letter+

string = '"' (! '"')* '"'

application = expr '(' (expr (',' expr)*)? ')'
```

Asta se numește de obicei *limbaj specific unui domeniu* (domain-specific language), un limbaj croit ca să exprime un domeniu restrâns de cunoaștere. Un astfel de limbaj poate fi mai expresiv decât un limbaj de uz general, pentru că e gândit să descrie exact lucrurile care trebuie descrise în domeniul lui și nimic altceva.

## Exerciții {#exercises}

### Array-uri {#arrays}

Adaugă în Egg suport pentru array-uri, adăugând următoarele trei funcții în scope-ul de sus: `array(...values)`, ca să construiești un array care conține valorile argumentelor, `length(array)`, ca să afli lungimea unui array, și `element(array, n)`, ca să iei al *n*-lea element dintr-un array.

> [!TIP] Indicii
>
> Cel mai ușor e să reprezinți array-urile din Egg cu array-uri JavaScript.
>
> Valorile adăugate în scope-ul de sus trebuie să fie funcții. Folosind un parametru rest (cu notația cu trei puncte), definiția lui `array` poate fi *foarte* simplă.

### Closure {#closure}

Felul în care am definit `fun` permite funcțiilor din Egg să facă referire la scope-ul din jur, lăsând corpul funcției să folosească valori locale care erau vizibile când a fost definită funcția, exact cum fac funcțiile JavaScript.

Programul următor ilustrează asta: funcția `f` returnează o funcție care adună argumentul ei la argumentul lui `f`, ceea ce înseamnă că are nevoie de acces la scope-ul local din `f` ca să poată folosi variabila `a`.

```javascript
run(`
do(define(f, fun(a, fun(b, +(a, b)))),
   print(f(4)(5)))
`);
// → 9
```

Întoarce-te la definiția formei `fun` și explică ce mecanism face ca asta să meargă.

> [!TIP] Indicii
>
> Din nou, ne folosim de un mecanism din JavaScript ca să obținem funcționalitatea echivalentă în Egg. Formele speciale primesc scope-ul local în care sunt evaluate, ca să-și poată evalua subformele în acel scope. Funcția returnată de `fun` are acces la argumentul `scope` dat funcției care o cuprinde și îl folosește ca să creeze scope-ul local al funcției atunci când e apelată.
>
> Asta înseamnă că prototipul scope-ului local va fi scope-ul în care a fost creată funcția, ceea ce face posibil accesul din funcție la variabilele din acel scope. Asta e tot ce trebuie ca să implementezi closure (deși, ca să-l compilezi într-un mod cu adevărat eficient, ar trebui să mai muncești puțin).

### Comentarii {#comments}

Ar fi frumos dacă am putea scrie comentarii în Egg. De exemplu, de fiecare dată când găsim un diez (`#`), am putea trata restul liniei ca pe un comentariu și să-l ignorăm, asemănător cu `//` din JavaScript.

Nu trebuie să facem schimbări mari în parser ca să suportăm asta. Putem pur și simplu să schimbăm `skipSpace` ca să sară peste comentarii ca și cum ar fi spații albe, astfel încât toate locurile în care e apelată `skipSpace` să sară acum și peste comentarii. Fă această schimbare.

> [!TIP] Indicii
>
> Ai grijă ca soluția ta să se descurce cu mai multe comentarii la rând, eventual cu spații albe între ele sau după ele.
>
> O expresie regulată e probabil cel mai ușor mod de a rezolva asta. Scrie ceva care se potrivește cu „spațiu alb sau un comentariu, de zero sau mai multe ori”. Folosește metoda `exec` sau `match` și uită-te la lungimea primului element din array-ul returnat (potrivirea întreagă) ca să afli câte caractere să tai.

### Repararea scope-ului {#fixing-scope}

Momentan, singurul mod de a da o valoare unei variabile e `define`. Construcția aceasta servește atât la definirea de variabile noi, cât și la a da celor existente o valoare nouă.

Ambiguitatea asta creează o problemă. Când încerci să dai o valoare nouă unei variabile nelocale, ajungi de fapt să definești una locală cu același nume. Unele limbaje funcționează așa intenționat, dar mie mi s-a părut mereu un mod stângaci de a trata scope-ul.

Adaugă o formă specială `set`, asemănătoare cu `define`, care dă unei variabile o valoare nouă, actualizând variabila dintr-un scope exterior dacă ea nu există deja în scope-ul interior. Dacă variabila nu e definită deloc, aruncă un `ReferenceError` (un alt tip de eroare standard).

Tehnica de a reprezenta scope-urile ca obiecte simple, care ne-a făcut viața ușoară până acum, o să-ți stea puțin în cale în acest punct. Poate vrei să folosești funcția `Object.getPrototypeOf`, care returnează prototipul unui obiect. Ține minte și că poți folosi `Object.hasOwn` ca să afli dacă un obiect dat are o anumită proprietate.

> [!TIP] Indicii
>
> Va trebui să parcurgi scope-urile pe rând, câte unul, folosind `Object.getPrototypeOf` ca să treci la următorul scope exterior. Pentru fiecare scope, folosește `Object.hasOwn` ca să afli dacă variabila, indicată de proprietatea `name` a primului argument al lui `set`, există în acel scope. Dacă există, dă-i ca valoare rezultatul evaluării celui de-al doilea argument al lui `set` și apoi returnează acea valoare.
>
> Dacă s-a ajuns la scope-ul cel mai din exterior (`Object.getPrototypeOf` returnează `null`) și n-am găsit încă variabila, ea nu există și ar trebui aruncată o eroare.

[Rulează exemplele online](https://eloquentjavascript.net/12_language.html)
