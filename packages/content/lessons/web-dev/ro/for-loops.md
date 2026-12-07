„Scrie de 100 de ori «Nu vorbesc în timpul orei».” Unui calculator i-ar plăcea pedeapsa asta. Să facă același lucru iar și iar e ce face un calculator cel mai bine. O **buclă** e felul în care i-o ceri, fără să scrii același rând de 100 de ori.

## O buclă `for`

```js
for (let i = 1; i <= 3; i++) {
  console.log("Tura", i);
}
```

```text
Tura 1
Tura 2
Tura 3
```

Rândurile dintre `{` și `}` rulează iar și iar. Fiecare dată se numește o **tură**. Primul rând spune câte ture, în trei părți cu `;` între ele:

1. `let i = 1`: **începe** cu un contor, `i`, la 1;
2. `i <= 3`: **continuă** cât timp `i` e mai mic sau egal cu 3. `<=` înseamnă „mai mic sau egal cu”;
3. `i++`: **după fiecare tură**, adună 1 la `i`. `i++` e prescurtarea de la `i = i + 1`.

Deci: `i` e 1 și tura rulează. `i` devine 2 și rulează. `i` devine 3 și rulează. `i` devine 4, iar 4 nu e `<= 3`, așa că bucla se oprește.

## Numărătoare inversă

Contorul poate merge și în cealaltă direcție:

```js
for (let i = 3; i >= 1; i--) {
  console.log(i);
}
console.log("Start!");
```

```text
3
2
1
Start!
```

Începe de la 3, continuă cât timp `i >= 1` (mai mare sau egal cu 1), iar `i--` scade 1 la fiecare tură. Rândul cu `Start!` e după `}`, așa că rulează o singură dată, când s-a terminat bucla.

## Strică-l intenționat

Folosește `<` în loc de `<=`:

```js
for (let i = 1; i < 3; i++) {
  console.log("Tura", i);
}
```

Doar 2 ture. Când `i` e 3, `3 < 3` e fals, așa că tura 3 nu rulează niciodată. „Mai mic” sau „mai mic sau egal”: un caracter, o tură.

---

## Misiune: Numărătoarea pentru lansare

**Ce vei vedea**: când se deschide `crew.html`, consola arată rândurile astea, pe lângă celelalte:

```text
5
4
3
2
1
Liftoff!
```

Naveta stației pleacă după o numărătoare inversă.

- Consola arată numerele 5, 4, 3, 2 și 1, fiecare pe rândul lui.
- O singură buclă scrie toate cele cinci numere.
- După ele, consola arată `Liftoff!`, o singură dată.
