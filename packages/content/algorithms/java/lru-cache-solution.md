```java
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;
import java.util.HashMap;
import java.util.Map;

class LRUCache {
    // One entry of the cache, linked to the entries used just before and just after it.
    private static class Entry {
        int key;
        int value;
        Entry prev;
        Entry next;

        Entry(int key, int value) {
            this.key = key;
            this.value = value;
        }
    }

    private final int capacity;
    private final Map<Integer, Entry> entries = new HashMap<>();
    // Two empty entries mark the ends: the most recently used entry sits after head,
    // the least recently used one sits before tail.
    private final Entry head = new Entry(0, 0);
    private final Entry tail = new Entry(0, 0);

    LRUCache(int capacity) {
        this.capacity = capacity;
        head.next = tail;
        tail.prev = head;
    }

    int get(int key) {
        Entry entry = entries.get(key);
        if (entry == null) {
            return -1;
        }
        moveToFront(entry);
        return entry.value;
    }

    void put(int key, int value) {
        Entry entry = entries.get(key);
        if (entry != null) {
            entry.value = value;
            moveToFront(entry);
            return;
        }
        if (entries.size() == capacity) {
            Entry oldest = tail.prev;
            unlink(oldest);
            entries.remove(oldest.key);
        }
        entry = new Entry(key, value);
        entries.put(key, entry);
        addAfterHead(entry);
    }

    private void moveToFront(Entry entry) {
        unlink(entry);
        addAfterHead(entry);
    }

    private void unlink(Entry entry) {
        entry.prev.next = entry.next;
        entry.next.prev = entry.prev;
    }

    private void addAfterHead(Entry entry) {
        entry.prev = head;
        entry.next = head.next;
        head.next.prev = entry;
        head.next = entry;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));

        String[] first = in.readLine().trim().split(" ");
        int capacity = Integer.parseInt(first[0]);
        int n = Integer.parseInt(first[1]);

        LRUCache cache = new LRUCache(capacity);
        StringBuilder out = new StringBuilder();

        for (int i = 0; i < n; i++) {
            String[] parts = in.readLine().trim().split(" ");
            int key = Integer.parseInt(parts[1]);
            if (parts[0].equals("put")) {
                cache.put(key, Integer.parseInt(parts[2]));
            } else {
                out.append(cache.get(key)).append('\n');
            }
        }

        System.out.print(out);
    }
}
```
