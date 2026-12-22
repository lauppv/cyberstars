```message
Omar: Minus cincizeci noaptea. Minus cincizeci la amiază. Minus cincizeci lângă motorul cald. Iar Dusty nu s-a mișcat toată ziua. Crede că i-a înghețat unsoarea și așteaptă un moment cald care nu mai vine.
Ines: Am schimbat un lucru mărunt în formulă. Arăta mai frumos.
```

Un senzor care spune mereu același lucru e foarte suspect. Lumea reală nu stă niciodată
atât de nemișcată. Ori s-a slăbit firul, ori programul aruncă citirea undeva pe drum.

Cum afli care din ele e? Urmărește numărul pas cu pas și uită-te la el după fiecare. Ines
a făcut deja jumătate din muncă. Programul ei trimite și citirea brută, iar aceasta e
bună: urcă și coboară odată cu temperatura. Deci firul e bun și senzorul e bun. Numărul se
pierde în formulă.

### Ce rămâne dintr-o pizza

Împarte 7 pizze la 2 oameni. Fiecare primește trei și jumătate. Acum întreabă cipul:

```cpp run
void setup() {
  Serial.begin(9600);
  Serial.println(7 / 2);
  Serial.println(7 / 2.0);
  float jumatate = 7 / 2;
  Serial.println(jumatate);
}

void loop() {
}
```

Primul răspuns e 3. Când ambele numere sunt întregi, cipul împarte în numere întregi, iar
restul e aruncat. Al doilea e `3.50`. Unul dintre cele două numere are punct, așa că acum
cipul calculează și cu partea de după virgulă.

Al treilea e capcana. În stânga e un `float` și tot primești `3.00`. Cipul calculează întâi
partea dreaptă, cu numere întregi, și obține 3. Abia apoi se uită unde să îl pună.
Jumătatea dispăruse deja.

### Ce se întâmplă cu un număr mic?

Acum ia un număr mic și împarte-l la unul mare, ambele întregi. De exemplu, 61 / 1023.
Răspunsul adevărat este 0,06. Ce păstrează cipul din el?

Iar dacă înmulțești asta cu 5 sau cu un milion, ce obții?

---

## Misiune: Dă-i lui Omar vremea înapoi

Acesta e programul. E al tău, din lecția trecută, cu formula mai frumoasă a lui Ines:
trimite citirea și gradele și merge când e mai cald de -30. Formula are în ea toate
numerele corecte și totuși spune mereu -50. Repar-o, astfel încât Dusty să trimită temperatura
adevărată și să meargă din nou. Două caractere sunt de ajuns.

**Rezultat așteptat**

Al doilea număr de pe fiecare rând urmează temperatura, cam -20 într-o zi obișnuită, iar
Dusty merge. Într-o dimineață rece așteaptă și pornește când se mai încălzește.

```found-in
Un număr întreg împărțit la unul mai mare dă zero, fără niciun avertisment. Toți pățim asta o dată.
- calculator: Un calculator de buzunar arată mereu partea de după virgulă. Majoritatea programelor, nu.
- gamepad: Un joc în care ai câștigat 3 runde din 4 poate arăta „0%” din același motiv.
```
