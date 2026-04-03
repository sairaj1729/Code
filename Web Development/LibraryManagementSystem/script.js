// B-tree Implementation
class BTreeNode {
    constructor(t) {
        this.t = t; // Minimum degree
        this.keys = []; // Array of keys (book titles or IDs)
        this.children = []; // Array of child nodes
        this.leaf = true; // Is true if node is leaf
    }

    insertNonFull(book) {
        let i = this.keys.length - 1;

        if (this.leaf) {
            while (i >= 0 && book.title < this.keys[i].title) {
                i--;
            }
            this.keys.splice(i + 1, 0, book); // Insert book
        } else {
            while (i >= 0 && book.title < this.keys[i].title) {
                i--;
            }
            i++;
            if (this.children[i].keys.length === 2 * this.t - 1) {
                this.splitChild(i); // Split child if full
                if (book.title > this.keys[i].title) {
                    i++;
                }
            }
            this.children[i].insertNonFull(book);
        }
    }

    splitChild(i) {
        const t = this.t;
        const y = this.children[i];
        const z = new BTreeNode(t);
        z.leaf = y.leaf;

        // Move the last t-1 books from y to z
        for (let j = 0; j < t - 1; j++) {
            z.keys[j] = y.keys[j + t];
        }
        if (!y.leaf) {
            for (let j = 0; j < t; j++) {
                z.children[j] = y.children[j + t];
            }
        }
        this.children.splice(i + 1, 0, z);
        this.keys.splice(i, 0, y.keys[t - 1]);
        y.keys.length = t - 1; // Reduce number of keys in y
    }

    search(key) {
        let i = 0;
        while (i < this.keys.length && key > this.keys[i].title) {
            i++;
        }

        if (i < this.keys.length && this.keys[i].title === key) {
            return this.keys[i]; // Found
        }

        if (this.leaf) {
            return null; // Not found
        }

        return this.children[i].search(key); // Search in child
    }

    traverse() {
        for (let i = 0; i < this.keys.length; i++) {
            if (!this.leaf) {
                this.children[i].traverse(); // Visit child
            }
            console.log(this.keys[i]); // Print key
        }
        if (!this.leaf) {
            this.children[this.keys.length].traverse(); // Visit last child
        }
    }
}

class BTree {
    constructor(t) {
        this.root = new BTreeNode(t);
        this.t = t; // Minimum degree
    }

    insert(book) {
        const root = this.root;
        if (root.keys.length === 2 * this.t - 1) {
            const newNode = new BTreeNode(this.t);
            this.root = newNode;
            newNode.children[0] = root;
            newNode.splitChild(0);
            newNode.insertNonFull(book);
        } else {
            root.insertNonFull(book);
        }
    }

    search(key) {
        return this.root.search(key);
    }

    traverse() {
        this.root.traverse();
    }

    loadFromArray(booksArray) {
        booksArray.forEach(book => this.insert(book));
    }

    toArray() {
        const result = [];
        this.traverseToArray(this.root, result);
        return result;
    }

    traverseToArray(node, result) {
        for (let i = 0; i < node.keys.length; i++) {
            if (!node.leaf) {
                this.traverseToArray(node.children[i], result); // Visit child
            }
            result.push(node.keys[i]); // Push key
        }
        if (!node.leaf) {
            this.traverseToArray(node.children[node.keys.length], result); // Visit last child
        }
    }
}

// Book class
class Book {
    constructor(title, author, category, coverImage) {
        this.title = title;
        this.author = author;
        this.category = category;
        this.coverImage = coverImage; // New property
        this.available = true;
    }
}

// Library class
class Library {
    constructor() {
        this.books = new BTree(3); // Initialize B-tree with a minimum degree of 3
    }

    addBook(book) {
        this.books.insert(book);
        this.displayBooks();
        this.saveBooks();
    }

    borrowBook(title) {
        let book = this.books.search(title);
        if (book && book.available) {
            book.available = false;
            this.displayBooks();
            this.saveBooks();
            return `"${book.title}" has been borrowed.`;
        } else if (book && !book.available) {
            return `"${book.title}" is already borrowed.`;
        } else {
            return `Book titled "${title}" not found.`;
        }
    }

    returnBook(title) {
        let book = this.books.search(title);
        if (book && !book.available) {
            book.available = true;
            this.displayBooks();
            this.saveBooks();
            return `"${book.title}" has been returned.`;
        } else if (book && book.available) {
            return `"${book.title}" was not borrowed.`;
        } else {
            return `Book titled "${title}" not found.`;
        }
    }

    searchBooks(keyword) {
        const result = [];
        this.searchInNode(this.books.root, keyword, result);
        return result;
    }

