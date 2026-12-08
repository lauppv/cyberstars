Un aparat de cafea are un singur buton „fă cafea”... dar întâi alegi mică sau mare. Pașii sunt aceiași și se schimbă doar un detaliu. Și o funcție poate primi detalii de felul ăsta. Se numesc **parametri**.

## O funcție care primește ceva

```js
function arataNota(mesaj) {
  document.querySelector("#nota").textContent = mesaj;
}
```

`mesaj` dintre paranteze e un **parametru**: un nume pentru o valoare pe care funcția o primește când o apelezi. În funcție, `mesaj` merge ca o variabilă.

Când apelezi funcția, pui valoarea între paranteze:

```js
arataNota("Clubul e deschis azi");
arataNota("Adu-ti propria tabla");
```

Primul apel scrie „Clubul e deschis azi”. Al doilea îl înlocuiește cu „Adu-ti propria tabla”. O funcție, orice mesaj.

## Mai mulți parametri

Pune virgule între ei și dă valorile în aceeași ordine când apelezi:

```js
function arataScor(nume, puncte) {
  console.log(`${nume}: ${puncte} puncte`);
}
arataScor("Ana", 12);
arataScor("Mihai", 9);
```

```text
Ana: 12 puncte
Mihai: 9 puncte
```

## La un click

Click-ul unui buton apelează funcția fără nimic între paranteze. Ca să-i dai un detaliu, apelează-ți funcția dintr-o mică funcție săgeată:

```js
document.querySelector("#deschis").addEventListener("click", () => {
  arataNota("Clubul e deschis azi");
});
```

## Strică-l intenționat

Uită să dai valoarea:

```js
arataNota();
```

Nota spune `undefined`. Funcția n-a primit niciun mesaj, așa că `mesaj` ține „nimic”. Un parametru are valoare doar când i-o dă apelul.

---

## Misiune: Interfonul

**Ce vei vedea**: sub alarmă, două butoane: `Call to dinner` și `Call to the bridge`. Un click pe primul face interfonul să spună `Dinner is ready`. Un click pe al doilea îl face să spună `Report to the bridge`.

Interfonul primește încă două butoane, iar ele folosesc împreună o singură funcție.

- Adaugă un buton cu id-ul `call-dinner` și un buton cu id-ul `call-bridge`.
- Un click pe `call-dinner` scrie `Dinner is ready` în `#intercom`.
- Un click pe `call-bridge` scrie `Report to the bridge` în `#intercom`.
- Înainte de orice click, interfonul rămâne gol.
- Ambele butoane folosesc o singură funcție. Ea primește mesajul ca parametru și îl scrie.
