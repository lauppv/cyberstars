Mâine îți faci primul commit. Înainte de asta, Git trebuie să știe cine ești. Fiecare
commit poartă numele și emailul autorului, ca echipa să vadă cine ce a făcut și pe
cine să întrebe despre asta.

I-o spui lui Git o singură dată, cu **git config**:

```bash
git config --global user.name "Ada Lovelace"
git config --global user.email ada@example.com
```

- `user.name` e numele pe care colegii îl văd în istoric.
- `user.email` e emailul de lângă el. Pe un site ca GitHub, leagă commit-urile tale
  de contul tău.
- `--global` înseamnă „pentru toate repo-urile de pe calculatorul ăsta”. Fără el,
  setarea rămâne doar în repo-ul în care ești.

Ghilimelele trebuie puse pentru că numele are un spațiu. Fără ele, terminalul ar lua
`Lovelace` drept un cuvânt separat.

### Îl întrebi pe Git ce știe

Dă-i lui `git config` doar numele unei setări și îți afișează valoarea:

```bash
git config --global user.name
```

```text
Ada Lovelace
```

Dacă nu afișează nimic, setarea nu există încă.

Git ține setările astea într-un fișier din folderul tău de acasă, `.gitconfig`. Îl
poți citi cu `cat ~/.gitconfig`, dar schimbă-l cu `git config`, ca o greșeală de
tastare să nu-l strice.

---

## Misiune: Numele tău pe munca ta

Configurează Git cu un nume și un email pentru toate repo-urile de pe calculatorul
ăsta. Merge orice nume și orice email. Nu trebuie să fie emailul tău adevărat.

**Rezultat așteptat**

Când îl întrebi pe Git care e numele tău și care e emailul tău, îți arată ce ai setat.

În lecțiile următoare Git te știe deja, ca `You`.
