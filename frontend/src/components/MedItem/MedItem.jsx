import React, { useContext } from "react";
import "./MedItem.css";
import { StoreContext } from "../../context/StoreContext";
import { assets } from "../../assets/assets";

const MedItem = ({ id, name, description, price, image }) => {
    const { addToCart, removeFromCart, cartItems,url } = useContext(StoreContext);
    const itemCount = cartItems[id] || 0;

    return (
        <div className="med-item">
            <div className="med-item-img-container">
                <img src={url+"/images/"+image} alt={name} className="med-item-img" />
                {itemCount === 0 ? (
                    <img
                        src={assets.add_icon_green}
                        className="add"
                        onClick={() => addToCart(id)}
                        alt="Add"
                    />
                ) : (
                    <div className="item-count-counter">
                        <img
                            src={assets.remove_icon_red}
                            onClick={() => removeFromCart(id)}
                            alt="Remove"
                        />
                        <p>{itemCount}</p>
                        <img
                            src={assets.add_icon_green}
                            onClick={() => addToCart(id)}
                            alt="Add"
                        />
                    </div>
                )}
            </div>
            <div className="med-item-info">
                <div className="med-item-name-rating">
                    <p>{name}</p>
                </div>
                <p className="med-item-desc">{description}</p>
                <p className="med-item-price">₹{price}</p>
            </div>
        </div>
    );
};

export default MedItem;