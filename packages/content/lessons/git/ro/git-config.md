Mâine îți faci primul commit. Înainte de asta, Git trebuie să știe cine ești. De ce?
Pentru că fiecare commit poartă numele și emailul persoanei care l-a făcut. Așa ai
văzut, în lecția trecută, că Camille a schimbat `file2`. Iar când cineva are o întrebare
despre o schimbare, știe pe cine să întrebe.

I-o spui lui Git o singură dată, cu **git config**. „Config” vine de la configurare:
setările. Iată cum și-ar seta-o Grace, o programatoare dintr-o altă echipă:

```bash
git config --global user.name "Grace Hopper"
git config --global user.email grace@example.com
```

Hai să luăm fiecare parte:

- `user.name` e numele unei setări: numele pe care colegii tăi îl văd în istoric. Aici
  primește valoarea `Grace Hopper`;
- `user.email` e emailul afișat lângă numele tău. Pe un site ca GitHub, unde multe
  echipe își țin proiectele, îți leagă și commit-urile de contul tău de acolo;
- `--global` înseamnă „pentru fiecare repository de pe calculatorul ăsta”. O setezi o
  dată și o folosesc toate proiectele. Fără `--global`, setarea ar merge doar în
  repository-ul în care ești acum.

De ce ghilimelele în jurul numelui? Pentru că are un spațiu în el. Fără ghilimele,
terminalul ar crede că `Hopper` e un cuvânt separat. Emailul n-are spații, așa că nu
are nevoie de ghilimele.

### Întrebi Git ce știe

Ca să verifici o setare, dă-i lui `git config` doar numele ei, fără valoare. Git
afișează ce are:

```bash
git config --global user.name
```

```text
Grace Hopper
```

Dacă nu afișează nimic, setarea aceea nu există încă.

Git scrie setările astea într-un fișier din folderul tău personal, numit `.gitconfig`.
Punctul de la început îl face fișier ascuns. Poți să te uiți în el cu
`cat ~/.gitconfig`, dar schimbă-l mereu cu `git config`: așa o greșeală de scriere nu
poate strica fișierul.

Încearcă totul în locul de joacă. E un calculator pe care nimeni n-a setat încă un
nume, așa că primul `git config --global user.name` nu afișează nimic. Setează acolo
numele și emailul lui Grace, întreabă din nou și citește `~/.gitconfig`:

```playground
no-name
```

```text
[user]
	name = Grace Hopper
	email = grace@example.com
```

---

## Misiune: Numele tău pe munca ta

Configurează Git cu un nume și un email pentru toate repo-urile de pe calculatorul
ăsta. Merge orice nume și orice email. Nu trebuie să fie emailul tău adevărat.

**Rezultat așteptat**

Când îl întrebi pe Git care e numele tău și care e emailul tău, îți arată ce ai setat.

În lecțiile următoare Git te știe deja, ca `You`.
