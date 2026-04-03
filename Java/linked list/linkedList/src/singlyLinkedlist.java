public class singlyLinkedlist {
    public static class Node{
        int data;
        Node next;
        Node(int data){
            this.data = data;
        }
    } 

    public static class LL{
        Node head=null;
        Node tail=null;
        int size=0;

        void insertAtEnd(int data){
            Node temp = new Node(data);
            if (head==null) {
                head =temp;
                tail =temp;
            }
            else{
                tail.next= temp;
                tail =temp;
            }
            size++;
        }
        // if only head is given
        void insertAtEndh(int data){
            Node t =new Node(data);
            Node temp=head;
            while (temp.next!=null) {
                 temp=temp.next;
            }
            if (head==null) {
                head=temp;
            }
            else{
                temp.next=t;
                // temp=t;
            }
            size++;

        }
        void insertAtBeginning(int data){
            Node temp = new Node(data);
            if (head==null) {
                head= temp;
                tail =temp;
            }
            else{
                temp.next =head;
                head =temp;
            }
            size++;
        }  
        void insertAt(int index,int data){
            Node temp=head;
            if (index==length()) {
                insertAtEnd(data);
                return;
            }
            if (index==0) {
                insertAtBeginning(data);
                return;
            }
            for(int i=1; i<=index-1;i++){
                temp=temp.next;
            }
            Node t= new Node(data);
            t.next=temp.next;
            temp.next=t;

            size++;
        }   
        int getElement(int index){
            Node temp=head;
            for(int i=1;i<=index;i++){
                temp=temp.next;
            }
            return temp.data;
        } 

        void modify(int oldData, int newData) {
            Node current = head;
            while (current != null) {
                if (current.data == oldData) {
                    current.data = newData;
                    return;
                }
                current = current.next;
            }
            System.out.println(oldData + " not found in the list.");
        }
        void deleteAt(int index){
            Node temp=head;
            if (index==0) {
                head=head.next;
                size--;
                return;
            }
            for(int i=1;i<=index-1;i++){
                temp=temp.next;
            }
            temp.next=temp.next.next;
            if (index==size) {
                tail=temp;
            }
            size--;
        }  
        void display(){
            Node temp= head;
            while (temp!=null) {
                System.out.print(temp.data+ " ");
                temp =temp.next;
            }
            System.out.println();
        }
        // int length(){
        //     Node temp= head;
        //     int count=0;
        //     while (temp!=null) {
        //         count++;
        //         temp =temp.next;
        //     }
        //     return count;  
        // }
    }
    public static void main(String[] args) {
        LL sl= new LL();
        sl.insertAtEnd(1);
        sl.insertAtEnd(2);
        sl.insertAtEnd(3);
        sl.insertAtEnd(4);
        sl.insertAtBeginning(0);
        sl.display();
        sl.insertAt(0, 23);
        sl.display();
        

        
        sl.deleteAt(1);
        sl.display();
        sl.deleteAt(1);
        sl.display();
        System.out.println(sl.tail.data);

    }
}
