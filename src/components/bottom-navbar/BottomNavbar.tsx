"use client";
import { useCart } from "../../context/CartContext";

const BottomNavbar = () => {
  const { itemCount, totalAmount } = useCart();

  return (
    <>
      <div className=" display-mini display-mob">
        <div>
          {itemCount > 0 && (
            <div className="position-fixed bottom-10 start-50 translate-middle-x w-90 z-index-3">
              <a href="/CartPage" className="btn btn-dark w-100 shadow-lg border-radius-lg p-2 d-flex justify-content-between align-items-center">
                <div className="d-flex align-items-center gap-2 ps-2">
                  <div className="bg-success rounded-circle px-2 py-1">
                    <span className="text-white text-xs fw-bold">{itemCount}</span>
                  </div>
                  <div className="lh-1 text-start">
                    <b className="text-white text-sm d-block">View Cart</b>
                    <span className="text-white-50 text-xxs">from Andhra Spice</span>
                  </div>
                </div>
                <div className="pe-2 text-end">
                  <b className="text-white text-sm">₹{totalAmount}</b>
                  <i className="bi bi-chevron-right text-white ms-1"></i>
                </div>
              </a>
            </div>
          )}
          <nav className="navbar bootom-bar bottom-bar-bg fixed-bottom">
            <div className="container d-flex justify-content-center text-center align-items-center ">
              <footer className="footer-wrap">
                <div className="footer mb-1 bg-bottom-grad border w-83 px-1 py-1">
                  <div className="footer-item w-25">
                    <a href="/HomePage">
                      <div className="icon lh-1 icon-shape-bottom rounded-circle text-center">
                        <i className="fi fi-sr-house-chimney fs-4 text-black"></i>
                      </div>
                      <div>
                        <span className="text-xxs text-black">
                          <small>Home</small>
                        </span>
                      </div>
                    </a>
                  </div>
                  <div className="footer-item w-25">
                    <a href="/CategoryList">
                      <div className="icon lh-1 icon-shape-bottom rounded-circle text-center">
                        <i className="fi fi-sr-hamburger text-black fs-4"></i>
                      </div>
                    </a>
                    <div>
                      <span className="text-dark text-xxs">
                        <small>Categories</small>
                      </span>
                    </div>
                  </div>
                  <div className="footer-item w-25 position-relative">
                    <a href="/CartPage">
                      <div className="icon lh-1 icon-shape-bottom rounded-circle text-center">
                        <i className="fi fi-sr-shopping-cart-add text-black fs-4"></i>
                        {itemCount > 0 && (
                          <span className="position-absolute top-10 start-60 translate-middle badge rounded-pill bg-danger border border-white p-1">
                            <span className="visually-hidden">items</span>
                          </span>
                        )}
                      </div>
                    </a>
                    <div>
                      <span className="text-dark text-xxs">
                        <small>Cart</small>
                      </span>
                    </div>
                  </div>
                  <div className="footer-item w-25">
                    <a href="/">
                      <div className="icon lh-1 icon-shape-bottom rounded-circle text-center">
                        <i className="fi fi-sr-wallet-money text-black fs-4"></i>
                      </div>
                      <div>
                        <span className="text-dark text-xxs">
                          <small>Wallet</small>
                        </span>
                      </div>
                    </a>
                  </div>
                </div>
              </footer>
            </div>
            <div className=" d-flex justify-content-end  text-center w-100">
              <div className="footer-item bg-bottom-grad border rounded-circle me-0 p-0 custom-bottom-btn">
                <a href="/">
                  <div className="icon icon-shape-bottom rotate rounded-circle text-center mt-n0">
                    <i className="fi fi-sr-user text-dark opacity-8 fs-2"></i>
                  </div>
                </a>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </>
  );
};

export default BottomNavbar;
