Mihai își duce sora mai mică la școală în fiecare dimineață. Mașina are un player vechi de muzică, iar el vrea să-l schimbe cu un program al lui. El ascultă melodii, ea vrea podcastul ei de știință, iar cele două nu trebuie să se amestece niciodată. Amestecarea ar trebui să fie la întâmplare, dar să dea din nou aceeași ordine când găsesc una care le place. În Java, asta e o treabă pentru o clasă generică: un singur `Playlist`, scris o dată, care ține melodiile într-o listă și episoadele de podcast în alta și prin care poate trece o buclă `for`.

**Cum funcționează.** Programul citește rânduri și răspunde imediat la fiecare. Iată o sesiune așa cum o vezi în caseta cu rezultatul când rulezi un program terminat. După fiecare rând pe care îl tastezi vine răspunsul:

```text
melodie|Blinding Lights|The Weeknd|3:20
Am adaugat in muzica: The Weeknd - Blinding Lights
melodie|Hips Don't Lie|Shakira|3:35
Am adaugat in muzica: Shakira - Hips Don't Lie
melodie|Bohemian Rhapsody|Queen|5:55
Am adaugat in muzica: Queen - Bohemian Rhapsody
melodie|Levitating|Dua Lipa|3:23
Am adaugat in muzica: Dua Lipa - Levitating
melodie|Yellow|Coldplay|4:29
Am adaugat in muzica: Coldplay - Yellow
episod|De ce e cerul albastru|Ora de stiinta|12|28:40
Am adaugat in podcasturi: Ora de stiinta #12: De ce e cerul albastru
episod|Gauri negre|Ora de stiinta|13|41:05
Am adaugat in podcasturi: Ora de stiinta #13: Gauri negre
reda muzica
1. The Weeknd - Blinding Lights (3:20)
2. Shakira - Hips Don't Lie (3:35)
3. Queen - Bohemian Rhapsody (5:55)
4. Dua Lipa - Levitating (3:23)
5. Coldplay - Yellow (4:29)
Total 20:42
amesteca muzica 7
1. The Weeknd - Blinding Lights (3:20)
2. Queen - Bohemian Rhapsody (5:55)
3. Dua Lipa - Levitating (3:23)
4. Coldplay - Yellow (4:29)
5. Shakira - Hips Don't Lie (3:35)
Total 20:42
incape muzica 12:00
1. The Weeknd - Blinding Lights (3:20)
2. Shakira - Hips Don't Lie (3:35)
3. Dua Lipa - Levitating (3:23)
3 piese, 10:18 din 12:00
statistici
muzica: 5 piese, 20:42, cea mai lunga: Queen - Bohemian Rhapsody
podcasturi: 2 piese, 1:09:45, cea mai lunga: Ora de stiinta #13: Gauri negre
sterge muzica 3
Am sters Queen - Bohemian Rhapsody
reda muzica
1. The Weeknd - Blinding Lights (3:20)
2. Shakira - Hips Don't Lie (3:35)
3. Dua Lipa - Levitating (3:23)
4. Coldplay - Yellow (4:29)
Total 14:47
iesire
La revedere
```

Comenzile:

| Comanda                                | Ce face                                                         |
| -------------------------------------- | --------------------------------------------------------------- |
| `melodie\|titlu\|artist\|m:ss`         | adaugă o melodie în `muzica`                                    |
| `episod\|titlu\|emisiune\|numar\|m:ss` | adaugă un episod de podcast în `podcasturi`                     |
| `reda <lista>`                         | redă o listă în ordine                                          |
| `amesteca <lista> <samanta>`           | o redă într-o ordine amestecată, aceeași pentru aceeași sămânță |
| `incape <lista> <m:ss>`                | piesele care încap în atâta timp                                |
| `statistici`                           | numere despre amândouă listele                                  |
| `sterge <lista> <numar>`               | scoate o piesă                                                  |
| `iesire`                               | oprește programul                                               |

Câteva cuvinte pe care le vei întâlni:

| Cuvântul       | Ce înseamnă                                                                                    |
| -------------- | ---------------------------------------------------------------------------------------------- |
| piesă          | o melodie sau un episod                                                                        |
| `m:ss`         | o durată: minute, două puncte și secunde sub 60, ca `3:20`                                     |
| sămânță        | numărul care decide o ordine amestecată. Aceeași sămânță dă mereu aceeași ordine               |
| clasă generică | o clasă scrisă o dată cu un parametru de tip, ca `Playlist<T>`, care merge pentru multe tipuri |

**Ca să încerci programul**, apasă Rulează, apoi tastează sau lipește rândurile în caseta cu rezultatul. `iesire` oprește programul.

Construiește programul pas cu pas, într-un singur `Main.java`. Bifează un pas când programul tău face ce cere pasul. Când crezi că e gata, apasă **Rulează testele**: testele umplu alte liste. Dacă trec toate, ai terminat proiectul.

## Piese

Citește fiecare rând cu un `Scanner` (`nextLine()`) până la `iesire`, și atunci afișează `La revedere`.

