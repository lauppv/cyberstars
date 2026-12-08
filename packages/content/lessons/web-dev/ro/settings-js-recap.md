Nicio teorie nouă, doar o provocare care folosește JavaScript-ul din partea asta: metode și `this`, `null`, `undefined`, `?.` și `??`, JSON, `localStorage`, Map și Set, focusul și regiunile live, și un script pe fiecare pagină care rulează înainte să apară pagina.

Pagina de setări are de la începutul acestei părți două butoane Motion, Full și Less. Încă nu fac nimic. Site-ul știe deja să stea pe loc pentru un dispozitiv care cere mai puțină mișcare. Acum o poate cere și un vizitator.

---

## Misiune: Mai puțină mișcare, la cerere

**Ce vei vedea**: dă click pe Less. Pagina spune `Motion: less`, butonul Less e apăsat, iar setările sunt salvate. Deschide pagina de bord: eticheta LIVE stă pe loc, iar cardurile nu urcă cu mouse-ul peste ele. Dă click pe Full pe pagina de setări și totul se mișcă din nou.

- Un click pe un buton de mișcare îi alege mișcarea.
- Obiectul `settings` o păstrează și salvează setările.
- `#current-motion` și textul setărilor o arată.
- Doar butonul mișcării alese spune că e apăsat.
- Cu mișcarea `less`, `<html>` are clasa `less-motion`: pe pagina de setări imediat, iar după aceea pe fiecare pagină, înainte să apară pagina.
- Cu `full`, n-are clasa asta.
- Cu clasa `less-motion`, site-ul stă pe loc cum stă când dispozitivul cere mai puțină mișcare.
- Asta înseamnă: eticheta LIVE nu se mișcă, cardurile n-au tranziție și nu urcă cu mouse-ul peste ele, iar iconițele temelor nu se rotesc.
- Aducerea setărilor sau uitarea lor potrivesc și ele butoanele de mișcare și clasa.

Setările salvate țin deja mișcarea: `theme.js` o poate citi odată cu tema.
