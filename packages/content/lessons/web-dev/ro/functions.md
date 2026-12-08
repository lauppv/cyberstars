Un cuptor cu microunde are un buton „popcorn”. Nu scrii puterea și minutele de fiecare dată. Cineva l-a reglat o dată și i-a dat un nume, iar acum o singură apăsare face tot. Într-un program, un grup de pași cu numele lui e o **funcție**.

## Cum faci o funcție

```js
function arataBunVenit() {
  document.querySelector("#nota").textContent = "Bine ai venit in club!";
  console.log("Am aratat bun venit");
}
```

- `function` spune „uite o funcție nouă”;
- `arataBunVenit` e numele ei. Îl faci ca pe numele unei variabile, în camelCase. Numele funcțiilor încep de obicei cu un verb, pentru că o funcție **face** ceva;
- `()` după nume: sunt mereu acolo;
- între `{` și `}`: pașii.

Când faci o funcție, nu o rulezi. E ca atunci când reglezi butonul de popcorn: încă nu se întâmplă nimic.

## Cum o apelezi

Ca să rulezi pașii, **apelezi** funcția, cu numele ei și paranteze:

```js
arataBunVenit();
```

Acum nota spune „Bine ai venit in club!”, iar consola spune „Am aratat bun venit”. Apeleaz-o din nou și pașii rulează din nou.

## O funcție pentru un click

Îți amintești de `() => { ... }` din `addEventListener`? Și aia era o funcție, una fără nume. Poți să-i dai click-ului în schimb o funcție cu nume:

```js
document.querySelector("#salut").addEventListener("click", arataBunVenit);
```

Aici nu sunt paranteze după `arataBunVenit`. Îi dai funcția butonului, ca butonul s-o poată apela **mai târziu**, la fiecare click. Cu paranteze, `arataBunVenit()` ar rula-o chiar acum.

## Strică-l intenționat

Dă-i-o butonului cu paranteze:

```js
buton.addEventListener("click", arataBunVenit());
```

Mesajul de bun venit apare imediat, când se deschide pagina, iar click-urile nu fac nimic. Parantezele au apelat funcția pe loc, așa că butonul n-a primit nimic de apelat mai târziu.

---

## Misiune: Alarma

**Ce vei vedea**: sub rândul cu oxigenul, un buton spune `Sound the alarm`. Dă click pe el și un paragraf de sub el spune:

```text
Alarm! All crew to the bridge
```

Iar consola arată `Alarm sounded`.

Lista echipajului primește un buton de alarmă.

- Adaugă un buton cu id-ul `alarm`.
- Sub el, adaugă un paragraf gol cu id-ul `intercom`.
- O funcție, cu un nume ales de tine, scrie `Alarm! All crew to the bridge` în `#intercom`.
- Aceeași funcție scrie `Alarm sounded` în consolă.
- Un click pe buton apelează funcția aceea. Înainte de click, nu se scrie nimic.
