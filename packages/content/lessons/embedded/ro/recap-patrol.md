```message
Omar: În seara asta, Dusty pleacă în patrulă. Merge printre stânci, clipește, îmi spune la fiecare două secunde că e în viață. Iar dacă apăs butonul, totul se oprește până apăs din nou.
Ines: Astea sunt patru lucruri deodată.
Omar: Știu. Nu-i așa că e grozav?
```

Patru lucruri deodată, cu un singur cip mic. La începutul cursului ai fi râs. Uită-te ce ai
acum:

- `millis()` e un ceas care nu se oprește niciodată. Acum minus atunci înseamnă cât a durat.
- O treabă fără așteptare: e timpul? Fă-o și ține minte când. Altfel, mergi mai departe.
- Fiecare treabă are ceasul ei și nimeni nu ține tura în loc.
- Dacă numeri, adună pasul la ora veche. Nu porni din nou de la acum.
- Stări: mereu exact una. Ce fac aici și ce mă scoate de aici?
- Fiecare `case` are nevoie de `break`-ul lui. Fiecare așteptare are nevoie de o limită.

### Desenează întâi

Câte stări are patrula asta? Gândește-te ce face butonul. Când Dusty merge și apeși, se
oprește. Când stă și apeși, pleacă. Sunt două stări, iar același buton duce dintr-una în
cealaltă.

Și ce se întâmplă cu restul? Mesajele vin în ambele stări. Lumina clipește doar în patrulă.
Căutatul stâncilor are rost doar când Dusty se mișcă. Notează totul într-un tabel mic
înainte să scrii cod. Durează trei minute și te scapă de o oră de muncă.

### Construiește ca pe o casă

Nu scrie tot programul înainte să apeși Rulează. Începe cu o singură treabă și testeaz-o.
Apoi următoarea. Dacă se strică ceva, știi că e ultimul lucru pe care l-ai adăugat. Ordinea o
alegi tu, dar mulți încep cu treaba care se vede cel mai ușor.

Pentru mers știi o regulă bună. E drumul liber? Mergi. E o stâncă mai aproape de 70 de
centimetri? Rotește-te pe loc, mereu în aceeași parte. O privire nouă la fiecare 50 de
milisecunde e de ajuns.

---

## Misiune: Patrula

- Dusty pleacă imediat în patrulă. Merge printre stânci și nu atinge niciuna.
- În patrulă, LED-ul clipește: un sfert de secundă aprins, un sfert stins.
- La fiecare **două secunde**, mereu, trimite de cât timp e treaz: `Timp: 2 s`, apoi
  `Timp: 4 s` și tot așa.
- O apăsare a butonului oprește patrula: roțile se opresc și LED-ul e stins. Încă o apăsare
  și Dusty merge mai departe.

**Rezultat așteptat**

Dusty șerpuiește printre stânci, clipește și raportează. Se oprește când apeși și pornește
mai departe când apeși din nou.

```found-in
Un program care face pe rând multe treburi mici e inima celor mai multe mașini din jurul tău.
- robot: Un robot aspirator merge, măsoară, aspiră și își ascultă butonul.
- car: Într-o mașină, cipuri mici fac sute de treburi, fiecare în ritmul ei.
- drone: O dronă își păstrează înălțimea, te ascultă și își supraveghează bateria.
```