    searchInNode(node, keyword, result) {
        for (let i = 0; i < node.keys.length; i++) {
            if (node.keys[i].title.toLowerCase().includes(keyword.toLowerCase())) {
                result.push(node.keys[i]);
            }
        }
        if (!node.leaf) {
            for (let i = 0; i <= node.keys.length; i++) {
                this.searchInNode(node.children[i], keyword, result);
            }
        }
    }

    displayBooks(filteredBooks = this.books.toArray()) {
        const bookGrid = document.getElementById('book-grid');
        bookGrid.innerHTML = '';

        filteredBooks.forEach(book => {
            const bookCard = document.createElement('div');
            bookCard.className = 'book-card';
            bookCard.innerHTML = `
                <img src="${book.coverImage}" alt="${book.title} cover" class="book-cover" />
                <h3>${book.title}</h3>
                <p><strong>Author:</strong> ${book.author}</p>
                <p><strong>Category:</strong> ${book.category}</p>
                <p><strong>Status:</strong> ${book.available ? 'Available' : 'Borrowed'}</p>
            `;
            bookGrid.appendChild(bookCard);
        });
    }

    saveBooks() {
        localStorage.setItem('libraryBooks', JSON.stringify(this.books.toArray()));
    }

    loadBooks() {
        const storedBooks = JSON.parse(localStorage.getItem('libraryBooks'));
        if (storedBooks) {
            this.books.loadFromArray(storedBooks.map(book => new Book(book.title, book.author, book.category, book.coverImage)));
        }
        this.displayBooks();
    }
}

// Initialize library and load books from local storage
const library = new Library();
library.loadBooks();

function showSection(sectionId) {
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        section.classList.add('hidden');
    });
    document.getElementById(sectionId).classList.remove('hidden');
}

function addBook() {
    const title = document.getElementById('book-title').value;
    const author = document.getElementById('book-author').value;
    const category = document.getElementById('book-category').value;
    const coverImage = document.getElementById('book-cover').value;

    if (title && author && category && coverImage) {
        const newBook = new Book(title, author, category, coverImage);
        library.addBook(newBook);
        document.getElementById('book-title').value = '';
        document.getElementById('book-author').value = '';
        document.getElementById('book-category').value = '';
        document.getElementById('book-cover').value = '';
    } else {
        alert("Please fill in all fields.");
    }
}

function showBorrowSuggestions() {
    const input = document.getElementById('borrow-title').value.toLowerCase();
    const suggestionsDiv = document.getElementById('borrow-suggestions');
    
    suggestionsDiv.innerHTML = '';

    if (input.length > 0) {
        const filteredBooks = library.searchBooks(input).filter(book => book.available);
        
        filteredBooks.forEach(book => {
            const suggestionItem = document.createElement('div');
            suggestionItem.className = 'suggestion-item';
            suggestionItem.innerText = book.title;
            
            suggestionItem.addEventListener('click', function() {
                document.getElementById('borrow-title').value = book.title;
                suggestionsDiv.innerHTML = ''; 
            });

            suggestionsDiv.appendChild(suggestionItem);
        });
    }
}

function showReturnSuggestions() {
    const input = document.getElementById('return-title').value.toLowerCase();
    const suggestionsDiv = document.getElementById('return-suggestions');
    
    suggestionsDiv.innerHTML = '';

    if (input.length > 0) {
        const filteredBooks = library.searchBooks(input).filter(book => !book.available);
        
        filteredBooks.forEach(book => {
            const suggestionItem = document.createElement('div');
            suggestionItem.className = 'suggestion-item';
            suggestionItem.innerText = book.title;
            
            suggestionItem.addEventListener('click', function() {
                document.getElementById('return-title').value = book.title;
                suggestionsDiv.innerHTML = ''; 
            });

            suggestionsDiv.appendChild(suggestionItem);
        });
    }
}

function borrowBook() {
    const title = document.getElementById('borrow-title').value;
    const resultMessage = library.borrowBook(title);
    displayMessage(resultMessage);
}

function returnBook() {
    const title = document.getElementById('return-title').value;
    const resultMessage = library.returnBook(title);
    displayMessage(resultMessage);
}

function displayMessage(message) {
    const messageElement = document.getElementById('borrow-return-message');
    messageElement.textContent = message;
    messageElement.style.opacity = 1;

    setTimeout(() => {
        messageElement.style.transition = "opacity 1s";
        messageElement.style.opacity = 0;
    }, 3000);
}

document.getElementById('search-books').addEventListener('input', function() {
    const keyword = this.value;
    const filteredBooks = library.searchBooks(keyword);
    library.displayBooks(filteredBooks);
});
