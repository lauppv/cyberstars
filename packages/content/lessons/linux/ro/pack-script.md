Să împachetezi de mână înseamnă să-ți amintești de fiecare dată literele potrivite. Un
script își amintește pentru tine. Două comenzi mici ajută cu căile:

| Comandă         | Afișează                                             |
| --------------- | ---------------------------------------------------- |
| `basename cale` | ultima parte: `basename /home/ana/photos` e `photos` |
| `dirname cale`  | tot ce e înainte: `/home/ana`                        |

Încearcă-le pe amândouă în terminalul de exercițiu de mai jos, `basename /home/ana/photos`
și `dirname /home/ana/photos`:

```playground
paths
```

```text
photos
/home/ana
```

Niciuna nu se uită pe disc: doar taie textul căii.

Cu ele, un folder dat ca `~/pictures/photos` se împachetează ca `photos.tar.gz`, cu nume
care încep de la `photos/`:

În terminalul de exercițiu de mai jos, aceste două linii sunt în `pack.sh`:

```playground
pack
```

```bash
name=$(basename "$1")
tar -czf "$name.tar.gz" -C "$(dirname "$1")" "$name"
```

Rulează `bash pack.sh ~/pictures/photos`, apoi `tar -tzf photos.tar.gz`: `photos/` și cele
două poze ale lui, nume scurte, cum s-a promis.

Un script care spune ce a făcut inspiră mai multă încredere. Să numeri ce a intrat, direct
din arhivă, e un raport cinstit: `tar -tzf` listează numele, folderele dintre ele se termină
în `/`, iar `grep -vc '/$'` numără liniile care nu se termină așa.

---

## Misiune: Împachetatorul

Scrie `.cache-sync/tools/pack.sh`. Primind un folder ca prim argument:

- dacă nu e un folder, afișează `No such folder: ` și ce a primit și se termină cu codul 1;
- altfel împachetează folderul în `<nume>.tar.gz` în folderul din care e rulat, cu nume
  care încep de la numele folderului însuși, și afișează
  `packed <nume>.tar.gz (<număr> files)`, numărând fișierele din arhivă.

Apoi rulează-l din `~/.cache-sync/out` pe folderul tău de notițe.

**Rezultat așteptat**

Scriptul face ce spune lista pe orice folder, iar `.cache-sync/out/notes.tar.gz` conține
folderul tău de notițe.
