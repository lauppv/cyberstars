# Liste înlănțuite în C {#c-linked-lists}

## 11.1 Introducere {#111-introduction}

O listă înlănțuită este un alt fel de a strânge la un loc mai multe instanțe ale unui tip de date. Față de array-uri, listele înlănțuite au avantajul că nu cer memorie contiguă pentru colecție și că permit reordonarea ușoară a colecției, prin simpla interschimbare a unor pointeri. Cum vom vedea mai târziu, listele înlănțuite sunt și foarte flexibile când vine vorba de adăugat sau șters elemente din colecție. Partea proastă este că listele înlănțuite cer ceva mai multă memorie decât array-urile (fiindcă trebuie inclus și spațiul pentru pointeri), iar array-urile oferă acces rapid, mereu la fel, la orice membru al lor (la listele înlănțuite trebuie „să mergi de-a lungul” listei ca să ajungi la un anumit membru). Ca să creezi o listă înlănțuită, incluzi în definiția structurii un pointer către tipul structurii. După ce sunt create instanțele tipului de structură, le legi una de alta punând adresele potrivite în câmpul pointer.

Mai jos este un exemplu grafic, cu patru instanțe ale unei structuri:

![Patru structuri, A, B, C și D. Pointerul lui A conține adresa lui B, al lui B adresa lui C, al lui C adresa lui D, iar al lui D este 0](pictures/figure-11-1.svg "Figura 11.1, listă înlănțuită")

Imaginează-ți că fiecare structură are 100 de bytes. Să presupunem și că `A` se află la adresa de memorie 1000 (ocupând de la 1000 la 1099), `B` la adresa 2000, `C` la 3000, iar `D` la 4000. Fiecare structură conține un pointer către următoarea din listă. `A` conține un pointer către adresa lui `B`, `B` către `C` și așa mai departe. De exemplu, valoarea pointerului lui `A` este 2000 (adresa de memorie a lui `B`), iar valoarea pointerului lui `C` este 4000 (adresa lui `D`).

Observă că `&A` este începutul listei și că ultimul element arată că nu mai urmează nimic prin faptul că pointerul lui este `0`. Mai mult, aceste patru elemente ar putea fi legate în orice fel, schimbând pur și simplu valorile pointerilor. În sfârșit, elementele `A`, `B`, `C` și `D` pot sta oriunde în harta memoriei; nu trebuie să fie contigue. În schimb, dacă am face un array din aceste structuri, ele ar trebui să fie așezate în memorie una după alta, ca să poată fi indexate corect. Adică, dacă `A` s-ar afla la adresa 1000, `B` ar trebui să fie la 1100, `C` la 1200, iar `D` la 1300, fiindcă au câte 100 de bytes fiecare[^1]. Dacă ai vrea să rearanjezi structurile (de exemplu, să le sortezi), să adaugi unele noi sau să ștergi din cele existente, cu un array ar fi destul de mult de lucru. Treburile astea sunt mult mai ușoare cu o listă înlănțuită, pentru că nu umblăm la structurile în sine, ci doar la pointerii lor.

## 11.2 Exemplu de listă înlănțuită {#112-linked-list-example}

Acum, un exemplu concret. O definiție tipică de structură poate arăta cam așa:

```c
struct Marmot (
	struct Marmot *NextMarmot;
	float Age;
	float Weight;
};
```

Am putea declara trei instanțe de marmote (Marmot) și le-am putea lega între ele astfel:

```c
struct Marmot Larry = { 0, 3.4,  19.7 };
struct Marmot Jane = { &Larry, 2.5, 13.1 };
struct Marmot Felix = { &Jane, 2.9, 15.6 };
```

`Felix` este la începutul listei, iar `Larry` este la sfârșit. Observă că elementele trebuie declarate în ordine inversă, fiindcă lucrul la care se referă pointerul trebuie să existe înainte de atribuire (adică `Jane` trebuie să existe pentru ca `Felix` să poată folosi adresa lui `Jane`). De obicei se declară și un pointer folosit drept capul listei. Astfel, am putea adăuga și:

```c
struct Marmot *MarmotList = &Felix;
```

Prin urmare, următoarele sunt adevărate:

`Felix.NextMarmot` arată către `Jane`\
`MarmotList->NextMarmot` arată către `Jane`\
`Jane.NextMarmot` arată către `Larry`\
`MarmotList->NextMarmot->NextMarmot` arată către `Larry`\
`Larry.NextMarmot` este `0`\
`MarmotList->NextMarmot->NextMarmot->NextMarmot` este `0`

Ultima linie, cu pointeri către pointeri, nu e foarte practică. Ca să scăpăm de asta, putem folosi un pointer temporar. Mai jos este un exemplu de funcție care primește ca argument capul unei liste de `Marmot` și apoi afișează vârstele tuturor `Marmot`-elor din listă.

```c
void PrintMarmotAges( struct Marmot *top )
{
	struct Marmot *temp;

	temp = top; /* initialize pointer to top of list */

	while( temp ) /* true only if marmot exists */
	{
		printf( "%f\n", temp->Age );
		temp = temp->NextMarmot );
	}
}
```

Ar fi apelată așa:

```c
PrintMarmotAges( MarmotList );
```

Observă că, în cazul acesta, am fi putut refolosi `top`, în loc de variabila locală `temp`. Dacă însă capul listei va fi necesar pentru altceva în funcție, atunci e nevoie de variabila locală (fiindcă `temp = temp->NextMarmot` șterge, de fapt, valoarea anterioară a lui `temp`, pierdem capul listei pe măsură ce mergem de-a lungul ei).

## 11.3 Exercițiu {#113-exercise}

Un tranzistor bipolar poate fi descris (parțial) cu următoarele informații: un număr de piesă (cum ar fi „2N3904”), un beta tipic și valorile maxime pentru Pd, Ic și BVceo. Folosind datele de mai jos, creează un program care îi permite utilizatorului să caute componentele care îndeplinesc o cerință minimă dată pentru beta, Pd, Ic sau BVceo. Componentele care îndeplinesc cerința ar fi afișate într-un tabel (cu toate câmpurile de date). Dacă nicio componentă nu îndeplinește cerința, trebuie afișat în schimb un mesaj potrivit. De exemplu, un utilizator ar putea căuta componentele care au un Pd de cel puțin 25 de wați. Ar fi afișate toate componentele cu Pd >= 25.0.

| `Device` | `Beta` | `Pd(W)` | `Ic(A)` | `BVceo(V)` |
| --- | --- | --- | --- | --- |
| `2N3904` | `150` | `.35` | `.2` | `40` |
| `2N2202` | `120` | `.5` | `.3` | `35` |
| `2N3055` | `60` | `120` | `10` | `90` |
| `2N1013` | `95` | `50` | `4` | `110` |
| `MPE106` | `140` | `15` | `1.5` | `35` |
| `MC1301` | `80` | `10` | `.9` | `200` |
| `ECG1201` | `130` | `1.3` | `1.1` | `55` |

[^1]: Indexarea unui array funcționează înmulțind pur și simplu valoarea indexului cu dimensiunea unui element și folosind apoi rezultatul ca offset față de adresa de început. Astfel, în exemplul acesta, item\[2\] (adică `C`) se găsește înmulțind indexul 2 cu dimensiunea de 100 de bytes, ceea ce dă un offset de 200 față de locația de început, adresa 1000, adică 1200. Amintește-ți că item\[0\] este `A`, item\[1\] este `B`, iar item\[2\] este `C`.
