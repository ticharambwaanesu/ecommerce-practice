import React from "react";
import { Link } from "react-router-dom";
import { connect } from "react-redux";
import CartIcon from '../cart icon/cart.icon.jsx';
import CartDropdown from '../cart icon/cart-dropdown/cart-dropdown.component';
import './header.styles.css';

const Header = ({ currentUser, cartHidden }) => {
    return (
        <div className="header">
            <Link to="/" className="logo-container">
                <div className="logo">👑</div>
            </Link>
            <nav className="nav-menu">
                <Link to="/shop" className="nav-link">SHOP</Link>
                <Link to="/contact" className="nav-link">CONTACT</Link>
                <Link to="/signin" className="nav-link">SIGN IN</Link>
            </nav>
            <CartIcon />
            {!cartHidden && <CartDropdown />}
        </div>
    );
};

const mapStateToProps = state => ({
    currentUser: state.user.currentUser,
    cartHidden: state.cart.cartHidden
});

export default connect(mapStateToProps)(Header);
