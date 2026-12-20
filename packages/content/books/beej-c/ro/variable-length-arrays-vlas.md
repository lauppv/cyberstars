# 30 Array-uri de lungime variabilă (VLA-uri) {#30-variable-length-arrays-vlas}

C îți oferă un mod de a declara un array a cărui mărime e stabilită la
rulare. Asta îți dă avantajele mărimii dinamice, stabilite la rulare, pe care
le ai cu `malloc()`, dar fără să trebuiască să-ți faci griji că trebuie să
eliberezi memoria cu `free()` după aceea.

Acum, multă lume nu iubește VLA-urile. Au fost interzise în kernelul Linux,
de exemplu. O să intrăm mai mult în motivele astea
[mai târziu](#309-general-issues).

Asta e o funcționalitate opțională a limbajului. Macro-ul `__STDC_NO_VLA__`
e setat la `1` dacă VLA-urile *nu* sunt prezente. (Erau obligatorii în C99,
iar apoi au devenit opționale în C11.)

```c
#if __STDC_NO_VLA__ == 1
   #error Sorry, need VLAs for this program!
#endif
```

Dar cum nici GCC, nici Clang nu se obosesc să definească macro-ul ăsta, s-ar
putea să nu te ajute prea mult.

Hai să ne scufundăm mai întâi cu un exemplu, iar apoi o să căutăm dracul
ascuns în detalii.

## 30.1 Noțiunile de bază {#301-the-basics}

Un array normal e declarat cu o mărime constantă, așa:

```c
int v[10];
```

Dar cu VLA-urile putem folosi o mărime stabilită la rulare ca să setăm
array-ul, așa:

```c
int n = 10;
int v[n];
```

Acum, asta pare același lucru și în multe privințe chiar este, dar îți dă
flexibilitatea să calculezi mărimea de care ai nevoie și apoi să obții un
array de exact mărimea aia.

Hai să-i cerem utilizatorului să introducă mărimea array-ului și apoi să
păstrăm în fiecare element al array-ului indexul înmulțit cu 10:

```c numbers
#include <stdio.h>

int main(void)
{
    int n;
    char buf[32];

    printf("Enter a number: "); fflush(stdout);
    fgets(buf, sizeof buf, stdin);
    n = strtoul(buf, NULL, 10);

    int v[n];

    for (int i = 0; i < n; i++)
        v[i] = i * 10;

    for (int i = 0; i < n; i++)
        printf("v[%d] = %d\n", i, v[i]);
}
```

(Pe linia 8 am un `fflush()` care ar trebui să forțeze afișarea liniei, deși
nu am un caracter de linie nouă la sfârșit.)

Linia 12 e cea în care declarăm VLA-ul – odată ce execuția trece de linia
aia, mărimea array-ului e setată la cât era `n` în momentul ăla. Lungimea
array-ului nu poate fi schimbată mai târziu.

Poți pune și o expresie între paranteze drepte:

```c
int v[x * 100];
```

Câteva restricții:

- Nu poți declara un VLA cu domeniu de vizibilitate de fișier și nu poți face
  unul `static` cu domeniu de vizibilitate de bloc[^1].
- Nu poți folosi o listă de inițializare ca să inițializezi array-ul.

În plus, dacă introduci o valoare negativă pentru mărimea array-ului, ai
comportament nedefinit – în universul ăsta, cel puțin.

## 30.2 `sizeof` și VLA-urile {#302-sizeof-and-vlas}

Ne-am obișnuit ca `sizeof` să ne dea mărimea în bytes a oricărui obiect,
inclusiv a array-urilor. Iar VLA-urile nu fac excepție.

Diferența principală e că `sizeof` pe un VLA e executat la *rulare*, pe când
pe o variabilă de mărime nevariabilă e calculat la *compilare*.

Dar folosirea e aceeași.

Poți chiar să calculezi numărul de elemente dintr-un VLA cu trucul obișnuit
pentru array-uri:

```c
size_t num_elems = sizeof v / sizeof v[0];
```

Din linia de mai sus reiese ceva subtil și corect: aritmetica pointerilor
merge exact cum te-ai aștepta la un array obișnuit. Așa că folosește-o cât
te ține inima:

```c numbers
#include <stdio.h>

int main(void)
{
    int n = 5;
    int v[n];

    int *p = v;

    *(p+2) = 12;
    printf("%d\n", v[2]);  // 12

    p[3] = 34;
    printf("%d\n", v[3]);  // 34
}
```

La fel ca la array-urile obișnuite, poți folosi paranteze cu `sizeof()` ca să
obții mărimea unui VLA ipotetic, fără să declari de fapt unul:

```c
int x = 12;

printf("%zu\n", sizeof(int [x]));  // Prints 48 on my system
```

## 30.3 VLA-uri multidimensionale {#303-multidimensional-vlas}

Poți face liniștit tot felul de VLA-uri cu una sau mai multe dimensiuni
setate printr-o variabilă

```c
int w = 10;
int h = 20;

int x[h][w];
int y[5][w];
int z[10][w][20];
```

Din nou, le poți parcurge exact cum ai parcurge un array obișnuit.

## 30.4 Cum dai funcțiilor VLA-uri unidimensionale {#304-passing-one-dimensional-vlas-to-functions}

Să dai unei funcții un VLA unidimensional poate să nu difere deloc de a-i da
un array obișnuit. Pur și simplu o faci.

```c numbers
#include <stdio.h>

int sum(int count, int *v)
{
    int total = 0;

    for (int i = 0; i < count; i++)
        total += v[i];

    return total;
}

int main(void)
{
    int x[5];   // Standard array

    int a = 5;
    int y[a];   // VLA

    for (int i = 0; i < a; i++)
        x[i] = y[i] = i + 1;

    printf("%d\n", sum(5, x));
    printf("%d\n", sum(a, y));
}
```

Dar e ceva mai mult de atât. Îi poți spune lui C și că array-ul e un VLA de o
anumită mărime, dând-o pe aceasta mai întâi și apoi folosind-o ca dimensiune
în lista de parametri:

```c
int sum(int count, int v[count])
{
    // ...
}
```

Apropo, există câteva moduri de a scrie un prototip pentru funcția de mai sus;
unul dintre ele folosește un `*`, dacă nu vrei să numești explicit valoarea
din VLA. Arată doar că tipul e un VLA, spre deosebire de un pointer obișnuit.

Prototipuri pentru VLA-uri:

```c
void do_something(int count, int v[count]);  // With names
void do_something(int, int v[*]);            // Without names
```

Din nou, chestia aia cu `*` merge doar în prototip – în funcția propriu-zisă
va trebui să pui mărimea explicit.

Acum – *hai să devenim multidimensionali*! Aici începe distracția.

## 30.5 Cum dai funcțiilor VLA-uri multidimensionale {#305-passing-multi-dimensional-vlas-to-functions}

Același lucru ca la a doua formă pentru VLA-urile unidimensionale, de mai
sus, dar de data asta dăm două dimensiuni și le folosim.

În exemplul următor construim o matrice cu tabla înmulțirii, de lățime și
înălțime variabile, și apoi o dăm unei funcții ca s-o afișeze.

```c numbers
#include <stdio.h>

void print_matrix(int h, int w, int m[h][w])
{
    for (int row = 0; row < h; row++) {
        for (int col = 0; col < w; col++)
            printf("%2d ", m[row][col]);
        printf("\n");
    }
}

int main(void)
{
    int rows = 4;
    int cols = 7;

    int matrix[rows][cols];

    for (int row = 0; row < rows; row++)
        for (int col = 0; col < cols; col++)
            matrix[row][col] = row * col;

    print_matrix(rows, cols, matrix);
}
```

### 30.5.1 VLA-uri parțial multidimensionale {#3051-partial-multidimensional-vlas}

Poți avea unele dimensiuni fixe și altele variabile. Să zicem că avem o
lungime de înregistrare fixă, de 5 elemente, dar nu știm câte înregistrări
sunt.

```c numbers
#include <stdio.h>

void print_records(int count, int record[count][5])
{
    for (int i = 0; i < count; i++) {
        for (int j = 0; j < 5; j++)
            printf("%2d ", record[i][j]);
        printf("\n");
    }
}

int main(void)
{
    int rec_count = 3;
    int records[rec_count][5];

    // Fill with some dummy data
    for (int i = 0; i < rec_count; i++)
        for (int j = 0; j < 5; j++)
            records[i][j] = (i+1)*(j+2);

    print_records(rec_count, records);
}
```

## 30.6 Compatibilitatea cu array-urile obișnuite {#306-compatibility-with-regular-arrays}

Pentru că VLA-urile sunt în memorie exact ca array-urile obișnuite, e perfect
permis să le dai unele în locul celorlalte… atâta timp cât dimensiunile se
potrivesc.

De exemplu, dacă avem o funcție care vrea anume un array de $3\times5$, îi
putem da totuși un VLA.

```c
int foo(int m[5][3]) {...}

\\ ...

int w = 3, h = 5;
int matrix[h][w];

foo(matrix);   // OK!
```

La fel, dacă ai o funcție cu VLA, îi poți da un array obișnuit:

```c
int foo(int h, int w, int m[h][w]) {...}

\\ ...

int matrix[3][5];

foo(3, 5, matrix);   // OK!
```

Totuși, atenție: dacă dimensiunile nu se potrivesc, probabil o să ai ceva
comportament nedefinit pe acolo.

## 30.7 `typedef` și VLA-urile {#307-typedef-and-vlas}

Poți face `typedef` pentru un VLA, dar comportamentul s-ar putea să nu fie cel
la care te aștepți.

Practic, `typedef` face un tip nou cu valorile așa cum erau în momentul în care
a fost executat `typedef`-ul.

Deci nu e atât un `typedef` al unui VLA, cât un nou tip de array de mărime
fixă, cu dimensiunile din momentul ăla.

```c numbers
#include <stdio.h>

int main(void)
{
    int w = 10;

    typedef int goat[w];

    // goat is an array of 10 ints
    goat x;

    // Init with squares of numbers
    for (int i = 0; i < w; i++)
        x[i] = i*i;

    // Print them
    for (int i = 0; i < w; i++)
        printf("%d\n", x[i]);

    // Now let's change w...

    w = 20;

    // But goat is STILL an array of 10 ints, because that was the
    // value of w when the typedef executed.
}
```

Deci se comportă ca un array de mărime fixă.

Dar tot nu poți folosi o listă de inițializare pe el.

## 30.8 Capcane la salturi {#308-jumping-pitfalls}

Trebuie să fii atent când folosești `goto` lângă VLA-uri, pentru că multe
lucruri nu sunt permise.

Iar când folosești `longjmp()`, e un caz în care ai putea avea scurgeri de
memorie cu VLA-urile.

Dar pe amândouă le vom trata în capitolele lor.

## 30.9 Probleme generale {#309-general-issues}

VLA-urile au fost interzise în kernelul Linux din câteva motive:

- Multe dintre locurile în care erau folosite ar fi trebuit să aibă pur și
  simplu mărime fixă.
- Codul din spatele VLA-urilor e mai lent (într-o măsură pe care majoritatea
  oamenilor n-ar observa-o, dar care contează într-un sistem de operare).
- VLA-urile nu sunt suportate în aceeași măsură de toate compilatoarele C.
- Mărimea stivei e limitată, iar VLA-urile stau pe stivă. Dacă un cod îi dă
  din greșeală (sau cu rea-intenție) o valoare mare unei funcții din kernel
  care alocă un VLA, s-ar putea întâmpla *Lucruri Rele*™.

Alți oameni de pe internet subliniază că nu ai cum să detectezi când alocarea
unui VLA eșuează, iar programele care au avut astfel de probleme probabil s-ar
prăbuși pur și simplu. Deși array-urile de mărime fixă au și ele aceeași
problemă, e mult mai probabil ca cineva să facă din greșeală un *VLA De Mărime
Neobișnuită* (VLA Of Unusual Size) decât să declare cumva din greșeală un
array de mărime fixă de, să zicem, 30 de megabytes.

[^1]: Asta din cauza felului în care VLA-urile sunt de obicei alocate pe
    stivă, pe când variabilele `static` sunt în heap. Iar toată ideea cu
    VLA-urile e că vor fi dealocate automat când cadrul de stivă e scos la
    sfârșitul funcției.
