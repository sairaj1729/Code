// Library.java
import java.util.ArrayList;
import java.util.HashMap;

public class Library {
    private ArrayList<Book> books;
    private ArrayList<User> users;
    private HashMap<String, User> userMap;

    public Library() {
        this.books = new ArrayList<>();
        this.users = new ArrayList<>();
        this.userMap = new HashMap<>();
    }

    public void addBook(Book book) {
        books.add(book);
        System.out.println("Book added: " + book);
    }

    public void addUser(User user) {
        users.add(user);
        userMap.put(user.getUserId(), user);
        System.out.println("User added: " + user);
    }

    public Book searchBookByTitle(String title) {
        for (Book book : books) {
            if (book.getTitle().equalsIgnoreCase(title)) {
                return book;
            }
        }
        System.out.println("Book with title " + title + " not found.");
        return null;
    }

    public User searchUserById(String userId) {
        return userMap.get(userId);
    }

    public void borrowBook(String userId, String bookTitle) {
        User user = searchUserById(userId);
        Book book = searchBookByTitle(bookTitle);

        if (user != null && book != null) {
            user.borrowBook(book);
            System.out.println("Book borrowed by user " + user.getName() + ": " + book.getTitle());
        }
    }

    public void returnBook(String userId, String bookTitle) {
        User user = searchUserById(userId);
        Book book = searchBookByTitle(bookTitle);

        if (user != null && book != null) {
            user.returnBook(book);
            System.out.println("Book returned by user " + user.getName() + ": " + book.getTitle());
        }
    }

    public void displayAllBooks() {
        for (Book book : books) {
            System.out.println(book);
        }
    }

    public void displayAllUsers() {
        for (User user : users) {
            System.out.println(user);
        }
    }
}
