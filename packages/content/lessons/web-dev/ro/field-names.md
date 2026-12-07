Trimiți un pachet, iar cel care îl deschide găsește un pulover și o carte, dar niciun bilet. De la cine e? Pentru ce e? Un formular care trimite o căsuță fără nume face același lucru. Serverul primește o valoare și nu știe ce înseamnă.

## `name`

Atributul `name` îi dă fiecărei căsuțe un nume pentru server:

```html preview
<form>
  <label for="porecla">Porecla</label><br />
  <input id="porecla" name="porecla" />
  <button>Intra</button>
</form>
```

Scrie `Racheta` și dă click pe **Intra**. Rândul de sub pagină spune acum:

```text
Formularul a fost trimis: porecla=Racheta
```

Formularul trimite o pereche **nume=valoare**: `name`-ul căsuței, un `=` și ce s-a scris în ea.

`id` și `name` seamănă, dar fac treburi diferite. `id`-ul e pentru pagină: îl folosesc o etichetă, CSS-ul și scriptul tău. `name`-ul e pentru server: e ce trimite formularul. Adesea sunt același cuvânt.

## Mai multe căsuțe, mai multe perechi

Fiecare căsuță cu nume își trimite perechea ei, iar `&` leagă perechile:

```html preview
<form>
  <label for="porecla">Porecla</label><br />
  <input id="porecla" name="porecla" /><br />
  <label for="varsta">Varsta</label><br />
  <input id="varsta" name="varsta" />
  <button>Intra</button>
</form>
```

Completează ambele căsuțe și trimite:

```text
Formularul a fost trimis: porecla=Racheta&varsta=14
```

## Strică-l intenționat

Scoate `name`-ul de la căsuța pentru vârstă și trimite din nou:

```text
Formularul a fost trimis: porecla=Racheta
```

Vârsta a dispărut. O căsuță fără `name` nu e trimisă niciodată, orice ai scrie în ea.

---

## Misiune: Pentru cine e?

**Ce vei vedea**: scrie `Ida Moreau` în căsuța pentru nume și trimite formularul. Consola de sub pagină spune:

```text
Formularul a fost trimis: passenger=Ida Moreau
```

Formularul de rezervare e trimis, dar gol.

- Formularul trimite ce e scris în căsuța pentru nume, ca `passenger`.
