Pe un telefon, un rând se termină unde nu mai e loc, iar browserul mută cuvântul următor mai jos. De cele mai multe ori, e în regulă. Dar uneori taie între două cuvinte care țin împreună: „200” la sfârșitul unui rând și „m” la începutul celui următor. Citești „200” și te întrebi: 200 ce?

## `&nbsp;`

`&nbsp;` e un **spațiu care nu se rupe**. Arată ca un spațiu, dar browserul nu termină niciodată un rând acolo. Cuvintele de pe fiecare parte a lui rămân pe același rând.

Iată două cutii cu loc pentru vreo 15 litere pe fiecare rând. Prima propoziție are un spațiu obișnuit între `200` și `m`, iar a doua are `&nbsp;`:

```html preview
<style>
  p {
    width: 150px;
    border: 1px solid gray;
    font-family: "Courier New", monospace;
    font-size: 16px;
  }
</style>
<!-- show -->
<p>Piscina are 200 m lungime.</p>
<p>Piscina are 200&nbsp;m lungime.</p>
<!-- /show -->
```

În prima cutie, rândul se termină după „200”, iar „m lungime.” începe rândul următor. În a doua cutie, „200 m” coboară împreună pe rândul următor.

## Unde îl folosești

Între un număr și unitatea lui: `5&nbsp;kg`, `20&nbsp;°C`, `10&nbsp;minute`. Între un titlu și un nume: `Dr.&nbsp;Popescu`.

Nu între fiecare cuvânt. Un rând se poate termina doar la un spațiu obișnuit, așa că un text cu prea puține spații obișnuite nu încape în cutia lui.

## Strică-l intenționat

Pune `&nbsp;` între fiecare cuvânt al propoziției:

```html preview
<style>
  p {
    width: 150px;
    border: 1px solid gray;
    font-family: "Courier New", monospace;
    font-size: 16px;
  }
</style>
<!-- show -->
<p>Piscina&nbsp;are&nbsp;200&nbsp;m&nbsp;lungime.</p>
<!-- /show -->
```

Acum browserul nu poate termina rândul nicăieri. Așa că toată propoziția rămâne pe un rând și iese din cutia ei. Folosește `&nbsp;` doar unde două cuvinte trebuie să rămână împreună.

---

## Misiune: Numere care rămân întregi

**Ce vei vedea**: fă previzualizarea foarte îngustă. În cutia cu date a serei, „60 liters” trece pe rândul următor dintr-o bucată. Nu vezi niciodată „60” singur la sfârșitul unui rând.

Cutiile tale cu date dau numere cu unitățile lor, ca 60 liters și 15 minutes. Pe un telefon îngust, un număr poate termina un rând, iar unitatea lui poate începe rândul următor.

- În fiecare cutie cu date, fiecare număr cu unitatea lui e într-un element cu clasa `measure`.
- Elementul ăsta conține doar numărul și unitatea lui, ca `60 liters`.
- Fiecare cutie cu date are cel puțin două.
- O măsură nu se rupe niciodată pe două rânduri, doar cu HTML-ul. Testele îți iau CSS-ul și nu-i dau fiecărei măsuri niciun pic de loc.

`&nbsp;` ia locul spațiului. Nu merge lângă el.
