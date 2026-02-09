"use client";
import React from "react";
import { useCart } from "../../context/CartContext";

const CartItems = () => {
  const { cartItems, updateQuantity } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="text-center py-5">
        <i className="bi bi-cart-x fs-1 text-black-50 opacity-5"></i>
        <p className="text-black-50 mt-2">Your cart is empty</p>
        <a href="/HomePage" className="btn btn-primary btn-sm mt-3">Browse Restaurants</a>
      </div>
    );
  }

  const CartItemRow = ({ item, isMobile = false }: { item: any, isMobile?: boolean }) => (
    <div className={`d-flex justify-content-between align-items-center mt-1 mb-4 ${isMobile ? '' : ''}`}>
      <div className="lh-sm cart-items-truncate">
        <b className=" text-black fw-bold text-sm">
          <img
            src={item.isVeg ? "/assets/img/png/veg-logo.png" : "/assets/img/png/non-veg-logo.png"}
            height={13}
            alt=""
            className=" me-1"
          />
          {item.name}
        </b>
        {!isMobile && (
          <div>
            <span>
              <b className=" text-black-50 fw-normal text-xs">
                Quantity: {item.quantity}
              </b>
            </span>
          </div>
        )}
      </div>
      <div className={`d-flex align-items-center ${isMobile ? 'gap-2' : 'gap-3'}`}>
        <div>
          <div className="btn-group border-radius-xl border w-100" role="group">
            <button
              type="button"
              className="btn-mini"
              onClick={() => updateQuantity(item.id, item.quantity - 1)}
            >
              <span className="fs-6 fw-bolder text-black">-</span>
            </button>
            <button type="button" className="btn-mini w-40 disabled text-black fw-bold">
              {item.quantity}
            </button>
            <button
              type="button"
              className="btn-mini"
              onClick={() => updateQuantity(item.id, item.quantity + 1)}
            >
              <span className=" fs-6 fw-bolder text-black">+</span>
            </button>
          </div>
        </div>
        <div className=" lh-sm text-end">
          <b className=" text-black fw-normal text-md">₹{item.price * item.quantity}</b>
        </div>
      </div>
    </div>
  );

  return (
    <>
      <div className=" display-max">
        {cartItems.map((item) => (
          <CartItemRow key={item.id} item={item} />
        ))}
      </div>
      <div className=" display-mini display-mob px-1">
        {cartItems.map((item) => (
          <CartItemRow key={item.id} item={item} isMobile={true} />
        ))}
      </div>
    </>
  );
};

export default CartItems;
