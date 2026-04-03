import java.util.*;

class Contact{
    String name;
    String phoneNumber;
    public Contact(String name,String phoneNumber){
        this.name=name;
        this.phoneNumber=phoneNumber;
    }

    @Override
    public String toString(){
        return "Name: " + name + "Phone Number: "+ phoneNumber;
    }
}

    class Node {
        Contact contact;
        Node left,right;

        public Node(Contact contact){
            this.contact=contact;
            this.left=null;
            this.right=null;
        }
        
    }

    class PhoneBook{
        public Node root;

        public PhoneBook(){
            this.root=null;
        }

        // insert contact
        public void insert(String name,String phoneNumber){
            Contact newContact=new Contact(name, phoneNumber);
            root=insertRec(root, newContact);
        }

        public Node insertRec(Node root, Contact contact){
            if (root==null) {
                return new Node(contact);
            }
            // if newcontact phonenumber is less than root 
            else if (contact.phoneNumber.compareTo(root.contact.phoneNumber)<0) {
                root.left=insertRec(root.left, contact);
            }
            // if newcontact phonenumber is greater than root
            else if (contact.phoneNumber.compareTo(root.contact.phoneNumber)>0) {
                root.right=insertRec(root.right, contact);
            }
            else{
                System.out.println("contact with phone number : " + contact.phoneNumber + " Already  exists");
            }
            return root;
        }

        // search for contact
        public void search(String phoneNumber){
            Node result=searchRec(root,phoneNumber);
            if (result!=null) {
                System.out.println("contact found: "+ result.contact);
            }
            else{
                System.out.println("contact with phonenumber: " +phoneNumber + "not found");
            }
        }

        public Node searchRec(Node root,String phoneNumber){
            if (root==null || root.contact.phoneNumber.equals(phoneNumber)) {
                return root;
            }
            if (phoneNumber.compareTo(root.contact.phoneNumber)<0) {
                return searchRec(root.left, phoneNumber);
            }
            return searchRec(root.right, phoneNumber);
        }

        // update
        public void update(String newName,String phoneNumber){
            Node result=searchRec(root, phoneNumber);
            if (result!=null) {
                result.contact.name=newName;
                System.out.println("Contact updated: " + result.contact);
            }
            else{
                System.out.println("contact with phonenumber: " +phoneNumber + "not found cant update");
            }
        }

        //delete
        public void delete(String phoneNumber){
            root=deleteRec(root ,phoneNumber);
        }

        public Node deleteRec(Node root, String phoneNumber){
            if (root==null) {
                System.out.println("contact with number :" +phoneNumber +" not found ");
                return root;
            }
            if(phoneNumber.compareTo(root.contact.phoneNumber)<0){
                root.left=deleteRec(root.left, phoneNumber);
            }
            if (phoneNumber.compareTo(root.contact.phoneNumber)>0) {
                root.right=deleteRec(root.right, phoneNumber);
            }else{
                // cases to delete 
            // case 1: if no child
            if (root.left==null && root.right==null) {
                System.out.println("contact with number :" +phoneNumber +"deleted");
                return null;
            }
            
            // case 2:if only left child
            if (root.right==null) {
                System.out.println("contact with number :" +phoneNumber +"deleted");
                return root.left;
            }
            else if (root.left==null) {
                System.out.println("contact with number :" +phoneNumber +"deleted");
                return root.right;
            }

            // case3: with two child

            Node minNode=findMin(root.right);
            root.contact=minNode.contact; //replace the root data with inorder succesors data 
            root.right=deleteRec(root.right, minNode.contact.phoneNumber);
            }

        return root;

        }
        // finde inveroder succesror
        public Node findMin(Node root){
            while (root.left!=null) {
                root=root.left;
            }
            return root;
        }

        public void displayContacts(){
            if (root==null) {
                System.out.println("No contacts in phone book");
            }
            else{
                System.out.println("Contacts in phonebook are: ");
                inOrderTraversal(root);
            }
        }

        public void inOrderTraversal(Node root){
            if (root!=null) {
                inOrderTraversal(root.left);
                System.out.println(root.contact);
                inOrderTraversal(root.right);
            }
        }
        
    }

public class PhoneBookApp {
    public static void main(String[] args) {
        Scanner sc=new Scanner(System.in);
        PhoneBook pb=new PhoneBook();
        int choice;
        do {
            System.out.println("\nPhone Book Menu:");
            System.out.println("1. Add Contact");
            System.out.println("2. Search Contact");
            System.out.println("3. Update Contact");
            System.out.println("4. Delete Contact");
            System.out.println("5. Display All Contacts");
            System.out.println("6. Exit");
            System.out.print("Enter your choice: ");
            choice = sc.nextInt();
            sc.nextLine(); // Consume newline

            switch (choice) {
                case 1:
                    System.out.print("Enter name: ");
                    String name = sc.nextLine();
                    System.out.print("Enter phone number: ");
                    String phoneNumber = sc.nextLine();
                    pb.insert(name, phoneNumber);
                    break;
                case 2:
                    System.out.print("Enter phone number to search: ");
                    phoneNumber = sc.nextLine();
                    pb.search(phoneNumber);
                    break;
                case 3:
                    System.out.print("Enter phone number to update: ");
                    phoneNumber = sc.nextLine();
                    System.out.print("Enter new name: ");
                    name = sc.nextLine();
                    pb.update(name, phoneNumber);
                    break;
                case 4:
                    System.out.print("Enter phone number to delete: ");
                    phoneNumber = sc.nextLine();
                    pb.delete(phoneNumber);
                    break;
                case 5:
                    pb.displayContacts();
                    break;

                case 6:
                    System.out.println("Exiting...");
                    break;
                default:
                    System.out.println("Invalid choice! Please try again.");
            }
        } while (choice != 6);

        sc.close();
    }
}
