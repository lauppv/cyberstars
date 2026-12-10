import java.util.*;

class Node {
    int value;
    Node prev;
    Node next;
}

class LinkedDeque {
    private final ArrayDeque<Integer> items = new ArrayDeque<>();

    void addFirst(int v) {
        items.addFirst(v);
    }

    void addLast(int v) {
        items.addLast(v);
    }

    String removeFirst() {
        return items.isEmpty() ? "Empty" : String.valueOf(items.removeFirst());
    }

    String removeLast() {
        return items.isEmpty() ? "Empty" : String.valueOf(items.removeLast());
    }

    String show() {
        if (items.isEmpty()) return "Empty";
        StringJoiner j = new StringJoiner(" ");
        for (int v : items) j.add(String.valueOf(v));
        return j.toString();
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = Integer.parseInt(in.nextLine().trim());
        LinkedDeque d = new LinkedDeque();
        Node unused = new Node();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            String[] p = in.nextLine().trim().split(" ");
            switch (p[0]) {
                case "addFirst" -> d.addFirst(Integer.parseInt(p[1]));
                case "addLast" -> d.addLast(Integer.parseInt(p[1]));
                case "removeFirst" -> out.append(d.removeFirst()).append("\n");
                case "removeLast" -> out.append(d.removeLast()).append("\n");
                default -> out.append(d.show()).append("\n");
            }
        }
        System.out.print(out);
    }
}
