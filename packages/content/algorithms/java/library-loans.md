Create a **Library** class that keeps track of books and their copies. Each book has an ID. The class should have:

- `addBook(String id)`: adds one copy of the book
- `borrow(String id)`: lends one free copy of the book
- `returnBook(String id)`: takes back one copy of the book

Read commands from stdin and print the result of each `borrow`, `return` and `status` command.

### Input

- Line 1: an integer N, the number of commands (1 <= N <= 2·10^4)
- The next N lines: one command per line, a word and a book ID separated by a space
- A book ID has 1 to 20 characters, only English letters and digits

Commands:

- `add ID`: add one copy of the book. Print nothing.
- `borrow ID`: if a copy is free, lend it and print `Borrowed ID`. If the book was added but no copy is free, print `Not available`. If the book was never added, print `No such book`.
- `return ID`: if a copy of the book is borrowed, take it back and print `Returned ID`. Otherwise print `Not borrowed` (also for a book that was never added).
- `status ID`: print `ID: X of Y available`, where X is the number of free copies and Y is the number of all copies. If the book was never added, print `No such book`.

### Output

- One line for each `borrow`, `return` and `status` command

### Examples

```
Input:
6
add Dune
borrow Dune
borrow Dune
status Dune
return Dune
status Dune

Output:
Borrowed Dune
Not available
Dune: 0 of 1 available
Returned Dune
Dune: 1 of 1 available
```

```
Input:
5
add Emma
add Emma
borrow Emma
borrow Hamlet
status Emma

Output:
Borrowed Emma
No such book
Emma: 1 of 2 available
```

```
Input:
3
return Ulysses
add Ulysses
return Ulysses

Output:
Not borrowed
Not borrowed
```

A book can only come back after it was borrowed.

```
Input:
4
status Book1
add Book1
add book1
status Book1

Output:
No such book
Book1: 1 of 1 available
```

IDs are case sensitive: `Book1` and `book1` are two different books.
