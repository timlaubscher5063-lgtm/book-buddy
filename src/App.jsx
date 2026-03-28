import { Routes, Route } from "react-router";
import Books from "./books/Books";
import Layout from "./layout/Layout";
export default function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/books" element={<Books />} />
          <Route index element={<Books />} />
        </Route>
      </Routes>
    </>
  );
}
