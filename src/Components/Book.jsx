import React from "react";
import "./Book.css";

function Book({ image, title, author, selected, onSelect, isOnLoan, onViewDetails }) {
    const handleViewDetailsClick = (e) => {
        e.stopPropagation();
        if (onViewDetails) {
            onViewDetails();
        }
    };

    return (
        <div
            className={`book${selected ? " selected" : ""}${
                isOnLoan ? " on-loan" : ""
            }`}
            onClick={onSelect}>
            <img
                className='book__img'
                src={image}
                alt={title}
            />
            {isOnLoan && <div className='book__loan-badge'>ON LOAN</div>}
            <h2 className='book__title'>{title}</h2>
            <div className='book__by'>BY</div>
            <h3 className='book__author'>{author}</h3>
            <button
                className='book__details-button'
                onClick={handleViewDetailsClick}>
                View Details
            </button>
        </div>
    );
}

export default Book;
