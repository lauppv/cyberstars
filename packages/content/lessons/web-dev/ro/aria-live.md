Într-o gară, o voce spune „Trenul spre aeroport pleacă de la linia 4”. Nu trebuie să te uiți la un ecran: vestea vine la tine. Un cititor de ecran citește o pagină de sus până jos. Dar când un script schimbă un rând mai sus sau mai jos, nu spune nimic. Doar dacă rândul acela nu cere să fie citit cu voce tare.

## Schimbările sunt mute

Dă click pe un buton care scrie „Salvat!” într-un paragraf. Cine vede pagina vede asta. Cine folosește un cititor de ecran aude „buton” când îl apasă, apoi nimic. Cititorul de ecran e tot pe buton și nu știe că s-a schimbat paragraful.

## `aria-live`

`aria-live` transformă un element într-o **regiune live**: de fiecare dată când i se schimbă textul, cititorul de ecran citește cu voce tare textul nou, oriunde ar fi vizitatorul pe pagină.

```html preview
<button type="button" id="salveaza">Salveaza</button>
<p id="nota" aria-live="polite"></p>
<script>
  document.querySelector("#salveaza").addEventListener("click", () => {
    document.querySelector("#nota").textContent = "Jocul tau e salvat";
  });
</script>
```

Pagina arată la fel ca fără el. Dar cu un cititor de ecran, un click pe Salveaza îl face să spună „Jocul tau e salvat”.

`"polite"` înseamnă: așteaptă până termină cititorul de ecran ce spune, apoi citește schimbarea. `"assertive"` întrerupe imediat. Folosește `"assertive"` doar pentru ceva urgent, ca o eroare care oprește totul. E obositor să fii întrerupt pentru fiecare schimbare mică.

## Gata înainte să se schimbe

O regiune live trebuie să fie pe pagină, deja goală, **înainte** să i se schimbe textul. Cititorul de ecran o urmărește din clipa în care se deschide pagina. Un paragraf adăugat de un script împreună cu textul lui de multe ori nu e citit deloc. Așa că pune regiunea live goală în HTML și lasă scriptul doar să-i schimbe textul.

## Strică-l intenționat

Pune `aria-live` pe buton, nu pe paragraf. Textul butonului nu se schimbă niciodată, așa că nu se citește niciodată nimic: atributul se pune pe elementul al cărui text se schimbă. Apoi fă live fiecare rând al paginii. Acum un cititor de ecran citește fiecare schimbare mică, una după alta, iar vizitatorul nu mai poate urmări nimic. Fă live doar ce trebuie să audă un vizitator.

---

## Misiune: Auzit, nu doar văzut

**Ce vei vedea**: dă click pe Dark. Sub butonul de resetare, pagina spune `Saved in this browser`, iar un cititor de ecran citește și tema nouă, și nota asta. Dă click pe „Forget my settings”: `Your settings are forgotten`.

Pe pagina de setări, un click schimbă rândul temei și salvează setările, dar un cititor de ecran nu spune nimic despre niciuna.

- `#current-theme` e citit cu voce tare, politicos, de fiecare dată când se schimbă.
- Sub `#reset-settings`, adaugă un paragraf cu id-ul `saved-note`, gol când se deschide pagina.
- E citit și el politicos când se schimbă.
- De fiecare dată când setările sunt salvate, `#saved-note` spune `Saved in this browser`.
- Când sunt uitate, spune `Your settings are forgotten`.

Regiunea live e în HTML de la început, goală.
