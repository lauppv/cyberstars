```java
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

class Node {
    int value;
    Node prev;
    Node next;

    Node(int value) {
        this.value = value;
    }
}

class LinkedDeque {
    private Node head;
    private Node tail;

    void addFirst(int value) {
        Node node = new Node(value);
        if (head == null) {
            head = node;
            tail = node;
        } else {
            node.next = head;
            head.prev = node;
            head = node;
        }
    }

    void addLast(int value) {
        Node node = new Node(value);
        if (tail == null) {
            head = node;
            tail = node;
        } else {
            node.prev = tail;
            tail.next = node;
            tail = node;
        }
    }

    // Integer (not int), so an empty deque can return null.
    Integer removeFirst() {
        if (head == null) {
            return null;
        }
        int value = head.value;
        head = head.next;
        if (head == null) {
            // The deque is empty now, so tail must not keep the old node.
            tail = null;
        } else {
            head.prev = null;
        }
        return value;
    }

    Integer removeLast() {
        if (tail == null) {
            return null;
        }
        int value = tail.value;
        // prev lets us step back from the last node in one move.
        tail = tail.prev;
        if (tail == null) {
            head = null;
        } else {
            tail.next = null;
        }
        return value;
    }

    String show() {
        if (head == null) {
            return "Empty";
        }
        StringBuilder text = new StringBuilder();
        for (Node node = head; node != null; node = node.next) {
            if (node != head) {
                text.append(' ');
            }
            text.append(node.value);
        }
        return text.toString();
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));

        int n = Integer.parseInt(in.readLine().trim());
        LinkedDeque deque = new LinkedDeque();
        StringBuilder out = new StringBuilder();

        for (int i = 0; i < n; i++) {
            String[] parts = in.readLine().trim().split(" ");
            String command = parts[0];

            if (command.equals("addFirst")) {
                deque.addFirst(Integer.parseInt(parts[1]));
            } else if (command.equals("addLast")) {
                deque.addLast(Integer.parseInt(parts[1]));
            } else if (command.equals("print")) {
                out.append(deque.show()).append('\n');
            } else {
                Integer value = command.equals("removeFirst") ? deque.removeFirst() : deque.removeLast();
                out.append(value == null ? "Empty" : value).append('\n');
            }
        }

        System.out.print(out);
    }
}
```
