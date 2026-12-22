```message
Omar: F, B, S. Ca să-l duc pe Dusty pe lângă o singură stâncă, am trimis patruzeci de litere, una câte una, și am așteptat după fiecare. Pot să trimit tot drumul deodată?
```

Poți. Un drum întreg e un **traseu** (în engleză, „route”): un rând de litere, ca `FFFFBB`.
Patru pași înainte, doi înapoi. Dusty îi repetă lui Omar traseul înainte să plece, ca Omar
să vadă că a înțeles.

Dar traseul vine bucată cu bucată: întâi `F`, peste o milisecundă următorul `F`. Când
programul tău se uită în cutie, poate că a ajuns doar jumătate din traseu. Dacă răspunzi
acum, răspunzi la o jumătate de traseu.

De unde știi că un rând e complet? Gândește-te la cineva care îți dictează un număr de
telefon. Scrii cifră cu cifră și aștepți până când spune „asta e tot”. Pentru Dusty, „asta e
tot” e **linia nouă**, semnul invizibil de la sfârșitul unui rând.

### Adună literele

Ai nevoie de un loc în care să le scrii și de un număr care spune câte sunt:

```cpp
char linie[21];
int lungime = 0;
```

`linie` e un **array**, un șir de 21 de cutii pentru litere, de la `linie[0]` la
`linie[20]`. Fiecare literă ajunge în următorul loc liber, apoi `lungime` crește cu unu.

Când vine linia nouă, rândul e complet. Acum poți lucra cu el. Apoi pui `lungime` înapoi pe
0, iar rândul următor începe de la prima cutie.

### Unde se termină un text?

Mai e un lucru mic. Array-ul are 21 de cutii, iar traseul are poate șase litere. De unde
știe `Serial.println(linie)` unde să se oprească? Merge din cutie în cutie până găsește un
semn special, un **zero**. Nu cifra `'0'`, ci numărul 0, scris `'\0'`. Îl pui după ultima
literă și atunci ai un text, un **string**.

```cpp run
char planeta[10];

void setup() {
  Serial.begin(9600);
  planeta[0] = 'M';
  planeta[1] = 'A';
  planeta[2] = 'R';
  planeta[3] = 'S';
  planeta[4] = '\0';
  Serial.println(planeta);
  planeta[3] = '\0';
  Serial.println(planeta);
}

void loop() {
}
```

Un zero într-o cutie mai din față și cuvântul e mai scurt. `S` e tot acolo, dar nimeni nu
citește dincolo de zero.

### Mergi de-a lungul rândului

Programul tău poate merge din cutie în cutie la fel ca `println`: începe cu cutia 0 și
continuă până la zero.

```cpp
for (int i = 0; linie[i] != '\0'; i++) {
  pas(linie[i]);
}
```

`linie[i]` e litera din cutia `i`. Pentru `FFBB`, bucla rulează de patru ori, apoi găsește
zeroul și se oprește.

### Cutia e plină

Dacă Omar adoarme pe tastatură și trimite un rând cu 200 de litere? Array-ul are 21 de
cutii. Cipul nu te împiedică să scrii în cutia 57. Scrie acolo, peste altceva care n-avea
nicio legătură. Apoi se întâmplă lucruri ciudate, într-un loc în care nu te-ai uita
niciodată.

Așa că, înainte să pui o literă, întreabă dacă mai e loc. O cutie trebuie să rămână liberă
pentru zero: 20 de litere, iar cu zeroul fac 21. Deci un traseu nu are niciodată mai mult de
20 de pași, iar un deget înțepenit pe tastatura lui Omar nu-l poate trimite pe Dusty peste
tot câmpul.

---

## Misiune: Traseul

Programul tău are deja funcția `mergi()` din Partea 3 și încă una: `pas(litera)`. Pentru un
`F` face un pas scurt înainte, pentru un `B` un pas scurt înapoi, iar orice altă literă nu
face nimic.

Adună fiecare rând pe care îl primește Dusty. Imediat ce e complet, repetă-l:

```text
Route: FFFFBB
```

Apoi parcurge-l, câte un pas pentru fiecare literă, de la prima la ultima. Dacă un rând e
mai lung de **20 de litere**, păstrează primele 20 și uită restul.

**Rezultat așteptat**

Fiecare traseu se întoarce întreg, iar Dusty îl parcurge. Treizeci de `F`-uri la rând îl duc
pe Dusty doar 20 de pași, iar el se oprește în fața stâncii.

```found-in
Așteaptă până e complet, apoi citește: regula e valabilă pentru tot ce comunică.
- router: Datele de pe internet vin în bucăți, iar un calculator o așteaptă pe ultima.
- printer: O imprimantă așteaptă un rând întreg înainte să-și miște capul.
- phone: Când scrii un mesaj, nu-l vede nimeni până nu-l trimiți.
```
