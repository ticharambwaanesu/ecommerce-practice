import React from 'react';
import { connect } from 'react-redux';
import { toggleCartHidden } from '../redux/cart/cart-actions';
import { selectCartItemsCount } from '../redux/cart/selectors/cart.selector';
import { createStructuredSelector } from 'reselect';
import './cart.icon.sass';

const CartIcon = ({ itemCount, toggleCartHidden }) => (
    <div className="cart-icon" onClick={toggleCartHidden}>
        <svg
            className="shopping-icon"
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 512 512"
            fill="currentColor"
        >
            <path d="M164 480c-16.6 0-30-13.4-30-30V154c0-16.6 13.4-30 30-30h20V96c0-53 43-96 96-96s96 43 96 96v28h20c16.6 0 30 13.4 30 30v296c0 16.6-13.4 30-30 30H164zm20-326v6h144v-6V96c0-39.7-32.3-72-72-72s-72 32.3-72 72v58z"/>
        </svg>
        <span className="item-count">{itemCount}</span>
    </div>
);

const mapStateToProps = createStructuredSelector({
    itemCount: selectCartItemsCount
});

const mapDispatchToProps = dispatch => ({
    toggleCartHidden: () => dispatch(toggleCartHidden())
});

export default connect(mapStateToProps, mapDispatchToProps)(CartIcon);
