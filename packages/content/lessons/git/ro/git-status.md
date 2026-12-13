```message
Maya: Bună dimineața! Camille ți-a lăsat ciorna ei pentru pagina „Despre” și s-a jucat cu culorile în style.css. Înainte să atingi ceva, uită-te ce vede Git.
```

Înainte să schimbi ceva, e bine să știi cum stau lucrurile. Git urmărește fiecare fișier
din repository și îți poate spune oricând ce e diferit față de ultimul commit. Întrebi
cu **git status**. „Status” înseamnă „cum stau lucrurile acum”.

Git împarte fișierele despre care vorbește în trei grupuri:

- **untracked** (neurmărit): un fișier nou pe care Git nu l-a salvat niciodată. Git îl
  vede, dar încă nu are grijă de el. „Track” înseamnă a urmări, deci untracked înseamnă
  „neurmărit”;
- **modified** (modificat): un fișier care e deja într-un commit și s-a schimbat de
  atunci;
- **staged** (în staging): o schimbare pe care ai ales-o pentru următorul commit. Pe
  asta o înveți în lecția următoare.

Un fișier identic cu cel din ultimul commit nu apare deloc. Când nu s-a schimbat nimic,
`git status` îți spune asta:

```bash
git status
```

```text
On branch main
nothing to commit, working tree clean
```

Hai să-l citim:

- `On branch main` spune pe ce linie de istoric ești. Cunoști eticheta `main` din panou.
  Git numește o linie de istoric **branch** (ramură). Îți faci propriile branch-uri mai
  târziu în curs;
- „working tree” e numele dat de Git folderului tău de lucru, cu fișierele așa cum sunt
  acum. „Clean” (curat) înseamnă că e exact ca ultimul commit.

### Când s-a schimbat ceva

Atunci Git arată fișierele sub niște titluri:

- la "Changes not staged for commit" sunt fișierele modificate, fiecare cu `modified:`
  în fața numelui;
- la "Untracked files" sunt cele noi.

Git mai afișează și sfaturi în paranteze, cu comenzi pe care le-ai putea rula după.
Deocamdată le poți ignora: înveți fiecare dintre comenzile alea în lecția ei.

Panoul arată același lucru, doar mai scurt. La Modificate, un fișier modificat are un
`M` în față, iar unul neurmărit un `?`, pentru că Git încă nu-l cunoaște.

`git status` doar se uită. Nu schimbă niciodată nimic, așa că îl poți rula de câte ori
vrei. Majoritatea programatorilor îl rulează înainte și după aproape orice altă comandă
Git, cum te uiți pe hartă înainte să faci următoarea curbă.

---

## Misiune: Ce s-a schimbat?

Înainte să schimbi ceva în `cyberstars`, întreabă-l pe Git ce e diferit față de
ultimul commit.

**Rezultat așteptat**

Git arată un fișier care a fost schimbat și un fișier nou de care încă nu are grijă.
