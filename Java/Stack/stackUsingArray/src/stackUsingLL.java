 class stackUsingLL{
    public static class Node{
        int data;
        Node next;
        Node(int data){
            this.data=data;
        }
    }
   public static class StackLL{
        private Node head=null;
        private int size=0;

        void push(int data){
            Node temp=new Node(data);
            if (head==null) {
                head=temp;
            }
            else{
                temp.next=head;
                head=temp;
            }
            size++;
        }
        int pop(){
            size--;
            if (head==null) {
                System.out.println("Stack is Empty!");
                return -1;
            }
            else{
                head=head.next;
                return head.data;
            }
        }
        int peek(){
            if (head==null) {
                System.out.println("Stack is Empty!");
                return -1;
            }
            else{
                return head.data;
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

        
        
        int size(){
            return size;
        }
    }
    public static void main(String[] args) {
        StackLL st=new StackLL();
        st.push(1);
        st.push(3);
        st.push(2);
        st.pop();
        st.display();
        System.out.println(st.peek());
        System.out.println(st.size);
    }
}