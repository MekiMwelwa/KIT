document.addEventListener('DOMContentLoaded', function() {
    // Sample book data (in a real app, this would come from an API)
    const books = [
        {
            id: 1,
            title: "Mechanical Engineering Principles",
            author: "John Bird",
            department: "mechanical",
            isbn: "978-0415517850",
            cover: "https://m.media-amazon.com/images/I/51Q5+6u0VBL._SY425_.jpg",
            status: "available",
            year: 2021,
            pages: 320
        },
        {
            id: 2,
            title: "Construction Technology",
            author: "Roy Chudley",
            department: "construction",
            isbn: "978-1292087561",
            cover: "https://m.media-amazon.com/images/I/51s5Kj-+qVL._SY425_.jpg",
            status: "available",
            year: 2019,
            pages: 576
        },
        {
            id: 3,
            title: "Business Administration",
            author: "Richard Pettinger",
            department: "business",
            isbn: "978-1138917486",
            cover: "https://example.com/default-book.jpg", // Fixed invalid local path
            status: "checkedout",
            year: 2022,
            pages: 412
        },
        {
            id: 4,
            title: "Commercial Law",
            author: "Eric Baskind",
            department: "commercial",
            isbn: "978-0198859903",
            cover: "https://m.media-amazon.com/images/I/51Q5+6u0VBL._SY425_.jpg",
            status: "available",
            year: 2020,
            pages: 288
        },
        {
            id: 5,
            title: "Electrical Engineering Fundamentals",
            author: "Vincent Del Toro",
            department: "engineering",
            isbn: "978-0132755631",
            cover: "https://m.media-amazon.com/images/I/51Q5+6u0VBL._SY425_.jpg",
            status: "reserved",
            year: 2023,
            pages: 352
        },
        // Add more books as needed...
    ];

    // Pagination variables
    let currentPage = 1;
    const booksPerPage = 8;
    let filteredBooks = [...books];

    // DOM Elements
    const bookGrid = document.getElementById('book-grid');
    const bookCount = document.getElementById('book-count');
    const pageInfo = document.getElementById('page-info');
    const prevPageBtn = document.getElementById('prev-page');
    const nextPageBtn = document.getElementById('next-page');

    // Initialize the catalog
    function initCatalog() {
        displayBooks();
        setupEventListeners();
    }

    // Display books with pagination
    function displayBooks() {
        bookGrid.innerHTML = '';
        
        const startIndex = (currentPage - 1) * booksPerPage;
        const endIndex = startIndex + booksPerPage;
        const booksToDisplay = filteredBooks.slice(startIndex, endIndex);
        
        if (booksToDisplay.length === 0) {
            bookGrid.innerHTML = '<p class="no-books">No books found matching your criteria.</p>';
        } else {
            booksToDisplay.forEach(book => {
                const bookCard = createBookCard(book);
                bookGrid.appendChild(bookCard);
            });
        }
        
        updatePagination();
    }

    // Create a book card element
    function createBookCard(book) {
        const statusClass = `status-${book.status}`;
        const statusText = getStatusText(book.status);
        
        const bookCard = document.createElement('div');
        bookCard.className = 'book-card';
        bookCard.innerHTML = `
            <div class="book-cover">
                <img src="${book.cover}" alt="${book.title}" onerror="this.src='https://example.com/default-book.jpg'">
            </div>
            <div class="book-info">
                <h3 class="book-title">${book.title}</h3>
                <p class="book-author">${book.author}</p>
                <div class="book-meta">
                    <span>${book.year} • ${book.pages} pages</span>
                    <span class="book-status ${statusClass}">${statusText}</span>
                </div>
                <div class="book-actions">
                    <button class="btn-details">Details</button>
                    ${book.status === 'available' ? '<button class="btn-reserve">Reserve</button>' : ''}
                </div>
            </div>
        `;
        
        // Add event listeners to buttons
        const detailsBtn = bookCard.querySelector('.btn-details');
        detailsBtn.addEventListener('click', () => showBookDetails(book));
        
        if (book.status === 'available') {
            const reserveBtn = bookCard.querySelector('.btn-reserve');
            reserveBtn.addEventListener('click', () => reserveBook(book));
        }
        
        return bookCard;
    }

    function getStatusText(status) {
        switch(status) {
            case 'available': return 'Available';
            case 'checkedout': return 'Checked Out';
            case 'reserved': return 'Reserved';
            default: return status;
        }
    }

    // Update pagination controls
    function updatePagination() {
        const totalPages = Math.ceil(filteredBooks.length / booksPerPage);
        
        bookCount.textContent = filteredBooks.length;
        pageInfo.textContent = `Page ${currentPage} of ${totalPages}`;
        
        prevPageBtn.disabled = currentPage === 1;
        nextPageBtn.disabled = currentPage === totalPages || totalPages === 0;
    }

    // Filter books based on search criteria
    function filterBooks() {
        const searchTerm = document.getElementById('catalog-search').value.toLowerCase();
        const department = document.getElementById('department-filter').value;
        const availability = document.getElementById('availability-filter').value;
        const sortBy = document.getElementById('sort-by').value;
        
        filteredBooks = books.filter(book => {
            const matchesSearch = book.title.toLowerCase().includes(searchTerm) || 
                                 book.author.toLowerCase().includes(searchTerm) ||
                                 book.isbn.includes(searchTerm);
            const matchesDepartment = department === 'all' || book.department === department;
            const matchesAvailability = availability === 'all' || book.status === availability;
            
            return matchesSearch && matchesDepartment && matchesAvailability;
        });
        
        sortBooks(sortBy);
        currentPage = 1;
        displayBooks();
    }

    // Sort books based on selected option
    function sortBooks(sortBy) {
        switch(sortBy) {
            case 'title-asc':
                filteredBooks.sort((a, b) => a.title.localeCompare(b.title));
                break;
            case 'title-desc':
                filteredBooks.sort((a, b) => b.title.localeCompare(a.title));
                break;
            case 'author-asc':
                filteredBooks.sort((a, b) => a.author.localeCompare(b.author));
                break;
            case 'year-desc':
                filteredBooks.sort((a, b) => b.year - a.year);
                break;
            case 'year-asc':
                filteredBooks.sort((a, b) => a.year - b.year);
                break;
            default:
                filteredBooks.sort((a, b) => a.title.localeCompare(b.title));
        }
    }

    // Show book details
    function showBookDetails(book) {
        // In a real app, you would show a modal with detailed information
        alert(`Book Details:\nTitle: ${book.title}\nAuthor: ${book.author}\nISBN: ${book.isbn}\nStatus: ${getStatusText(book.status)}`);
    }

    // Reserve a book
    function reserveBook(book) {
        // In a real app, you would update the book status and send to a server
        book.status = 'reserved';
        displayBooks();
        alert(`You have reserved "${book.title}"`);
    }

    // Set up event listeners
    function setupEventListeners() {
        // Search and filter inputs
        document.getElementById('catalog-search').addEventListener('input', filterBooks);
        document.getElementById('department-filter').addEventListener('change', filterBooks);
        document.getElementById('availability-filter').addEventListener('change', filterBooks);
        document.getElementById('sort-by').addEventListener('change', filterBooks);
        
        // Pagination buttons
        prevPageBtn.addEventListener('click', () => {
            if (currentPage > 1) {
                currentPage--;
                displayBooks();
            }
        });
        
        nextPageBtn.addEventListener('click', () => {
            const totalPages = Math.ceil(filteredBooks.length / booksPerPage);
            if (currentPage < totalPages) {
                currentPage++;
                displayBooks();
            }
        });
        
        // Advanced search
        const advancedSearchBtn = document.getElementById('advanced-search-btn');
        const advancedSearchModal = document.getElementById('advanced-search-modal');
        const closeAdvancedSearch = advancedSearchModal.querySelector('.close');
        
        advancedSearchBtn.addEventListener('click', () => {
            advancedSearchModal.style.display = 'flex';
        });
        
        closeAdvancedSearch.addEventListener('click', () => {
            advancedSearchModal.style.display = 'none';
        });
        
        window.addEventListener('click', (e) => {
            if (e.target === advancedSearchModal) {
                advancedSearchModal.style.display = 'none';
            }
        });
        
        document.getElementById('advanced-search-form').addEventListener('submit', (e) => {
            e.preventDefault();
            // Implement advanced search functionality here
            advancedSearchModal.style.display = 'none';
        });
    }

    // Initialize the catalog
    initCatalog();
});