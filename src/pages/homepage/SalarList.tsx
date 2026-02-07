import React from "react";

const SalarList = () => {
  return (
    <>
      <div className=" display-max"></div>
      <div className=" display-mini display-mob">
        <div>
          <a href="#">
            <div className=" d-flex justify-content-start align-items-center gap-2 p-1">
              <div>
                <div className=" lh-0 text-center">
                  <div className="menu-background">
                    <img
                      src="../../assets/img/png/icommerce.png"
                      className="menu-image p-1"
                      alt=""
                    />
                  </div>
                </div>
              </div>
              <div>
                <div>
                  <small className=" text-black fw-normal text-lg">
                    Salar <b className=" font-italic fw-normal me-1">i</b>
                    -Commerce
                  </small>
                </div>
              </div>
            </div>
          </a>
          <hr className=" horizontal dark" />
          <a href="#">
            <div className=" d-flex justify-content-start align-items-center gap-2 p-1">
              <div>
                <div className=" lh-0 text-center">
                  <div className="menu-background">
                    <img
                      src="../../assets/img/png/store.png"
                      className="menu-image p-0"
                      alt=""
                    />
                  </div>
                </div>
              </div>
              <div>
                <div>
                  <small className=" text-black fw-normal text-lg">
                    Stores
                  </small>
                </div>
              </div>
            </div>
          </a>
          <hr className=" horizontal dark" />
          <a href="#">
            <div className=" d-flex justify-content-start align-items-center gap-2 p-1">
              <div>
                <div className=" lh-0 text-center">
                  <div className="menu-background">
                    <img
                      src="../../assets/img/png/portfolio.png"
                      className="menu-image p-0"
                      alt=""
                    />
                  </div>
                </div>
              </div>
              <div>
                <div>
                  <small className=" text-black fw-normal text-lg">
                    Portfolio
                  </small>
                </div>
              </div>
            </div>
          </a>
          <hr className=" horizontal dark" />
          <a href="#">
            <div className=" d-flex justify-content-start align-items-center gap-2 p-1">
              <div>
                <div className=" lh-0 text-center">
                  <div className="menu-background">
                    <img
                      src="../../assets/img/png/seller.png"
                      className="menu-image p-1"
                      alt=""
                    />
                  </div>
                </div>
              </div>
              <div>
                <div>
                  <small className=" text-black fw-normal text-lg">
                    Seller Central
                  </small>
                </div>
              </div>
            </div>
          </a>
          <hr className=" horizontal dark" />
          <div className=" d-flex justify-content-center pt-2 align-items-center gap-4">
            <div>
              <a href="#">
                <span className="navbar-text text-black">
                  <i className="bi bi-facebook text-lg"></i>
                </span>
              </a>
            </div>
            <div>
              <a href="#">
                <span className="navbar-text text-black">
                  <i className="bi bi-instagram text-lg"></i>
                </span>
              </a>
            </div>
            <div>
              <a href="#">
                <span className="navbar-text text-black">
                  <i className="bi bi-youtube fs-3"></i>
                </span>
              </a>
            </div>
            <div>
              <a href="#">
                <span className="navbar-text text-black">
                  <i className="bi bi-twitter-x text-lg"></i>
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default SalarList;
