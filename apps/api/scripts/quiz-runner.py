# Runs the programs of Laniakea's question templates for make-quiz.ts, inside
# the lessons' Python image. Reads {"programs": [...], "puzzles": [...]} as JSON
# on stdin and writes {"runs": [...], "puzzles": [...]}, an answer for each.
#
# A program's answer is {"ok": true, "out": "..."} with what it printed, or
# {"ok": false, "error": "NameError"} with what stopped it. Each program gets
# fresh globals, no input (input() fails) and 2 seconds.
#
# A puzzle is the lines of a short program. Its answer is what the lines print
# in every order they can stand in: {"ok": true, "orders": [["102", "..."]],
# "tried": 6}, each order that ran by its lines' places with what it printed,
# and how many orders read differently (two equal lines swapped read the same).
# An order that loops forever is cut after STEPS steps or CHARS printed
# characters, whatever the machine's speed, and then nobody can say what it
# prints: the puzzle's answer is {"ok": false, "error": "..."}.
import contextlib
import io
import itertools
import json
import os
import signal
import sys
import warnings

STEPS = 100_000
CHARS = 20_000


class TooLong(Exception):
    pass


# Not an Exception, so a program's own `except Exception` lets it through
class Cut(BaseException):
    pass


def too_long(_signum, _frame):
    raise TooLong()


def run(code):
    out = io.StringIO()
    signal.alarm(2)
    try:
        with contextlib.redirect_stdout(out):
            exec(compile(code, "<template>", "exec"), {"__name__": "__main__"})
        return {"ok": True, "out": out.getvalue()}
    except BaseException as e:
        return {"ok": False, "error": type(e).__name__}
    finally:
        signal.alarm(0)


class Capped(io.StringIO):
    def write(self, text):
        if self.tell() + len(text) > CHARS:
            raise Cut()
        return super().write(text)


# What `code` prints, or None when an error stops it. Raises Cut when it has to
# be stopped, also when the program caught the stop and went on.
def run_counted(code):
    left = STEPS
    late = False

    def count(_frame, _event, _arg):
        nonlocal left
        left -= 1
        if left < 0:
            raise Cut()
        return count

    # The first alarm stops the program; one that caught it and still runs
    # would hang the whole run, so the second ends it and says which
    def alarm(_signum, _frame):
        nonlocal late
        if late:
            sys.stderr.write("a program can't be stopped:\n" + code + "\n")
            os._exit(1)
        late = True
        raise Cut()

    try:
        compiled = compile(code, "<puzzle>", "exec")
    except BaseException:
        return None
    out = Capped()
    signal.signal(signal.SIGALRM, alarm)
    signal.setitimer(signal.ITIMER_REAL, 2, 2)
    try:
        with contextlib.redirect_stdout(out):
            sys.settrace(count)
            try:
                exec(compiled, {"__name__": "__main__"})
            finally:
                sys.settrace(None)
    except Cut:
        raise
    except BaseException:
        return None
    finally:
        signal.setitimer(signal.ITIMER_REAL, 0)
        signal.signal(signal.SIGALRM, too_long)
    if left < 0 or late or out.tell() > CHARS:
        raise Cut()
    return out.getvalue()


def solve(lines):
    orders = []
    tried = set()
    try:
        for order in itertools.permutations(range(len(lines))):
            code = "\n".join(lines[i] for i in order)
            if code in tried:
                continue
            tried.add(code)
            out = run_counted(code)
            if out is not None:
                orders.append(["".join(map(str, order)), out])
    except Cut:
        return {"ok": False, "error": "an order of its lines never ends"}
    return {"ok": True, "orders": orders, "tried": len(tried)}


signal.signal(signal.SIGALRM, too_long)
jobs = json.load(sys.stdin)
sys.stdin = io.StringIO("")
runs = [run(code) for code in jobs["programs"]]
# Lines in another order often read as a mistake Python warns about
warnings.simplefilter("ignore")
puzzles = [solve(lines) for lines in jobs["puzzles"]]
sys.__stdout__.write(json.dumps({"runs": runs, "puzzles": puzzles}))
