```message
Oliver: Am adăugat-o pe margaret în clasament, 905 puncte.
You: Vai, eu l-am adăugat pe alan, 870, pe același rând! E în ultimul meu commit.
Oliver: Atunci o să ai un conflict când dai pull. Păstrează-le pe amândouă, după scor: margaret a 4-a, alan al 5-lea.
```

Un pull e un fetch și un merge, așa că poate avea și el un conflict, când tu și un coleg
ați schimbat aceleași rânduri. Îl rezolvi exact ca pe un conflict între branch-uri:

1. `git pull` se oprește și numește fișierul în conflict;
2. fă fișierul să spună ce trebuie, fără niciun marcaj rămas;
3. dă `git add` fișierului, apoi `git commit --no-edit` ca să termini merge-ul;
4. `git push`, ca serverul să primească și el versiunea reparată.

În marcaje, `HEAD` e partea ta. Cealaltă parte e a serverului, numită după id-ul lung al
commit-ului pe care l-a adus Git. Încearcă în locul de joacă: în repo-ul lui de exerciții
ai adăugat-o pe lee a treia în `scores.txt`, iar Diego a făcut push cu kim a treia, pe
același rând. Rulează `git pull`, apoi `cat scores.txt`:

```playground
same-line
```

```text
<<<<<<< HEAD
3. lee 150
=======
3. kim 200
>>>>>>> 66ed1fddb76240b31e7d96b630ce38bc7ec2b594
```

Aici nicio parte nu e bună singură: kim are mai multe puncte, așa că fișierul ar trebui
să se termine cu `3. kim 200` și apoi `4. lee 150`. E normal. Un conflict îl rezolvi
gândindu-te ce trebuie să spună fișierul, nu doar alegând o parte. Din terminal ai nevoie
de doi pași: `git checkout --theirs scores.txt` păstrează partea lui Diego, care îl are
deja pe kim al treilea, iar `echo "4. lee 150" >> scores.txt` îl adaugă pe lee la final.
Un singur `>` ar înlocui tot fișierul, iar `>>` adaugă un rând sub celelalte.
`cat scores.txt` îți arată rezultatul.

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
