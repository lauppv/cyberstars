Nicio teorie nouă, doar o provocare care folosește CSS-ul din partea asta: proprietăți personalizate și o temă, tranziții, transformări, animații, modul întunecat și mai puțină mișcare, și text doar pentru cititoarele de ecran, cu grilele și flex-ul pe care le știi deja.

Pagina de setări merge, dar nu pare terminată: două titluri cu butoanele lor, unul sub altul, pe o pagină mare și goală.

---

## Misiune: O pagină de setări care pare terminată

**Ce vei vedea**: pe un calculator, setările Theme și Motion sunt două carduri unul lângă altul, fiecare cu butoanele lui pe un rând. Pe un telefon, un card e sub celălalt. Arată cu mouse-ul spre un buton: bordura lui se aprinde în culoarea de accent.

- Cele două setări sunt fiecare un `section` cu clasa `setting`, amândouă într-o cutie cu clasa `settings`.
- Fiecare setare e un card, cu colțuri rotunde și un fundal care iese în evidență față de pagină (`--card-bg`), în ambele teme.
- Cardurile stau unul lângă altul și umplu cutia când fiecare are loc de cel puțin 280 de pixeli.
- Când e mai puțin loc, stau unul sub altul și nimic nu iese în lateral.
- În fiecare card, butoanele stau pe un rând, cu cel puțin 8 pixeli între ele.
- Butoanele trec pe un rând nou când nu mai e loc.
- Cu mouse-ul peste el, bordura unui buton se face încet de culoarea de accent.
- Când sistemul cere mai puțină mișcare, bordura se schimbă dintr-odată.

Un card care e un `section` își păstrează titlul, iar titlul păstrează structura titlurilor paginii.
