Arhive și verificări, într-un singur tabel:

| Comandă                                           | Face                                                         |
| ------------------------------------------------- | ------------------------------------------------------------ |
| `tar -czf a.tar.gz -C dir folder`                 | împachetează și comprimă, cu nume care încep de la `folder/` |
| `tar -tzf a.tar.gz`                               | o listează                                                   |
| `tar -xzf a.tar.gz -C dir [nume]`                 | o despachetează toată sau doar câteva nume                   |
| `gzip`, `gunzip`, `zcat`, `zgrep`                 | comprimă, despachetează, citește comprimat                   |
| `sha256sum f > f.sha256`, `sha256sum -c f.sha256` | face o sumă de control, o verifică                           |

Împachetezi, listezi, faci suma, verifici: patru pași, iar cealaltă parte poate avea
încredere în ce primește.

---

## Misiune: Gata de predat

Fă pachetul final pentru jurnalist, în `~/.cache-sync/out`:

1. `halvenor-proof.tar.gz`, cu ambele foldere, `proof` și `notes`, cu nume care încep de
   la `proof/` și `notes/`.
2. `halvenor-proof.sha256`, linia cu suma lui de control, făcută din interiorul lui `out`.
3. Verifică o dată pachetul cu ea.

**Rezultat așteptat**

`halvenor-proof.tar.gz` conține folderele `proof` și `notes`, `halvenor-proof.sha256` îl
verifică `OK`, iar verificarea a fost pe ecran.
