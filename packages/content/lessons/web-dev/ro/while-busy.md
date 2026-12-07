Când vine mâncarea la masă, farfuriile goale pleacă, iar cele pline le iau locul. Nimeni nu lasă o farfurie goală lângă una plină. Cardurile schelet sunt farfuriile goale ale trackerului: odată ce au venit navele, ar trebui să plece.

## Un singur comutator pentru tot

În curând, un script va încărca navele. Când au venit, va adăuga un card pentru fiecare și va pune `aria-busy` al listei pe `"false"`. Schimbarea asta poate fi comutatorul și pentru aspect: CSS poate alege elemente după valoarea unui atribut.

Ai întâlnit selectorii de atribut la orarul zborurilor. `[aria-busy="false"]` alege un element al cărui `aria-busy` e exact `"false"`:

```css preview
<style>
  body {
    background-color: #0b1d3a;
    color: #f0f4ff;
    font-family: Verdana, sans-serif;
  }

  .stiri {
    list-style: none;
    padding: 0;
  }

  .skeleton {
    height: 40px;
    margin-bottom: 8px;
    border-radius: 8px;
    background-color: #1e3a5f;
  }

  /* show */
  .stiri[aria-busy="false"] .skeleton {
    display: none;
  }
  /* /show */
</style>
<h2>Ocupata</h2>
<ul class="stiri" aria-busy="true">
  <li class="skeleton" aria-hidden="true"></li>
  <li>Prima stire e aici.</li>
</ul>
<h2>Neocupata</h2>
<ul class="stiri" aria-busy="false">
  <li class="skeleton" aria-hidden="true"></li>
  <li>Prima stire e aici.</li>
</ul>
```

Ce vezi? Două liste cu aceleași elemente. În cea ocupată, un schelet așteaptă încă deasupra primei știri. În cealaltă, scheletul a dispărut și a rămas doar știrea. HTML-ul celor două elemente e același: doar `aria-busy`-ul listei e diferit.

Așa că scriptul nu va trebui să scoată scheletele unul câte unul. Schimbă un singur atribut, cel pe care un cititor de ecran îl ascultă deja, iar pagina îl urmează.

## Strică-l intenționat

Scrie valoarea cu literă mare: `[aria-busy="False"]`. Nu se ascunde nimic: valoarea trebuie să se potrivească exact, și cu literele mari, iar scriptul va scrie `"false"`. Apoi lasă deoparte `.skeleton` și scrie `.stiri[aria-busy="false"] li`. Acum pleacă și știrea adevărată, iar lista încărcată pare goală.

---

## Misiune: Strânge masa

**Ce vei vedea**: cât timp lista `ships` spune că e ocupată, cardurile schelet apar. Când un script îi pune `aria-busy` pe `"false"`, au dispărut și apare un card de navă adăugat de script.

Cardurile schelet ale trackerului ar trebui să plece imediat ce au venit navele, și doar atunci.

- Cât timp lista `ships` are `aria-busy="true"`, cardurile ei schelet apar.
- Când are `aria-busy="false"`, cardurile schelet nu apar.
- Orice alt element al listei apare în continuare.

Scriptul va scrie `"false"`, cu f mic.
