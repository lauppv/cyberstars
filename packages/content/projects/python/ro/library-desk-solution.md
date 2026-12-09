```python
USAGE = {
    'cauta': 'cauta <cuvant>',
    'imprumuta': 'imprumuta <membru> <id> <zi>',
    'returneaza': 'returneaza <membru> <id> <zi>',
    'plateste': 'plateste <membru> <suma>',
    'membru': 'membru <nume>',
    'raport': 'raport <zi>',
}
WORDS = {'cauta': 2, 'imprumuta': 4, 'returneaza': 4, 'plateste': 3, 'membru': 2, 'raport': 2}

books = {}
members = {}
times_borrowed = {}


def line(book_id):
    b = books[book_id]
    return f"{book_id} | {b['title']} de {b['author']} | {b['shelf']} din {b['copies']} pe raft"


def needs_de(n):
    return n % 100 >= 20 or (n >= 100 and n % 100 == 0)


def days(n):
    if n == 1:
        return '1 zi'
    return f"{n} de zile" if needs_de(n) else f"{n} zile"


def times(n):
    if n == 1:
        return 'o data'
    return f"de {n} de ori" if needs_de(n) else f"de {n} ori"


n = int(input())
for _ in range(n):
    book_id, title, author, copies = input().split('|')
    books[book_id] = {'title': title, 'author': author, 'copies': int(copies), 'shelf': int(copies)}
print(f'Carti incarcate: {n}')

while True:
    text = input().strip()
    if text == 'iesire':
        print('La revedere')
        break
    if text == '':
        continue
    parts = text.split()
    cmd = parts[0]
    if cmd == 'lista':
        for book_id in sorted(books, key=lambda i: books[i]['title']):
            print(line(book_id))
        continue
    if cmd not in WORDS:
        print(f'Comanda necunoscuta: {cmd}')
        continue
    if len(parts) != WORDS[cmd]:
        print('Folosire: ' + USAGE[cmd])
        continue
    try:
        if cmd in ('imprumuta', 'returneaza'):
            day = int(parts[3])
        elif cmd == 'raport':
            day = int(parts[1])
        elif cmd == 'plateste':
            amount = float(parts[2])
    except ValueError:
        print('Folosire: ' + USAGE[cmd])
        continue

    if cmd == 'cauta':
        word = parts[1].lower()
        found = [i for i in books if word in books[i]['title'].lower() or word in books[i]['author'].lower()]
        if not found:
            print(f'Nicio carte nu se potriveste cu "{parts[1]}"')
        for book_id in sorted(found, key=lambda i: books[i]['title']):
            print(line(book_id))
    elif cmd == 'imprumuta':
        name, book_id = parts[1], parts[2]
        m = members.get(name)
        if m and m['owes'] > 5:
            print(f"{name} datoreaza {m['owes']:.2f}, intai plateste")
        elif book_id not in books:
            print(f'Nu exista cartea cu ID-ul {book_id}')
        elif books[book_id]['shelf'] == 0:
            print(f'Nu mai e niciun exemplar din "{books[book_id]["title"]}"')
        elif m and book_id in m['loans']:
            print(f'{name} are deja "{books[book_id]["title"]}"')
        elif m and len(m['loans']) == 3:
            print(f'{name} are deja 3 carti')
        else:
            m = members.setdefault(name, {'loans': {}, 'owes': 0.0})
            m['loans'][book_id] = day + 14
            books[book_id]['shelf'] -= 1
            times_borrowed[book_id] = times_borrowed.get(book_id, 0) + 1
            print(f'{name} a imprumutat "{books[book_id]["title"]}", de returnat in ziua {day + 14}')
    elif cmd == 'returneaza':
        name, book_id = parts[1], parts[2]
        m = members.get(name)
        if book_id not in books:
            print(f'Nu exista cartea cu ID-ul {book_id}')
        elif not m or book_id not in m['loans']:
            print(f'{name} nu are "{books[book_id]["title"]}"')
        else:
            due = m['loans'].pop(book_id)
            books[book_id]['shelf'] += 1
            title = books[book_id]['title']
            if day > due:
                fee = (day - due) * 0.5
                m['owes'] += fee
                print(f'{name} a returnat "{title}" cu {days(day - due)} intarziere, taxa {fee:.2f}')
            else:
                print(f'{name} a returnat "{title}"')
    elif cmd == 'plateste':
        name = parts[1]
        m = members.get(name)
        if not m:
            print(f'Niciun membru cu numele {name}')
        elif amount > m['owes'] + 1e-9:
            print(f"{name} datoreaza doar {m['owes']:.2f}")
        else:
            m['owes'] -= amount
            print(f"{name} a platit {amount:.2f}, mai datoreaza {m['owes']:.2f}")
    elif cmd == 'membru':
        name = parts[1]
        m = members.get(name)
        if not m:
            print(f'Niciun membru cu numele {name}')
            continue
        print(f'Membru: {name}')
        print(f"Imprumuturi: {len(m['loans'])}")
        for book_id in sorted(m['loans'], key=lambda i: (m['loans'][i], books[i]['title'])):
            print(f"- {books[book_id]['title']}, de returnat in ziua {m['loans'][book_id]}")
        print(f"Datoreaza: {m['owes']:.2f}")
    elif cmd == 'raport':
        print(f'Raport pentru ziua {day}')
        print(f"Carti imprumutate: {sum(b['copies'] - b['shelf'] for b in books.values())}")
        overdue = []
        for name in members:
            for book_id, due in members[name]['loans'].items():
                if due < day:
                    overdue.append((name, books[book_id]['title'], day - due))
        if not overdue:
            print('Cu intarziere: niciuna')
        for name, title, late in sorted(overdue):
            print(f'Cu intarziere: {name} - {title} ({days(late)})')
        if not times_borrowed:
            print('Cea mai imprumutata: niciuna')
        else:
            top = sorted(times_borrowed, key=lambda i: (-times_borrowed[i], books[i]['title']))[0]
            print(f"Cea mai imprumutata: {books[top]['title']} ({times(times_borrowed[top])})")
        print(f"Taxe datorate: {sum(m['owes'] for m in members.values()):.2f}")
```
