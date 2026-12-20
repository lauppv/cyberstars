# 44 Problema petrecerii din cameră {#44-the-room-party-problem}

Am scris această problemă pe când eram la Colby College. Într-un semestru a fost o controversă pornită de acuzația unui student că cineva de la biroul Decanului studenților îi percheziționase camera în lipsa lui. Deși acuzația era publică, Decanul studenților nu avea voie să comenteze cazul, așa că n-am aflat niciodată ce s-a întâmplat de fapt. Am scris problema asta ca să tachinez un prieten de-al meu, care era Decanul pentru cazarea studenților.

Următoarele constrângeri de sincronizare se aplică studenților și Decanului studenților:

1.  Oricât de mulți studenți pot fi într-o cameră în același timp.

2.  Decanul studenților poate intra într-o cameră doar dacă în cameră nu e niciun student (ca să facă o percheziție) sau dacă în cameră sunt mai mult de 50 de studenți (ca să spargă petrecerea).

3.  Cât timp Decanul studenților este în cameră, nu mai poate intra niciun student, dar studenții pot pleca.

4.  Decanul studenților nu poate ieși din cameră până nu au plecat toți studenții.

5.  Există un singur Decan al studenților, deci nu trebuie să impui excludere între mai mulți decani.

Provocare: scrie cod de sincronizare pentru studenți și pentru Decanul studenților care impune toate aceste constrângeri.

## 44.1 Indiciu pentru petrecerea din cameră {#441-room-party-hint}

```text numbers title="Room party hint"
students = 0                
dean = 'not here'           
mutex = Semaphore(1)
turn = Semaphore(1)
clear = Semaphore(0)
lieIn = Semaphore(0)
```

`students` numără studenții din cameră, iar `dean` este starea Decanului, care poate fi și „waiting” (așteaptă) sau „in the room” (în cameră). `mutex` protejează `students` și `dean`, deci acesta este încă un exemplu de tabelă de marcaj.

`turn` este un turnichet care îi împiedică pe studenți să intre cât timp Decanul este în cameră.

`clear` și `lieIn` sunt folosite pentru rendezvous-uri între un student și Decan (ceea ce e cu totul alt fel de scandal!).

## 44.2 Soluția pentru petrecerea din cameră {#442-room-party-solution}

Problema asta e grea. Am trecut printr-o mulțime de versiuni până să ajung la aceasta. Versiunea care a apărut în prima ediție era în mare parte corectă, dar uneori Decanul intra în cameră și descoperea că nu putea nici să percheziționeze, nici să spargă petrecerea, așa că trebuia să se strecoare afară într-o tăcere stânjenită.

Matt Tesch a scris o soluție care l-a scutit de această umilință, dar rezultatul era destul de complicat încât ne-a fost greu să ne convingem că e corect. Totuși, soluția aceea m-a dus la aceasta, care e ceva mai ușor de citit.

```text numbers title="Room party solution (dean)"
mutex.wait()
    if students > 0 and students < 50:
        dean = 'waiting'
    mutex.signal()
    lieIn.wait()     # and get mutex from the student.

    # students must be 0 or >= 50

    if students >= 50:
        dean = 'in the room'
        breakup()
    turn.wait()      # lock the turnstile
        mutex.signal()
    clear.wait()     # and get mutex from the student.
    turn.signal()    # unlock the turnstile

    else:                # students must be 0
        search()

dean = 'not here'
mutex.signal() 
```

Când sosește Decanul, sunt trei cazuri: dacă în cameră sunt studenți, dar nu 50 sau mai mulți, Decanul trebuie să aștepte. Dacă sunt 50 sau mai mulți, Decanul sparge petrecerea și așteaptă ca studenții să plece. Dacă nu e niciun student, Decanul percheziționează și pleacă.

În primele două cazuri, Decanul trebuie să aștepte un rendezvous cu un student, deci trebuie să cedeze `mutex` ca să evite un deadlock. Când Decanul se trezește, trebuie să modifice tabela de marcaj, deci are nevoie să obțină din nou mutex-ul. E o situație asemănătoare cu cea din Problema barului de sushi. Soluția pe care am ales-o este pattern-ul „Predă ștafeta”.

```text numbers title="Room party solution (student)"
mutex.wait()
    if dean == 'in the room':
        mutex.signal()
        turn.wait()
        turn.signal()
        mutex.wait()

    students += 1

    if students == 50 and dean == 'waiting':
        lieIn.signal()             # and pass mutex to the dean
    else:
        mutex.signal()

party()

mutex.wait()
    students -= 1

    if students == 0 and dean == 'waiting':
        lieIn.signal()         # and pass mutex to the dean
    elif students == 0 and dean == 'in the room':
        clear.signal()         # and pass mutex to the dean
    else:
        mutex.signal()
```

Există trei cazuri în care un student ar putea fi nevoit să semnalizeze Decanul. Dacă Decanul așteaptă, atunci al 50-lea student care intră sau ultimul care iese trebuie să semnalizeze `lieIn`. Dacă Decanul este în cameră (așteptând ca toți studenții să plece), ultimul student care iese semnalizează `clear`. În toate cele trei cazuri, se înțelege că mutex-ul trece de la student la Decan.

O parte a acestei soluții care s-ar putea să nu fie evidentă este de unde știm, la Linia 7 din codul Decanului, că `students` trebuie să fie 0 sau nu mai mic decât 50. Cheia e să-ți dai seama că există doar două feluri de a ajunge în acest punct: fie prima condiție a fost falsă, ceea ce înseamnă că `students` este fie 0, fie nu mai mic decât 50; fie Decanul aștepta la `lieIn` când un student a semnalizat, ceea ce înseamnă, din nou, că `students` este fie 0, fie nu mai mic decât 50.
