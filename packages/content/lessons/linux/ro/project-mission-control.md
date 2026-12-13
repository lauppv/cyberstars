Proiectul acesta cere tot ce ai învățat de la începutul cursului: orientarea, fișierele,
căutarea, pipe-urile, uneltele de text și procesele, într-o singură noapte încurcată.

Plănuiește înainte să scrii: întâi te uiți (`ps`, `ls`, `du`), apoi acționezi (`kill`,
`rm`), iar nota o scrii la final. Verifică fiecare pas înainte de următorul.

---

## Misiune: Tura de noapte

Cele două joburi de export de azi-noapte, `export-clients` și `export-cards`, s-au blocat
amândouă. Fă ordine după ele:

1. Oprește ambele joburi de export. Unul dintre ele nu răspunde la o cerere politicoasă.
   Serverul web trebuie să meargă mai departe.
2. Fiecare job a lăsat fișiere `.part` în `halvenor/data/exports/tmp`. Șterge fiecare
   fișier `.part` de acolo, și nimic altceva.
3. Logul lor este `halvenor/app/logs/export.log`. Salvează fiecare mesaj de eroare diferit
   din el o singură dată, sortate de la A la Z, în `~/.cache-sync/notes/night-shift.txt`:
   doar mesajul, cuvintele de după `ERROR `, fără dată și oră.

**Rezultat așteptat**

Niciun job de export nu mai rulează, iar serverul web da.
`halvenor/data/exports/tmp` nu mai are fișiere `.part` și păstrează restul.
`night-shift.txt` listează fiecare mesaj de eroare din log o dată, de la A la Z.
