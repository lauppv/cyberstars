```message
Ines: Am avut un coșmar azi-noapte. Dusty stătea pe spate ca un gândac și roțile i se învârteau în aer. Acolo sus nu e nimeni care să-l întoarcă.
```

Pe o pantă abruptă, pericolul e real. Dacă Dusty se înclină mai mult de **30 de grade**, se
răstoarnă, și misiunea s-a terminat. Așa că trebuie să observe din timp, cât încă se mai poate
opri.

Giroscopul nu simte doar cât de repede se rotește Dusty. Simte și cum se înclină, în două
direcții:

```text
tangaj:  botul in sus e peste zero, botul in jos e sub zero    registrele 0x07 si 0x08
ruliu:   partea dreapta in jos e peste zero, partea stanga     registrele 0x09 si 0x0A
         in jos e sub zero
```

Ridică-te și încearcă. Apleacă-te în față și în spate: ăsta e tangajul. Apleacă-te într-o parte:
ăsta e ruliul. Poți să cazi în oricare dintre direcțiile astea, așa că Dusty trebuie să fie atent
la amândouă.

### Patru bytes dintr-o dată

Cele patru registre sunt unul lângă altul. Spui de unde să înceapă, ceri patru bytes, iar piesa
merge din sertar în sertar. Apoi pui la loc împreună fiecare pereche:

```cpp run gyro
#include <Wire.h>

#define GYRO 0x42

int citesteNumar() {
  uint8_t sus = Wire.read();
  uint8_t jos = Wire.read();
  return (sus << 8) | jos;
}

void setup() {
  Wire.begin();
  Serial.begin(9600);
}

void loop() {
  Wire.beginTransmission(GYRO);
  Wire.write(0x03);
  Wire.endTransmission();
  Wire.requestFrom(GYRO, 4);
  int vitezaTangaj = citesteNumar();
  int vitezaRuliu = citesteNumar();

  Serial.print(vitezaTangaj / 10.0);
  Serial.print(" ");
  Serial.println(vitezaRuliu / 10.0);
  delay(500);
}
```

Programul ăsta citește cele două valori dinaintea lor: cât de **repede** se înclină Dusty. Acum
stă pe loc, pe teren plat, deci ambele sunt aproape de zero. Aproape, nu exact. Mereu există puțin
zgomot.

`citesteNumar` ia următorii doi bytes, oricare ar fi ei. O apelezi de două ori și ai două numere.
Funcția asta mică te scapă de a scrie aceeași deplasare de patru ori.

### Unde e limita?

Nu la 30. Când oprești roțile, Dusty mai merge puțin din inerție, și poate că acolo panta e și mai
abruptă. Lasă-ți loc. 15 grade e o limită bună. Și nu contează în ce direcție se înclină, deci
compară numărul fără semnul lui. Știi deja funcția pentru asta.

Dacă vrei, compară în zecimi: 15 grade înseamnă 150.

---

## Misiune: Cu grijă pe deal

Dusty merge înainte cu puterea **100**. Imediat ce se înclină mai mult de **15 grade**, în orice
direcție, se oprește și rămâne acolo. Pe pantele domoale trebuie să meargă mai departe.

Verifică de cel puțin zece ori pe secundă.

**Rezultat așteptat**

Dusty urcă dealurile domoale și se oprește pe cele abrupte, cu mult înainte să poată cădea.

```found-in
Multe mașini simt încotro e josul.
- phone: Telefonul rotește imaginea când îl întorci pe o parte.
- tractor: Tractorul își avertizează șoferul când câmpul e prea înclinat.
- drone: Drona simte de sute de ori pe secundă dacă se înclină, și corectează.
```
