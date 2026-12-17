Un **link** este un al doilea nume pentru un fișier sau un folder. Serverele le folosesc
tot timpul: un link numit `current` duce la versiunea folosită acum, iar mutarea
link-ului trece tot site-ul pe altă versiune.

**ln -s** creează un **link simbolic**: un mic fișier care ține calea altui fișier.
Ținta vine prima, apoi numele link-ului:

Încearcă în terminalul de exercițiu de mai jos, care pornește din folderul tău acasă:

```playground
link
```

```bash
ln -s /home/student/projects/shop/prices.txt prices
```

`ln` nu afișează nimic. Acum `cat prices` citește fișierul de adânc din `projects` și
afișează `apples 3` și `bread 2`. `ls -l` arată unde duce un
link:

```bash
ls -l prices
```

```text
lrwxrwxrwx 1 student student 38 Dec  1 10:12 prices -> /home/student/projects/shop/prices.txt
```

Data și ora sunt momentul în care l-ai creat. `l`-ul de la început spune că e un link.
`readlink -f prices` afișează calea completă la care duce.

Câteva lucruri de știut:

- Ștergerea link-ului (`rm prices`) lasă ținta în pace: încearcă, apoi
  `ls projects/shop`, iar `prices.txt` e tot acolo.
- Dacă ținta e mutată sau ștearsă, link-ul rămâne, dar nu mai duce nicăieri: e stricat.
- O țintă relativă e citită din folderul link-ului, nu de unde stai tu, așa că o țintă
  absolută e alegerea mai sigură la început.
- `ln` fără `-s` creează un **hard link**, un al doilea nume pentru aceleași date, care
  merge doar pentru fișiere de pe același disc. Link-urile simbolice sunt cele pe care le
  vei întâlni cel mai des.

---

## Misiune: O scurtătură

Vei citi des configurația de plăți a Halvenor, iar calea ei e lungă. Creează un link
numit `pay.conf` în `.cache-sync` care duce la configurația de plăți a băncii, din
folderul ei de configurare.

**Rezultat așteptat**

`.cache-sync/pay.conf` este un link și duce la configurația de plăți a Halvenor.
