function BookCard({ book }) {
  return (
    <div className="card">
      <h3>{book?.title || "Book Title"}</h3>
      <p>Author: {book?.author || "Author Name"}</p>
      <p>Category: {book?.category || "Category"}</p>
    </div>
  );
}

export default BookCard;
