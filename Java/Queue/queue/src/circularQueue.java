public class circularQueue {
    public static class CQ {
        int front = -1;
        int rear = -1;
        int size = 0;
        int[] arr = new int[6];
        int n = arr.length;

        void add(int val) {
            if (size == n) {
                System.out.println("Queue is full!");
                return;
            }
            if (size == 0) {
                front = rear = 0;
                arr[rear] = val;
            } else {
                rear = (rear + 1) % n;
                arr[rear] = val;
            }
            size++;
        }

        int remove() {
            if (size == 0) {
                System.out.println("Queue is empty!");
                return -1;
            }
            int x = arr[front];
            front = (front + 1) % n;
            size--;
            return x;
        }

        void display() {
            if (size == 0) {
                System.out.println("Queue is empty");
                return;
            }
            int i = front;
            do {
                System.out.print(arr[i] + " ");
                i = (i + 1) % n;
            } while (i != (rear + 1) % n);
            System.out.println();
        }
    }

    public static void main(String[] args) {
        CQ q = new CQ();
        q.add(1);
        q.add(2);
        q.add(3);
        q.add(4);
        q.add(5);
        q.add(7);
        q.remove();
        q.add(8);
        q.display();
        
    
}
}