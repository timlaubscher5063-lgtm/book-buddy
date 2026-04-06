import { Outlet } from "react-router";
import Navbar from "./Navbar.jsx";
import "./layout.css";
export default function Layout() {
  return (
    <>
      <Navbar />
      <main>
        <Outlet />
      </main>
    </>
  );
}
