import { Link } from "react-router-dom";
import "./header.scss";
import { AuthContext } from "../../contexts/AuthContext";
import { useContext } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faHome,
  faShoppingCart,
  faSignInAlt,
  faUserPlus,
} from "@fortawesome/free-solid-svg-icons";

export const Header = () => {
  const { user, handleLogout } = useContext(AuthContext);

  return (
    <header className="header bg-dark">
      <nav className="nav d-flex justify-content-between align-items-center">
        {user?.role == "admin" ? (
          <div className="d-flex align-items-center">
            <Link to="/" className="nav-link">
              <FontAwesomeIcon icon={faHome} /> Home
            </Link>
            <Link to="/admin" className="nav-link">
              <FontAwesomeIcon icon={faHome} /> Admin
            </Link>
          </div>
        ) : (
          <div className="d-flex align-items-center">
            <Link to="/" className="nav-link">
              <FontAwesomeIcon icon={faHome} /> Home
            </Link>
          </div>
        )}

        <ul className="nav-list d-flex mb-0">
          {user ? (
            <>
              <li className="nav-item">
                <Link to="/cart" className="nav-link">
                  <FontAwesomeIcon icon={faShoppingCart} /> Cart
                </Link>
              </li>
              {/* <li className="nav-item">
                <Link to="/order" className="nav-link">
                  <FontAwesomeIcon icon={faShoppingCart} /> Orders
                </Link>
              </li> */}
              <li className="nav-item">
                <button className="btn btn-info" onClick={handleLogout}>
                  Logout - {user.email}
                </button>
              </li>
            </>
          ) : (
            <>
              <li className="nav-item">
                <Link to="/login" className="nav-link">
                  <FontAwesomeIcon icon={faSignInAlt} /> Đăng Nhập
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/register" className="nav-link">
                  <FontAwesomeIcon icon={faUserPlus} /> Đăng Ký
                </Link>
              </li>
            </>
          )}
        </ul>
      </nav>
    </header>
  );
};
