# Programare asincronă {#asynchronous-programming}

> Cine poate aștepta liniștit până se așază noroiul?\
> Cine poate rămâne nemișcat până în clipa faptei?
>
> Laozi, *Tao Te Ching*

![Ilustrație cu două ciori pe o creangă de copac](pictures/chapter_picture_11.jpg)

Partea centrală a unui calculator, partea care execută pașii individuali din care sunt făcute programele noastre, se numește *procesor*. Programele pe care le-am văzut până acum țin procesorul ocupat până își termină treaba. Viteza cu care poate fi executat ceva precum o buclă care lucrează cu numere depinde aproape în întregime de viteza procesorului și a memoriei calculatorului.

Dar multe programe interacționează cu lucruri din afara procesorului. De exemplu, pot comunica printr-o rețea de calculatoare sau pot cere date de pe hard disk, ceea ce e mult mai lent decât să le iei din memorie.

Când se întâmplă așa ceva, ar fi păcat să lași procesorul să stea degeaba. S-ar putea să existe altă treabă pe care s-o facă între timp. În parte, de asta se ocupă sistemul de operare, care mută procesorul de la un program la altul dintre mai multe programe care rulează. Dar asta nu ajută când vrem ca un *singur* program să poată avansa în timp ce așteaptă o cerere prin rețea.

## Asincronicitate {#asynchronicity}

Într-un model de programare *sincron*, lucrurile se întâmplă pe rând. Când apelezi o funcție care face o acțiune de lungă durată, ea se întoarce abia când acțiunea s-a terminat și poate returna rezultatul. Asta îți oprește programul cât durează acțiunea.

Un model *asincron* permite ca mai multe lucruri să se întâmple în același timp. Când pornești o acțiune, programul tău continuă să ruleze. Când acțiunea se termină, programul e anunțat și primește acces la rezultat (de exemplu, datele citite de pe disc).

Putem compara programarea sincronă cu cea asincronă folosind un mic exemplu: un program care face două cereri prin rețea și apoi combină rezultatele.

Într-un mediu sincron, unde funcția de cerere se întoarce doar după ce și-a făcut treaba, cel mai simplu fel de a face asta e să faci cererile una după alta. Dezavantajul e că a doua cerere va porni abia când s-a terminat prima. Timpul total va fi cel puțin suma celor doi timpi de răspuns.

Soluția la această problemă, într-un sistem sincron, e să pornești fire de control suplimentare. Un *thread* (fir de execuție) e alt program care rulează, a cărui execuție poate fi întrețesută de sistemul de operare cu a altor programe. Pentru că majoritatea calculatoarelor moderne au mai multe procesoare, mai multe threaduri pot chiar rula în același timp, pe procesoare diferite. Un al doilea thread ar putea porni a doua cerere, apoi ambele threaduri își așteaptă rezultatele, după care se sincronizează din nou ca să-și combine rezultatele.

În diagrama următoare, liniile groase reprezintă timpul în care programul rulează normal, iar liniile subțiri reprezintă timpul petrecut așteptând rețeaua. În modelul sincron, timpul luat de rețea face *parte* din cronologia unui fir de control. În modelul asincron, pornirea unei acțiuni de rețea îi permite programului să ruleze mai departe în timp ce comunicarea prin rețea are loc în paralel, iar programul e anunțat când ea se termină.

![Diagramă care arată fluxul de control în programele sincrone și asincrone. Prima parte arată un program sincron, unde fazele active și cele de așteptare ale programului se petrec toate pe o singură linie, una după alta. A doua parte arată un program sincron cu mai multe threaduri, cu două linii paralele, pe care părțile de așteptare se petrec una lângă alta, așa că programul se termină mai repede. Ultima parte arată un program asincron, unde mai multe acțiuni asincrone se desprind din programul principal, care la un moment dat se oprește și apoi își reia lucrul de fiecare dată când se termină primul lucru pe care îl aștepta.](pictures/control-io.svg)

Alt fel de a descrie diferența e că așteptarea terminării acțiunilor e *implicită* în modelul sincron, în timp ce în cel asincron e *explicită* (sub controlul nostru).

Asincronicitatea are două tăișuri. Face mai ușor de exprimat programele care nu se potrivesc modelului de control în linie dreaptă, dar poate face și mai stângace exprimarea programelor care chiar urmează o linie dreaptă. Vom vedea mai târziu în capitol câteva feluri de a reduce această stângăcie.

Ambele platforme importante de programare JavaScript (browserele și Node.js) fac asincrone operațiile care ar putea dura ceva timp, în loc să se bazeze pe threaduri. Pentru că programarea cu threaduri e cunoscută ca fiind grea (e mult mai greu să înțelegi ce face un program când face mai multe lucruri deodată), asta e considerată în general un lucru bun.

## Callbackuri {#callbacks}

O abordare a programării asincrone e ca funcțiile care trebuie să aștepte ceva să primească un argument în plus, o *funcție callback*. Funcția asincronă pornește un proces, aranjează lucrurile astfel încât funcția callback să fie apelată când procesul se termină și apoi se întoarce.

De exemplu, funcția `setTimeout`, disponibilă atât în Node.js, cât și în browsere, așteaptă un număr dat de milisecunde și apoi apelează o funcție.

```javascript
setTimeout(() => console.log("Tick"), 500);
```

Așteptarea nu e în general o muncă importantă, dar poate fi foarte utilă când trebuie să aranjezi ca ceva să se întâmple la un anumit moment sau să verifici dacă o acțiune durează mai mult decât era de așteptat.

Alt exemplu de operație asincronă des întâlnită e citirea unui fișier din memoria de stocare a unui dispozitiv. Imaginează-ți că ai o funcție `readTextFile`, care citește conținutul unui fișier ca string și îl transmite unei funcții callback.

```javascript
readTextFile("shopping_list.txt", content => {
  console.log(`Shopping List:\n${content}`);
});
// → Shopping List:
// → Peanut butter
// → Bananas
```

Funcția `readTextFile` nu face parte din JavaScript-ul standard. Vom vedea în capitolele următoare cum se citesc fișiere în browser și în Node.js.

