```message
Ines: Dusty trebuie să se îndepărteze de încă o stâncă. Un rover care dă înapoi clipește, așa că azi-noapte i-am trimis un program nou, cu o clipire mai lentă. Dusty dă înapoi și spune că clipește. Dar lumina e stinsă! LED-ul nu e stricat, l-am verificat de două ori.
Omar: Te uiți tu, te rog? Eu am o ședință și niciun semnal de pe Marte.
```

Asta e prima ta misiune de reparat. Programul e deja scris și un singur lucru din el e greșit.
Treaba ta e să îl găsești. Programatorii petrec mult timp așa, deci e bine să înveți asta
devreme.

### Gândește ca un detectiv

Nu începe prin a schimba linii ca să vezi ce se întâmplă. Începe cu ce știi:

- Rulează programul? Apasă Rulează. Dacă monitorul serial arată rânduri, cipul e treaz și
  `loop()` se tot repetă.
- Ajunge programul la locul unde se aprinde lumina? Și asta îți spun tot rândurile.
- Dusty dă înapoi, deci roțile lui primesc ordine. Uită-te la funcțiile pentru roți de la
  sfârșitul programului. Ce fac ele pentru pinii lor și programul nu face deloc pentru lumină?
- Atunci ce mai rămâne între „programul spune HIGH” și „lumina e aprinsă”?

### Un pin are două meserii

Știi deja că un pin poate trimite. Poate și să **asculte**, de exemplu un buton. Nu le poate
face pe amândouă în același timp, așa că fiecare pin are un **mod**:

| Mod      | Ce face pinul                                      |
| -------- | -------------------------------------------------- |
| `INPUT`  | Ascultă. Doar măsoară ce e pe fir.                 |
| `OUTPUT` | Trimite. Are destulă putere cât să aprindă un LED. |

În ce mod e un pin când se trezește cipul? Mereu `INPUT`, la toți pinii. Există un motiv bun.
Cipul nu știe ce e legat la el. Dacă ar începe să trimită pe un fir pe care trimite și altă
piesă, cele două s-ar împinge una pe alta și una dintre ele s-ar putea arde. Să asculți e
mereu sigur, așa că așa pornește fiecare pin.

Și iată partea care îi surprinde pe oameni. Dacă scrii `HIGH` pe un pin care doar ascultă,
cipul nu se plânge. Nu e nicio eroare și niciun mesaj. Linia rulează, iar lumina rămâne stinsă.

Un cip nu îți spune niciodată „ai uitat ceva”. Face ce ai scris, iar tu te uiți la rezultat. De
aceea, când o piesă pare moartă, inginerii verifică mai întâi modul pinului.

---

## Misiune: Adu lumina înapoi

Află de ce rămâne lumina stinsă cât timp Dusty dă înapoi și repară programul. Trebuie să
schimbi sau să adaugi o singură linie. Lasă mesajele, timpii și roțile așa cum sunt.

**Rezultat așteptat**

Dusty se îndepărtează de stâncă. LED-ul lui stă o secundă aprins și o secundă stins, iar
mesajele spun ce face lumina.

```found-in
Orice cip are pini care pot asculta sau trimite, iar cineva trebuie să aleagă.
- phone: Cipul unui telefon ascultă pe pinii butoanelor și trimite pe pinul motorului de vibrație.
- microwave: La un cuptor cu microunde, pinul ușii ascultă, iar pinul becului trimite.
```
