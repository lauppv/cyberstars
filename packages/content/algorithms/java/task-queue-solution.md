```java
import java.util.PriorityQueue;
import java.util.Scanner;

class Task implements Comparable<Task> {
    private final String name;
    private final int priority;
    // The order the task was added in, to break ties between equal priorities.
    private final int order;

    Task(String name, int priority, int order) {
        this.name = name;
        this.priority = priority;
        this.order = order;
    }

    String getName() {
        return name;
    }

    @Override
    public int compareTo(Task other) {
        // Higher priority first; for equal priorities, the one added first.
        if (priority != other.priority) {
            return Integer.compare(other.priority, priority);
        }
        return Integer.compare(order, other.order);
    }
}

class TaskQueue {
    private final PriorityQueue<Task> tasks = new PriorityQueue<>();
    private int added = 0;

    void addTask(String name, int priority) {
        tasks.add(new Task(name, priority, added));
        added++;
    }

    // Returns null when no task is waiting.
    Task nextTask() {
        return tasks.poll();
    }

    int size() {
        return tasks.size();
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = Integer.parseInt(sc.nextLine().trim());

        TaskQueue queue = new TaskQueue();

        for (int i = 0; i < n; i++) {
            String[] parts = sc.nextLine().trim().split(" ");

            if (parts[0].equals("add")) {
                queue.addTask(parts[1], Integer.parseInt(parts[2]));
            } else if (parts[0].equals("next")) {
                Task task = queue.nextTask();
                System.out.println(task == null ? "Empty" : task.getName());
            } else {
                System.out.println(queue.size());
            }
        }
    }
}
```
