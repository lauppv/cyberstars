Searching, in one table:

| Command                                   | Finds                                                         |
| ----------------------------------------- | ------------------------------------------------------------- |
| `grep word file`                          | lines that hold a word                                        |
| `grep -i`, `-c`, `-n`, `-v`, `-w`         | any case, a count, line numbers, the other lines, whole words |
| `grep -r word folder`                     | lines in every file under a folder, with their paths          |
| `grep -E 'pattern'`                       | lines that hold text of a shape                               |
| `find folder -name 'pattern'`             | files by name                                                 |
| `find ... -type f -newermt ... -size ...` | files by kind, date, size                                     |
| `find ... -exec cmd {} \;`                | does something to each file found                             |
| `file`, `which`                           | what a file really is, where a command lives                  |

One search often leads to the next: a line names a file, the file's name leads to its
folder, the file holds the answer.

---

## Mission: The Backup Key

The admins moved the payments backup key out of the config before the audit. One of
their files says what kind of file it went into; finding it takes three searches, each
leading to the next:

1. Search Halvenor's folders for what the admins wrote about the backup key.
2. Find the file it points to.
3. Show the key's line inside it: a key of the full shape (`HXK-`, four digits, four
   capital letters, four digits).

**Expected result**

The path of the file that holds the key is on the screen, found by its name, and so is
the line with the key, alone.
