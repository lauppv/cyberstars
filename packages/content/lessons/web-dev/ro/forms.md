Completezi un formular pe hârtie și apoi îl predai. Până atunci, nu-l citește nimeni. O căsuță de pe o pagină web e la fel. Ce scrii rămâne în căsuță până când ceva îl trimite. Acel ceva e un formular.

## `<form>`

Un element `form` stă în jurul căsuțelor care se trimit împreună, cu un buton la sfârșit:

```html preview
<form>
  <label for="porecla">Porecla</label><br />
  <input id="porecla" />
  <button>Intra</button>
</form>
```

Scrie o poreclă, apoi dă click pe **Intra**. Un formular e făcut să ajungă la un **server**: un calculator undeva, care îl citește. Aici nu există server, așa că rândul de sub pagină spune ce ar fi trimis formularul.

Uită-te la rândul acela: după două puncte nu vine nimic. Formularul a fost trimis, dar gol. Lecția următoare repară asta.

## Și Enter îl trimite

Dă click în căsuță și apasă **Enter**: formularul e trimis, ca și cu butonul. Oamenii se așteaptă la asta. Un buton dintr-un formular îl trimite, la fel și Enter într-una dintre căsuțele lui.

## Strică-l intenționat

Pune butonul în afara formularului:

```html preview
<form>
  <label for="echipa">Echipa</label><br />
  <input id="echipa" />
</form>
<button>Intra</button>
```

Dă click pe **Intra**: nu se întâmplă nimic. Butonul trimite doar formularul în care se află. Enter în căsuță merge în continuare, pentru că acea căsuță e în formular.

---

## Misiune: Trimite-l

**Ce vei vedea**: sub căsuță, un buton de genul **Book my seat**. Un click pe el, sau Enter în căsuță, trimite formularul, iar consola de sub pagină spune `Formularul a fost trimis:`.

Căsuța pentru nume e acolo, dar nimic nu trimite ce scrie pasagerul.

- Eticheta, căsuța pentru nume și un buton stau într-un formular.
- Butonul trimite formularul.
- Și Enter în căsuța pentru nume îl trimite.
