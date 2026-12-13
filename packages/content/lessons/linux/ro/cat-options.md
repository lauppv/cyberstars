Mesajele de eroare și notițele arată adesea spre o linie: „eroare la linia 14”, „vezi
linia 230”. Liniile numerotate te duc acolo imediat, fără să numeri.

`-n` (number) pune un număr în fața fiecărei linii:

```bash
cat -n poem.txt
```

```text
     1	Roses are red,
     2	violets are blue,
     3
     4	this file has a gap
```

`-b` numerotează doar liniile care conțin ceva, așa că linia goală 3 de mai sus nu
primește număr, iar ultima linie devine 3.

Încă două opțiuni ajută când un fișier arată ciudat:

| Opțiune | Face                                                                   |
| ------- | ---------------------------------------------------------------------- |
| `-s`    | strânge mai multe linii goale la rând într-una singură                 |
| `-A`    | arată ce nu se vede: `$` la capătul fiecărei linii, `^I` pentru un tab |

Cu `-A` prinzi un spațiu rătăcit la capătul unei linii sau un tab acolo unde fișierul
de configurare voia spații.

---

## Misiune: Linia 137

Una dintre notițele adminilor spune pe ce linie a unui fișier lung de configurare stă
cheia conturilor HX. Citește notița, apoi arată acea linie împreună cu numărul ei.

**Rezultat așteptat**

Linia cu cheia e pe ecran, cu numărul ei în față, așa cum spunea notița.
