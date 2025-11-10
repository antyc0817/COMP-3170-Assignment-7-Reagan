import React, { useState, useEffect } from "react";
import "./BookDetails.css";

const BookDetails = ({ book, onClose }) => {
    const [similarBooks, setSimilarBooks] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchSimilarBooks = async () => {
            setLoading(true);
            const response = await fetch("https://api.itbook.store/1.0/new");
            const data = await response.json();
            setSimilarBooks(data.books.slice(0, 6));
            setLoading(false);
        };

        fetchSimilarBooks();
    }, [book]);

    return (
        <div className='book-details-overlay'>
            <div className='book-details-container'>
                <div className='book-details-content'>
                    <div className='book-details-main'>
                        <div className='book-details-image'>
                            <img
                                src={book.url || book.image}
                                alt={book.title}
                                onError={(e) => {
                                    e.target.src =
                                        "https://via.placeholder.com/180x320?text=No+Image";
                                }}
                            />
                        </div>

                        <div className='book-details-info'>
                            <h1 className='book-details-title'>{book.title}</h1>

                            <div className='book-details-field'>
                                <span className='book-details-label'>
                                    Author:
                                </span>
                                <span className='book-details-value'>
                                    {book.author || ""}
                                </span>
                            </div>

                            <div className='book-details-field'>
                                <span className='book-details-label'>
                                    Publisher:
                                </span>
                                <span className='book-details-value'>
                                    {book.publisher || ""}
                                </span>
                            </div>

                            <div className='book-details-field'>
                                <span className='book-details-label'>
                                    Publication Year:
                                </span>
                                <span className='book-details-value'>
                                    {book.year || ""}
                                </span>
                            </div>

                            <div className='book-details-field'>
                                <span className='book-details-label'>
                                    Pages:
                                </span>
                                <span className='book-details-value'>
                                    {book.pages || ""}
                                </span>
                            </div>

                            <div className='book-details-field'>
                                <span className='book-details-label'>
                                    Language:
                                </span>
                                <span className='book-details-value'>
                                    {book.language || ""}
                                </span>
                            </div>

                            <div className='book-details-field'>
                                <span className='book-details-label'>
                                    Cover URL:
                                </span>
                                <span className='book-details-value'>
                                    {book.url ? (
                                        <a
                                            href={book.url}
                                            target='_blank'
                                            rel='noopener noreferrer'
                                            className='book-details-link'>
                                            {book.url}
                                        </a>
                                    ) : (
                                        ""
                                    )}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div className='similar-books-section'>
                        <h2 className='similar-books-title'>Similar Books</h2>

                        {loading ? (
                            <p>Loading...</p>
                        ) : (
                            <div className='similar-books-grid'>
                                {similarBooks.map((similarBook) => (
                                    <div
                                        key={similarBook.isbn13}
                                        className='similar-book-card'>
                                        <img
                                            src={similarBook.image}
                                            alt={similarBook.title}
                                            className='similar-book-image'
                                        />
                                        <h3 className='similar-book-title'>
                                            {similarBook.title}
                                        </h3>
                                        <p className='similar-book-subtitle'>
                                            {similarBook.subtitle}
                                        </p>
                                        <p className='similar-book-price'>
                                            {similarBook.price}
                                        </p>
                                        <a
                                            href={similarBook.url}
                                            target='_blank'
                                            rel='noopener noreferrer'
                                            className='similar-book-link'>
                                            View Details
                                        </a>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookDetails;
