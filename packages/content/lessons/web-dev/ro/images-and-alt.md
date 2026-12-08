O pagină doar cu cuvinte e ca un proiect de școală fără nicio poză în el. O fotografie sau un desen spune într-o secundă ce un paragraf spune în multe cuvinte.

## Tag-ul `<img>`

O poză e un element `img`, de la **image**, adică imagine:

```html preview
<img src="img/cat.svg" />
```

`src`, de la **source**, adică sursă, spune ce fișier cu poză să arate. Aici e `img/cat.svg`: fișierul `cat.svg` dintr-un folder numit `img`, lângă pagina ta. Felul ăsta de a scrie unde e un fișier se numește **cale**.

Pagina arată poza exact unde e tag-ul.

La fel ca `<br>` și `<meta>`, `<img>` nu are tag de închidere: nu ai cuvinte de pus într-o poză.

## Unde stă poza

O imagine e **inline**, ca un cuvânt: stă în rândul de text în care ai pus-o. De cele mai multe ori o vrei pe un rând doar al ei. Așa că pune-o între paragrafe:

```html preview
<h1>Pisica noastra</h1>
<img src="img/cat.svg" />
<p>O cheama Pixel si doarme toata ziua.</p>
```

Vezi titlul, apoi poza, apoi paragraful, unul sub altul.

## Pozele tale

Uită-te la fișierele din stânga editorului. E un folder nou, `img`, cu o poză în el: `station.svg`, un desen cu stația spațială. Cursul ăsta îți dă pozele lui, așa că nu trebuie să le faci tu. Nu le poți schimba, dar le poți arăta pe paginile tale de câte ori vrei.

## Strică-l intenționat

Scrie greșit calea:

```html preview
<img src="img/stations.svg" />
```

Browserul caută `stations.svg` și nu găsește nimic. Arată o mică iconiță de poză stricată sau nimic. Numele trebuie să fie exact numele fișierului, cu folderul, punctul și literele mari.

Lasă deoparte folderul și se strică și așa:

```html preview
<img src="station.svg" />
```

Fișierul e în `img`, așa că și calea trebuie să înceapă cu `img/`.

---

## Misiune: O poză cu stația

**Ce vei vedea**: în partea de sus a paginii, titlul, apoi desenul cu stația, apoi primul tău paragraf. De exemplu:

```text
Welcome aboard

(desenul cu statia)

The station goes round the Earth every 92 minutes.
```

Fișierul tău `index.html` începe cu un titlu și câteva paragrafe. Vizitatorii ar trebui să vadă stația imediat ce ajung.

- Poza `img/station.svg` apare pe pagină.
- E chiar sub titlu, înainte de primul paragraf.
