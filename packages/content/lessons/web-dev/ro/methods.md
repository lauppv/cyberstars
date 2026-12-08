O telecomandă de televizor e un singur lucru în mâna ta și are butoane care **fac** lucruri: pornesc televizorul, dau sunetul mai tare, schimbă canalul. Telecomanda le ține pe amândouă: ce este și ce poate face. Și un obiect JavaScript poate ține lucruri pe care le poate face.

## O funcție ca proprietate

Știi obiecte cu valori: `{ nume: "Ana", varsta: 12 }`. Valoarea unei proprietăți poate fi și o funcție. O funcție care aparține unui obiect se numește **metodă**:

```js
const caine = {
  nume: "Rex",
  latra() {
    console.log("Ham!");
  },
};

caine.latra();
```

```text
Ham!
```

`latra() { ... }` e felul scurt de a scrie o metodă: numele ei, parantezele pentru parametri și codul ei între acolade. Nu uita virgula după acolada de închidere, ca după orice proprietate.

O apelezi cu obiectul, un punct și numele metodei, apoi parantezele: `caine.latra()`. Ai folosit tot timpul metode ca asta. `console.log()` e metoda `log` a obiectului `console`, iar `"hi".toUpperCase()` e o metodă a textelor.

## Metode cu parametri

O metodă primește parametri, ca orice funcție:

```js
const calculator = {
  dublu(numar) {
    return numar * 2;
  },
  saluta(nume) {
    console.log(`Salut, ${nume}!`);
  },
};

console.log(calculator.dublu(21));
calculator.saluta("Ioana");
```

```text
42
Salut, Ioana!
```

Un singur obiect ține acum câteva lucruri care merg împreună, fiecare cu un nume clar. În loc de funcții răzlețe prin tot scriptul, știi unde să cauți: tot ce ține de calculator e în `calculator`.

## Strică-l intenționat

Uită parantezele când o apelezi: `caine.latra;`. Nu se întâmplă nimic și nimic nu-ți spune de ce. Fără `()`, doar numești metoda, nu o apelezi. Apoi apelează chiar obiectul: `caine("Rex")`. Consola spune `TypeError: caine is not a function`: obiectul nu e o funcție, doar metoda lui este.

---

## Misiune: Tema pe pagină

**Ce vei vedea**: sub butoanele de temă, pagina spune:

```text
Theme: system
```

Dă click pe butonul Dark și spune `Theme: dark`. Dă click pe Light și spune `Theme: light`.

Pagina de setări ar trebui să spună ce temă e aleasă. Codul care o scrie va crește, așa că intră într-un obiect de la început.

- Pagina de setări primește propriul ei script, `settings.js`, care rulează după ce e citită pagina.
- Sub butoanele de temă, adaugă un paragraf cu id-ul `current-theme`.
- În `settings.js`, un obiect numit `settings` are o metodă care scrie `Theme: ` și numele unei teme, cu litere mici, în `#current-theme`.
- Când se deschide pagina, metoda scrie `system`.
- Un click pe un buton de temă o apelează cu tema butonului: `light`, `dark` sau `system`.
