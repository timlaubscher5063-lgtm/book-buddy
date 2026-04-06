import { Routes, Route } from "react-router";
import Books from "./books/Books";
import Layout from "./Layout/Layout.jsx";
import Login from "./auth/Login";
import Register from "./auth/Register";
import Error404 from "./Error404.jsx";
import Book from "./books/Book.jsx";
export default function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/books" element={<Books />} />
          <Route index element={<Books />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="*" element={<Error404 />} />
          <Route path="/books/:id" element={<Book />} />
        </Route>
      </Routes>
    </>
  );
}
