import { useState, useEffect } from "react";
import { Link } from "react-router";
import { getBooks } from "../api/books";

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
      <ul>
        {books.map((book) => (
          <bookCard key={book.id} book={book} />
        ))}
      </ul>
    </>
  );
}

function bookCard({ book }) {
  <li className="book">
    <figure>
      <img src={book.coverimage} alt={"Cover of " + book.title} />
    </figure>
    <div>
      <h2>
        <Link to={"/books/" + book.id}>{book.title}</Link>
      </h2>
      <p>{book.author}</p>
      <p>{book.description}</p>
    </div>
  </li>;
}
