Nicio teorie nouă, doar o provocare care folosește un șablon, un formular cu etichete, o căsuță obligatorie și o listă din care alegi.

---

## Misiune: Raportează o navă

**Ce vei vedea**: sub lista navelor, o parte cu un titlu ca „Report a starship”, o căsuță pentru numele navei, o listă din care îi alegi clasa și un buton care trimite formularul. Sub formular, o listă goală și un șablon pentru un raport din ea. Mai târziu, un raport arată ceva ca `Comet Runner Explorer`.

Uneori echipajul vede o navă înainte să știe trackerul de ea. Vor s-o raporteze de pe pagina trackerului și să-și vadă rapoartele într-o listă sub formular.

- Sub lista `ships`, adaugă un formular cu id-ul `sighting-form`.
- În el, adaugă o căsuță pentru numele navei, cu id-ul și numele `sighting-name`. Nu poate fi lăsată goală.
- Adaugă o listă din care îi alegi clasa, cu id-ul și numele `sighting-class`, și opțiunile `Cargo`, `Shuttle` și `Explorer`.
- Fiecare are o etichetă care te duce la ea.
- Un buton din formular îl trimite. Un formular fără nume nu e trimis, iar unul cu nume e trimis.
- Sub formular, adaugă o listă goală cu id-ul `reports`.
- Adaugă un șablon cu id-ul `report-template`, care ține un element de listă cu clasa `report`.
- În element: numele (clasa `report-name`) și clasa (clasa `report-class`), fiecare cu un text care arată unde vine cel adevărat.
