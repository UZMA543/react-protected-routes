import { NavLink, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem("isLoggedIn");

  const handleLogout = () => {
    localStorage.removeItem("isLoggedIn");
    navigate("/login");
  };

  return (
    <nav style={{ padding: "10px", background: "#eee", marginBottom: "20px" }}>
      
      <NavLink to="/" style={{ marginRight: "10px" }}>
        Home
      </NavLink>

      {!isLoggedIn && (
        <NavLink to="/login" style={{ marginRight: "10px" }}>
          Login
        </NavLink>
      )}

      {isLoggedIn && (
        <>
          <NavLink to="/todos" style={{ marginRight: "10px" }}>
            Todos
          </NavLink>

          <button onClick={handleLogout}>
            Logout
          </button>
        </>
      )}
    </nav>
  );
};

export default Navbar;
