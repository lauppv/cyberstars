Mesajele de eroare și notițele arată adesea spre o linie: „eroare la linia 14”, „vezi
linia 230”. Liniile numerotate te duc acolo imediat, fără să numeri.

`-n` (number) pune un număr în fața fiecărei linii:

Încearcă în folderul de exercițiu de mai jos:

```playground
number
```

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
primește număr, iar ultima linie devine 3. Rulează `cat -b poem.txt` ca să vezi.

Încă două opțiuni ajută când un fișier arată ciudat:

| Opțiune | Face                                                                   |
| ------- | ---------------------------------------------------------------------- |
| `-s`    | strânge mai multe linii goale la rând într-una singură                 |
| `-A`    | arată ce nu se vede: `$` la capătul fiecărei linii, `^I` pentru un tab |

Cu `-A` prinzi un spațiu rătăcit la capătul unei linii sau un tab acolo unde fișierul
de configurare voia spații. `settings.txt` din folderul de exercițiu de mai jos arată
bine cu `cat`; uită-te la el cu `-A`:

```playground
hidden
```

```bash
cat -A settings.txt
```

```text
name = shop $
^Iport = 80$
$
$
$
colour = blue$
```

Acum vezi tot: un spațiu înainte de `$` pe prima linie, un tab la începutul celei de-a
doua și trei linii goale. `cat -s settings.txt` le strânge pe cele trei într-una.

---

## Misiune: Linia 137

Una dintre notițele adminilor spune pe ce linie a unui fișier lung de configurare stă
cheia conturilor HX. Citește notița, apoi arată acea linie împreună cu numărul ei.

**Rezultat așteptat**

Linia cu cheia e pe ecran, cu numărul ei în față, așa cum spunea notița.
