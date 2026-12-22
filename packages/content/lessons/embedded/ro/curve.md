```message
Omar: E o stâncă frumoasă în dreapta lui Dusty. Aș vrea să o văd din toate părțile, într-o singură curbă lină, fără oprire. Ca o cameră într-un film.
```

Până acum ai mers în linie dreaptă și te-ai întors pe loc. Funcționează, dar e lent, iar
pozele ies mișcate. O curbă e mai lină. Ai văzut deja una, cu cele două pulsuri pe
osciloscop. Acum hai să facem curba pe care o **vrem**.

### Partea din interior are un drum mai scurt

Gândește-te la doi prieteni care se plimbă unul lângă altul în jurul unei fântâni. Cel de
lângă apă are un drum scurt. Cel din afară are un drum mai lung. Ca să rămână împreună,
prietenul din afară trebuie să meargă mai repede.

Cele două părți ale lui Dusty sunt cei doi prieteni. Într-o curbă la dreapta, partea
dreaptă este cea din interior. Ambele părți merg înainte, cea stângă puțin mai repede.

Cu cât mai repede? Depinde de cele două drumuri. Părțile lui Dusty sunt la 0,88 metri una
de alta, deci fiecare e la 0,44 metri de mijloc. Dacă mijlocul lui Dusty merge pe un cerc
cu raza de 2 metri:

- partea din exterior merge pe un cerc de 2 + 0,44 = 2,44 metri
- partea din interior merge pe un cerc de 2 - 0,44 = 1,56 metri

Drumul din interior este 1,56 / 2,44 = 0,64 din cel din exterior. Deci partea din interior
primește 0,64 din putere. Dacă partea din exterior are 200, cea din interior are nevoie
de 128. Iată curba asta, spre stânga:

```cpp run motors
void setup() {
  pinMode(4, OUTPUT);
  pinMode(5, OUTPUT);
  pinMode(6, OUTPUT);
  pinMode(7, OUTPUT);
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);

  analogWrite(5, 128);   // stanga: partea din interior
  analogWrite(6, 200);   // dreapta: partea din exterior
  delay(5000);
  analogWrite(5, 0);
  analogWrite(6, 0);
}

void loop() {
}
```

Puterile egale dau o linie dreaptă. Cu cât sunt mai diferite, cu atât cercul e mai mic.
Când partea din interior stă pe loc, Dusty se rotește în jurul ei.

### Cât timp?

Poți calcula și asta. O jumătate de cerc este de 3,14 ori raza. Viteza mijlocului lui
Dusty este media celor două părți. Puterea maximă înseamnă 0,9 metri pe secundă. Sau fă-o
invers: rulează programul, uită-te unde ajunge Dusty și schimbă timpul. Ambele sunt muncă
cinstită.

---

## Misiune: Jumătate de cerc

Stânca se află la 1,5 metri în dreapta lui Dusty. Mergi **jumătate de cerc** în jurul ei,
cu stânca în mijloc, și oprește-te pe partea cealaltă, la trei metri în dreapta punctului
de pornire. Nu o atinge și nu te opri pe drum.

**Rezultat așteptat**

Dusty ocolește stânca într-o singură curbă lină și ajunge pe partea cealaltă a ei, cu fața
înapoi.

```found-in
Într-o curbă, roțile din interior și cele din exterior nu se învârt niciodată cu aceeași viteză.
- car: O piesă dintre roțile mașinii o lasă pe cea din exterior să se învârtă mai repede decât cea din interior.
- train: Roțile de tren nu sunt plate, așa că cea din exterior parcurge un drum mai lung în curbă.
- tractor: Un tractor virează încetinind roata de pe o parte.
```
