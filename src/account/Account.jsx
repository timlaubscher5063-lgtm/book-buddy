import { Link } from "react-router";
import { useState, useEffect } from "react";
import { getAccount } from "../api/users";
import { useAuth } from "../auth/AuthContext";
import Reservations from "./Reservation";

export default function Account() {
  const { token } = useAuth();
  const [account, setAccount] = useState(null);

  useEffect(() => {
    const syncAccount = async () => {
      const data = await getAccount(token);
      setAccount(data);
    };
    syncAccount();
  }, [token]);

  if (!token)
    return (
      <p>
        Please <Link to="/login">log in</Link> to see your account.
      </p>
    );

  if (!account) {
    return <p>Loading...</p>;
  }

  return (
    <>
      <header>
        <h1>Welcome, {account.firstname}!</h1>
        <p>The email for your account is {account.email}.</p>
      </header>
      <section>
        <h2>Your Reservations</h2>
        <Reservations />
      </section>
    </>
  );
}
