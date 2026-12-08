Pe un formular de hârtie, fiecare căsuță are un cuvânt lângă ea: „Nume”, „Data”, „Semnătura”. Fără el, ar trebui să ghicești ce merge unde. O căsuță de pe o pagină web are și ea nevoie de cuvântul ăsta, iar HTML are un tag doar pentru el.

## `<label>`

O **etichetă** (label) e numele unei căsuțe. Atributul ei `for` spune care căsuță, după `id`-ul căsuței:

```html preview
<label for="oras">Orasul tau</label>
<input id="oras" />
```

Pe pagină arată ca un text simplu lângă căsuță. Dar dă click pe cuvintele „Orasul tau”: căsuța e gata să scrii în ea, ca și cum ai fi dat click pe căsuța însăși. Încearcă.

E util cu un deget mare pe un telefon mic, dar face mai mult. Un cititor de ecran, care citește pagina cu voce tare pentru oamenii care nu o pot vedea, citește eticheta când căsuța primește focusul: „Orasul tau, câmp de text”. Fără etichetă, spune doar „câmp de text”, iar cel care ascultă nu știe ce să scrie.

## O etichetă deasupra căsuței

O etichetă e inline, ca un cuvânt. Ca s-o pui pe rândul ei, deasupra căsuței, adaugă un `<br />`:

```html preview
<label for="animal">Numele animalului tau</label><br />
<input id="animal" />
```

Mai târziu, CSS-ul face asta mai bine.

## Strică-l intenționat

Fă `for` și `id` diferite:

```html preview
<label for="localitate">Orasul tau</label>
<input id="oras" />
```

Arată exact la fel. Dar dă acum click pe „Orasul tau”: nu se întâmplă nimic. Eticheta arată spre o căsuță numită `localitate`, iar ea nu există. `for` și `id` trebuie să se potrivească, literă cu literă.

---

## Misiune: Numește căsuța

**Ce vei vedea**: pagina arată aproape la fel. Dar un click pe cuvintele de deasupra căsuței pune cursorul în căsuță, gata de scris.

`boarding.html` are o căsuță pentru numele pasagerului, cu un rând simplu deasupra. Cineva cu un cititor de ecran aude doar „câmp de text”.

- Căsuța cu id-ul `passenger` are o etichetă care spune ce să scrii în ea.
- Un click pe etichetă pune cursorul în căsuță.
