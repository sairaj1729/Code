public class dll {

    public static class Node {
        int data;
        Node next;
        Node prev;
        
        Node(int data) {
            this.data = data;
        }
    }

    public static class DL {
        Node head = null;
        Node tail = null;
        int size = 0;

        void insertAtEnd(int data) {
            Node temp = new Node(data);
            if (head == null) {
                head = temp;
                tail = temp;
            } else {
                tail.next = temp;
                temp.prev = tail;
                tail = temp;
            }
            size++;
        }

        void insertAtBeginnig(int data) {
            Node temp = new Node(data);
            if (head == null) {
                head = temp;
                tail = temp;
            } else {
                temp.next = head;
                head.prev = temp;
                head = temp;
            }
            size++;
        }

        void insertAt(int index, int data) {
            if (index == 0) {
                insertAtBeginnig(data);
                return;
            }
            if (index == size) {
                insertAtEnd(data);
                return;
            }

            Node temp = new Node(data);
            Node t = head;
            for (int i = 1; i <= index - 1; i++) {
                t = t.next;
            }
            temp.next = t.next;
            temp.prev = t;
            t.next.prev = temp;
            t.next = temp;
            size++;
        }

        int getElementAt(int index) {
            Node temp = head;
            for (int i = 1; i <= index; i++) {
                temp = temp.next;
            }
            return temp.data;
        }

        void deleteAt(int index) {
            if (index == 0) {
                if (head.next != null) {
                    head = head.next;
                    head.prev = null;
                } else {
                    head = null;
                    tail = null;
                }
                size--;
                return;
            }
            
            Node temp = head;
            for (int i = 1; i <= index; i++) {
                temp = temp.next;
            }
            if (temp.next != null) {
                temp.next.prev = temp.prev;
            } else {
                tail = temp.prev;
            }
            temp.prev.next = temp.next;
            size--;
        }

        void display() {
            Node temp = head;
            while (temp != null) {
                System.out.print(temp.data + " ");
                temp = temp.next;
            }
            System.out.println();
        }

        void displayReverse() {
            Node temp = tail;
            while (temp != null) {
                System.out.print(temp.data + " ");
                temp = temp.prev;
            }
            System.out.println();
        }
    }

    public static void main(String[] args) {
        DL dl = new DL();
        dl.insertAtBeginnig(23);
        dl.insertAtEnd(0);
        dl.insertAtEnd(1);
        dl.insertAtEnd(2);
        dl.insertAtEnd(3);
        dl.insertAtEnd(4);
        dl.insertAt(6, 34);
        dl.display();
        dl.displayReverse();
    }
}
