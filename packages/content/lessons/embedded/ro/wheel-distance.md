```message
Omar: 46 de pulsuri. Mulțumesc. Și cât înseamnă asta în ceva ce pot măsura cu rigla?
```

Știi deja trucul cu riglele. Trebuie să afli cât valorează **un singur** puls, iar restul e
înmulțire.

### De la roată la drum

Când o roată face o tură, înaintează exact cât are de jur împrejur. Pune o sfoară în
jurul unei farfurii, apoi întinde-o pe masă și vezi cât s-ar rostogoli farfuria.

Roțile lui Dusty au 26 de centimetri înălțime. De jur împrejur au de 3,14 ori mai
mult, adică 81,7 centimetri. O tură dă 20 de pulsuri, deci:

> un puls = 81,7 / 20 = 4,08 centimetri

Acesta e numărul de ținut minte. 10 pulsuri sunt 40,8 centimetri, iar un metru e între 24 și
25 de pulsuri.

```cpp run
float centimetri(int pulsuri) {
  return pulsuri * 4.08;
}

void setup() {
  Serial.begin(9600);
  for (int p = 0; p <= 50; p += 10) {
    Serial.print(p);
    Serial.print(" pulsuri: ");
    Serial.print(centimetri(p), 1);
    Serial.println(" cm");
  }
}

void loop() {
}
```

Rigla ta are semne doar din 4 în 4 centimetri. Deci Dusty nu-și poate ști drumul mai exact
de atât. Mai multe fante pe disc ar face-o mai bună.

### Care roată are dreptate?

Într-o curbă, partea stângă spune 187 de centimetri, iar partea dreaptă spune 94. Care
dintre ele e drumul roverului? Niciuna. Mijlocul lui Dusty e între ele, și la fel e și
drumul lui: ia **media** celor două părți.

Numără-le mereu pe amândouă. Dacă se desprinde un fir, îți dai seama, pentru că una dintre
părți spune dintr-odată zero.

Și dacă o roată patinează? Pe un deal abrupt sau în nisip moale, se învârte și nu ajunge
nicăieri. Discul numără oricum, iar harta ta arată un drum pe care Dusty nu l-a făcut
niciodată. Pe teren plat nu e o problemă. Pe dealuri, nu crede prea mult în număr.

Încă ceva: discul nu știe încotro se învârte. Înainte sau înapoi, dă aceleași pulsuri. Dacă
Dusty merge un metru înainte și unul înapoi, el numără doi metri. Pentru roțile lui e
adevărat, dar pentru harta ta, nu.

---

## Misiune: Kilometrul zero

Aici Dusty face o curbă timp de trei secunde, apoi se oprește. De două ori pe secundă,
trimite cât drum a făcut de la pornire, în centimetri. Doar numărul, câte unul pe rând.
Folosește media celor două părți.

Mersul nu trebuie să se oprească din cauza mesajelor, iar mesajele vin în continuare și când
Dusty stă pe loc.

**Rezultat așteptat**

Numerele cresc cât timp Dusty merge, apoi rămân la aceeași valoare, cam 140.

```found-in
Roțile care numără sunt cel mai vechi fel de a măsura un drum.
- car: Numărul de kilometri al unei mașini vine din turele roților ei.
- robot: Un robot aspirator numără turele roților lui ca să deseneze harta casei tale.
- printer: O imprimantă numără pași mici ca să știe cât a mișcat hârtia.
```
