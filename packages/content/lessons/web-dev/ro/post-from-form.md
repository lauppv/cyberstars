Când postezi o poză, aplicația ți-o arată imediat în feed, cu data și numărul de like-uri pe care i le-a dat serverul. Nu reîncarcă toată pagina, iar ce vezi e ce a păstrat serverul, nu doar ce ai scris tu. Formularul trackerului poate merge la fel.

## Un formular cu un script în spate

Știi bucățile de la formularul de îmbarcare: `submit`, `preventDefault`, `value`-ul căsuțelor. Pune-le împreună cu `fetch` și un formular își trimite datele fără să plece de pe pagină:

```js
formular.addEventListener("submit", async (eveniment) => {
  eveniment.preventDefault();
  const salvata = await salveazaNotita(casutaNotita.value);
  arataNotita(salvata);
  casutaNotita.value = "";
});
```

- `preventDefault` oprește browserul să trimită formularul în felul lui, care ar încărca o pagină nouă.
- Funcția dată lui `addEventListener` poate fi `async`, ca să poată face `await`.
- Arată ce a **răspuns** serverul, `salvata`, nu ce s-a scris. Serverul poate să-l fi schimbat: a scos spații, a făcut prima literă mare, a adăugat un id. Ce a răspuns el e adevărul.
- Apoi căsuța e golită, gata pentru următoarea.

## Când dă greș

Trimiterea poate da greș cum poate și încărcarea: serverul spune nu, sau nu e conexiune. Așa că același `try` și `catch` o înconjoară, iar pagina spune ce a mers prost. Mesajul apare după un clic, așa că dă-i paragrafului lui `aria-live`, iar un cititor de ecran îl citește cu voce tare.

## Strică-l intenționat

Scoate `preventDefault`. Formularul se trimite în felul browserului, iar în previzualizare îi vezi căsuțele trecând ca un formular trimis, cât rulează și scriptul tău. Pe un site adevărat, pagina s-ar reîncărca, iar raportul ar dispărea odată cu ea. Apoi arată `casutaNotita.value` în locul răspunsului. Arată la fel, până când serverul schimbă ceva.

---

## Misiune: Navă zărită

**Ce vei vedea**: scrie `Comet Runner`, alege `Explorer` și apasă butonul. O clipă mai târziu, lista de rapoarte arată `Comet Runner Explorer`, iar căsuța pentru nume e din nou goală. Dacă API-ul spune nu, un rând spune ceva ca `Couldn't report the starship: The tracker answered 400`.

Formularul de raportare de sub tracker ar trebui să-și trimită nava la API-ul de exersat și s-o adauge la rapoartele de dedesubt.

- Între formularul `sighting-form` și lista `reports`, adaugă un paragraf cu id-ul `report-status`, citit politicos cu voce tare când se schimbă.
- Trimiterea formularului nu-l trimite în felul browserului.
- În schimb, apelează `reportShip` cu numele și clasa.
- Când API-ul a răspuns, o copie a șablonului `report-template` arată numele și clasa navei din răspuns, la finalul lui `#reports`.
- Apoi căsuța pentru nume e golită.
- Când dă greș, `#report-status` spune `Couldn't report the starship: `, apoi mesajul erorii, și nu se adaugă niciun raport.

Arată nava din răspuns, nu din căsuțe.
