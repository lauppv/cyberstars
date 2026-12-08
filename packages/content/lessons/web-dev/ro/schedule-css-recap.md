Nicio teorie nouă, doar o provocare care folosește CSS-ul din partea asta: combinatori, selectori de atribute, pseudo-clase și pseudo-elemente, cu ce știi despre cutii și culori.

De data asta nimeni nu-ți spune ce selectori să folosești. Uită-te cum ar trebui să arate tabla și alege-i singur. Dacă o regulă pare să nu facă nimic, dă-i Inspect elementului: stilurile arată ce regulă a câștigat.

---

## Misiune: Semne pentru stare

**Ce vei vedea**: în tabelul zborurilor, fiecare celulă de stare arată un mic punct colorat înaintea cuvântului ei. Fiecare fel de stare arată altfel: Boarding, On time, Delayed și Cancelled.

Pe o tablă cu plecări, fiecare stare are semnul ei, ca pasagerii să-l vadă de departe.

- Fiecare celulă de stare din corpul tabelului zborurilor are ceva adăugat înaintea cuvântului cu `::before`.
- Cele patru feluri de stare arată diferit unele de altele: Boarding, On time, Delayed și Cancelled.
- Textul fiecărei celule de stare are un contrast de cel puțin 4.5:1 cu fundalul.

Rândurile au deja clasele `delayed` și `cancelled`. Pentru celelalte stări, poți adăuga clase ale tale.
