Imaginează-ți un avizier la școală unde oricine poate prinde un bilet. Cei mai mulți prind „Pierdut: fular albastru”. Dar într-o zi, cineva prinde un bilet pe care scrie „toate temele s-au anulat”, cu numele directorului dedesubt. Avizierul nu poate spune că e fals. `innerHTML` are aceeași problemă.

## Pericolul

`innerHTML` transformă **orice** text în HTML, chiar și HTML care rulează un script. De cele mai multe ori, textul e al tău, deci e în regulă. Dar adesea vine din altă parte: un nume pe care cineva l-a scris într-un formular, un mesaj de la alt utilizator. Iar oamenii pot scrie tag-uri:

```js
const nume = '<img src="x" onerror="alert(1)">';
document.querySelector("#nota").innerHTML = `${nume} a intrat in club`;
```

„Numele” ăsta e o poză care nu se încarcă, cu un atribut `onerror`: cod care rulează când o poză nu se poate încărca. Browserul construiește poza, poza dă greș și codul rulează. Aici doar arată o fereastră. Codul unui atacator adevărat ar putea citi ce e pe pagină sau ar putea face lucruri în numele vizitatorului. Atacul ăsta se numește **XSS**.

## Calea sigură

Nu pune niciodată în `innerHTML` un text pe care nu l-ai scris tu. Construiește singur elementele și pune textul în ele cu `textContent`:

```js
const strong = document.createElement("strong");
strong.textContent = nume;
const nota = document.querySelector("#nota");
nota.textContent = "";
nota.append(strong, " a intrat in club");
```

`textContent` nu citește niciodată tag-uri. Numele apare ca niște caractere simple, cu parantezele lui unghiulare, și nu rulează nimic. `append` poate primi mai multe lucruri deodată, elemente și stringuri simple, și le adaugă în ordine. `nota.textContent = ""` golește întâi nota.

## Strică-l intenționat

Folosește calea periculoasă cu un nume ca `<b>Ana</b>`. Ana apare îngroșat, deci un vizitator ți-ar putea schimba pagina doar alegându-și numele. Pe calea sigură, același nume apare ca `<b>Ana</b>`, cu tag-uri cu tot. Arată ciudat, dar nu poate face niciun rău.

---

## Misiune: Nume îngroșate, în siguranță

**Ce vei vedea**: sub `#latest`, pagina arată numele fiecărui membru al echipajului, îngroșat. De exemplu:

```text
Welcome: Mara Vega! Tomas Okafor! Ines Lindqvist! Kenji Arano!      (each name in bold)
```

Lista echipajului arată o listă de bun venit: fiecare nume de pe lista echipajului, îngroșat. Numele vin din pagină, iar într-o zi vor veni dintr-un formular pe care îl poate completa oricine. Construiește-o pe calea sigură.

- Adaugă un paragraf cu id-ul `welcome-list`.
- Arată `Welcome: `, apoi fiecare nume de pe lista echipajului.
- Fiecare nume stă într-un `<strong>`, urmat de `! `.
- Un nume cu tag-uri în el le arată ca niște caractere simple și nu rulează niciodată nimic.
