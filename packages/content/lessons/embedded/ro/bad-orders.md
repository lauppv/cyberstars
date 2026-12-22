```message
Omar: Voiam să scriu DRIVE 100 și am scris DRIVE 10000. Mi-am dat seama când Dusty trecuse deja dealul. Ar putea, te rog, să mă întrebe dacă vorbesc serios?
```

Tot ce vine din afară poate fi greșit. Alunecă un deget. O furtună solară schimbă o literă.
Cineva apasă Enter prea devreme. Programul tău nu poate împiedica asta. Dar poate
**verifica** înainte să se miște.

Un rover bun nu crede niciodată un ordin doar pentru că a venit.

### Trei întrebări

1. **Știu cuvântul acesta?** Dacă nu, spune-o. Tăcerea e cel mai prost răspuns. Baza ar
   aștepta și n-ar ști dacă ordinul s-a pierdut.
2. **E posibil numărul?** Între 1 și 200 e în regulă. 10000 nu e.
3. **E măcar un număr?** La `DRIVE fast` („mergi repede”), `atoi` nu găsește nicio cifră și
   dă 0. Dacă 0 oricum nu e permis, a doua întrebare îl prinde și pe acesta. E un noroc, și
   e bine să știi că e doar noroc.

Doar dacă toate cele trei răspunsuri sunt da, Dusty se mișcă.

```cpp run
bool varstaBuna(const char text[]) {
  int varsta = atoi(text);
  return varsta >= 1 && varsta <= 120;
}

void verifica(const char text[]) {
  Serial.print(text);
  Serial.println(varstaBuna(text) ? ": OK" : ": ERROR");
}

void setup() {
  Serial.begin(9600);
  verifica("12");
  verifica("500");
  verifica("doisprezece");
  verifica("-3");
}

void loop() {
}
```

### Spune „nu” devreme

Uită-te cum scrie un programator cu experiență o astfel de funcție. Întâi vin toate motivele
să spui „nu”, unul câte unul, și fiecare încheie funcția cu `return`. Când ajungi la
ultimul rând, știi că totul e în regulă. Cazul bun stă singur la sfârșit și e ușor de citit.

### Două cuvinte ajung

`OK` și `ERROR`. Nu „Îmi pare rău, n-am putut înțelege ultimul tău mesaj”. Amintește-ți ce
ai învățat despre formate: și baza are un calculator, iar el vrea mereu aceleași cuvinte. Și
fiecare rând primește exact **un** răspuns, ca baza să poată număra.

Când spui `OK`? În lecția aceasta, imediat ce Dusty a înțeles ordinul, înainte să pornească.

---

## Misiune: Gândește întâi

Dusty știe trei ordine:

- `LED ON` aprinde lumina
- `LED OFF` o stinge
- `DRIVE` și un număr **de la 1 la 200** înseamnă mers înainte atâția centimetri

Răspunde la fiecare rând cu `OK` când ordinul e bun, apoi îndeplinește-l. Când nu e
bun, răspunde cu `ERROR` și nu face nimic.

`mergiCentimetri` e deja în programul tău.

**Rezultat așteptat**

Ordinele bune sunt îndeplinite. Cele greșite primesc un `ERROR`, iar Dusty nu se mișcă
niciun centimetru.

```found-in
Mașinile bune nu se încred în ce tastează oamenii.
- microwave: Un cuptor cu microunde nu pornește cât timp are ușa deschisă, orice ai apăsa.
- plane: Calculatorul unui avion refuză un viraj care i-ar rupe aripile.
- drill: O mașină dintr-o fabrică nu pornește când numărul nu are sens.
```
