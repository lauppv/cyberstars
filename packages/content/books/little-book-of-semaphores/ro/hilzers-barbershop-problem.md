# 31 Problema frizeriei lui Hilzer {#31-hilzers-barbershop-problem}

William Stallings ([Stallings 2000](references.md)) prezintă o versiune mai complicată a problemei frizeriei, pe care o atribuie lui Ralph Hilzer de la California State University din Chico.

> Frizeria noastră are trei scaune, trei frizeri și o zonă de așteptare în care încap patru clienți pe o canapea și care are loc în picioare pentru alți clienți. Normele de prevenire a incendiilor limitează numărul total de clienți din frizerie la 20.
>
> Un client nu intră în frizerie dacă aceasta e deja plină cu alți clienți. Odată intrat, clientul se așază pe canapea sau stă în picioare dacă pe canapea nu mai e loc. Când un frizer se eliberează, e servit clientul care stă de cel mai mult timp pe canapea și, dacă sunt clienți în picioare, cel care e de cel mai mult timp în frizerie se așază pe canapea. Când un client a terminat de tuns, orice frizer poate încasa plata, dar pentru că există o singură casă de marcat, plata se încasează de la un singur client o dată. Frizerii își împart timpul între tuns, încasat plata și dormit pe scaunul lor, în așteptarea unui client.

Cu alte cuvinte, se aplică următoarele constrângeri de sincronizare:

- Clienții apelează următoarele funcții în ordine: `enterShop`, `sitOnSofa`, `getHairCut` și `pay`.

- Frizerii apelează `cutHair` și `acceptPayment`.

- Clienții nu pot apela `enterShop` dacă frizeria e plină.

- Dacă canapeaua e plină, un client care sosește nu poate apela `sitOnSofa`.

- Când un client apelează `getHairCut`, trebuie să existe un frizer corespunzător care execută simultan `cutHair`, și invers.

- Trebuie să fie posibil ca până la trei clienți să execute simultan `getHairCut` și ca până la trei frizeri să execute simultan `cutHair`.

- Clientul trebuie să facă `pay` înainte ca frizerul să poată face `acceptPayment`.

- Frizerul trebuie să facă `acceptPayment` înainte ca clientul să poată ieși.

Provocare: Scrie cod care impune constrângerile de sincronizare pentru frizeria lui Hilzer.

## 31.1 Indiciu pentru frizeria lui Hilzer {#311-hilzers-barbershop-hint}

Iată variabilele pe care le-am folosit în soluția mea:

```text numbers title="Hilzer's barbershop hint"

```

`mutex` protejează `customers`, care ține evidența numărului de clienți din frizerie, și `queue1`, care este o listă de semafoare pentru thread-urile care așteaptă un loc pe canapea.

`mutex2` protejează `queue2`, care este o listă de semafoare pentru thread-urile care așteaptă un scaun.

`sofa` este un multiplex care impune numărul maxim de clienți de pe canapea.

`customer1` semnalizează că există un client în `queue1`, iar `customer2` semnalizează că există un client în `queue2`.

`payment` semnalizează că un client a plătit, iar `receipt` semnalizează că un frizer a încasat plata.

## 31.2 Soluția pentru frizeria lui Hilzer {#312-hilzers-barbershop-solution}

Soluția aceasta e mult mai complexă decât mă așteptam. Nu sunt sigur dacă Hilzer avea în minte ceva mai simplu, dar iată cel mai bun lucru pe care l-am putut face.

`{.numberLines .troff mandoc title="Hilzer's barbershop solution (customer)"}`

Primul paragraf este același ca în soluția de mai devreme. Când sosește un client, el verifică contorul și fie renunță și pleacă, fie se adaugă în coadă. Apoi semnalizează un frizer.

Când iese din coadă, clientul intră în multiplex, se așază pe canapea și se adaugă în a doua coadă.

Când iese din *acea* coadă, se tunde, plătește și apoi iese.

`{.numberLines .troff mandoc title="Hilzer's barbershop solution (barber)"}`

Fiecare frizer așteaptă să intre un client, semnalizează semaforul clientului ca să-l scoată din coadă, apoi așteaptă ca acesta să ocupe un loc pe canapea. Așa se impune cerința FIFO.

Frizerul așteaptă ca clientul să intre în a doua coadă și apoi îl semnalizează, permițându-i clientului să ocupe un scaun.

Fiecare frizer lasă un singur client pe scaun, așa că pot avea loc până la trei tunsori simultan. Pentru că există o singură casă de marcat, clientul trebuie să ia `mutex`. Clientul și frizerul își dau rendezvous la casa de marcat, apoi ies amândoi.

Soluția aceasta respectă constrângerile de sincronizare, dar lasă canapeaua prea puțin folosită. Pentru că există doar trei frizeri, nu pot fi niciodată mai mult de trei clienți pe canapea, așa că multiplexul e inutil.

Soluția aceasta este în [`sync_code/barber3.py`](https://github.com/AllenDowney/LittleBookOfSemaphores/blob/master/code/sync_code/barber3.py).

Singurul mod la care mă pot gândi pentru a rezolva problema este să creez un al treilea fel de thread, pe care îl voi numi plasator (usher). Plasatorii se ocupă de `queue1`, iar frizerii de `queue2`. Dacă sunt 4 plasatori și 3 frizeri, canapeaua poate fi folosită pe deplin.

Soluția aceasta este în [`sync_code/barber4.py`](https://github.com/AllenDowney/LittleBookOfSemaphores/blob/master/code/sync_code/barber4.py).