Vin două feluri de piese, câte una pe fiecare rând, cu `|` între părțile lor:

```text
melodie|Blinding Lights|The Weeknd|3:20
episod|Gauri negre|Ora de stiinta|13|41:05
```

O melodie are un titlu, un artist și o durată. Un episod are un titlu, o emisiune, un număr și o durată. Scrie o interfață `Track` cu ce au amândouă (titlul, durata în secunde și o etichetă de afișat) și câte o clasă (sau un `record`) pentru fiecare fel:

```text
Am adaugat in muzica: The Weeknd - Blinding Lights
Am adaugat in podcasturi: Ora de stiinta #13: Gauri negre
```

- un rând cu `|` care nu are niciuna dintre aceste două forme afișează `Foloseste melodie|titlu|artist|m:ss sau episod|titlu|emisiune|numar|m:ss`
- o durată care nu e minute, două puncte și secunde sub 60 afișează `Nu e o durata: 3:75`

## O singură clasă pentru amândouă listele

Scrie `Playlist<T extends Track>`: o clasă generică ce ține un `List<T>`, cu `add`, `remove` și `size`. Apoi fă două:

```java
Playlist<Song> music = new Playlist<>("muzica");
Playlist<Episode> podcasts = new Playlist<>("podcasturi");
```

Acum compilatorul nu te lasă să pui un episod în `muzica`: parametrul de tip le ține separate, iar tu nu trebuie să verifici nimic.

O comandă cu o listă care nu e `muzica` sau `podcasturi` afișează `Listele sunt muzica si podcasturi`.

## Treci prin ea cu for

Fă ca `Playlist` să implementeze `Iterable<T>`. Metoda ei `iterator()` dă piesele în ordine, iar atunci `for (T track : playlist)` merge pe ea.

`reda <lista>` afișează fiecare piesă cu un număr, apoi durata totală:

```text
reda muzica
1. The Weeknd - Blinding Lights (3:20)
2. Shakira - Hips Don't Lie (3:35)
3. Queen - Bohemian Rhapsody (5:55)
Total 12:50
```

O durată de o oră sau mai mult se afișează ca `1:09:45`. O listă goală afișează `Nimic de redat`.

## Amestecare care se repetă

`amesteca <lista> <samanta>` redă piesele într-o ordine amestecată. Doar sămânța decide ordinea (un număr întreg de la 0 la 2147483647), așa că aceeași sămânță dă mereu aceeași ordine.

Dă-i lui `Playlist` o metodă care întoarce un `Iterator<T>` peste o copie amestecată a listei, făcută așa:

1. pornește cu `state` egal cu sămânța și copiază lista
2. pentru fiecare loc `i`, de la ultimul în jos până la 1: calculează numărul următor, `state = (state * 1103515245 + 12345) % 2147483648`, ia `j = state % (i + 1)` și schimbă între ele piesele de pe `i` și `j`

Folosește `long` pentru `state`, altfel înmulțirea trece de ce poate ține un `int`. Apoi afișează piesele amestecate exact ca `reda`.

Așa le dau jocurile tuturor aceleași niveluri „la întâmplare”: întâmplarea vine dintr-o formulă și o sămânță.

## Încape în drum

Drumul până la școală durează 12 minute. `incape <lista> <m:ss>` trece prin piese în ordine. Păstrează fiecare piesă care încă încape în timpul rămas și le sare pe cele care nu încap:

```text
incape muzica 12:00
1. The Weeknd - Blinding Lights (3:20)
2. Shakira - Hips Don't Lie (3:35)
3. Dua Lipa - Levitating (3:23)
3 piese, 10:18 din 12:00
```

Când nu încape nimic, afișează `Nu incape nimic`.

## Metode generice

`statistici` descrie amândouă listele cu aceleași două metode, scrise o dată pentru orice fel de piesă:

```java
static <T extends Track> int total(Iterable<T> list)
static <T extends Track> T longest(Iterable<T> list)
```

```text
muzica: 5 piese, 20:42, cea mai lunga: Queen - Bohemian Rhapsody
podcasturi: 2 piese, 1:09:45, cea mai lunga: Ora de stiinta #13: Gauri negre
```

Când două piese sunt cele mai lungi, ia-o pe prima. Pentru o listă goală, lasă deoparte partea cu cea mai lungă: `podcasturi: 0 piese, 0:00`. Pentru o singură piesă scrie `1 piesa`, iar de la 20 în sus punem „de”: `20 de piese`.

La final:

- `sterge <lista> <numar>` scoate o piesă: `Am sters Queen - Bohemian Rhapsody`. Dacă nu există acea piesă, afișează `Nu exista piesa 9 in muzica`
- o comandă cu cuvinte greșite afișează cum se folosește: `Folosire: reda <lista>`, `Folosire: amesteca <lista> <samanta>`, `Folosire: sterge <lista> <numar>` sau `Folosire: incape <lista> <m:ss>`
- un număr care nu e număr afișează `Nu e numar: x`
- orice altceva afișează `Comanda necunoscuta: sari`
