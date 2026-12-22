```message
Ines: Lumina clipește, foarte frumos. Dar butonul tot așteaptă 20 de milisecunde din cauza tremuratului. E doar o clipă, știu. Putem scăpa și de acest ultim pui de somn?
Omar: Și dă-mi înapoi întrerupătorul de la geamăn: o apăsare și Dusty merge, la următoarea se oprește. De data asta, cu lumina clipind tot timpul.
```

Ai vindecat tremuratul cu răbdare: vezi o schimbare, aștepți, citești din nou. Cât timp
așteaptă Dusty, așteaptă totul. Cu un singur buton, e în regulă. Cu zece butoane și două
motoare, nu mai e.

### Ignoră zgomotul

Iată și un alt fel de a privi lucrurile. Când pinul se schimbă după multă liniște,
schimbarea e adevărată: cineva a apăsat. Salturile haotice vin abia **după** aceea, timp de
câteva milisecunde. Așadar:

1. Pinul s-a schimbat, iar ultima schimbare a fost demult? Crede-l. Ține minte ora.
2. Pinul s-a schimbat, dar ultima schimbare a fost chiar acum? E doar tremuratul. Uită-te în
   altă parte.

Gândește-te la o sonerie. Sună, te duci și deschizi. Dacă mai sună o dată în aceeași
secundă, nu crezi că a venit un al doilea musafir.

În cod trebuie să ții minte două lucruri: starea în care crezi și momentul în care te-ai
răzgândit ultima dată. Iată ideea cu un număr în locul butonului. Programul crede o
schimbare doar dacă a trecut o secundă întreagă de la ultima:

```cpp run
int crezut = 0;
unsigned long schimbatLa = 0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  int vazut = random(0, 2);
  if (vazut != crezut && millis() - schimbatLa >= 1000) {
    crezut = vazut;
    schimbatLa = millis();
    Serial.print("Acum cred ");
    Serial.println(crezut);
  }
}
```

`random(0, 2)` sare tot timpul între 0 și 1, mult mai rău decât orice buton. Și totuși, ce
se afișează e liniștit.

Pentru buton ajung 20 de milisecunde. Iar în interiorul lui `if`, când tocmai te-ai
răzgândit, poți întreba: starea nouă e LOW? Atunci a început o apăsare, și acesta e momentul
în care o numeri și pornești sau oprești roțile. Un `bool` ține minte dacă Dusty merge, ca
în întrerupătorul pe care l-ai făcut pentru geamăn: îl întorci cu `!`, apoi pornești sau
oprești.

### Fiecare lucru la locul lui

Programul tău are acum două treburi, lumina și butonul. Niciuna nu știe de cealaltă. Pune-o
pe fiecare în funcția ei, `clipeste()` și `buton()`, iar `loop()` rămâne de numai două
rânduri. L-ai putea citi cu voce tare cuiva care n-a văzut cod în viața lui.

---

## Misiune: Clipește și numără

Programul tău are deja funcția `mergi()` din Partea 3. Două treburi în același timp:

- LED-ul clipește: jumătate de secundă aprins, jumătate de secundă stins.
- Fiecare apăsare a butonului e numărată și trimisă: `Apasari: 1`, `Apasari: 2` și tot așa.
  La început, Dusty stă pe loc. Prima apăsare îl pornește cu `mergi(150, 150)`, următoarea
  îl oprește cu `mergi(0, 0)` și tot așa.

Butonul tremură și când e apăsat, și când e lăsat.

**Rezultat așteptat**

Apasă de câte ori vrei. Nicio apăsare nu se pierde, niciuna nu e numărată de două ori, iar
lumina nu-și pierde niciodată ritmul. Apeși: Dusty merge. Apeși din nou, chiar și foarte
scurt: se oprește în fața stâncii.

```found-in
O mașinărie bună te aude și când are treabă.
- tv: Televizorul arată un film și tot aude fiecare apăsare pe telecomandă.
- gamepad: Un joc desenează o imagine nouă, pune muzică și îți simte degetele, toate odată.
- keyboard: Poți scrie în timp ce calculatorul tipărește.
```
