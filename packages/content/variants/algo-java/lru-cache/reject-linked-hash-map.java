import java.util.*;

class LRUCache {
    private final int capacity;
    private final LinkedHashMap<Integer, Integer> map;

    LRUCache(int capacity) {
        this.capacity = capacity;
        this.map = new LinkedHashMap<>(16, 0.75f, true);
    }

    int get(int key) {
        Integer v = map.get(key);
        return v == null ? -1 : v;
    }

    void put(int key, int value) {
        if (!map.containsKey(key) && map.size() == capacity) {
            map.remove(map.keySet().iterator().next());
        }
        map.put(key, value);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int c = in.nextInt();
        int n = in.nextInt();
        LRUCache cache = new LRUCache(c);
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            String cmd = in.next();
            int k = in.nextInt();
            if (cmd.equals("put")) cache.put(k, in.nextInt());
            else out.append(cache.get(k)).append("\n");
        }
        System.out.print(out);
    }
}
