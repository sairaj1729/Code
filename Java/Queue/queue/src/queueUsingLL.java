public class queueUsingLL {
    public static class Node{
        Node next;
        int val;
        
        Node(int val){
            this.val=val;
        }
    }
    public static class queuell{
        Node head=null;
        Node tail=null;
        int size=0;
        void add(int val){
            Node temp=new Node(val);
            if (head==null) {
                // temp.next=head;
                head=temp;
                tail=temp;
            }
            else{ 
               
                tail.next=temp;
                tail=temp;
            }
            size++;
        }
        void remove(){
            if (size==0) {
                System.out.println("Queue is empty!");
            }
            else{
                head=head.next;
            }
            size--;
        }
        void display(){
            if (size==0) {
                System.out.println("Queue is empty!");
            }
            else{
                Node temp=head;
                while (temp!=null) {
                    System.out.print(temp.val+ " ");
                    temp=temp.next;
                }
            }
            System.out.println();
        }
        int peek(){
            if (size==0) {
                System.out.println("Queue is Empty!");
                return -1;
            }
            else{
                return head.val;
            }
        }
        boolean isEmpty(){
            if (size==0) {
                return true;
            }
            else{
                return false;
            }
        }
    }
    public static void main(String[] args) {
        queuell q=new queuell();
        q.add(1);
        q.add(2);
        q.add(3);
        q.add(4);
        q.display();
        q.remove();
        q.display();
        System.out.println(q.size);
        System.out.println(q.isEmpty());
    }
}
