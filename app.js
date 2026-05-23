import { db, collection, addDoc, getDocs, updateDoc, doc, deleteDoc } from './firebase.js';

const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const searchResultsSection = document.getElementById('searchResultsSection');
const searchResults = document.getElementById('searchResults');
const searchLoader = document.getElementById('searchLoader');
const readingList = document.getElementById('readingList');

let savedBooks = [];

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    fetchReadingList();
});

// Search functionality
searchBtn.addEventListener('click', performSearch);
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') performSearch();
});

async function performSearch() {
    const query = searchInput.value.trim();
    if (!query) return;

    searchResultsSection.classList.remove('hidden');
    searchResults.innerHTML = '';
    searchLoader.classList.remove('hidden');

    try {
        const response = await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=10`);
        const data = await response.json();
        
        searchLoader.classList.add('hidden');
        renderSearchResults(data.docs);
    } catch (error) {
        console.error('Error fetching search results:', error);
        searchLoader.textContent = 'Error loading results. Please try again.';
    }
}

function renderSearchResults(books) {
    searchResults.innerHTML = '';
    
    if (books.length === 0) {
        searchResults.innerHTML = '<p>No books found.</p>';
        return;
    }

    books.forEach(book => {
        // Skip books without cover or title/author
        if (!book.title || !book.author_name || !book.cover_i) return;

        const coverUrl = `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`;
        
        // Check if already saved
        const isSaved = savedBooks.some(sb => sb.openLibraryId === book.key);

        const card = document.createElement('div');
        card.className = 'book-card';
        card.innerHTML = `
            <img src="${coverUrl}" alt="Cover of ${book.title}" class="book-cover">
            <div class="book-info">
                <h3 class="book-title">${book.title}</h3>
                <p class="book-author">${book.author_name[0]}</p>
                <div class="card-actions">
                    ${isSaved 
                        ? `<button class="btn btn-secondary" disabled>Saved</button>`
                        : `<button class="btn btn-primary save-btn">Save</button>`
                    }
                </div>
            </div>
        `;

        if (!isSaved) {
            const saveBtn = card.querySelector('.save-btn');
            saveBtn.addEventListener('click', () => saveBook(book, coverUrl, saveBtn));
        }

        searchResults.appendChild(card);
    });
}

// Firestore operations
async function saveBook(book, coverUrl, btnElement) {
    btnElement.textContent = 'Saving...';
    btnElement.disabled = true;

    try {
        const newBook = {
            openLibraryId: book.key,
            title: book.title,
            author: book.author_name[0],
            coverUrl: coverUrl,
            status: 'want_to_read',
            dateAdded: new Date().toISOString()
        };

        const docRef = await addDoc(collection(db, "readingList"), newBook);
        newBook.id = docRef.id;
        
        savedBooks.push(newBook);
        btnElement.textContent = 'Saved';
        btnElement.classList.replace('btn-primary', 'btn-secondary');
        
        renderReadingList();
    } catch (error) {
        console.error("Error adding document: ", error);
        btnElement.textContent = 'Error';
        btnElement.disabled = false;
    }
}

async function fetchReadingList() {
    try {
        const querySnapshot = await getDocs(collection(db, "readingList"));
        savedBooks = [];
        querySnapshot.forEach((doc) => {
            savedBooks.push({ id: doc.id, ...doc.data() });
        });
        renderReadingList();
    } catch (error) {
        console.error("Error fetching reading list: ", error);
        readingList.innerHTML = '<p>Error loading reading list.</p>';
    }
}

function renderReadingList() {
    readingList.innerHTML = '';
    
    if (savedBooks.length === 0) {
        readingList.innerHTML = '<p style="text-align:center; width:100%; color:var(--text-secondary);">Your nook is empty. Search for a book to add!</p>';
        return;
    }

    // Sort by date added (newest first)
    const sortedBooks = [...savedBooks].sort((a, b) => new Date(b.dateAdded) - new Date(a.dateAdded));

    sortedBooks.forEach(book => {
        const card = document.createElement('div');
        card.className = 'book-card';
        card.innerHTML = `
            <img src="${book.coverUrl}" alt="Cover of ${book.title}" class="book-cover">
            <div class="book-info">
                <h3 class="book-title">${book.title}</h3>
                <p class="book-author">${book.author}</p>
                
                <div class="card-actions">
                    <div class="status-toggle">
                        <span>Status:</span>
                        <select class="status-select" data-id="${book.id}">
                            <option value="want_to_read" ${book.status === 'want_to_read' ? 'selected' : ''}>Want to Read</option>
                            <option value="read" ${book.status === 'read' ? 'selected' : ''}>Read</option>
                        </select>
                    </div>
                    <button class="btn btn-danger remove-btn" data-id="${book.id}">Remove</button>
                </div>
            </div>
        `;

        // Add event listeners for update and remove
        const select = card.querySelector('.status-select');
        select.addEventListener('change', (e) => updateBookStatus(book.id, e.target.value));

        const removeBtn = card.querySelector('.remove-btn');
        removeBtn.addEventListener('click', () => removeBook(book.id));

        readingList.appendChild(card);
    });
}

async function updateBookStatus(id, newStatus) {
    try {
        const bookRef = doc(db, "readingList", id);
        await updateDoc(bookRef, {
            status: newStatus
        });
        
        // Update local state
        const index = savedBooks.findIndex(b => b.id === id);
        if (index !== -1) {
            savedBooks[index].status = newStatus;
        }
    } catch (error) {
        console.error("Error updating document: ", error);
        alert("Failed to update status.");
        fetchReadingList(); // Re-fetch to reset UI to actual DB state
    }
}

async function removeBook(id) {
    if (!confirm("Are you sure you want to remove this book from your Nook?")) return;
    
    try {
        await deleteDoc(doc(db, "readingList", id));
        // Update local state
        savedBooks = savedBooks.filter(b => b.id !== id);
        renderReadingList();
        
        // If we are currently showing search results, we might need to re-render them
        // to change a "Saved" button back to "Save"
        if (!searchResultsSection.classList.contains('hidden') && searchInput.value.trim() !== '') {
           // A simpler approach is to just re-perform search or manually update the DOM, 
           // but re-rendering the current data is easiest. We can just re-fetch for simplicity,
           // or we don't strictly have to. It's a nice-to-have.
        }
    } catch (error) {
        console.error("Error removing document: ", error);
        alert("Failed to remove book.");
    }
}
