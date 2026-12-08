Când un video nu se încarcă pe telefon, aplicația nu spune doar „eroare” și te lasă acolo. Îți arată un buton: „Atinge ca să încerci din nou”. Problema poate dispărea o secundă mai târziu: trenul a ieșit din tunel, Wi-Fi-ul a revenit. O atingere și te uiți mai departe.

## Un buton care apare doar după o eroare

Atributul `hidden` ascunde un element. Un script îl poate porni și opri prin proprietatea cu același nume:

```js
const butonReincearca = document.querySelector("#retry");
butonReincearca.hidden = false; // il arata
butonReincearca.hidden = true; // il ascunde din nou
```

Scrie butonul în HTML cu `hidden`, ca să nu apară cât totul e în regulă. În `catch`, arată-l.

## Încarci din nou

Un clic pe buton pornește din nou încărcarea. E aceeași încărcare ca atunci când s-a deschis pagina, așa că apelează aceeași funcție. Înainte de asta, pune pagina înapoi cum era atunci: butonul ascuns și rândul de încărcare la loc.

```js
butonReincearca.addEventListener("click", () => {
  butonReincearca.hidden = true;
  randStiri.textContent = "Se incarca stirile...";
  incarcaStiri();
});
```

Aici vezi de ce `incarcaStiri` face lista ocupată la începutul ei, nu doar în HTML: și a doua încărcare își primește scheletele. Iar dacă dă greș din nou, `catch` arată din nou butonul.

## Strică-l intenționat

Uită `butonReincearca.hidden = true;` din clic. Butonul rămâne cât se încarcă pagina, iar un vizitator dă clic pe el de cinci ori: cinci încărcări deodată și cinci copii ale fiecărui card. Apoi uită rândul de încărcare: vechiul mesaj de eroare rămâne pe ecran cât noua încărcare deja rulează.

---

## Misiune: Încearcă din nou

**Ce vei vedea**: cu adresa stricată, rândul spune ce a mers prost, iar sub el apare un buton `Try again`. Dă clic pe el: butonul pleacă, rândul spune că se încarcă, iar lumina trece peste schelete. Dacă dă greș din nou, butonul revine.

După o eroare, vizitatorul ar trebui să poată încerca din nou fără să reîncarce toată pagina.

- Între `#tracker-status` și lista `ships`, adaugă un buton cu id-ul `try-again`, de tipul `button`.
- E ascuns până la o eroare.
- După o eroare, sau fără conexiune, butonul apare.
- Când totul merge bine, nu apare niciodată.
- Un clic pe el îl ascunde și pune din nou `Loading` în `#tracker-status`.
- Apoi încarcă din nou, iar lista e ocupată până ajung răspunsurile.

`hidden` din HTML îl ascunde la prima încărcare, iar scriptul îl arată.
