"use client";
import OnlinePayment from "./OnlinePayment";
import SalarIncentives from "./SalarIncentives";
import Timeline from "./Timeline";

const PaymentOptions = () => {
  return (
    <>
      <div className=" display-max">
        <div className=" container">
          <div className="card mx-auto border mt-2 w-40">
            <div className=" w-100 mt-2 mb-2">
              <div className=" d-flex justify-content-start align-items-center gap-3 mx-2">
                <div>
                  <li className="avatar avatar-sm border-radius-2xl bg-gray-200">
                    <a href="/AmountPage">
                      <i className="ri-arrow-left-s-line fs-3 me-1 text-black"></i>
                    </a>
                  </li>
                </div>
                <div className=" lh-sm">
                  <div>
                    <b className=" text-black fw-bold text-md">
                      Payment Options
                    </b>
                  </div>
                  <div>
                    <b className=" text-black fw-normal text-sm">
                      1 item <b className=" text-black fw-bolder">&#xb7;</b>{" "}
                      Total: ₹710{" "}
                      <b className=" text-success fw-bolder">
                        &#xb7;{" "}
                        <b className=" text-success fw-light-bold">
                          Savings of ₹500
                        </b>
                      </b>{" "}
                    </b>
                  </div>
                </div>
              </div>
            </div>
            <hr className=" horizontal dark" />
            <div className=" mt-2">
              <Timeline />
            </div>
            <hr className=" horizontal dark" />
            <div className=" bg-gray-100 mt-n2">
              <div className=" p-3">
                <h6 className=" text-black letter-spacing-1 fw-bold text-uppercase">
                  Salar Incetives
                </h6>
                <div className="card shadow-blur border-radius-2xl">
                  <SalarIncentives />
                </div>
                <b className=" text-black fw-light-bold fs-5 ms-2">
                  <img
                    src="/assets/img/icons/upi.png"
                    height={15}
                    className="p-0 me-1"
                    alt=""
                  />{" "}
                  <h6 className=" text-black letter-spacing-1 fw-bold text-uppercase">
                    Pay by online payment
                  </h6>
                </b>
                <div className="card shadow-blur border-radius-2xl">
                  <OnlinePayment />
                </div>
              </div>
            </div>
            <div className="container-fluid justify-content-center text-center align-items-center ">
              <footer className="w-100">
                <a href="/PaymentOptions">
                  <div className="footer mb-3 mt-2 bg-white">
                    <button className="fw-bolder w-60 btn btn-lg btn-dark">
                      Pay
                    </button>
                  </div>
                </a>
              </footer>
            </div>
          </div>
        </div>
      </div>
      <div className=" display-mini display-mob pb-3">
        <div className=" position-fixed border-bottom w-100 px-2 shadow p-3 z-index-2 bg-white">
          <div className=" d-flex justify-content-between align-items-center gap-2">
            <div>
              <a href="/CartPage">
                <div className="icon icon-shape bg-light border-radius-section text-center">
                  <i className="ri-arrow-left-line text-black fs-4 me-1 opacity-7"></i>
                </div>
              </a>
            </div>
            <div className=" text-start w-100 lh-sm">
              <div className=" d-flex justify-content-start align-items-center gap-1">
                <div>
                  <b className=" text-black fw-bold text-sm text-nowrap">
                    <b className=" text-black-50 fw-normal">Bill Total</b> :
                    ₹1999.00
                  </b>{" "}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className=" bg-gray-100 min-vh-90 pt-7 p-1">
          <div className="px-1 ms-1 mt-2">
            <h6 className=" text-black letter-spacing-1 fw-normal text-uppercase">
              Salar Incetives
            </h6>
          </div>
          <div className=" mt-2 mb-3">
            <div className="card shadow-blur border-radius-2xl">
              <SalarIncentives />
            </div>
          </div>
          <div className="px-1 ms-1">
            <h6 className=" text-black letter-spacing-1 fw-normal text-uppercase">
              Pay by online payment
            </h6>
          </div>
          <div className=" mt-2 mb-3">
            <div className="card shadow-blur border-radius-2xl">
              <OnlinePayment />
            </div>
          </div>
        </div>
        <nav className="navbar bootom-bar fixed-bottom navbar-light">
          <button className="fw-bolder w-100 btn btn-xl fs-6 btn-dark">
            <div className=" text-nowrap">
              <b className=" text-white fw-bold">Place Order</b>
            </div>
          </button>
        </nav>
      </div>
    </>
  );
};

export default PaymentOptions;
