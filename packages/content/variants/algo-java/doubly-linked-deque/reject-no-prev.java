import java.util.*;

class Node {
    int value;
    Node next;

    Node(int value) {
        this.value = value;
    }
}

class LinkedDeque {
    Node head, tail;

    void addFirst(int v) {
        Node n = new Node(v);
        if (head == null) {
            head = tail = n;
        } else {
            n.next = head;
            head = n;
        }
    }

    void addLast(int v) {
        Node n = new Node(v);
        if (tail == null) {
            head = tail = n;
        } else {
            tail.next = n;
            tail = n;
        }
    }

    String removeFirst() {
        if (head == null) return "Empty";
        int v = head.value;
        head = head.next;
        if (head == null) tail = null;
        return String.valueOf(v);
    }

    String removeLast() {
        if (tail == null) return "Empty";
        int v = tail.value;
        if (head == tail) {
            head = tail = null;
        } else {
            Node before = head;
            while (before.next != tail) before = before.next;
            before.next = null;
            tail = before;
        }
        return String.valueOf(v);
    }

    String show() {
        if (head == null) return "Empty";
        StringJoiner j = new StringJoiner(" ");
        for (Node n = head; n != null; n = n.next) j.add(String.valueOf(n.value));
        return j.toString();
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = Integer.parseInt(in.nextLine().trim());
        LinkedDeque d = new LinkedDeque();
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
