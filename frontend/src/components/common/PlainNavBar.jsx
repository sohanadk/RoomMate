import { Link, NavLink } from "react-router-dom";

export const PlainNavBar = () => {
  return (
    <>
      <nav className="navbar navbar-expand-md sticky-top navbar-primary bg-primary shadow">
        <div className="container-fluid">
          <Link to={`/`} className=" navbar-brand fw-bold">
            <img src="/images/branding.png" alt="Mate Match" id="nav-image" />
          </Link>
          <div className="navbar-nav justify-content-end">
            <NavLink to="/login" className="nav-link text-white">
            <i className="bi bi-person-circle fs-5"></i>
          </NavLink>

          </div>
        </div>
      </nav>
    </>
  );
};
