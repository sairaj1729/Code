// LibraryManagementSystem.java
import java.util.Scanner;

public class LibraryManagementSystem {
    public static void main(String[] args) {
        Library library = new Library();

        // Adding sample books
        library.addBook(new Book("B001", "Java Programming", "James Gosling"));
        library.addBook(new Book("B002", "Effective Java", "Joshua Bloch"));
        library.addBook(new Book("B003", "Clean Code", "Robert C. Martin"));

        // Adding sample users
        library.addUser(new User("U001", "Alice"));
        library.addUser(new User("U002", "Bob"));

        Scanner sc = new Scanner(System.in);
        int choice;

        do {
            System.out.println("\nLibrary Management System");
            System.out.println("1. Display all books");
            System.out.println("2. Display all users");
            System.out.println("3. Borrow a book");
            System.out.println("4. Return a book");
            System.out.println("5. Exit");
            System.out.print("Enter your choice: ");
            choice = sc.nextInt();
            sc.nextLine();  // Consume newline

            switch (choice) {
                case 1:
                    library.displayAllBooks();
                    break;
                case 2:
                    library.displayAllUsers();
                    break;
                case 3:
                    System.out.print("Enter User ID: ");
                    String userId = sc.nextLine();
                    System.out.print("Enter Book Title: ");
                    String bookTitle = sc.nextLine();
                    library.borrowBook(userId, bookTitle);
                    break;
                case 4:
                    System.out.print("Enter User ID: ");
                    userId = sc.nextLine();
                    System.out.print("Enter Book Title: ");
                    bookTitle = sc.nextLine();
                    library.returnBook(userId, bookTitle);
                    break;
                case 5:
                    System.out.println("Exiting...");
                    break;
                default:
                    System.out.println("Invalid choice.");
            }
        } while (choice != 5);

        sc.close();
    }
}
