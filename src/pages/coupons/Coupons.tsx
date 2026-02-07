import CouponCards from "./CouponCards";
import PaymentCoupons from "./PaymentCoupons";

const Coupons = () => {
  return (
    <>
      <div className=" display-max"></div>
      <div className=" display-mini display-mob pb-3">
        <div className=" position-fixed shadow coupon-nav-radius w-100 px-2 p-3 z-index-2 bg-white">
          <div className=" d-flex justify-content-between align-items-center gap-2">
            <div>
              <a href="/DetailPage">
                <div className="icon icon-shape bg-light border-radius-section text-center">
                  <i className="ri-arrow-left-line text-black fs-4 me-1 opacity-7"></i>
                </div>
              </a>
            </div>
            <div className=" text-start w-100 lh-sm">
              <div>
                <b className=" text-black fw-bold text-xs">Apply Coupon</b>
              </div>
              <div>
                <div className=" d-flex justify-content-start align-items-center gap-1">
                  <div>
                    <b className=" text-black-50 fw-normal text-xs ">
                      Your Cart: ₹1999
                    </b>{" "}
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className=" mt-2 p-2 px-1">
            <div className=" input-group input-group-lg input-group-outline border border-radius-lg">
              <input
                type="text"
                className=" form-control fs-6 border-radius-xl ms-2"
                placeholder="Have a coupon code? Type here"
              />
              <span className=" input-group-text px-2 mt-n0 me-2">
                <b className=" text-black-50 fw-normal">Apply</b>
              </span>
            </div>
          </div>
        </div>
        <div className=" bg-gray-100 min-vh-90 pt-9 p-3">
          <div className=" mb-3">
            <div className="px-2">
              <h6 className=" text-black fw-bolder">Restaurant coupons</h6>
            </div>
            <CouponCards />
          </div>
          <div className=" mt-4">
            <div className="px-2">
              <h6 className=" text-black fw-bolder">Payment coupons</h6>
            </div>
            <PaymentCoupons />
          </div>
        </div>
        <nav className="navbar bootom-bar fixed-bottom navbar-light">
          <div className="container-fluid justify-content-center text-center align-items-center ">
            <footer className="w-100">
              <div
                className="footer mb-1 mt-1 bg-white"
                data-bs-toggle="modal"
                data-bs-target="#couponModal"
              >
                <button className="fw-bolder w-100 btn btn-lg btn-dark">
                  Apply Offers
                </button>
              </div>
            </footer>
          </div>
        </nav>
      </div>
      <div
        className="modal fade"
        id="couponModal"
        aria-labelledby="couponModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered w-90 mx-auto">
          <div className="modal-content border-radius-2xl">
            <div className=" text-center bg-white border-radius-2xl">
              <img
                src="../../assets/img/png/discount.jpg"
                alt="..."
                className="avatar avatar-lg border p-1 rounded-circle mt-n4 bg-white"
              ></img>
            </div>
            <div className="modal-body text-center">
              <div>
                <b className=" text-black-50 fw-normal text-xs">
                  'FEASTMODE65' applied
                </b>
              </div>
              <div className=" lh-sm">
                <b className=" text-black fw-bolder text-2xl">
                  ₹129 savings with this
                  <br />
                  coupon.
                </b>
              </div>
            </div>
            <div className="modal-footer mb-2">
              <a href="/CartPage" className=" w-100">
                <button type="button" className="btn btn-success w-100 btn-lg">
                  Yay!
                </button>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Coupons;
