import React from "react";

const AdCards = () => {
  return (
    <>
      <div className=" display-max"></div>
      <div className=" display-mini display-mob">
        <div className=" shadow border-radius-2xl ads-bg-one p-2 px-3">
          <div className=" d-flex justify-content-center align-items-center">
            <div className="col-8 p-1">
              <div>
                <b className=" text-black-50 fw-bold letter-spacing-2 fs-6">
                  Spicy Paradise
                </b>
              </div>
              <div className=" lh-sm mt-1 mb-2">
                <b className=" text-warning fs-4 text-nowrap fw-bold">
                  Chicken Pasta at ₹99<sup>*</sup>
                </b>
                <div>
                  <b className=" text-black-50 fw-normal">
                    Explore delicious flavours
                  </b>
                </div>
              </div>
              <div className=" mt-3 lh-0 ms-n2">
                <button className=" btn btn-md btn-warning text-white border-radius-section fs-6 fw-bolder">
                  Order Now
                </button>
                <div>
                  <small className=" text-black-50 text-3xs ms-2">
                    *T&C apply
                  </small>
                </div>
              </div>
            </div>
            <div className=" col-4 text-end">
              <img
                src="../../assets/img/landing-page/landing-1.png"
                height={110}
                className="img-filter"
                alt=""
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default AdCards;
