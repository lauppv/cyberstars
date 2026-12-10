import java.util.*;

class Task {
    final String name;

    Task(String name) {
        this.name = name;
    }
}

class TaskQueue {
    private final List<ArrayDeque<Task>> byPriority = new ArrayList<>();
    private int waiting = 0;

    TaskQueue() {
        for (int p = 0; p <= 100; p++) byPriority.add(new ArrayDeque<>());
    }

    void addTask(String name, int priority) {
        byPriority.get(priority).addLast(new Task(name));
        waiting++;
    }

    String nextTask() {
        for (int p = 100; p >= 1; p--) {
            if (!byPriority.get(p).isEmpty()) {
                waiting--;
                return byPriority.get(p).pollFirst().name;
            }
        }
        return "Empty";
    }

    int size() {
        return waiting;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = Integer.parseInt(in.nextLine().trim());
        TaskQueue q = new TaskQueue();
        for (int i = 0; i < n; i++) {
            String[] w = in.nextLine().trim().split(" ");
            if (w[0].equals("add")) q.addTask(w[1], Integer.parseInt(w[2]));
            else if (w[0].equals("next")) System.out.println(q.nextTask());
            else System.out.println(q.size());
        }
    }
}
