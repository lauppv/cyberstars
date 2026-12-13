Prima întrebare a unui anchetator despre un log de autentificare e cine a tot încercat și
a eșuat. E un pipeline pe care îl știi deja, iar un script îl face o unealtă pe care o poți
rula pe orice log.

Bucățile:

- `grep 'Failed login'` păstrează eșecurile;
- `awk '{print $NF}'` afișează **ultima** coloană a fiecărei linii (`NF` e numărul de
  coloane, deci `$NF` e ultima): aici, adresa de la care a venit încercarea;
- `sort | uniq -c | sort -rn` numără fiecare adresă, cele mai multe primele;
- `awk '$1 >= 3 {print $1, $2}'` le păstrează doar pe cele numărate de cel puțin trei ori
  și le afișează fără spațiile de la început ale lui `uniq`.

Rulează fiecare bucată pe un log adevărat înainte s-o adaugi pe următoarea.

---

## Misiune: Numărătorul de bătăi

Scrie `.cache-sync/tools/scan-logins.sh`. Primind un log de autentificare ca prim
argument, afișează o linie pentru fiecare adresă cu **cel puțin trei** autentificări
eșuate: numărul, un spațiu, adresa, cele mai multe eșecuri primele.

O autentificare eșuată arată așa:
`Nov 30 01:02:00 sshd: Failed login for admin from 203.0.113.77`: adresa e mereu ultimul
cuvânt.

**Rezultat așteptat**

Pentru orice log de autentificare, scriptul afișează `<număr> <adresă>` pentru fiecare
adresă cu trei eșecuri sau mai multe, cele mai multe primele, și nimic pentru un log fără
astfel de adrese.
