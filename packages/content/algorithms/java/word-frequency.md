Create a **WordCounter** class that counts how many times each word appears in a text. It should have:

- `addLine(String line)`: counts the words of one line of text
- `top(int k)`: returns the k words that appear most often

Upper and lower case letters count as the same letter, so `The` and `the` are the same word.

Read N lines of text and print the K most frequent words.

### Input

- Line 1: two integers N and K separated by a space (1 <= N <= 1000, 1 <= K <= 100)
- The next N lines: the text. Each line has 0 to 200 characters
- A word is made of English letters (`a` to `z`, `A` to `Z`). Between two words there are one or more spaces. A line may also start or end with spaces, or be empty
- The text has at least one word

### Output

- The K most frequent words, one per line, as `word count`, with the word in lowercase
- A word that appears more often comes first. Words that appear the same number of times come in alphabetical order
- If the text has fewer than K different words, print all of them

### Examples

```
Input:
3 3
the dog and the cat
The Dog
a cat

Output:
the 3
cat 2
dog 2
```

`cat` and `dog` both appear 2 times, so they come in alphabetical order: `cat` before `dog`.

```
Input:
2 5
Hello   world
hello

Output:
hello 2
world 1
```

The text has only 2 different words, so the output has only 2 lines.

```
Input:
2 2

  Zebra apple

Output:
apple 1
zebra 1
```

Empty lines and extra spaces have no words in them.

```
Input:
1 1
b a b a c

Output:
a 2
```
