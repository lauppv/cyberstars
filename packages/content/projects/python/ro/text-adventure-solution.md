```python
def read_list(text, label):
    value = text[len(label):].strip()
    return [] if value == 'nimic' else [v.strip() for v in value.split(',')]


def needs_de(n):
    return n % 100 >= 20 or (n >= 100 and n % 100 == 0)


rooms = {}
n = int(input())
for _ in range(n):
    room_id, name = input().split('|')
    description = input()
    exits = {}
    for pair in read_list(input(), 'iesiri:'):
        direction, target = pair.split('=')
        exits[direction] = target
    rooms[room_id] = {'name': name, 'description': description, 'exits': exits, 'items': read_list(input(), 'obiecte:')}
locks = {}
for _ in range(int(input())):
    room_id, direction, item = input().split()
    locks[(room_id, direction)] = item
dark = set(read_list(input(), 'intuneric:'))
goal_item, goal_room = input()[len('tinta:'):].split()
here = input().split()[1]
inventory = []
moves = 0


def can_see():
    return here not in dark or 'lampa' in inventory


def look():
    room = rooms[here]
    print(f"== {room['name']} ==")
    if not can_see():
        print('E prea intuneric ca sa vezi ceva.')
        return
    print(room['description'])
    print('Iesiri: ' + (', '.join(sorted(room['exits'])) or 'niciuna'))
    if room['items']:
        print('Vezi: ' + ', '.join(room['items']))


print(f'Camere in lume: {n}')
look()
while True:
    words = input().split()
    if not words:
        continue
    verb, rest = words[0], ' '.join(words[1:])
    if verb == 'iesire':
        print('La revedere')
        break
    elif verb == 'priveste':
        look()
    elif verb == 'mergi':
        exits = rooms[here]['exits']
        if rest not in exits:
            print('Nu poti merge pe acolo.')
        elif (here, rest) in locks:
            print(f'Drumul spre {rest} e incuiat.')
        else:
            here = exits[rest]
            moves += 1
            look()
            if here == goal_room and goal_item in inventory:
                if moves == 1:
                    count = '1 mutare'
                else:
                    count = f"{moves} de mutari" if needs_de(moves) else f"{moves} mutari"
                print(f'Ai reusit! Ti-au trebuit {count}.')
                break
    elif verb == 'ia':
        if not can_see():
            print('Nu vezi nimic de luat.')
        elif rest not in rooms[here]['items']:
            print(f'Aici nu e {rest}.')
        else:
            rooms[here]['items'].remove(rest)
            inventory.append(rest)
            print(f'Iei {rest}.')
    elif verb == 'lasa':
        if rest not in inventory:
            print(f'Nu ai {rest}.')
        else:
            inventory.remove(rest)
            rooms[here]['items'].append(rest)
            print(f'Lasi {rest} jos.')
    elif verb == 'inventar':
        print('Ai la tine: ' + (', '.join(inventory) if inventory else 'nimic'))
    elif verb == 'descuie':
        item = locks.get((here, rest))
        if item is None:
            print(f'Nimic nu e incuiat spre {rest}.')
        elif item not in inventory:
            print(f'Iti trebuie {item}.')
        else:
            del locks[(here, rest)]
            print(f'Descui drumul spre {rest} cu {item}.')
    else:
        print('Nu inteleg.')
```
