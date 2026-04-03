class stackUsingLL{
    public static class Node{
        int data;
        Node next;
        Node(int data){
            this.data=data;
        }
    }
   public static class StackLL{
        Node head=null;
        int size=0;

        void push(int data){
            Node temp=new Node(data);
            if (head==null) {
                head.next=temp;
                head=temp;
            }
            else{
                head.next=temp;
                head=temp;
            }
        }
        void display(){
            if(head==null){
                System.out.println("Stack is Empty!");
            }
            else{
                Node temp=head;
                while (temp!=null) {
                    System.out.print(temp.data + " ");
                    temp=temp.next;
                }
            }
            System.out.println();
        }
    }
    public static void main(String[] args) {
        StackLL st=new StackLL();
        st.display();
    }
}