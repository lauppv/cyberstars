Gândește-te la etajele unei școli. La parter sunt sala de sport și cantina. La etajul întâi sunt laboratoarele și biblioteca. Asta e o listă de etaje, iar fiecare etaj are propria lui listă mică de săli: o listă într-o listă.

## O listă într-un element

O listă poate sta **într-un element de listă**, după textul elementului:

```html preview
<ul>
  <li>
    Parter
    <ul>
      <li>Sala de sport</li>
      <li>Cantina</li>
    </ul>
  </li>
  <li>
    Etajul 1
    <ul>
      <li>Laboratoare</li>
      <li>Biblioteca</li>
    </ul>
  </li>
</ul>
```

Lista dinăuntru aparține etajului ei. Începe după numele etajului și se termină înainte de `</li>`-ul acelui etaj. Browserul o mută mai la dreapta și îi dă alt fel de bulină.

În fișierul tău, începe lista dinăuntru cu un pas mai la dreapta decât elementul ei. Așa vezi repede ce în ce e.

## Strică-l intenționat

Pune lista dinăuntru direct în lista de afară, între două elemente:

```html preview
<ul>
  <li>Parter</li>
  <ul>
    <li>Sala de sport</li>
  </ul>
  <li>Etajul 1</li>
</ul>
```

Arată aproape la fel. Dar un `ul` poate ține doar `li`-uri. Iar acum sala de sport nu mai aparține parterului: stă între două etaje. Un screen reader nu-și poate da seama ce cu ce merge. Lista dinăuntru merge mereu **într-un** `<li>`, înainte de `</li>`-ul lui.

---

## Misiune: Planul punților

**Ce vei vedea**: pe `crew.html`, după rutina de dimineață, o parte Decks. Fiecare punte are propria listă mică de încăperi. De exemplu:

```text
Decks

• Upper Deck
    ◦ Bridge
    ◦ Observatory
• Living Deck
    ◦ Galley
    ◦ Gym
• Lower Deck
    ◦ Cargo bay
    ◦ Greenhouse
```

Membrii noi ai echipajului se rătăcesc prin stație. Arată-le unde e totul.

- Adaugă o parte numită Decks, cu un titlu la același nivel cu Crew.
- Sub el, adaugă o listă cu clasa `decks`.
- Lista are cel puțin trei punți.
- Fiecare punte are cel puțin două încăperi.
- Încăperile unei punți sunt într-o listă din elementul acelei punți.
