```message
Ines: Mi-am scris singură întrerupătorul pentru roțile geamănului, cu așteptarea de care mi-ai spus, și tot nu merge bine! Când apăs butonul, Dusty pornește, cum trebuie. Apoi îi dau drumul și se oprește singur. Parcă ar număra o apăsare în plus.
```

Citește din nou mesajul, încet. Ines îți spune **când** merge prost, iar asta e jumătate din
răspuns. Dusty face ce trebuie când ea apasă. Se răzgândește când ea dă drumul butonului.

O descriere bună a unui bug valorează mult. „Nu merge” nu ajută pe nimeni. „E bine până dau
drumul butonului” arată spre un singur loc din program.

### Și eliberarea e o schimbare

În lecția trecută, metalul sărea când apăsai. Dar când dai drumul? Cele două bucăți se despart,
și o fac la fel de tremurat: despărțite, împreună, despărțite, împreună, despărțite.

```signal
caption: Dai drumul butonului. Fiecare LOW scurt arată ca o apăsare nouă
BUTON: LOW 3ms, HIGH 300us, LOW [200us], HIGH 400us, LOW [300us], HIGH 4ms
```

Privește desenul cu ochii unui program care caută „era HIGH, iar acum e LOW”. În imagine sunt
două astfel de locuri, și nimeni nu a apăsat nimic.

### Urmărește programul cu degetul

Când un program e mic, cea mai bună unealtă e degetul tău. Pune-l pe prima linie din `loop()` și
joacă-te de-a cipul. Scrie pe hârtie valoarea fiecărei variabile și schimb-o când o schimbă
programul. Fă asta pentru o apăsare, apoi pentru o eliberare.

La fiecare pas întreabă-te: așteaptă cipul aici până se liniștește butonul? La apăsare,
răspunsul e da. La eliberare, află tu.

Merge încet și pare puțin caraghios. Dar găsește bug-uri pe care o oră de ghicit nu le găsește.

---

## Misiune: O apăsare, numărată o dată

Acesta e programul lui Ines. Găsește momentul în care tremuratul încă se poate strecura înăuntru
și închide-i ușa. Poți face asta adăugând o linie sau mutând una.

**Rezultat așteptat**

Prima apăsare îl pornește pe Dusty, iar el merge mai departe când dai drumul butonului.
Următoarea apăsare îl oprește în fața stâncii, iar când dai drumul nu se schimbă nimic.

```found-in
Să numeri același lucru de două ori e o problemă veche, cu sau fără butoane.
- door: O ușă care numără vizitatorii nu trebuie să te numere din nou când faci un pas înapoi.
- bike: Un calculator de bicicletă care numără de două ori rotirile roții arată viteza dublă.
```
