# 58 Tratarea întreruperilor de la tastatură {#58-handling-keyboard-interrupts}

O altă problemă cu clasa `threading` este că `Thread.join` nu poate fi întrerupt cu Ctrl-C, care generează semnalul `SIGINT`, pe care Python îl traduce într-un KeyboardInterrupt.

Așa că, dacă scrii următorul program:

```text numbers title="Unstoppable program"
import threading, time

class Thread(threading.Thread):
    def __init__(self, t, *args):
        threading.Thread.__init__(self, target=t, args=args)
        self.start()

def parent_code():
    child = Thread(child_code, 10)
    child.join()

def child_code(n=10):
    for i in range(n):
        print i
        time.sleep(1)
    
parent_code()
```

Vei descoperi că nu poate fi întrerupt cu Ctrl-C sau cu un `SIGINT`[^1].

Ocolișul meu pentru această problemă folosește `os.fork` și `os.wait`, deci funcționează doar pe UNIX și Macintosh. Iată cum funcționează: înainte să creeze thread-uri noi, programul apelează `watcher`, care face fork unui proces nou. Procesul nou se întoarce și execută restul programului. Procesul original așteaptă ca procesul copil să se termine, de unde și numele `watcher` (cel care stă de pază):

```text numbers title="The watcher"
import threading, time, os, signal, sys

class Thread(threading.Thread):
    def __init__(self, t, *args):
        threading.Thread.__init__(self, target=t, args=args)
        self.start()

def parent_code():
    child = Thread(child_code, 10)
    child.join()

def child_code(n=10):
    for i in range(n):
        print i
        time.sleep(1)

def watcher():
    child = os.fork()
    if child == 0: return
    try:
        os.wait()
    except KeyboardInterrupt:
        print 'KeyboardInterrupt'
        os.kill(child, signal.SIGKILL)
    sys.exit()

watcher()
parent_code()
```

Dacă rulezi această versiune a programului, ar trebui să-l poți întrerupe cu Ctrl-C. Nu sunt sigur, dar cred că e garantat că `SIGINT` ajunge la procesul watcher, deci e un lucru mai puțin de care trebuie să se ocupe thread-urile părinte și copil.

Țin tot acest cod într-un fișier numit `threading_cleanup.py`, pe care îl poți descărca de la

Exemplele din Capitolul [Sincronizare în Python](synchronization-in-python.md) sunt prezentate pornind de la ideea că acest cod se execută înaintea codului din exemplu.

[^1]: La momentul scrierii, acest bug fusese raportat și primise numărul 1167930, dar era încă deschis și nu era atribuit nimănui ().
