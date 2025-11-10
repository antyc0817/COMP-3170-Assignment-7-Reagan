import React, { useState, useEffect } from "react";
import "./App.css";
import Book from "./Components/Book.jsx";
import AddBookModal from "./Components/AddBookModal";
import LoanForm from "./Components/LoanForm";
import LoanedBooksList from "./Components/LoanedBooksList";
import BookDetails from "./Components/BookDetails";

function App() {
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [filterYear, setFilterYear] = useState("");
    const [books, setBooks] = useState(() => {
        const savedBooks = localStorage.getItem("books");
        if (savedBooks) {
            const parsed = JSON.parse(savedBooks);
            return parsed.map((book) => ({
                ...book,
                onLoan: book.onLoan !== undefined ? book.onLoan : false,
            }));
        }
        return [];
    });
    const [bookToEdit, setBookToEdit] = useState(null);
    const [currentView, setCurrentView] = useState("catalog");
    const [selectedBookForDetails, setSelectedBookForDetails] = useState(null);
    const [loans, setLoans] = useState(() => {
        const savedLoans = localStorage.getItem("loans");
        return savedLoans ? JSON.parse(savedLoans) : [];
    });

    useEffect(() => {
        localStorage.setItem("books", JSON.stringify(books));
    }, [books]);

    useEffect(() => {
        localStorage.setItem("loans", JSON.stringify(loans));
    }, [loans]);

    const handleAddBook = (newBook) => {
        if (bookToEdit) {
            setBooks((prevBooks) =>
                prevBooks.map((book) =>
                    book.id === bookToEdit.id ? { ...book, ...newBook } : book
                )
            );
        } else {
            setBooks((prevBooks) => [
                ...prevBooks,
                { ...newBook, id: Date.now(), selected: false, onLoan: false },
            ]);
        }
    };

    const handleSelectBook = (id) => {
        setBooks((prevBooks) =>
            prevBooks.map((book) =>
                book.id === id
                    ? { ...book, selected: !book.selected }
                    : { ...book, selected: false }
            )
        );
    };

    const handleDeleteBook = () => {
        setBooks((prevBooks) => {
            const bookToDelete = prevBooks.find((book) => book.selected);

            if (bookToDelete) {
                setLoans((prevLoans) =>
                    prevLoans.filter((loan) => loan.bookId !== bookToDelete.id)
                );
            }

            const remainingBooks = prevBooks.filter((book) => !book.selected);

            if (filterYear && !remainingBooks.some((book) => book.year === filterYear)) {
                setFilterYear("");
            }

            return remainingBooks;
        });
    };

    const handleCreateLoan = (loanData) => {
        const selectedBook = books.find((book) => book.id === loanData.bookId);
        if (selectedBook && selectedBook.onLoan) {
            alert("This book is already on loan. Please select a different book.");
            return;
        }

        const loanDate = new Date();
        const dueDate = new Date(loanDate);
        dueDate.setDate(dueDate.getDate() + loanData.loanPeriod * 7);

        const newLoan = {
            id: Date.now(),
            bookId: loanData.bookId,
            borrowerName: loanData.borrowerName,
            loanPeriod: loanData.loanPeriod,
            loanDate: loanDate.toISOString(),
            dueDate: dueDate.toISOString(),
        };

        setLoans((prevLoans) => [...prevLoans, newLoan]);

        setBooks((prevBooks) =>
            prevBooks.map((book) =>
                book.id === loanData.bookId ? { ...book, onLoan: true } : book
            )
        );
    };

    const handleViewBookDetails = (bookId) => {
        const book = books.find((b) => b.id === bookId);
        if (book) {
            setSelectedBookForDetails(book);
        }
    };

    const handleCloseBookDetails = () => {
        setSelectedBookForDetails(null);
    };

    return (
        <div id='app-container'>
            <div className={`app-content ${isModalOpen ? "blur" : ""}`}>
                <header>
                    <h1>Reagan Book Catalog</h1>
                    <div className="header-buttons">
                        {selectedBookForDetails && (
                            <button
                                className='back-to-catalog-button-header'
                                onClick={handleCloseBookDetails}>
                                ← Back to Catalog
                            </button>
                        )}
                        <button
                            className='view-toggle-button'
                            onClick={() =>
                                setCurrentView(
                                    currentView === "catalog" ? "loans" : "catalog"
                                )
                            }>
                            {currentView === "catalog"
                                ? "View Loans"
                                : "View Catalog"}
                        </button>
                    </div>
                </header>

                <main className='content'>
                    {currentView === "catalog" ? (
                        selectedBookForDetails ? (
                            <BookDetails
                                book={selectedBookForDetails}
                                onClose={handleCloseBookDetails}
                            />
                        ) : (
                            <>
                                <div className='left-column'>
                                    <div className='filter-container'>
                                        <label htmlFor='yearFilter'>
                                            Filter by Publication Year:{" "}
                                        </label>
                                        <select
                                            id='yearFilter'
                                            value={filterYear || ""}
                                            onChange={(e) =>
                                                setFilterYear(e.target.value)
                                            }>
                                            <option value=''>All Years</option>
                                            {[
                                                ...new Set(
                                                    books
                                                        .map((book) => book.year)
                                                        .filter(Boolean)
                                                ),
                                            ].map((year) => (
                                                <option
                                                    key={year}
                                                    value={year}>
                                                    {year}
                                                </option>
                                            ))}
                                        </select>
                                    </div>

                                    <div className='button-row'>
                                        <button
                                            className='add-button'
                                            onClick={() => setIsModalOpen(true)}>
                                            + Add
                                        </button>
                                        <button
                                            className='update-button'
                                            onClick={() => {
                                                const selectedBook = books.find(
                                                    (book) => book.selected
                                                );
                                                if (selectedBook) {
                                                    setBookToEdit(selectedBook);
                                                    setIsModalOpen(true);
                                                }
                                            }}>
                                            Edit
                                        </button>
                                        <button
                                            className='delete-button'
                                            onClick={handleDeleteBook}>
                                            Delete
                                        </button>
                                    </div>
                                </div>

                                <div className='books-container'>
                                    {books
                                        .filter(
                                            (book) =>
                                                !filterYear ||
                                                book.year === filterYear
                                        )
                                        .map((book) => (
                                            <Book
                                                key={book.id}
                                                image={book.url}
                                                title={book.title}
                                                author={book.author}
                                                selected={book.selected}
                                                onSelect={() =>
                                                    handleSelectBook(book.id)
                                                }
                                                onViewDetails={() =>
                                                    handleViewBookDetails(
                                                        book.id
                                                    )
                                                }
                                                isOnLoan={book.onLoan || false}
                                            />
                                        ))}
                                </div>
                            </>
                        )
                    ) : (
                        <div className='loans-view'>
                            <button
                                className='back-to-catalog-button'
                                onClick={() => setCurrentView("catalog")}>
                                ← Back to Catalog
                            </button>
                            <LoanForm
                                books={books}
                                onCreateLoan={handleCreateLoan}
                            />
                            <LoanedBooksList
                                loans={loans}
                                books={books}
                            />
                        </div>
                    )}
                </main>

                <footer>
                    <p>© 2025 Reagan Book Catalog</p>
                </footer>
            </div>

            {isModalOpen && (
                <AddBookModal
                    isOpen={isModalOpen}
                    onClose={() => {
                        setIsModalOpen(false);
                        setBookToEdit(null);
                    }}
                    onAddBook={handleAddBook}
                    bookToEdit={bookToEdit}
                />
            )}
        </div>
    );
}

export default App;
