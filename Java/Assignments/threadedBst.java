class Node{
    int data;
    Node left,right;
    boolean leftThread,rightThread;

    Node(int data){
        this.data=data;
        this.left=null;
        this.right=null;
        this.leftThread=false;
        this.rightThread=false;
    }
}
public class threadedBst {
    public Node root;

    public threadedBst(){
        this.root=null;
    }

    // insert
    public void insert(int data){
        Node newNode=new Node(data);
        if (root==null) {
            root=newNode;
            return;
        }

        Node current=root;
        Node parent=null;

        while (current!=null) {
            parent=current;

            if (data <current.data) {
                if (!current.leftThread) {
                    current=current.left;
                }else{
                    break;
                }
            }else{
                if (!current.rightThread) {
                    current=current.right;
                }else{
                    break;
                }
            }
        }
        // now parent is the parent of the node we want to insert
        if (data<parent.data) {
            newNode.left=parent.left;
            newNode.right=parent;
            
            newNode.leftThread=true;
            newNode.rightThread=true;
            parent.leftThread=false;
            parent.left=newNode;
        }else{
            newNode.right=parent.right;
            newNode.left=parent;
            newNode.leftThread=true;
            newNode.rightThread=true;
            parent.rightThread=false;
            parent.right=newNode;
        }
        
        

        

    }
    public Node leftMost(Node temp){
        if (temp==null) {
            return null;
        }
        while (!temp.leftThread && temp.left!=null) {
            temp=temp.left;
        }
        return temp;
    }

    public void inOrderTraversal(){
        Node current=leftMost(root);

        while (current!=null) {
            System.out.print(current.data + " ");
            if (current.rightThread) {
                current=current.right;
            }else{
                current=leftMost(current.right);
            }
        }
    }

    
    public static void main(String[] args) {
        threadedBst tbst=new threadedBst();

        tbst.insert(10);
        tbst.insert(50);
        tbst.insert(30);
        tbst.insert(60);
        tbst.insert(5);
        tbst.insert(20);
        tbst.insert(25);
        tbst.insert(15);
        tbst.inOrderTraversal();
    }
}
