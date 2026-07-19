import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

import {
  signOut,
  onAuthStateChanged
} from "firebase/auth";

import { auth } from "../firebase/firebaseConfig";

function Navbar() {

  const [email, setEmail] = useState("");

  const navigate = useNavigate();

  useEffect(() => {

    const unsubscribe =
      onAuthStateChanged(auth, (user) => {

        if (user) {
          setEmail(user.email);
        }

      });

    return () => unsubscribe();

  }, []);

  const handleLogout = async () => {

    try {

      await signOut(auth);

      navigate("/");

    } catch (error) {

      console.log(error);

    }

  };

  return (

    <nav className="navbar">

      <div>

        <h2>Task Manager</h2>

        <p
          style={{
            fontSize: "14px",
            color: "gray"
          }}
        >
          {email}
        </p>

      </div>

      <button
        className="logout-btn"
        onClick={handleLogout}
      >
        Logout
      </button>

    </nav>

  );

}

export default Navbar;