```message
Maya: Bună dimineața! Camille ți-a lăsat ciorna ei pentru pagina „Despre” și s-a jucat cu culorile în style.css. Înainte să atingi ceva, uită-te ce vede Git.
```

Git urmărește fiecare fișier din repository. În orice moment îți poate spune ce e
diferit față de ultimul commit. Îl întrebi cu **git status**.

Vorbește despre trei feluri de fișiere:

- **untracked** (neurmărit): un fișier nou, pe care Git nu l-a salvat niciodată. Git
  îl vede, dar încă nu are grijă de el;
- **modified** (modificat): un fișier pe care Git îl salvează deja, schimbat de la
  ultimul commit;
- **staged** (în staging): o schimbare pe care ai ales-o pentru următorul commit. Pe
  asta o înveți în lecția următoare.

Un fișier care e la fel ca în ultimul commit nu apare deloc în listă. Când nu s-a
schimbat nimic, `git status` îți spune asta:

```bash
git status
```

```text
On branch main
nothing to commit, working tree clean
```

"Working tree" e folderul de lucru, cu fișierele tale așa cum sunt acum. "Clean"
înseamnă că e la fel ca ultimul commit.

### Cum citești răspunsul

Când s-a schimbat ceva, Git îl trece sub un titlu. Un fișier schimbat apare la
"Changes not staged for commit", cu `modified:` în fața numelui. Un fișier nou apare
la "Untracked files". Pentru fiecare titlu, Git mai afișează între paranteze un
sfat, cu comenzile pe care le-ai putea folosi după. Deocamdată le poți ignora.

`git status` doar se uită. Nu schimbă niciodată un fișier, așa că rulează-l de câte
ori vrei. Cei mai mulți programatori îl rulează înainte și după aproape orice altă
comandă Git.

---

## Misiune: Ce s-a schimbat?

Înainte să schimbi ceva în `cyberstars`, întreabă-l pe Git ce e diferit față de
ultimul commit.

**Rezultat așteptat**

Git arată un fișier care a fost schimbat și un fișier nou de care încă nu are grijă.
