```message
Diego: Am pus în staging un link spre pagina „Despre” în index.html. Îl verifici și îi faci commit? Lasă stilul în pace, Camille încă lucrează la el.
```

`git diff` arată ce s-a schimbat, dar nu e în staging. Odată ce o schimbare e în
staging, nu mai apare în `git diff`. Ca să vezi ce va conține următorul commit, cere
schimbările din staging:

```bash
git diff --staged
```

`--cached` înseamnă același lucru ca `--staged`. Amândouă compară zona de staging cu
ultimul commit, așa că vezi exact ce o să salveze `git commit`.

| Comandă             | Arată                                                 |
| ------------------- | ----------------------------------------------------- |
| `git diff`          | schimbările din folder care nu sunt în staging        |
| `git diff --staged` | schimbările din staging, gata pentru următorul commit |

Să te uiți înainte de commit durează o secundă și prinde multe: un rând pe care ai
uitat să-l ștergi, un test pe care nu voiai să-l păstrezi, un fișier pus în staging
din greșeală.

### Faci commit doar la ce e în staging

`git commit -m` ia doar zona de staging, așa că o schimbare pe care n-ai pus-o în
staging rămâne în folder, în afara commit-ului. (`git commit -a` ar pune mai întâi
în staging fiecare fișier schimbat. Pe ăla trebuie să-l eviți aici.)

---

## Misiune: Verifici, apoi faci commit

Uită-te la ce a pus Diego în staging, apoi fă-i commit, doar lui. Munca Camillei din
`style.css` trebuie să rămână în afara commit-ului și să rămână în folder.

**Rezultat așteptat**

Un commit nou făcut de tine (autorul apare ca You) schimbă doar `index.html`, iar
`style.css` are încă schimbările Camillei, fără commit.
