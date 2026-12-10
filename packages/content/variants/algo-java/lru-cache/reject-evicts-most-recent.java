import java.util.*;

class LRUCache {
    private final int capacity;
    private final Map<Integer, Integer> values = new HashMap<>();
    // keys from least to most recently used
    private final List<Integer> order = new ArrayList<>();

    LRUCache(int capacity) {
        this.capacity = capacity;
    }

    int get(int key) {
        if (!values.containsKey(key)) return -1;
        order.remove(Integer.valueOf(key));
        order.add(key);
        return values.get(key);
    }

    void put(int key, int value) {
        if (values.containsKey(key)) {
            values.put(key, value);
            order.remove(Integer.valueOf(key));
            order.add(key);
            return;
        }
        if (values.size() == capacity) {
            values.remove(order.remove(order.size() - 1));
        }
        values.put(key, value);
        order.add(key);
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
