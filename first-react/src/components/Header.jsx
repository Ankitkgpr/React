
import { useContext } from "react";
import { PostList } from "../store/post-list-store";

const Header = () => {
  const { searchText, setSearchText } = useContext(PostList);

  return (
    <header className="p-3 text-bg-dark">
      <div className="container">
        <div className="d-flex flex-wrap align-items-center">

          {/* Navigation Links */}
          <ul className="nav me-4">
            <li>
              <a href="/" className="nav-link px-2 text-white">
                Home
              </a>
            </li>

            <li>
              <a href="#" className="nav-link px-2 text-white">
                Features
              </a>
            </li>

            <li>
              <a href="#" className="nav-link px-2 text-white">
                About
              </a>
            </li>
          </ul>

          {/* Search Bar - Right Side */}
          <form
            className="col-12 col-md-5 col-lg-4 mt-3 mt-lg-0 ms-auto"
            role="search"
            onSubmit={(event) => event.preventDefault()}
          >
            <input
              type="search"
              className="form-control"
              placeholder="Find electrician, plumber, carpenter..."
              aria-label="Search workers"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
            />
          </form>

        </div>
      </div>
    </header>
  );
};

export default Header;
