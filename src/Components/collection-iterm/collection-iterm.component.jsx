import React from "react";
import { connect } from "react-redux";
import { addItem } from "../../redux/cart/cart-actions";
import "./collection-iterm.styles.sass";

const CollectionItem = ({ name, price, imageUrl, item, addItem }) => {
  return (
    <div className="collection-item">
        <div
            className="image"
            style={{ backgroundImage: `url(${imageUrl})` }}
        >
            <button
                className="add-to-cart"
                onClick={() => addItem(item)}
            >
                ADD TO CART
            </button>
        </div>
        <div className="collection-footer">
            <span className="name">{name}</span>
            <span className="price">${price}</span>
        </div>
    </div>
  );
};

const mapDispatchToProps = dispatch => ({
    addItem: item => dispatch(addItem(item))
});

export default connect(null, mapDispatchToProps)(CollectionItem);