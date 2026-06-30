import React from 'react';
import './cart-item.styles.sass';

const CartItem = React.memo(({ item }) => {
    if (!item) return null;
    const { imageUrl, name, price, quantity } = item;

    return (
        <div className="cart-item">
            <img src={imageUrl} alt={name} />
            <div className="item-details">
                <span className="name">{name}</span>
                <span className="price">{quantity} × ${price}</span>
            </div>
        </div>
    );
});

export default CartItem;