Ca să faci mai multe acțiuni asincrone una după alta folosind callbackuri, trebuie să tot transmiți funcții noi care să se ocupe de continuarea calculului după acțiuni. O funcție asincronă care compară două fișiere și produce un boolean care arată dacă au același conținut ar putea arăta așa:

```javascript
function compareFiles(fileA, fileB, callback) {
  readTextFile(fileA, contentA => {
    readTextFile(fileB, contentB => {
      callback(contentA == contentB);
    });
  });
}
```

Stilul ăsta de programare e funcțional, dar nivelul de indentare crește cu fiecare acțiune asincronă, pentru că ajungi în altă funcție. Lucrurile mai complicate, cum ar fi să pui acțiuni asincrone într-o buclă, pot deveni stângace.

Într-un fel, asincronicitatea e *contagioasă*. Orice funcție care apelează o funcție ce lucrează asincron trebuie să fie ea însăși asincronă și să folosească un callback sau un mecanism asemănător ca să-și livreze rezultatul. Apelarea unui callback e ceva mai complicată și mai predispusă la erori decât simpla returnare a unei valori, așa că nu e grozav să trebuiască să structurezi mari părți din program în felul ăsta.

## Promise-uri {#promises}

Un fel puțin diferit de a construi un program asincron e ca funcțiile asincrone să returneze un obiect care reprezintă rezultatul lor (viitor), în loc să tot transmită funcții callback. Așa, astfel de funcții chiar returnează ceva cu sens, iar forma programului seamănă mai mult cu cea a programelor sincrone.

La asta servește clasa standard `Promise`. Un *promise* (o promisiune) e o chitanță care reprezintă o valoare care s-ar putea să nu fie încă disponibilă. Oferă o metodă `then`, care îți permite să înregistrezi o funcție care trebuie apelată când se termină acțiunea pe care o așteaptă. Când promise-ul e *rezolvat*, adică valoarea lui devine disponibilă, astfel de funcții (pot fi mai multe) sunt apelate cu valoarea rezultată. Poți apela `then` și pe un promise care s-a rezolvat deja. Funcția ta va fi apelată oricum.

Cel mai simplu fel de a crea un promise e să apelezi `Promise.resolve`. Această funcție se asigură că valoarea pe care i-o dai e învelită într-un promise. Dacă e deja un promise, e pur și simplu returnată. Altfel, primești un promise nou, care se rezolvă imediat, cu valoarea ta ca rezultat.

```javascript
let fifteen = Promise.resolve(15);
fifteen.then(value => console.log(`Got ${value}`));
// → Got 15
```

Ca să creezi un promise care nu se rezolvă imediat, poți folosi `Promise` ca constructor. Are o interfață cam ciudată: constructorul așteaptă ca argument o funcție, pe care o apelează imediat, dându-i o funcție pe care o poate folosi ca să rezolve promise-ul.

De exemplu, iată cum ai putea crea o interfață bazată pe promise-uri pentru funcția `readTextFile`:

```javascript
function textFile(filename) {
  return new Promise(resolve => {
    readTextFile(filename, text => resolve(text));
  });
}

textFile("plans.txt").then(console.log);
```

Observă că, spre deosebire de funcțiile în stil callback, această funcție asincronă returnează o valoare cu sens: promisiunea că îți va da conținutul fișierului la un moment dat în viitor.

Un lucru util la metoda `then` e că ea însăși returnează alt promise. Acesta se rezolvă cu valoarea returnată de funcția callback sau, dacă valoarea returnată e un promise, cu valoarea cu care se rezolvă acel promise. Astfel, poți „înlănțui” mai multe apeluri `then` ca să pregătești o secvență de acțiuni asincrone.

Funcția următoare, care citește un fișier plin de nume de fișiere și returnează conținutul unui fișier ales la întâmplare din acea listă, arată acest gen de șir asincron de promise-uri:

```javascript
function randomFile(listFile) {
  return textFile(listFile)
    .then(content => content.trim().split("\n"))
    .then(ls => ls[Math.floor(Math.random() * ls.length)])
    .then(filename => textFile(filename));
}
```

Funcția returnează rezultatul acestui lanț de apeluri `then`. Promise-ul inițial aduce lista de fișiere ca string. Primul apel `then` transformă acel string într-un array de linii și produce un promise nou. Al doilea apel `then` alege din el o linie la întâmplare și produce un al treilea promise, care dă un singur nume de fișier. Ultimul apel `then` citește acest fișier, așa că rezultatul funcției în întregime e un promise care returnează conținutul unui fișier ales la întâmplare.

În acest cod, funcțiile folosite în primele două apeluri `then` returnează o valoare obișnuită, care va fi trecută imediat în promise-ul returnat de `then` când funcția se întoarce. Ultimul apel `then` returnează un promise (`textFile(filename)`), ceea ce îl face un pas cu adevărat asincron.

Ar fi fost posibil să faci toți acești pași într-un singur callback `then`, pentru că doar ultimul pas e cu adevărat asincron. Dar genul de învelișuri `then` care fac doar o transformare sincronă a datelor e des util, de exemplu când vrei să returnezi un promise care produce o versiune prelucrată a unui rezultat asincron.

```javascript
function jsonFile(filename) {
  return textFile(filename).then(JSON.parse);
}

jsonFile("package.json").then(console.log);
```

În general, e util să te gândești la un promise ca la un mecanism care îi permite codului să ignore întrebarea când va sosi o valoare. O valoare normală trebuie să existe efectiv înainte să ne putem referi la ea. O valoare promisă e o valoare care *s-ar putea* să fie deja acolo sau ar putea apărea la un moment dat în viitor. Calculele definite cu ajutorul promise-urilor, legate între ele prin apeluri `then`, sunt executate asincron, pe măsură ce datele lor de intrare devin disponibile.

## Eșec {#failure}

Calculele JavaScript obișnuite pot eșua aruncând o excepție. Calculele asincrone au adesea nevoie de ceva asemănător. O cerere prin rețea poate eșua, un fișier poate să nu existe sau un cod care face parte din calculul asincron poate arunca o excepție.

Una dintre cele mai presante probleme ale stilului callback de programare asincronă e că face extrem de greu să te asiguri că eșecurile sunt raportate corect callbackurilor.

O convenție des folosită e ca primul argument al callbackului să arate că acțiunea a eșuat, iar al doilea să transmită valoarea produsă de acțiune când a reușit.

