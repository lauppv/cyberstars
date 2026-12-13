```message
Oliver: Am adăugat-o pe margaret în clasament, 905 puncte.
You: Vai, eu l-am adăugat pe alan, 870, pe același rând! E în ultimul meu commit.
Oliver: Atunci o să ai un conflict când dai pull. Păstrează-le pe amândouă, după scor: margaret a 4-a, alan al 5-lea.
```

Un pull e un fetch și un merge, așa că poate avea și el un conflict, când tu și un coleg
ați schimbat aceleași rânduri. Îl rezolvi exact ca pe un conflict între branch-uri:

1. `git pull` se oprește și numește fișierul în conflict;
2. deschide fișierul, fă-l să spună ce trebuie și șterge marcajele;
3. dă `git add` fișierului, apoi `git commit --no-edit` ca să termini merge-ul;
4. `git push`, ca serverul să primească și el versiunea reparată.

În marcaje, `HEAD` e partea ta. Cealaltă parte e a serverului, numită după id-ul lung al
commit-ului pe care l-a adus Git:

```text
<<<<<<< HEAD
4. alan 870
=======
4. margaret 905
>>>>>>> 2dfbe19730005ba5797a9fdf1469a5a1d3b75009
```

Aici nicio parte nu e bună singură: răspunsul are nevoie de ambele rânduri, într-o
ordine nouă și cu numere noi. E normal. Un conflict îl rezolvi gândindu-te ce trebuie să
spună fișierul, nu doar alegând o parte.

---

## Misiune: Amândoi în clasament

Adu commit-ul lui Oliver, păstrează ambii jucători noi în clasament, în ordinea
scorului, și trimite rezultatul pe server. Clasamentul trebuie să se termine așa:

```text
3. grace 990
4. margaret 905
5. alan 870
```

**Rezultat așteptat**

`leaderboard.txt` de pe server are toți cei cinci jucători în ordinea asta, fără
marcaje de conflict.
