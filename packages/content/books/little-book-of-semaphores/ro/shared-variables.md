# 7 Variabile partajate {#7-shared-variables}

De cele mai multe ori, majoritatea variabilelor din majoritatea thread-urilor sunt **locale**, adică aparțin unui singur thread și niciun alt thread nu le poate accesa. Cât timp e așa, problemele de sincronizare sunt puține, pentru că thread-urile pur și simplu nu interacționează.

Dar de obicei unele variabile sunt **partajate** între două sau mai multe thread-uri; acesta este unul dintre felurile în care thread-urile interacționează. De exemplu, un mod de a transmite informații între thread-uri este ca un thread să citească o valoare scrisă de alt thread.

Dacă thread-urile nu sunt sincronizate, nu putem spune, uitându-ne la program, dacă cel care citește va vedea valoarea scrisă de cel care scrie sau o valoare veche care era deja acolo. De aceea multe aplicații impun constrângerea ca cel care citește să nu citească decât după ce a scris cel care scrie. Aceasta este exact problema serializării din Secțiunea [5](serialization-with-messages.md).

Alte feluri în care interacționează thread-urile sunt scrierile concurente (două sau mai multe thread-uri care scriu) și actualizările concurente (două sau mai multe thread-uri care fac o citire urmată de o scriere). Următoarele două secțiuni tratează aceste interacțiuni. Cealaltă folosire posibilă a unei variabile partajate, citirile concurente, nu creează în general o problemă de sincronizare.

## 7.1 Scrieri concurente {#71-concurrent-writes}

În exemplul următor, `x` este o variabilă partajată accesată de două thread-uri care scriu.

```text numbers title="Thread A"
x = 5
print x
```

```text numbers title="Thread B"
x = 7
```

Ce valoare a lui `x` este afișată? Care este valoarea finală a lui `x` după ce s-au executat toate aceste instrucțiuni? Depinde de ordinea în care sunt executate instrucțiunile, numită **cale de execuție**. O cale posibilă este $a1 < a2 < b1$, caz în care programul afișează `5`, dar valoarea finală este `7`.

Provocare: Ce cale duce la afișarea lui `5` și la valoarea finală `5`?

Provocare: Ce cale duce la afișarea lui `7` și la valoarea finală `7`?

Provocare: Există o cale care duce la afișarea lui `7` și la valoarea finală `5`? Poți demonstra?

Să răspunzi la astfel de întrebări este o parte importantă a programării concurente: Ce căi sunt posibile și care sunt efectele posibile? Putem demonstra că un anumit efect (dorit) se produce sigur sau că un efect (nedorit) este imposibil?

## 7.2 Actualizări concurente {#72-concurrent-updates}

O actualizare este o operație care citește valoarea unei variabile, calculează o valoare nouă pe baza celei vechi și scrie valoarea nouă. Cel mai obișnuit fel de actualizare este o incrementare, în care valoarea nouă este valoarea veche plus unu. Exemplul următor arată o variabilă partajată, `count`, actualizată concurent de două thread-uri.

```text numbers title="Thread A"
count = count + 1
```

```text numbers title="Thread B"
count = count + 1
```

La prima vedere, nu e evident că aici ar fi o problemă de sincronizare. Există doar două căi de execuție și ele duc la același rezultat.

Problema este că aceste operații sunt traduse în limbaj mașină înainte de execuție, iar în limbaj mașină actualizarea are doi pași, o citire și o scriere. Problema se vede mai bine dacă rescriem codul cu o variabilă temporară, `temp`.

```text numbers title="Thread A"
temp = count
count = temp + 1
```

```text numbers title="Thread B"
temp = count
count = temp + 1
```

Acum gândește-te la următoarea cale de execuție

$$
a1 < b1 < b2 < a2
$$

Presupunând că valoarea inițială a lui `count` este `0`, care este valoarea lui finală? Pentru că ambele thread-uri citesc aceeași valoare inițială, ele scriu aceeași valoare. Variabila este incrementată o singură dată, ceea ce probabil nu e ce a avut în minte programatorul.

O problemă de acest fel e greu de prins pentru că nu poți spune întotdeauna, uitându-te la un program de nivel înalt, ce operații sunt făcute într-un singur pas și care pot fi întrerupte. De fapt, unele calculatoare au o instrucțiune de incrementare implementată în hardware, care nu poate fi întreruptă. Despre o operație care nu poate fi întreruptă se spune că este **atomică**.

Atunci cum putem scrie programe concurente dacă nu știm ce operații sunt atomice? O posibilitate este să adunăm informații precise despre fiecare operație de pe fiecare platformă hardware. Dezavantajele acestei abordări sunt evidente.

Cea mai obișnuită alternativă este să pornim de la presupunerea prudentă că nicio actualizare și nicio scriere nu sunt atomice și să folosim constrângeri de sincronizare ca să controlăm accesul concurent la variabilele partajate.

Cea mai obișnuită constrângere este excluderea mutuală, sau mutex-ul, pe care am pomenit-o în Secțiunea [3](synchronization.md). Excluderea mutuală garantează că un singur thread accesează o variabilă partajată la un moment dat, ceea ce elimină genul de erori de sincronizare din această secțiune.

Provocare: Să presupunem că 100 de thread-uri rulează concurent programul următor (dacă nu cunoști Python, bucla `for` execută actualizarea de 100 de ori.):

```text
for i in range(100):
    temp = count
    count = temp + 1
```

Care este cea mai mare valoare posibilă a lui `count` după ce toate thread-urile au terminat? Care este cea mai mică valoare posibilă?

Indiciu: prima întrebare e ușoară; a doua nu.

## 7.3 Excludere mutuală cu mesaje {#73-mutual-exclusion-with-messages}

La fel ca serializarea, excluderea mutuală poate fi implementată prin transmitere de mesaje. De exemplu, imaginează-ți că tu și Bob conduceți un reactor nuclear pe care îl supravegheați din stații aflate la distanță. De cele mai multe ori, amândoi urmăriți luminile de avertizare, dar aveți voie amândoi să luați o pauză de prânz. Nu contează cine mănâncă primul, dar e foarte important să nu mâncați în același timp, lăsând reactorul nesupravegheat!

Provocare: Găsește un sistem de transmitere a mesajelor (apeluri telefonice) care să impună aceste restricții. Presupune că nu există ceasuri și că nu poți prevedea când va începe prânzul sau cât va dura. Care este numărul minim de mesaje necesare?