```javascript
someAsyncFunction((error, value) => {
  if (error) handleError(error);
  else processValue(value);
});
```

Astfel de funcții callback trebuie să verifice mereu dacă au primit o excepție și să se asigure că orice probleme provoacă ele, inclusiv excepțiile aruncate de funcțiile pe care le apelează, sunt prinse și date funcției potrivite.

Promise-urile fac asta mai ușor. Ele pot fi fie rezolvate (acțiunea s-a terminat cu succes), fie respinse (a eșuat). Handlerele de rezolvare (cele înregistrate cu `then`) sunt apelate doar când acțiunea reușește, iar respingerile sunt propagate către promise-ul nou returnat de `then`. Când un handler aruncă o excepție, asta face automat ca promise-ul produs de apelul lui `then` să fie respins. Dacă oricare element dintr-un lanț de acțiuni asincrone eșuează, rezultatul întregului lanț e marcat ca respins și niciun handler de succes nu mai e apelat după punctul în care a eșuat.

La fel cum rezolvarea unui promise dă o valoare, și respingerea lui dă o valoare, numită de obicei *motivul* respingerii. Când respingerea e provocată de o excepție dintr-o funcție handler, valoarea excepției e folosită ca motiv. La fel, când un handler returnează un promise care e respins, acea respingere trece în promise-ul următor. Există o funcție `Promise.reject`, care creează un promise nou, respins imediat.

Ca să trateze explicit astfel de respingeri, promise-urile au o metodă `catch`, care înregistrează un handler ce va fi apelat când promise-ul e respins, asemănător cu felul în care handlerele `then` tratează rezolvarea normală. Seamănă mult cu `then` și prin faptul că returnează un promise nou, care se rezolvă cu valoarea promise-ului original când acesta se rezolvă normal și cu rezultatul handlerului `catch` altfel. Dacă un handler `catch` aruncă o eroare, și promise-ul nou e respins.

Ca prescurtare, `then` acceptă și un handler de respingere ca al doilea argument, așa că poți instala ambele tipuri de handlere într-un singur apel de metodă: `.then(acceptHandler, rejectHandler)`.

O funcție dată constructorului `Promise` primește, pe lângă funcția de rezolvare, un al doilea argument, pe care îl poate folosi ca să respingă promise-ul nou.

Când funcția noastră `readTextFile` dă de o problemă, îi transmite eroarea funcției ei callback ca al doilea argument. Învelișul nostru `textFile` ar trebui de fapt să verifice acel argument, ca un eșec să facă promise-ul returnat de el să fie respins.

```javascript
function textFile(filename) {
  return new Promise((resolve, reject) => {
    readTextFile(filename, (text, error) => {
      if (error) reject(error);
      else resolve(text);
    });
  });
}
```

Lanțurile de valori promise create prin apeluri `then` și `catch` formează astfel un fel de conductă prin care se mișcă valori asincrone sau eșecuri. Pentru că astfel de lanțuri sunt create prin înregistrarea de handlere, fiecare verigă are asociat un handler de succes sau un handler de respingere (sau amândouă). Handlerele care nu se potrivesc cu tipul rezultatului (succes sau eșec) sunt ignorate. Handlerele care se potrivesc sunt apelate, iar rezultatul lor determină ce fel de valoare vine mai departe: succes când returnează o valoare care nu e promise, respingere când aruncă o excepție și rezultatul promise-ului când returnează un promise.

```javascript
new Promise((_, reject) => reject(new Error("Fail")))
  .then(value => console.log("Handler 1:", value))
  .catch(reason => {
    console.log("Caught failure " + reason);
    return "nothing";
  })
  .then(value => console.log("Handler 2:", value));
// → Caught failure Error: Fail
// → Handler 2: nothing
```

Prima funcție handler `then` nu e apelată, pentru că în acel punct al conductei promise-ul conține o respingere. Handlerul `catch` tratează acea respingere și returnează o valoare, care e dată celei de-a doua funcții handler `then`.

La fel cum o excepție neprinsă e tratată de mediu, mediile JavaScript pot detecta când o respingere de promise nu e tratată și o vor raporta ca eroare.

## Carla {#carla}

E o zi însorită în Berlin. Pista vechiului aeroport, scos din uz, e plină de bicicliști și de oameni pe role. În iarba de lângă un container de gunoi, un stol de ciori se foiește gălăgios, încercând să convingă un grup de turiști să se despartă de sandvișurile lor.

Una dintre ciori iese în evidență: o femelă mare și zbârlită, cu câteva pene albe în aripa dreaptă. Momește oamenii cu o pricepere și o încredere care arată că face asta de mult timp. Când un domn în vârstă e distras de giumbușlucurile altei ciori, ea se repede degajat, îi smulge din mână chifla pe jumătate mâncată și pleacă planând.

Spre deosebire de restul grupului, care pare bucuros să-și petreacă ziua pierzând vremea pe aici, cioara cea mare pare să aibă un scop. Cu prada în cioc, zboară direct spre acoperișul clădirii hangarului și dispare într-un orificiu de ventilație.

Înăuntrul clădirii se aude un ciocănit ciudat, încet, dar insistent. Vine dintr-un spațiu îngust de sub acoperișul unei case a scării neterminate. Cioara stă acolo, înconjurată de gustările furate, de vreo jumătate de duzină de smartphone-uri (dintre care câteva sunt pornite) și de un ghem de cabluri. Ciocănește repede cu ciocul ecranul unuia dintre telefoane. Pe el apar cuvinte. Dacă n-ai ști cum stau lucrurile, ai crede că tastează.

Pentru semenii ei, cioara asta se numește „cāāw-krö”. Dar, cum sunetele astea nu prea se potrivesc corzilor vocale omenești, îi vom spune Carla.

Carla e o cioară cam neobișnuită. În tinerețe era fascinată de limbajul oamenilor și trăgea cu urechea la ei până a ajuns să înțeleagă bine ce spun. Mai târziu, interesul ei s-a mutat spre tehnologia oamenilor și a început să fure telefoane ca să le studieze. Proiectul ei actual e să învețe să programeze. Textul pe care îl tastează în laboratorul ei ascuns e, de fapt, o bucată de cod JavaScript asincron.

