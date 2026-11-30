import { useState } from "react";

function Pagination() {
    const products = [
        "Laptop", "Mobile", "Headphones", "Keyboard", "Mouse",
        "Monitor", "Printer", "Speaker", "Camera", "Tablet"
    ];

    const itemsPerPage = 3;
    const [currentPage, setCurrentPage] = useState(1);

    const totalPages = Math.ceil(products.length / itemsPerPage);

    const startIndex = (currentPage - 1) * itemsPerPage;
    const currentProducts = products.slice(
        startIndex,
        startIndex + itemsPerPage
    );

    return (
        <div> 
            <h2>Product List</h2>

            {currentProducts.map((product, index) => (
                <p key={index}>{product}</p>
            ))}

            <button
                onClick={() => setCurrentPage(currentPage - 1)}
                disabled={currentPage === 1}
            >
                Previous
            </button>

            <span> Page {currentPage} of {totalPages} </span>

            <button
                onClick={() => setCurrentPage(currentPage + 1)}
                disabled={currentPage === totalPages}
            >
                Next
            </button>
        </div>
    );
}

export default Pagination;