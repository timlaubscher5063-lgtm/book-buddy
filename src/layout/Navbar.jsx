import { NavLink } from "react-router";
import { useAuth } from "../auth/AuthContext";
function Navbar() {
  const { token, logout } = useAuth();
  return (
    <header id="navbar">
      <p>Book Buddy</p>
      <nav>
        <NavLink to="/books">Books</NavLink>
        {token ? (
          <>
            <NavLink to="/account">Account</NavLink>
            <a href="#" onClick={() => logout()}>
              Log out
            </a>
          </>
        ) : (
          <NavLink to="/login">Login</NavLink>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