## Spargerea {#breaking-in}

Carla iubește internetul. Din păcate, telefonul la care lucrează e pe cale să rămână fără date mobile preplătite. Clădirea are o rețea wireless, dar pentru acces e nevoie de un cod.

Din fericire, routerele wireless din clădire au 20 de ani și sunt prost securizate. Documentându-se, Carla descoperă că mecanismul de autentificare în rețea are o hibă pe care o poate folosi. Când intră în rețea, un dispozitiv trebuie să trimită codul de acces corect, din șase cifre. Punctul de acces răspunde cu un mesaj de succes sau de eșec, după cum s-a dat codul corect sau nu. Totuși, când trimiți un cod parțial (să zicem, doar trei cifre), răspunsul diferă după cum acele cifre sunt sau nu începutul corect al codului. Dacă trimiți cifre greșite, primești imediat un mesaj de eșec. Când le trimiți pe cele corecte, punctul de acces așteaptă mai multe cifre.

Asta face posibilă grăbirea considerabilă a ghicirii numărului. Carla poate găsi prima cifră încercând pe rând fiecare cifră, până o găsește pe cea care nu returnează imediat eșec. Având o cifră, o poate găsi pe a doua în același fel și tot așa, până știe tot codul de acces.

Să presupunem că Carla are o funcție `joinWifi`. Primind numele rețelei și codul de acces (ca string), funcția încearcă să intre în rețea și returnează un promise care se rezolvă dacă reușește și e respins dacă autentificarea a eșuat. Primul lucru de care are nevoie e un fel de a înveli un promise astfel încât să fie respins automat după ce durează prea mult, ca programul să poată trece repede mai departe dacă punctul de acces nu răspunde.

```javascript
function withTimeout(promise, time) {
  return new Promise((resolve, reject) => {
    promise.then(resolve, reject);
    setTimeout(() => reject("Timed out"), time);
  });
}
```

Asta se folosește de faptul că un promise poate fi rezolvat sau respins o singură dată. Dacă promise-ul dat ca argument se rezolvă sau e respins primul, acel rezultat va fi rezultatul promise-ului returnat de `withTimeout`. Dacă, în schimb, `setTimeout` se declanșează primul și respinge promise-ul, orice alte apeluri de rezolvare sau respingere sunt ignorate.

Ca să găsească tot codul de acces, programul trebuie să caute în mod repetat următoarea cifră, încercând fiecare cifră. Dacă autentificarea reușește, știm că am găsit ce căutam. Dacă eșuează imediat, știm că acea cifră era greșită și trebuie s-o încercăm pe următoarea. Dacă cererea depășește timpul, am găsit încă o cifră corectă și trebuie să continuăm adăugând altă cifră.

Pentru că nu poți aștepta un promise în interiorul unei bucle `for`, Carla folosește o funcție recursivă ca să conducă acest proces. La fiecare apel, funcția primește codul așa cum îl știm până acum, precum și următoarea cifră de încercat. După ce se întâmplă, poate returna un cod terminat sau se poate apela pe ea însăși, fie ca să înceapă să spargă următoarea poziție din cod, fie ca să încerce din nou cu altă cifră.

```javascript
function crackPasscode(networkID) {
  function nextDigit(code, digit) {
    let newCode = code + digit;
    return withTimeout(joinWifi(networkID, newCode), 50)
      .then(() => newCode)
      .catch(failure => {
        if (failure == "Timed out") {
          return nextDigit(newCode, 0);
        } else if (digit < 9) {
          return nextDigit(code, digit + 1);
        } else {
          throw failure;
        }
      });
  }
  return nextDigit("", 0);
}
```

Punctul de acces tinde să răspundă la cererile de autentificare greșite în aproximativ 20 de milisecunde, așa că, pentru siguranță, funcția așteaptă 50 de milisecunde înainte să considere că o cerere a depășit timpul.

```javascript
crackPasscode("HANGAR 2").then(console.log);
// → 555555
```

Carla își înclină capul și oftează. Ar fi fost mai satisfăcător dacă codul ar fi fost un pic mai greu de ghicit.

## Funcții async {#async-functions}

Chiar și cu promise-uri, genul ăsta de cod asincron e enervant de scris. Promise-urile trebuie adesea legate între ele în feluri lungi, care par arbitrare. Ca să creeze o buclă asincronă, Carla a fost obligată să introducă o funcție recursivă.

Ce face de fapt funcția de spargere e complet liniar. Așteaptă mereu ca acțiunea anterioară să se termine înainte s-o pornească pe următoarea. Într-un model de programare sincron, ar fi mai simplu de exprimat.

Vestea bună e că JavaScript îți permite să scrii cod pseudosincron ca să descrii un calcul asincron. O funcție `async` returnează implicit un promise și poate, în corpul ei, să aștepte cu `await` alte promise-uri într-un fel care *arată* sincron.

Putem rescrie `crackPasscode` așa:

```javascript
async function crackPasscode(networkID) {
  for (let code = "";;) {
    for (let digit = 0;; digit++) {
      let newCode = code + digit;
      try {
        await withTimeout(joinWifi(networkID, newCode), 50);
        return newCode;
      } catch (failure) {
        if (failure == "Timed out") {
          code = newCode;
          break;
        } else if (digit == 9) {
          throw failure;
        }
      }
    }
  }
}
```

Această versiune arată mai clar structura de buclă dublă a funcției (bucla interioară încearcă cifrele de la 0 la 9, iar bucla exterioară adaugă cifre la codul de acces).

O funcție `async` e marcată de cuvântul `async` înaintea cuvântului cheie `function`. Și metodele pot fi făcute `async` scriind `async` înaintea numelui lor. Când o astfel de funcție sau metodă e apelată, returnează un promise. De îndată ce funcția returnează ceva, acel promise e rezolvat. Dacă în corp se aruncă o excepție, promise-ul e respins.

În interiorul unei funcții `async`, cuvântul `await` poate fi pus în fața unei expresii ca să aștepte rezolvarea unui promise și abia apoi să continue execuția funcției. Dacă promise-ul e respins, se aruncă o excepție în punctul unde e `await`.

O astfel de funcție nu mai rulează de la început până la sfârșit dintr-o bucată, ca o funcție JavaScript obișnuită. În schimb, poate fi *înghețată* în orice punct în care are un `await` și poate fi reluată mai târziu.

