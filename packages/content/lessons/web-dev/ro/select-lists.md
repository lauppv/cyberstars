Când un site te întreabă în ce oraș locuiești, nu-ți arată o sută de butoane rotunde. Îți arată o singură căsuță mică. Dă click pe ea și se deschide o listă cu fiecare oraș.

## `<select>` și `<option>`

```html preview
<label for="oras">Oras</label><br />
<select id="oras">
  <option>Cluj</option>
  <option>Iasi</option>
  <option>Timisoara</option>
</select>
```

`select` e lista, iar fiecare `option` e o variantă din ea. Dă click pe căsuță și lista se deschide. Alege un oraș și apare în căsuță. Cu tastatura, mergi la căsuță cu Tab și apasă săgețile sus și jos.

Eticheta merge ca la o căsuță de text: un click pe „Oras” te duce la listă.

## `value`: ce trimite formularul

Cuvintele unei variante sunt pentru oameni. Formularul poate trimite altceva, mai scurt și mereu la fel, pe care serverul îl cunoaște: `value`-ul opțiunii.

```html preview
<form>
  <label for="oras">Oras</label><br />
  <select id="oras" name="oras">
    <option value="cluj">Cluj-Napoca, judetul Cluj</option>
    <option value="iasi">Iasi, judetul Iasi</option>
    <option value="timisoara">Timisoara, judetul Timis</option>
  </select>
  <button>Vezi vremea</button>
</form>
```

Alege Iași și dă click pe buton:

```text
Formularul a fost trimis: oras=iasi
```

Pagina arată „Iasi, judetul Iasi”, iar formularul trimite `iasi`. Poți schimba cuvintele de pe ecran când vrei, iar serverul primește tot aceleași valori.

## O primă variantă goală

O listă arată mereu o variantă, la început pe prima. Așa că Clujul e deja ales, iar cine nu se uită trimite Cluj din greșeală. O primă variantă goală îi cere vizitatorului să aleagă:

```html preview
<form>
  <label for="oras">Oras</label><br />
  <select id="oras" name="oras">
    <option value="">Alege un oras</option>
    <option value="cluj">Cluj-Napoca, judetul Cluj</option>
    <option value="iasi">Iasi, judetul Iasi</option>
    <option value="timisoara">Timisoara, judetul Timis</option>
  </select>
  <button>Vezi vremea</button>
</form>
```

Trimite fără să alegi:

```text
Formularul a fost trimis: oras=
```

Valoarea ei e goală, așa că serverul știe că nu s-a ales nimic.

## Strică-l intenționat

Lasă deoparte `value`-ul primei variante:

```html preview
<form>
  <label for="oras">Oras</label><br />
  <select id="oras" name="oras">
    <option>Alege un oras</option>
    <option value="cluj">Cluj-Napoca, judetul Cluj</option>
    <option value="iasi">Iasi, judetul Iasi</option>
  </select>
  <button>Vezi vremea</button>
</form>
```

Trimite fără să alegi:

```text
Formularul a fost trimis: oras=Alege un oras
```

O opțiune fără `value` își trimite cuvintele. Acum serverul crede că cineva locuiește într-un oraș numit „Alege un oras”.

---

## Misiune: Ce zbor?

**Ce vei vedea**: o listă de genul „Pick a flight”. Deschide-o: e câte o variantă pentru fiecare zbor, de genul „SL-103 to Europa Outpost, 07:15”. Alege-o și trimite: rândul din consolă conține `flight=SL-103`.

Formularul tău de rezervare nu întreabă ce zbor ia pasagerul. Cele cinci zboruri sunt în `schedule.html`, de la SL-101 la SL-105.

- Adaugă o listă cu id-ul `flight`, trimisă ca `flight`.
- Are o etichetă care te duce la ea.
- Începe pe o variantă goală, așa că niciun zbor nu e ales până nu alege pasagerul unul.
- După ea, e câte o variantă pentru fiecare dintre cele cinci zboruri.
- Valoarea fiecărei variante e codul zborului, ca `SL-103`, iar cuvintele ei spun unde merge zborul.

Varianta goală are nevoie și de un `value` gol.
