import { useState, useEffect } from "react";
import { Link } from "react-router";
import { getBooks } from "../api/books";
import "./books.css";

export default function books(bookList) {
  const [books, setBooks] = useState([]);

  const syncBooks = async () => {
    const data = await getBooks();
    setBooks(data);
  };

  useEffect(() => {
    syncBooks();
  }, []);

  return (
    <>
      <h1>Catalog</h1>
      <ul id="books">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </ul>
    </>
  );
}

function BookCard({ book }) {
  return (
    <li className="book">
      <figure className="bookCard">
        <img src={book.coverimage} alt={"Cover of " + book.title} />
      </figure>
      <div>
        <h2>
          <Link to={"/books/" + book.id}>{book.title}</Link>
        </h2>
        <p className="author">{book.author}</p>
        <p>{book.description}</p>
      </div>
    </li>
  );
}
