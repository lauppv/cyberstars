```bash
cat note.txt pin.txt
tr 'A-Za-z' 'N-ZA-Mn-za-m' < note.txt
base64 -d pin.txt
```
