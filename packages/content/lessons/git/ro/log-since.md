```message
Lukas: Am plecat vineri, 13 martie, după program. A schimbat Camille ceva cât am lipsit? Doar commit-urile ei, te rog.
```

Uneori nu vrei munca unei persoane, ci o perioadă de timp: „ce s-a întâmplat săptămâna
trecută?”. `--since` păstrează commit-urile făcute după o dată, iar `--until` pe cele
făcute înainte de o dată. Împreună fac o fereastră de timp. În repo-ul de exerciții din
locul de joacă s-au făcut zece commit-uri între 2 și 11 februarie 2026:

```playground
history
```

```bash
git log --since=2026-02-02 --until=2026-02-06
```

Datele se scriu an, lună, zi: `2026-03-14` e 14 martie 2026. Așa nimeni nu încurcă ziua
cu luna. Git înțelege și cuvinte simple în engleză, de exemplu `--since="2 weeks ago"`
(acum două săptămâni) sau `--since=yesterday` (ieri). Sunt utile pe un proiect
adevărat, unde „azi” se mută în fiecare zi.

O capcană: o dată singură primește și o oră, ora de acum. Așa că `--since=2026-02-10`,
rulat la prânz, înseamnă „de pe 10 februarie, de la prânz”, și lasă pe dinafară un
commit făcut în acea dimineață. Încearcă `git log --oneline --since=2026-02-10` în locul
de joacă: ce arată depinde de ora la care îl rulezi. Când contează, dă și ora. Ora vine după un spațiu, așa că pune
totul între ghilimele. `00:00` e miezul nopții, chiar începutul unei zile:

```bash
git log --oneline --since="2026-02-10 00:00" --until="2026-02-11 00:00"
```

```text
7b1c3d6 Fix note1
14fb2b9 Add lists/list2
```

Ambele commit-uri din 10 februarie, oricât ar fi ceasul.

---

## Misiune: Cât a lipsit Lukas

Afișează commit-urile Camillei făcute după ce a plecat Lukas, fiecare pe un rând, și niciunul al altcuiva.

**Rezultat așteptat**

Doar commit-urile Camillei din weekendul de 14 martie încoace, cel mai nou primul, fiecare pe un rând.