Pentru majoritatea codului asincron, această notație e mai comodă decât folosirea directă a promise-urilor. Tot trebuie să înțelegi promise-urile, pentru că în multe cazuri vei lucra în continuare direct cu ele. Dar când le legi între ele, funcțiile `async` sunt în general mai plăcute de scris decât lanțurile de apeluri `then`.

## Generatoare {#generators}

Această capacitate a funcțiilor de a fi puse pe pauză și apoi reluate nu e exclusivă funcțiilor `async`. JavaScript are și o funcționalitate numită funcții *generator*. Acestea sunt asemănătoare, dar fără promise-uri.

Când definești o funcție cu `function*` (punând un asterisc după cuvântul `function`), ea devine un generator. Când apelezi un generator, el returnează un iterator, pe care l-am văzut deja în [Capitolul 6](the-secret-life-of-objects.md).

```javascript
function* powers(n) {
  for (let current = n;; current *= n) {
    yield current;
  }
}

for (let power of powers(3)) {
  if (power > 50) break;
  console.log(power);
}
// → 3
// → 9
// → 27
```

La început, când apelezi `powers`, funcția e înghețată la începutul ei. De fiecare dată când apelezi `next` pe iterator, funcția rulează până dă de o expresie `yield`, care o pune pe pauză și face ca valoarea dată de `yield` să devină următoarea valoare produsă de iterator. Când funcția se întoarce (cea din exemplu nu se întoarce niciodată), iteratorul a terminat.

