
const Sidebar = ({ selectedTab, setSelectedTab }) => {
  return (
    <div
      className="d-flex flex-column flex-shrink-0 p-3 text-bg-dark sidebar"
      style={{ width: "180px" }}
    >
      {/* WorkOn Logo at Top */}
      <a
        href="/"
        className="d-flex align-items-center mb-3 text-white text-decoration-none"
      >
        <span className="fs-3 fw-bold">WorkON</span>
      </a>

      <hr />

      {/* Sidebar Navigation */}
      <ul className="nav nav-pills flex-column mb-auto">
        <li className="nav-item">
          <a
            href="#"
            onClick={(event) => {
              event.preventDefault();
              setSelectedTab("Home");
            }}
            className={`nav-link text-white ${
              selectedTab === "Home" ? "active" : ""
            }`}
          >
            Home
          </a>
        </li>

        <li>
          <a
            href="#"
            onClick={(event) => {
              event.preventDefault();
              setSelectedTab("Create Post");
            }}
            className={`nav-link text-white ${
              selectedTab === "Create Post" ? "active" : ""
            }`}
          >
            Create Post
          </a>
        </li>
      </ul>

      <hr />

      {/* User Profile */}
      <div className="dropdown">
        <a
          href="#"
          className="d-flex align-items-center text-white text-decoration-none dropdown-toggle"
          data-bs-toggle="dropdown"
          aria-expanded="false"
        >
          <img
            src="https://github.com/mdo.png"
            alt="User profile"
            width="32"
            height="32"
            className="rounded-circle me-2"
          />
          <strong>mdo</strong>
        </a>

        <ul className="dropdown-menu dropdown-menu-dark text-small shadow">
          <li>
            <a className="dropdown-item" href="#">New project...</a>
          </li>
          <li>
            <a className="dropdown-item" href="#">Settings</a>
          </li>
          <li>
            <a className="dropdown-item" href="#">Profile</a>
          </li>
          <li><hr className="dropdown-divider" /></li>
          <li>
            <a className="dropdown-item" href="#">Sign out</a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default Sidebar;
