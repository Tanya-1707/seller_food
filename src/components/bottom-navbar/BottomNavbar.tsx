const BottomNavbar = () => {
  return (
    <>
      <div className=" display-mini display-mob">
        <div>
          <nav className="navbar bootom-bar bottom-bar-bg fixed-bottom">
            <div className="container d-flex justify-content-center text-center align-items-center ">
              <footer className="footer-wrap">
                <div className="footer mb-1 bg-bottom-grad border w-83 px-1 py-1">
                  <div className="footer-item w-25 bg-gray-100 br-50">
                    <a href="/">
                      <div className="icon lh-1 icon-shape-bottom rounded-circle text-center">
                        <i className="fi fi-sr-house-chimney fs-4 text-warning"></i>
                      </div>
                      <div>
                        <span className="text-xxs text-warning">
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
                  <div className="footer-item w-25">
                    <a href="/CartPage">
                      <div className="icon lh-1 icon-shape-bottom rounded-circle text-center">
                        <i className="fi fi-sr-shopping-cart-add text-black fs-4"></i>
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
