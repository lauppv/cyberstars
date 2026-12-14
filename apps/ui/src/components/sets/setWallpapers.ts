import { baseLanguage, WEB_COURSE_KEYS } from '@cyberstars/shared/constants';

// A few lines in each set's own language, drawn faintly behind it on the
// Courses, Algorithms and Projects pages
const WALLPAPERS: Record<string, string> = {
  python: `def fizzbuzz(n):
    for i in range(1, n + 1):
        if i % 15 == 0:
            print("FizzBuzz")
        elif i % 3 == 0:
            print("Fizz")
        else:
            print(i)

class Stack:
    def __init__(self):
        self.items = []

    def push(self, x):
        self.items.append(x)

    def pop(self):
        return self.items.pop()

scores = {"ana": 9, "radu": 7}
for name, s in scores.items():
    print(f"{name}: {s}")

words = [w.lower() for w in text.split()]
best = max(words, key=len)`,
  java: `public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        System.out.println(sum(n));
    }

    static int sum(int n) {
        int total = 0;
        for (int i = 1; i <= n; i++) {
            total += i;
        }
        return total;
    }
}

List<String> names = new ArrayList<>();
names.add("Ana");
Map<String, Integer> age = new HashMap<>();
age.put("Radu", 21);

record Point(int x, int y) {}
Optional<User> u = repo.find(id);`,
  c: `#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int n;
    scanf("%d", &n);
    int *v = malloc(n * sizeof *v);
    for (int i = 0; i < n; i++)
        scanf("%d", &v[i]);
    free(v);
    return 0;
}

struct node {
    int key;
    struct node *next;
};

pid_t pid = fork();
if (pid == 0) {
    execlp("ls", "ls", NULL);
}
waitpid(pid, NULL, 0);
char buf[256];
fgets(buf, sizeof buf, stdin);`,
  'trees-graphs': `def bfs(graph, start):
    seen = {start}
    queue = deque([start])
    while queue:
        node = queue.popleft()
        for nxt in graph[node]:
            if nxt not in seen:
                seen.add(nxt)
                queue.append(nxt)
    return seen

class TreeNode:
    def __init__(self, val):
        self.val = val
        self.left = None
        self.right = None

def depth(root):
    if root is None:
        return 0
    return 1 + max(depth(root.left),
                   depth(root.right))`,
  linux: `#!/usr/bin/env bash
set -euo pipefail

for f in *.log; do
  wc -l "$f"
done

grep -rn "ERROR" /var/log | sort | uniq -c
find . -name "*.tmp" -mtime +7 -delete
chmod 755 deploy.sh
ps aux | grep nginx
ls -la ~ | head
tar -czf backup.tar.gz notes/
cut -d, -f2 users.csv | sort -u

if [ -f config.env ]; then
  source config.env
fi
echo "done: $(date)"`,
  git: `git switch -c fix/login-button
git add src/Login.tsx
git commit -m "Fix the login button"
git push -u origin fix/login-button

git log --oneline --graph
* 3f2a91c (HEAD -> main) Merge fix/login-button
|\\
| * 8c41d07 Fix the login button
|/
* 1b9e4f2 Add the dark theme
* 0a7c3d5 First commit

git status
git diff --staged
git stash push -m "half done"
git rebase main
git tag v1.0.0
git fetch --prune origin
git restore notes.md`,
  embedded: `const uint8_t LED = 13;
const uint8_t TRIG = 7;
const uint8_t ECHO = 8;

volatile uint16_t ticks = 0;

void countTick() {
  ticks++;
}

void setup() {
  pinMode(LED, OUTPUT);
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  attachInterrupt(digitalPinToInterrupt(2), countTick, RISING);
  Serial.begin(9600);
}

void loop() {
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  uint16_t cm = pulseIn(ECHO, HIGH) / 58;

  if (cm < 30) {
    analogWrite(5, 0);
    digitalWrite(LED, HIGH);
  } else {
    analogWrite(5, 180);
    digitalWrite(LED, LOW);
  }
  Serial.println(cm);
}`,
  web: `<!doctype html>
<html lang="en">
<head>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <main class="card">
    <h1>Hello, Stars!</h1>
    <button id="go">Start</button>
  </main>
</body>
</html>

.card {
  display: grid;
  gap: 1rem;
  padding: 2rem;
}

const btn = document.querySelector("#go");
btn.addEventListener("click", () => {
  btn.textContent = "Running...";
});`,
};

export function setWallpaper(key: string): string {
  const base = baseLanguage(key);
  const code =
    WALLPAPERS[base] ??
    (base.startsWith('web') || WEB_COURSE_KEYS.includes(key) ? WALLPAPERS.web : WALLPAPERS.python);
  // Twice over, so a tall window is still covered
  return `${code}\n\n${code}`;
}

// The same lines started further down, for the columns beside the first
export function shiftLines(code: string, by: number): string {
  const lines = code.split('\n');
  return [...lines.slice(by), '', ...lines.slice(0, by)].join('\n');
}