Scrierea iteratorilor e adesea mult mai ușoară când folosești funcții generator. Iteratorul pentru clasa `Group` (din exercițiul din [Capitolul 6](the-secret-life-of-objects.md#iterable-groups)) poate fi scris cu acest generator:

```javascript
Group.prototype[Symbol.iterator] = function*() {
  for (let i = 0; i < this.members.length; i++) {
    yield this.members[i];
  }
};
```

Nu mai e nevoie să creezi un obiect care să țină starea iterației. Generatoarele își salvează automat starea locală de fiecare dată când fac `yield`.

Astfel de expresii `yield` pot apărea doar direct în funcția generator însăși, nu și într-o funcție interioară pe care o definești în ea. Starea pe care o salvează un generator când face `yield` e doar mediul lui *local* și poziția în care a făcut `yield`.

O funcție `async` e un tip special de generator. Produce un promise când e apelată, care e rezolvat când ea se întoarce (termină) și respins când aruncă o excepție. De fiecare dată când face `yield` (adică `await`) pe un promise, rezultatul acelui promise (o valoare sau o excepție aruncată) e rezultatul expresiei `await`.

## Un proiect artistic al ciorilor {#a-corvid-art-project}

Într-o dimineață, Carla se trezește din cauza unui zgomot neobișnuit de pe pista de lângă hangarul ei. Sărind pe marginea acoperișului, vede că oamenii pregătesc ceva. Sunt o mulțime de cabluri electrice, o scenă și se construiește un fel de zid mare și negru.

Fiind o cioară curioasă, Carla se uită mai de aproape la zid. Pare să fie alcătuit din mai multe dispozitive mari, cu partea din față din sticlă, legate la cabluri. Pe spate, dispozitivele au scris „LedTec SIG-5030”.

O căutare rapidă pe internet scoate la iveală un manual de utilizare pentru aceste dispozitive. Par să fie panouri de trafic, cu o matrice programabilă de leduri de culoarea chihlimbarului. Oamenii vor probabil să afișeze pe ele un fel de informații în timpul evenimentului lor. Interesant e că ecranele pot fi programate printr-o rețea wireless. Să fie oare conectate la rețeaua locală a clădirii?

Fiecare dispozitiv dintr-o rețea primește o *adresă IP*, pe care alte dispozitive o pot folosi ca să-i trimită mesaje. Vorbim mai mult despre asta în [Capitolul 13](javascript-and-the-browser.md). Carla observă că toate telefoanele ei primesc adrese ca `10.0.0.20` sau `10.0.0.33`. Ar merita să încerce să trimită mesaje la toate adresele de felul ăsta și să vadă dacă vreuna dintre ele răspunde la interfața descrisă în manualul panourilor.

[Capitolul 18](http-and-forms.md) arată cum se fac cereri reale în rețele reale. În acest capitol, vom folosi pentru comunicarea prin rețea o funcție falsă, simplificată, numită `request`. Funcția primește două argumente (o adresă de rețea și un mesaj, care poate fi orice se poate trimite ca JSON) și returnează un promise care fie se rezolvă cu un răspuns de la mașina de la adresa dată, fie e respins dacă a apărut o problemă.

Conform manualului, poți schimba ce afișează un panou SIG-5030 trimițându-i un mesaj cu un conținut ca `{"command": "display", "data": [0, 0, 3, …]}`, unde `data` conține câte un număr pentru fiecare punct LED, care îi dă luminozitatea (0 înseamnă stins, 3 înseamnă luminozitate maximă). Fiecare panou are 50 de lumini lățime și 30 de lumini înălțime, așa că o comandă de actualizare trebuie să trimită 1.500 de numere.

Codul următor trimite un mesaj de actualizare a afișajului la toate adresele din rețeaua locală, ca să vadă ce prinde. Fiecare dintre numerele dintr-o adresă IP poate merge de la 0 la 255. În datele pe care le trimite, aprinde un număr de lumini egal cu ultimul număr din adresa de rețea.

```javascript
for (let addr = 1; addr < 256; addr++) {
  let data = [];
  for (let n = 0; n < 1500; n++) {
    data.push(n < addr ? 3 : 0);
  }
  let ip = `10.0.0.${addr}`;
  request(ip, {command: "display", data})
    .then(() => console.log(`Request to ${ip} accepted`))
    .catch(() => {});
}
```

Pentru că majoritatea acestor adrese nu vor exista sau nu vor accepta astfel de mesaje, apelul `catch` se asigură că erorile de rețea nu blochează programul. Toate cererile sunt trimise imediat, fără să se aștepte terminarea altor cereri, ca să nu se piardă timp când unele dintre mașini nu răspund.

După ce și-a lansat scanarea rețelei, Carla iese din nou afară să vadă rezultatul. Spre încântarea ei, toate ecranele arată acum o dungă de lumină în colțul din stânga sus. *Chiar* sunt în rețeaua locală și *chiar* acceptă comenzi. Își notează repede numerele afișate pe fiecare ecran. Sunt nouă ecrane, așezate câte trei pe înălțime și câte trei pe lățime. Au următoarele adrese de rețea:

```javascript
const screenAddresses = [
  "10.0.0.44", "10.0.0.45", "10.0.0.41",
  "10.0.0.31", "10.0.0.40", "10.0.0.42",
  "10.0.0.48", "10.0.0.47", "10.0.0.46"
];
```

Asta deschide calea spre tot felul de năzbâtii. Ar putea afișa pe zid, cu litere uriașe, „ciorile sunt șefe, oamenii sunt varză” („crows rule, humans drool”). Dar asta pare cam vulgar. În schimb, plănuiește să afișeze noaptea, pe toate ecranele, un video cu o cioară în zbor.

Carla găsește un clip video potrivit, în care o secundă și jumătate de filmare poate fi repetată ca să creeze un video în buclă cu bătaia din aripi a unei ciori. Ca să se potrivească pe cele nouă ecrane (fiecare putând afișa 50×30 de pixeli), Carla taie și redimensionează videourile ca să obțină o serie de imagini de 150×90, câte 10 pe secundă. Fiecare dintre ele e apoi tăiată în nouă dreptunghiuri și prelucrată astfel încât petele întunecate din video (unde e cioara) să arate o lumină puternică, iar petele luminoase (fără cioară) să rămână întunecate, ceea ce ar trebui să creeze efectul unei ciori de culoarea chihlimbarului zburând pe un fundal negru.

A pregătit variabila `clipImages` ca să țină un array de cadre, unde fiecare cadru e reprezentat de un array de nouă seturi de pixeli, câte unul pentru fiecare ecran, în formatul pe care îl așteaptă panourile.

Ca să afișeze un singur cadru din video, Carla trebuie să trimită o cerere la toate ecranele deodată. Dar trebuie și să aștepte rezultatul acestor cereri, atât ca să nu înceapă să trimită cadrul următor înainte ca cel curent să fi fost trimis cum trebuie, cât și ca să observe când cererile eșuează.

`Promise` are o metodă statică `all`, care poate fi folosită ca să transforme un array de promise-uri într-un singur promise, care se rezolvă cu un array de rezultate. Asta oferă un fel comod de a face ca niște acțiuni asincrone să aibă loc în paralel, de a aștepta să se termine toate și apoi de a face ceva cu rezultatele lor (sau măcar de a le aștepta, ca să fii sigur că nu eșuează).

```javascript
function displayFrame(frame) {
  return Promise.all(frame.map((data, i) => {
    return request(screenAddresses[i], {
      command: "display",
      data
    });
  }));
}
```

Codul aplică `map` pe imaginile din `frame` (care e un array de array-uri cu date de afișare) ca să creeze un array de promise-uri de cereri. Apoi returnează un promise care le combină pe toate.

Ca să se poată opri un video care rulează, procesul e învelit într-o clasă. Clasa are o metodă asincronă `play`, care returnează un promise ce se rezolvă abia când redarea e oprită din nou prin metoda `stop`.

```javascript
function wait(time) {
  return new Promise(accept => setTimeout(accept, time));
}

class VideoPlayer {
  constructor(frames, frameTime) {
    this.frames = frames;
    this.frameTime = frameTime;
    this.stopped = true;
  }

  async play() {
    this.stopped = false;
    for (let i = 0; !this.stopped; i++) {
      let nextFrame = wait(this.frameTime);
      await displayFrame(this.frames[i % this.frames.length]);
      await nextFrame;
    }
  }

  stop() {
    this.stopped = true;
  }
}
```

Funcția `wait` învelește `setTimeout` într-un promise care se rezolvă după numărul dat de milisecunde. Asta e util ca să controlezi viteza redării.

```javascript
let video = new VideoPlayer(clipImages, 100);
video.play().catch(e => {
  console.log("Playback failed: " + e);
});
setTimeout(() => video.stop(), 15000);
```

Toată săptămâna cât stă în picioare zidul de ecrane, în fiecare seară, când se întunecă, pe el apare misterios o pasăre uriașă, portocalie și strălucitoare.

## Bucla de evenimente {#the-event-loop}

Un program asincron începe prin a-și rula scriptul principal, care de multe ori pregătește callbackuri ce vor fi apelate mai târziu. Atât scriptul principal, cât și callbackurile rulează până la capăt dintr-o bucată, fără întrerupere. Dar între ele, programul poate sta degeaba, așteptând să se întâmple ceva.

Așadar, callbackurile nu sunt apelate direct de codul care le-a programat. Dacă apelez `setTimeout` dintr-o funcție, acea funcție se va fi întors deja când e apelată funcția callback. Iar când callbackul se întoarce, controlul nu revine la funcția care l-a programat.

Comportamentul asincron se petrece pe propria lui stivă de apeluri de funcții, goală. Acesta e unul dintre motivele pentru care, fără promise-uri, gestionarea excepțiilor în codul asincron e atât de grea. Pentru că fiecare callback pornește cu o stivă aproape goală, handlerele tale `catch` nu vor fi pe stivă când callbackurile aruncă o excepție.

```javascript
try {
  setTimeout(() => {
    throw new Error("Woosh");
  }, 20);
} catch (e) {
  // This will not run
  console.log("Caught", e);
}
```

Oricât de aproape unele de altele s-ar petrece evenimentele (cum ar fi timeouturile sau cererile care sosesc), un mediu JavaScript va rula un singur program o dată. Te poți gândi la asta ca și cum ar rula o buclă mare *în jurul* programului tău, numită *bucla de evenimente* (event loop). Când nu e nimic de făcut, bucla e pusă pe pauză. Dar pe măsură ce sosesc evenimente, ele sunt adăugate într-o coadă, iar codul lor e executat unul după altul. Pentru că nu rulează niciodată două lucruri în același timp, un cod lent poate întârzia tratarea altor evenimente.

Exemplul următor setează un timeout, dar apoi zăbovește până după momentul în care ar fi trebuit să se declanșeze timeoutul, așa că timeoutul întârzie.

```javascript
let start = Date.now();
setTimeout(() => {
  console.log("Timeout ran at", Date.now() - start);
}, 20);
while (Date.now() < start + 50) {}
console.log("Wasted time until", Date.now() - start);
// → Wasted time until 50
// → Timeout ran at 55
```

Promise-urile se rezolvă sau sunt respinse mereu ca un eveniment nou. Chiar dacă un promise e deja rezolvat, dacă îl aștepți, callbackul tău va rula după ce se termină scriptul curent, nu imediat.

```javascript
Promise.resolve("Done").then(console.log);
console.log("Me first!");
// → Me first!
// → Done
```

În capitolele următoare vom vedea diferite alte tipuri de evenimente care rulează în bucla de evenimente.

## Buguri asincrone {#asynchronous-bugs}

Când programul tău rulează sincron, dintr-o singură bucată, nu au loc alte schimbări de stare decât cele făcute chiar de program. La programele asincrone e altfel. Ele pot avea *goluri* în execuție, timp în care poate rula alt cod.

Hai să ne uităm la un exemplu. Iată o funcție care încearcă să raporteze mărimea fiecărui fișier dintr-un array de fișiere, având grijă să le citească pe toate în același timp, nu pe rând.

```javascript
async function fileSizes(files) {
  let list = "";
  await Promise.all(files.map(async fileName => {
    list += fileName + ": " +
      (await textFile(fileName)).length + "\n";
  }));
  return list;
}
```

Partea `async fileName =>` arată că și arrow functions pot fi făcute `async`, punând cuvântul `async` în fața lor.

La prima vedere, codul nu pare suspect... aplică arrow function-ul `async` pe array-ul de nume, creând un array de promise-uri, și apoi folosește `Promise.all` ca să le aștepte pe toate înainte să returneze lista pe care o construiesc.

Dar programul ăsta e complet stricat. Va returna mereu o singură linie de rezultat, cu fișierul care a durat cel mai mult să fie citit.

Îți dai seama de ce?

Problema stă în operatorul `+=`, care ia valoarea *curentă* a lui `list` în momentul în care instrucțiunea începe să se execute și apoi, când se termină `await`, setează variabila `list` la acea valoare plus stringul adăugat.

Dar între momentul în care instrucțiunea începe să se execute și momentul în care se termină, există un gol asincron. Expresia `map` rulează înainte să se fi adăugat ceva în listă, așa că fiecare dintre operatorii `+=` pornește de la un string gol și ajunge, când i se termină citirea din memoria de stocare, să seteze `list` la rezultatul adăugării liniei lui la stringul gol.

Asta ar fi putut fi evitat ușor returnând liniile din promise-urile create cu `map` și apelând `join` pe rezultatul lui `Promise.all`, în loc să construiești lista modificând o variabilă. Ca de obicei, calcularea unor valori noi e mai puțin predispusă la erori decât modificarea valorilor existente.

```javascript
async function fileSizes(files) {
  let lines = files.map(async fileName => {
    return fileName + ": " +
      (await textFile(fileName)).length;
  });
  return (await Promise.all(lines)).join("\n");
}
```

Greșelile de felul ăsta se fac ușor, mai ales când folosești `await`, și ar trebui să fii atent unde apar golurile în codul tău. Un avantaj al asincronicității *explicite* din JavaScript (fie prin callbackuri, fie prin promise-uri, fie prin `await`) e că aceste goluri se observă relativ ușor.

## Rezumat {#summary}

Programarea asincronă face posibilă exprimarea așteptării unor acțiuni de lungă durată fără să înghețe tot programul. Mediile JavaScript implementează de obicei acest stil de programare folosind callbackuri, funcții care sunt apelate când acțiunile se termină. O buclă de evenimente programează astfel de callbackuri ca să fie apelate când e momentul, unul după altul, ca execuțiile lor să nu se suprapună.

Programarea asincronă e mai ușoară datorită promise-urilor, obiecte care reprezintă acțiuni ce s-ar putea termina în viitor, și funcțiilor `async`, care îți permit să scrii un program asincron ca și cum ar fi sincron.

## Exerciții {#exercises}

### Ore liniștite {#quiet-times}

Lângă laboratorul Carlei e o cameră de supraveghere activată de un senzor de mișcare. E conectată la rețea și începe să trimită un stream video când e activă. Pentru că ar prefera să nu fie descoperită, Carla și-a pus la punct un sistem care observă acest gen de trafic în rețeaua wireless și aprinde o lumină în ascunzătoarea ei ori de câte ori e activitate afară, ca să știe când să stea liniștită.

De ceva vreme, își notează și momentele în care se declanșează camera și vrea să folosească aceste informații ca să vadă ce ore dintr-o săptămână obișnuită tind să fie liniștite și care tind să fie aglomerate. Jurnalul e păstrat în fișiere care conțin câte un număr de tip marcaj de timp (așa cum îl returnează `Date.now()`) pe linie.

```text
1695709940692
1695701068331
1695701189163
```

Fișierul `"camera_logs.txt"` conține o listă de fișiere jurnal. Scrie o funcție asincronă `activityTable(day)` care, pentru o zi dată a săptămânii, returnează un array de 24 de numere, câte unul pentru fiecare oră din zi, care conțin numărul de observații de trafic al camerei în rețea văzute în acea oră din zi. Zilele sunt identificate prin numere, după sistemul folosit de `Date.getDay`, unde duminica e 0 și sâmbăta e 6.

Funcția `activityGraph`, oferită de mediul de test (sandbox), rezumă un astfel de tabel într-un string.

Ca să citești fișierele, folosește funcția `textFile` definită mai devreme. Primind un nume de fișier, returnează un promise care se rezolvă cu conținutul fișierului. Ține minte că `new Date(timestamp)` creează un obiect `Date` pentru acel moment, care are metodele `getDay` și `getHours`, ce returnează ziua săptămânii și ora din zi.

Ambele tipuri de fișiere (lista de fișiere jurnal și fișierele jurnal înseși) au fiecare bucată de date pe linia ei, separate prin caractere de linie nouă (`"\n"`).

> [!TIP] Indicii
>
> Va trebui să transformi conținutul acestor fișiere într-un array. Cel mai simplu fel de a face asta e să folosești metoda `split` pe stringul produs de `textFile`. Observă că, pentru fișierele jurnal, asta îți va da tot un array de stringuri, pe care trebuie să le transformi în numere înainte să le dai lui `new Date`.
>
> Rezumarea tuturor momentelor într-un tabel pe ore se poate face creând un tabel (array) care conține câte un număr pentru fiecare oră din zi. Poți apoi să parcurgi toate marcajele de timp (fișierele jurnal și numerele din fiecare fișier jurnal) și, pentru fiecare, dacă s-a întâmplat în ziua potrivită, să iei ora în care a avut loc și să aduni unu la numărul corespunzător din tabel.
>
> Ai grijă să folosești `await` pe rezultatul funcțiilor asincrone înainte să faci ceva cu el, altfel te vei trezi cu un `Promise` acolo unde te așteptai la un string.

### Promise-uri adevărate {#real-promises}

Rescrie funcția din exercițiul anterior fără `async`/`await`, folosind doar metodele lui `Promise`.

În acest stil, folosirea lui `Promise.all` va fi mai comodă decât încercarea de a modela o buclă peste fișierele jurnal. În funcția `async`, e mai simplu să folosești pur și simplu `await` într-o buclă. Dacă citirea unui fișier durează ceva timp, care dintre aceste două abordări va rula cel mai repede?

Dacă unul dintre fișierele din lista de fișiere are o greșeală de scriere în nume și citirea lui eșuează, cum ajunge acel eșec în obiectul `Promise` pe care îl returnează funcția ta?

> [!TIP] Indicii
>
> Cea mai directă abordare pentru scrierea acestei funcții e să folosești un lanț de apeluri `then`. Primul promise e produs de citirea listei de fișiere jurnal. Primul callback poate împărți această listă și poate aplica `textFile` pe ea cu `map`, ca să obțină un array de promise-uri pe care să-l dea lui `Promise.all`. Poate returna obiectul returnat de `Promise.all`, ca orice returnează acesta să devină rezultatul valorii returnate de acest prim `then`.
>
> Acum avem un promise care returnează un array de fișiere jurnal. Putem apela din nou `then` pe el și putem pune acolo logica de numărare a marcajelor de timp. Ceva de genul:
>
> ```javascript
> function activityTable(day) {
>   return textFile("camera_logs.txt").then(files => {
>     return Promise.all(files.split("\n").map(textFile));
>   }).then(logs => {
>     // analyze...
>   });
> }
> ```
>
> Sau, pentru o programare a muncii și mai bună, ai putea pune analiza fiecărui fișier în interiorul lui `Promise.all`, ca acea muncă să poată începe pentru primul fișier care vine de pe disc, chiar înainte să vină celelalte fișiere.
>
> ```javascript
> function activityTable(day) {
>   let table = []; // init...
>   return textFile("camera_logs.txt").then(files => {
>     return Promise.all(files.split("\n").map(name => {
>       return textFile(name).then(log => {
>         // analyze...
>       });
>     }));
>   }).then(() => table);
> }
> ```
>
> Asta arată că felul în care îți structurezi promise-urile poate avea un efect real asupra felului în care e programată munca. O buclă simplă cu `await` în ea va face procesul complet liniar. Așteaptă ca fiecare fișier să se încarce înainte să meargă mai departe. `Promise.all` face posibil ca mai multe sarcini să fie lucrate, conceptual, în același timp, permițându-le să avanseze cât încă se încarcă fișierele. Asta poate fi mai rapid, dar face și ordinea în care se vor întâmpla lucrurile mai puțin previzibilă. În cazul ăsta, nu facem decât să incrementăm numere într-un tabel, ceea ce nu e greu de făcut în siguranță. Pentru alte tipuri de probleme, poate fi mult mai dificil.
>
> Când un fișier din listă nu există, promise-ul returnat de `textFile` va fi respins. Pentru că `Promise.all` e respins dacă oricare dintre promise-urile primite eșuează, valoarea returnată de callbackul dat primului `then` va fi și ea un promise respins. Asta face ca promise-ul returnat de `then` să eșueze, așa că callbackul dat celui de-al doilea `then` nici măcar nu e apelat, iar funcția returnează un promise respins.

### Construirea lui Promise.all {#building-promiseall}

Cum am văzut, primind un array de promise-uri, `Promise.all` returnează un promise care așteaptă ca toate promise-urile din array să se termine. Apoi reușește și dă un array cu valorile rezultate. Dacă un promise din array eșuează, eșuează și promise-ul returnat de `all`, transmițând mai departe motivul eșecului de la promise-ul care a eșuat.

Implementează tu ceva asemănător, ca funcție obișnuită numită `Promise_all`.

Ține minte că, după ce un promise a reușit sau a eșuat, nu mai poate reuși sau eșua din nou, iar alte apeluri ale funcțiilor care îl rezolvă sunt ignorate. Asta poate simplifica felul în care tratezi un eșec al promise-ului tău.

> [!TIP] Indicii
>
> Funcția dată constructorului `Promise` va trebui să apeleze `then` pe fiecare dintre promise-urile din array-ul primit. Când unul dintre ele reușește, trebuie să se întâmple două lucruri. Valoarea rezultată trebuie păstrată în poziția corectă dintr-un array de rezultate și trebuie să verificăm dacă acesta a fost ultimul promise în așteptare și, dacă da, să ne terminăm propriul promise.
>
> Al doilea lucru se poate face cu un contor inițializat cu lungimea array-ului de intrare, din care scădem 1 de fiecare dată când un promise reușește. Când ajunge la 0, am terminat. Ai grijă să ții cont de situația în care array-ul de intrare e gol (și deci niciun promise nu se va rezolva vreodată).
>
> Tratarea eșecului cere un pic de gândire, dar se dovedește extrem de simplă. Dă pur și simplu funcția `reject` a promise-ului care le învelește pe toate fiecăruia dintre promise-urile din array, ca handler `catch` sau ca al doilea argument al lui `then`, astfel încât un eșec în oricare dintre ele să declanșeze respingerea întregului promise înveliș.

[Rulează exemplele online](https://eloquentjavascript.net/11_async.html)
