import java.util.*;

class Task {
    final String name;
    final int priority;
    final int order;

    Task(String name, int priority, int order) {
        this.name = name;
        this.priority = priority;
        this.order = order;
    }
}

class TaskQueue {
    private final PriorityQueue<Task> tasks = new PriorityQueue<>((a, b) -> a.priority != b.priority ? a.priority - b.priority : a.order - b.order);
    private int added = 0;

    void addTask(String name, int priority) {
        tasks.add(new Task(name, priority, added++));
    }

    String nextTask() {
        Task t = tasks.poll();
        return t == null ? "Empty" : t.name;
    }

    int size() {
        return tasks.size();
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
