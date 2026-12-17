```message
Maya: Lukas a schimbat o adresă de email înainte de concediu și acum mesajele noastre se întorc. Ar trebui să fie team@cyberstars.dev. În ce fișier? Doar el știa.
```

Istoricul echipei a crescut: optsprezece commit-uri făcute de șase oameni. Să-l citești
pe tot ca să găsești munca unei singure persoane durează. Din fericire, `git log` poate
**filtra** istoricul: arată doar commit-urile care se potrivesc cu ce ceri, ca o sită
care păstrează doar ce vrei.

Încearcă fiecare filtru în locul de joacă. Repo-ul lui de exerciții are zece commit-uri
făcute de cinci oameni:

```playground
history
```

Primul filtru e autorul:

```bash
git log --author=Sofia
```

`--author` păstrează commit-urile al căror autor are textul ăsta în nume sau în email.
Așa că `Sofia`, `Rossi` (numele ei de familie) și `sofia@example.com` îi găsesc toate
commit-urile. Ai grijă la literele mari, pentru că ele contează: `sofia` cu `s` mic nu
se potrivește cu numele ei, doar cu emailul, care e scris cu litere mici.

Filtrele se combină cu celelalte opțiuni ale lui `git log`. Cu `--oneline` primești un
rând pe commit:

```bash
git log --oneline --author=Sofia
```

```text
7093d0b Fix note3
a9aeef2 Add note2
```

---

## Misiune: Adresa lăsată de Lukas

Găsește adresa scrisă de Lukas și schimb-o în `team@cyberstars.dev`. Fă commit cu
reparația, cu un mesaj ales de tine.

**Rezultat așteptat**

Adresa lui Lukas e acum `team@cyberstars.dev`. Celelalte adrese din repository rămân
cum sunt.
