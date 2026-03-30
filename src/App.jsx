import { Routes, Route } from "react-router";
import Books from "./books/Books";
import Layout from "./Layout/Layout.jsx";
import Login from "./auth/Login";
export default function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/books" element={<Books />} />
          <Route index element={<Books />} />
          <Route path="/login" element={<Login />} />
        </Route>
      </Routes>
    </>
  );
}
