Un nume poate minți. Un fișier numit `photo.jpg` poate conține text, iar o comandă numită
`ls` ar putea fi, în teorie, orice program. Două comenzi îți spun adevărul.

**file** se uită în interiorul unui fișier, nu la numele lui, și spune ce conține:

Încearcă în folderul de exercițiu de mai jos:

```playground
truth
```

```bash
file report.pdf holiday.jpg notes
```

```text
report.pdf:  PDF document, version 1.7
holiday.jpg: JPEG image data, JFIF standard 1.01, aspect ratio, density 1x1, segment length 16
notes:       ASCII text
```

Fiecare nume, apoi ce e de fapt în el. `notes` nu are nicio terminație, iar `file` tot
știe că e text.

**which** spune unde stă de fapt o comandă: ce program rulează când îi scrii numele.

```playground
where
```

```bash
which ls
```

```text
/usr/bin/ls
```

Majoritatea programelor stau în `/usr/bin`. Când `which` nu afișează nimic, aici nu
există un astfel de program: încearcă `which python3`, pentru că mașina asta nu are
Python. `type ls` spune mai mult: dacă un nume e un program, un
cuvânt pe care bash îl știe singur sau o scurtătură pe care a pus-o cineva.

---

## Misiune: Nu e o fotografie

`halvenor/data/photos` conține pozele de la petrecerea biroului. Una dintre ele nu e deloc
o poză: cineva a ascuns text în spatele numelui unei fotografii. Află care.

Apoi află unde stă de fapt programul `shred`, pe care îl apelează scriptul de curățenie
al adminilor.

**Rezultat așteptat**

Fișierul care conține text în loc de poză e numit pe ecran, cu ce conține de fapt, și la
fel calea completă a lui `shred`.
