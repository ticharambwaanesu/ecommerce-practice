import React from "react";
import { useParams } from "react-router-dom";
import CollectionItem from "../collection-iterm/collection-iterm.component.jsx";
import SHOP_DATA from "../../shop/shop.data.js";
import "./collection.style.sass";

const CollectionPage = () => {
  const { collectionId } = useParams();

  const collection = SHOP_DATA.find(
    (collection) => collection.routeName === collectionId
  );

  if (!collection) {
    return (
      <div className="collection-page">
        <h2>Collection not found</h2>
      </div>
    );
  }

  const { title, items } = collection;

  return (
    <div className="collection-page">
      <h2 className="title">{title}</h2>
      <div className="items">
        {items.map((item) => (
          <CollectionItem key={item.id} item={item} {...item} />
        ))}
      </div>
    </div>
  );
};

export default CollectionPage;
