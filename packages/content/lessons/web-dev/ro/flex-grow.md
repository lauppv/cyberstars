Trei prieteni stau pe o bancă lungă, iar la capătul ei a rămas loc gol. Dacă toți se depărtează puțin, locul gol se împarte între ei, iar banca e plină. Un container flex poate împărți la fel spațiul care a rămas.

## `flex-grow`

`flex-grow` lasă un element să ia o parte din spațiul rămas pe rândul lui. O bară de căutare dă tot spațiul ei căsuței în care scrii:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  /* show */
  .cautare {
    display: flex;
    gap: 8px;
  }

  .cautare input {
    flex-grow: 1;
  }
  /* /show */
</style>
<div class="cautare">
  <input placeholder="Cauta in magazin" />
  <button>Cauta</button>
</div>
```

Butonul își păstrează lățimea, iar căsuța crește ca să umple restul rândului. Fără `flex-grow`, primești `0`: elementul își păstrează mărimea, iar spațiul rămâne gol.

## Părți

Numărul spune câte părți din spațiul rămas ia un element. Pe o farfurie, legumele primesc de două ori mai mult loc decât orezul:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .parte {
    background-color: #1e3a5f;
    padding: 8px;
    margin: 0;
  }

  /* show */
  .parti {
    display: flex;
  }

  .unu {
    flex-grow: 1;
  }

  .doi {
    flex-grow: 2;
  }
  /* /show */
</style>
<div class="parti">
  <p class="parte unu">Orez</p>
  <p class="parte doi">Legume</p>
</div>
```

Din spațiul rămas, orezul ia o parte, iar legumele două. Dă-le amândurora `flex-grow: 1` și îl împart în mod egal.

## Crește în jos într-o coloană

Într-o coloană, linia merge de sus în jos, așa că un element crește în jos. O aplicație de chat ține căsuța în care scrii jos pe ecran, oricât de puține mesaje ar fi:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .ecran {
    border: 2px solid #8ecbff;
    border-radius: 12px;
    height: 220px;
    width: 180px;
  }

  .ecran p {
    background-color: #1e3a5f;
    padding: 8px;
    margin: 0;
  }

  /* show */
  .ecran {
    display: flex;
    flex-direction: column;
  }

  .chat {
    flex-grow: 1;
  }
  /* /show */
</style>
<div class="ecran">
  <p>Mesaje</p>
  <p class="chat">Luca: Ne vedem la sase!</p>
  <p>Scrie un mesaj</p>
</div>
```

Ecranul are 220 de pixeli înălțime, mai mult decât au nevoie cele trei părți ale lui. Chatul ia toată înălțimea rămasă, așa că ultima parte stă jos. O coloană are spațiu rămas doar când e mai înaltă decât elementele ei. Aici, `height` o face mai înaltă. Și o cutie de pe un rând flex poate fi mai înaltă decât elementele ei: cu `stretch`, o cutie scurtă devine înaltă cât cea mai înaltă cutie de pe rândul ei.

## Strică-l intenționat

Dă-i `flex-grow` barei de căutare, nu căsuței:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  /* show */
  .cautare {
    display: flex;
    gap: 8px;
    flex-grow: 1;
  }
  /* /show */
</style>
<div class="cautare">
  <input placeholder="Cauta in magazin" />
  <button>Cauta</button>
</div>
```

Căsuța își păstrează lățimea mică. `flex-grow` e pentru un element: ia spațiu de pe linia containerului lui. Bara de căutare e containerul, așa că `flex-grow`-ul ei nu face nimic aici.

---

## Misiune: Fiecare link jos

**Ce vei vedea**: cardurile umplu toată lățimea listei. În fiecare card, titlul e sus, propoziția sub el, iar linkul jos, așa că linkurile de pe un rând stau pe aceeași linie.

Cardurile tale stau la mijlocul listei, cu spațiu gol pe ambele părți. Iar un card cu text scurt are linkul mai sus decât celelalte, așa că linkurile de pe un rând nu sunt aliniate.

- Cardurile cresc ca să împartă toată lățimea listei.
- Primul card de pe un rând începe de la marginea lui din stânga, iar ultimul se termină la marginea lui din dreapta.
- În fiecare card, titlul rămâne sus.
- În fiecare card, linkul stă jos.

Ca să crească în jos într-un card, cardul trebuie să fie o coloană.
