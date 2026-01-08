import { AccountIcon } from "../common/AccountIcon";
import { Wishlist } from "../common/Wishlist";
// import { Link } from "react-router-dom";
import { CartIcon } from "../common/CartIcon";
import { Link, NavLink } from "react-router-dom";
import './Navigation.css'

const Navigation = () => {
  return (
    <nav className="flex items-center py-6 px-16 justify-between gap-40">
      <div className="flex items-center gap-6">
        {/* LOGO  */}
        <a href="/" className="text-3xl text-black font-bold gap-8">
          EasyShopping
        </a>
      </div>
      <div className="flex flex-wrap items-center gap-10 flex-1">
        {/* NAVIGATION ITEMS */}
        <ul className="flex gap-14  ">
          <li className="text-gray-700 hover:text-black">
            <NavLink className={({isActive}) => isActive ? 'active-link' : ''} to="/">Shop</NavLink>
          </li>
          <li className="text-gray-700 hover:text-black">
            <NavLink className={({isActive}) => isActive ? 'active-link' : ''} to="/men">Mens</NavLink>
          </li>
          <li className="text-gray-700 hover:text-black">
            <NavLink className={({isActive}) => isActive ? 'active-link' : ''} to="/women">Womens</NavLink>
          </li>
          <li className="text-gray-700 hover:text-black">
            <NavLink className={({isActive}) => isActive ? 'active-link' : ''} to="/kids">Kids</NavLink>
          </li>
        </ul>
      </div>
      <div className="flex justify-center">
        {/* SEARCH BAR */}
        <div className="border rounded flex overflow-hidden">
          <div className="flex items-center justify-center px-4 border-1">
            <svg
              className="h-4 w-4 text-grey-dark"
              fill="currentColor"
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
            >
              <path d="M16.32 14.9l5.39 5.4a1 1 0 0 1-1.42 1.4l-5.38-5.38a8 8 0 1 1 1.41-1.41zM10 16a6 6 0 1 0 0-12 6 6 0 0 0 0 12z" />
            </svg>
            <input
              type="text"
              className="px-4 py-2 outline-none"
              placeholder="Search"
            />
          </div>
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-4">
        {/* Action items */}
        <ul className="flex items-center gap-8">
          <li>
            <button>
              <Wishlist />
            </button>
          </li>
          <li>
            <button>
              <AccountIcon />
            </button>
          </li>
          <li>
            <Link to="/cart-items" className="flex flex-wrap">
              <CartIcon />
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navigation;
