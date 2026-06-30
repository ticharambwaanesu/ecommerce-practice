import React from 'react';
import { connect } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { toggleCartHidden } from '../../redux/cart/cart-actions';
import CartItem from '../cart-item/cart-item.component';
import './cart-dropdown.styles.sass';

const CartDropdown = ({ cartItems, toggleCartHidden }) => {
    const navigate = useNavigate();

    return (
        <div className="cart-dropdown">
            <div className="cart-items">
                {cartItems.length ? (
                    cartItems.map(item => (
                        <CartItem key={item.id} item={item} />
                    ))
                ) : (
                    <span className="empty-message">Your cart is empty</span>
                )}
            </div>
            <button
                className="checkout-button"
                onClick={() => {
                    navigate('/checkout');
                    toggleCartHidden();
                }}
            >
                GO TO CHECKOUT
            </button>
        </div>
    );
};

const mapStateToProps = state => ({
    cartItems: state.cart.cartItems
});

const mapDispatchToProps = dispatch => ({
    toggleCartHidden: () => dispatch(toggleCartHidden())
});

export default connect(mapStateToProps, mapDispatchToProps)(CartDropdown);
