import React from "react";

const LandingPage = () => {
  return (
    <>
      <div className=" display-max ">
        <header className="header-2 ">
          <div
            className="page-header min-vh-100 position-fixed w-100"
            style={{
              backgroundImage:
                "url('../../assets/img/landing-page/landing-page.jpg')",
            }}
          >
            <span className="mask bg-gradient-dark opacity-4"></span>
            <div className="container">
              <div className="row">
                <div className="col-lg-12 text-end">
                  <div className=" text-end">
                    <img
                      src="../../assets/img/logo/salarlogo.png"
                      height={140}
                      alt=""
                    />
                  </div>
                  <h1 className="text-white font-weight-black font-weight-black letter-spacing-4 text-9xl text-uppercase">
                    Cooking
                  </h1>
                  <h1 className="text-white font-weight-black font-weight-black letter-spacing-5 text-6xl text-uppercase">
                    Delicious
                  </h1>
                  <h1 className="text-white font-weight-black font-weight-black letter-spacing-5 text-uppercase">
                    Like a{" "}
                    <span className=" text-decoration-underline text-lowercase">
                      Chef
                    </span>
                  </h1>
                  <h6 className="text-white font-weight-black font-weight-black letter-spacing-5">
                    From your order to your doorstep, <br /> we deliver speed,
                    trust, and comfort—making everyday <br /> needs arrive
                    effortlessly, on time, every time.
                  </h6>
                  <div>
                    <a href="/HomePage">
                      <button className=" btn btn-white btn-lg border-radius-section fs-6 px-6">
                        <div className=" border-bottom w-100 align-items-center d-flex">
                          <img
                            src="../../assets/img/png/delivery.png"
                            className=" me-2 p-1"
                            height={40}
                            alt=""
                          />{" "}
                          <b className=" me-4 fs-6"> Order Now</b>
                        </div>
                      </button>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>
      </div>
      <div className=" display-mini display-mob min-vh-90 pb-5">
        <div className="landing-background mx-auto">
          <div className="mb-2 page-background">
            <div className="card-image-2 detail-card-header min-height-500">
              <img
                className="image-size min-height-500 landing-img rotating-bowl"
                src="../../assets/img/landing-page/landing-1.png"
                alt=""
              />
            </div>
          </div>
        </div>
        <div className="px-3 lh-sm">
          <div>
            {" "}
            <b className=" text-black fw-bolder text-6xl letter-spacing-3">
              Cooking
            </b>
          </div>
          <div>
            {" "}
            <b className=" text-black-50 fw-bolder text-6xl letter-spacing-3">
              Delicious
            </b>
          </div>
          <div>
            {" "}
            <b className=" text-black-50 fw-bolder text-6xl letter-spacing-3">
              Like a <b className=" fw-bold text-decoration-underline">Chef</b>
            </b>
          </div>
        </div>
        <div className=" px-2 mt-4 text-center">
          <b className=" text-black-50 fw-normal letter-spacing-1">
            From your order to your doorstep, we deliver seamless service,
            trust, and comfort—bringing everyday needs right on time, every
            time.
          </b>
        </div>
        <div className=" fixed-bottom px-3 mb-2">
          <a href="/HomePage">
            <button className=" btn btn-xl border-radius-section btn-dark w-100">
              <div className=" d-flex justify-content-between align-items-center">
                <div className=" text-end w-100">Get Started</div>
                <div className=" w-60 text-end me-2">
                  <div className="icon icon-shape-mini bg-white border-radius-section shadow-dark text-center">
                    <i className="fi fi-rr-arrow-small-right text-black fs-1 ms-1"></i>
                  </div>
                </div>
              </div>
            </button>
          </a>
        </div>
      </div>
    </>
  );
};

export default LandingPage;
