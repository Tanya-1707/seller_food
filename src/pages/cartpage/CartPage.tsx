import NewAddress from "../../components/address/NewAddress";
import InsideNavbar from "../../components/navbar/InsideNavbar";
import CouponCards from "../coupons/CouponCards";
import PaymentCoupons from "../coupons/PaymentCoupons";
import DetailAddItem from "../detailpage/DetailAddItem";
import CartItems from "./CartItems";

const CartPage = () => {
  return (
    <>
      <div className=" display-max">
        <InsideNavbar />
        <div className=" pt-8 container">
          <div className=" row d-flex justify-content-center align-items-start">
            <div className=" col-lg-6">
              <div className=" card p-4 shadow mb-3">
                <div className="">
                  <h6 className=" text-black fw-bolder">
                    Deliver to this address
                  </h6>
                </div>
                <hr className=" horizontal dark" />
                <div className=" mt-1">
                  <div className=" d-flex justify-content-start align-items-center gap-2 mb-3 p-1">
                    <div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id=""
                        />
                      </div>
                    </div>
                    <div>
                      <div className=" info-horizontal">
                        <div className="icon icon-shape icon-md text-center">
                          <img
                            src="../../assets/img/png/loc-1.png"
                            height={45}
                            alt=""
                          />
                        </div>
                      </div>
                    </div>
                    <div className=" lh-1">
                      <div>
                        <b className=" text-black fw-light-bold text-xs">
                          Home Address
                        </b>
                      </div>
                      <div className=" mt-1">
                        <b className=" text-black fw-normal text-xxs">
                          6-8-778/A, KB Layout, Sanjeevai Nagar, Beside
                          Padmavathi Park, Tirupati, <br /> Andhra Pradesh
                          517501
                        </b>
                      </div>
                    </div>
                  </div>
                  <div className=" d-flex justify-content-start align-items-center gap-2 mb-3 p-1">
                    <div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id=""
                        />
                      </div>
                    </div>
                    <div>
                      <div className=" info-horizontal">
                        <div className="icon icon-shape icon-md text-center">
                          <img
                            src="../../assets/img/png/loc-2.png"
                            height={45}
                            alt=""
                          />
                        </div>
                      </div>
                    </div>
                    <div className=" lh-1">
                      <div>
                        <b className=" text-black fw-light-bold text-xs">
                          Office Address
                        </b>
                      </div>
                      <div className=" mt-1">
                        <b className=" text-black fw-normal text-xxs">
                          6-8-778/A, KB Layout, Sanjeevai Nagar, Beside
                          Padmavathi Park, Tirupati, <br /> Andhra Pradesh
                          517501
                        </b>
                      </div>
                    </div>
                  </div>
                  <div className=" d-flex justify-content-start align-items-center gap-2 mb-3 p-1">
                    <div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id=""
                        />
                      </div>
                    </div>
                    <div>
                      <div className=" info-horizontal">
                        <div className="icon icon-shape icon-md text-center">
                          <img
                            src="../../assets/img/png/loc-3.png"
                            height={45}
                            alt=""
                          />
                        </div>
                      </div>
                    </div>
                    <div className=" lh-1">
                      <div>
                        <b className=" text-black fw-light-bold text-xs">
                          Home-2 Address
                        </b>
                      </div>
                      <div className=" mt-1">
                        <b className=" text-black fw-normal text-xxs">
                          6-8-778/A, KB Layout, Sanjeevai Nagar, Beside
                          Padmavathi Park, Tirupati, <br /> Andhra Pradesh
                          517501
                        </b>
                      </div>
                    </div>
                  </div>
                </div>
                <div className=" mt-1 mb-2">
                  <b
                    className=" text-primary fw-bolder text-sm cursor-pointer"
                    data-bs-toggle="modal"
                    data-bs-target="#addressModal"
                  >
                    + Add Address
                  </b>{" "}
                </div>
              </div>
              <div className=" card p-4 shadow mb-1">
                <div className="">
                  <h6 className=" text-black fw-bolder">Review your items</h6>
                </div>
                <div className="mb-1">
                  <div className=" d-flex justify-content-start align-items-end gap-2">
                    <div>
                      <div className="blur-shadow-avatar">
                        <img
                          className="avatar avatar-lg rounded-circle w-100 p-1"
                          src="../../assets/img/png/logo-rest.png"
                        />
                      </div>
                    </div>
                    <div>
                      <h6 className=" text-black fw-bolder">Andhra Spice</h6>
                    </div>
                  </div>
                </div>
                <hr className=" horizontal dark" />
                <div className=" mt-1">
                  <CartItems />
                </div>
                <div className=" mt-1 mb-2">
                  <a href="/DetailPage" className="">
                    <b className=" text-primary fw-bolder text-sm">
                      + Add more items
                    </b>{" "}
                  </a>
                </div>
                <div className=" mt-1 mb-2">
                  <div className=" d-flex justify-content-start align-items-center gap-2">
                    <div
                      className=" cursor-pointer"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapseNote"
                      aria-expanded="true"
                      aria-controls="collapseNote"
                    >
                      <span className="badge border">
                        <b className=" text-black fw-normal text-xs">
                          <i className="ri-file-list-3-line me-1"></i> Add a
                          note to restaurant
                        </b>
                      </span>
                    </div>
                    <div>
                      <a href="#">
                        <span className="badge border">
                          <b className=" text-black fw-normal text-xs">
                            <i className="ri-restaurant-line me-1"></i> Don't
                            send cutlery
                          </b>
                        </span>
                      </a>
                    </div>
                  </div>
                  <div
                    id="collapseNote"
                    className="accordion-collapse collapse mt-3"
                    aria-labelledby="headingOne"
                    data-bs-parent="#accordionExample"
                  >
                    <div className="accordion-body">
                      <div className=" input-group border border-radius-lg input-group-outline">
                        <textarea
                          className=" form-control border-radius-lg ms-2"
                          rows={3}
                          placeholder="Type your special instructions here"
                        ></textarea>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className=" col-lg-4">
              <div className=" card shadow-blur mt-2 border-radius-lg px-1 mb-3">
                <div className=" p-2">
                  <b className=" text-black-50 text-uppercase text-xs fw-bolder letter-spacing-2 ms-2">
                    Savings Corner
                  </b>
                  <div className=" p-1 d-flex justify-content-between align-items-center mb-2 mt-2">
                    <div>
                      <div className=" d-flex gap-2 align-items-start">
                        <div>
                          <span className="icon icon-shape icon-xs bg-primary shadow-dark text-center">
                            <i className="ri-discount-percent-fill text-white fs-6"></i>
                          </span>
                        </div>
                        <div className=" lh-sm">
                          <b className=" text-black fw-light-bold text-sm letter-normal">
                            Salar Shopping Voucher
                          </b>
                          <div>
                            <b className=" text-black-50 fw-light text-xs">
                              Available Amount -{" "}
                              <b className=" text-black-50 fw-bold">
                                <sup>₹</sup>12,000
                              </b>
                            </b>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <button className=" btn btn-outline-dark border-radius-lg btn-sm opacity-8">
                        Apply
                      </button>
                    </div>
                  </div>
                  <hr className=" horizontal dark" />
                  <div className=" p-1 d-flex justify-content-between align-items-center mb-2 mt-2">
                    <div>
                      <div className=" d-flex gap-2 align-items-start">
                        <div>
                          <span className="icon icon-shape icon-xs bg-primary shadow-dark text-center">
                            <i className="ri-discount-percent-fill text-white fs-6"></i>
                          </span>
                        </div>
                        <div className=" lh-sm">
                          <b className=" text-black fw-light-bold text-sm letter-normal">
                            Salar Ruby
                          </b>
                          <div>
                            <b className=" text-black-50 fw-light text-xs">
                              Available Coins -{" "}
                              <b className=" text-black-50 fw-bold">1200</b>
                            </b>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <button className=" btn btn-outline-success border-radius-lg btn-sm opacity-8">
                        Applied
                      </button>
                    </div>
                  </div>
                  <hr className=" horizontal dark" />
                  <div
                    className=" p-1 d-flex justify-content-between align-items-center mb-2 mt-2 cursor-pointer"
                    data-bs-toggle="modal"
                    data-bs-target="#exampleModal"
                  >
                    <div>
                      <div className=" d-flex gap-2 align-items-start">
                        <div>
                          <span className="icon icon-shape icon-xs bg-primary shadow-dark text-center">
                            <i className="ri-discount-percent-fill text-white fs-6"></i>
                          </span>
                        </div>
                        <div className=" lh-1">
                          <b className=" text-black fw-light-bold text-sm letter-normal">
                            View all coupons
                          </b>
                          <div>
                            <b className=" text-black-50 fw-light text-xs">
                              Save <b className=" text-black">₹150</b> on this
                              order
                            </b>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className=" pe-2">
                      <span>
                        <i className="bi bi-chevron-right text-md"></i>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <div className=" card p-3">
                <div className=" d-flex justify-content-between align-items-center p-1 px-1 mb-2">
                  <div>
                    <b className=" text-black fw-light-bold text-sm">
                      Total bill amount
                    </b>
                  </div>
                  <div>
                    <b className=" text-black fw-bold text-sm">₹1200</b>
                  </div>
                </div>
                <hr className=" horizontal dark" />
                <div className=" d-flex justify-content-between align-items-start p-1 mt-n2 px-2 mb-2">
                  <div>
                    <b className=" text-black fw-light-bold text-sm text-decoration-underline-dotted">
                      Shopping Voucher
                    </b>
                  </div>
                  <div>
                    <b className=" text-success fw-bold text-sm">- ₹300</b>
                  </div>
                </div>
                <div className=" d-flex justify-content-between align-items-start p-1 mt-n2 px-2 mb-2">
                  <div className=" lh-sm">
                    <b className=" text-black fw-light-bold text-sm text-decoration-underline-dotted">
                      Salar Ruby - 100
                    </b>
                    <div>
                      <b className=" text-black-50 fw-normal text-xs">
                        Enjoy Discounted Offers!
                      </b>
                    </div>
                  </div>
                  <div>
                    <b className=" text-success fw-bold text-sm">- ₹100</b>
                  </div>
                </div>
                <div className=" d-flex justify-content-between align-items-start p-1 mt-n2 px-2 mb-2">
                  <div>
                    <b className=" text-black-50 fw-light-bold text-sm">
                      <b className=" text-black">Salar Code Applied</b>{" "}
                      <b className=" fw-normal">(SNM363537GH)</b>{" "}
                      <i className="bi bi-info-circle-fill text-xs text-black-50"></i>
                    </b>
                  </div>
                  <div>
                    <b className=" text-success fw-bold text-sm">- ₹100</b>
                  </div>
                </div>
                <div className=" d-flex justify-content-between align-items-start p-1 mt-n2 px-2 mb-2">
                  <div>
                    <b className=" text-black fw-light-bold text-sm text-decoration-underline-dotted">
                      Item Discount{" "}
                      <i className="bi bi-info-circle-fill text-xs text-black-50"></i>
                    </b>
                  </div>
                  <div>
                    <b className=" text-success fw-bold text-sm">- ₹300</b>
                  </div>
                </div>
                <hr className=" horizontal dark" />
                <div className=" d-flex justify-content-between align-items-start p-1 px-2">
                  <div className=" lh-sm">
                    <b className=" text-black fw-light-bold text-sm">
                      Delivery Fee
                    </b>
                    <div>
                      <b className=" text-black-50 fw-normal text-xs">
                        Incl. all taxes & charges
                      </b>
                    </div>
                  </div>
                  <div>
                    <b className=" text-black fw-bold text-sm">₹20</b>
                  </div>
                </div>
                <hr className=" horizontal dark" />
                <div className=" d-flex justify-content-between align-items-start p-1 mt-1 px-2 mb-2">
                  <div className=" lh-sm">
                    <b className=" text-black fw-bold text-md">To Pay</b>
                  </div>
                  <div>
                    <b className=" text-black fw-bolder text-md">₹730</b>
                  </div>
                </div>
              </div>
              <div className=" mt-3 text-center">
                <a href="/PaymentOptions">
                  <button className=" btn btn-lg btn-dark w-90">
                    Place Order
                  </button>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className=" display-mini display-mob pb-5">
        <div className=" position-fixed border-bottom w-100 px-2 shadow p-3 z-index-2 bg-white">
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
                <b className=" text-black-50 fw-bold text-xs">
                  Chillies Restaurant
                </b>
              </div>
              <div>
                <div className=" d-flex justify-content-start align-items-center gap-1">
                  <div>
                    <b className=" text-black fw-bold text-xs text-nowrap">
                      30-35 mins to Home
                    </b>{" "}
                  </div>
                  <span className=" opacity-2 fs-6">|</span>
                  <div>
                    <b className=" text-black-50 fw-normal text-xxs ">
                      6-8/A Kb Layout
                    </b>{" "}
                  </div>
                  <div>
                    <i className="bi bi-chevron-down text-black text-xs"></i>
                  </div>
                </div>
              </div>
            </div>
            <div className=" d-flex justify-content-center align-items-center gap-3">
              <div>
                <div className="icon icon-shape bg-light border-radius-section text-center">
                  <i className="ri-share-2-fill text-black fs-5 opacity-7"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className=" bg-gray-100 min-vh-85 pt-7 p-3">
          <div className=" card p-3 border-0 mb-3">
            <CartItems />
            <div className=" mt-1 mb-2">
              <a href="/DetailPage">
                <b className=" text-primary fw-bolder text-sm">
                  + Add more items
                </b>{" "}
              </a>
            </div>
            <div className=" mt-1 mb-2">
              <div className=" d-flex justify-content-start align-items-center gap-2">
                <div
                  className=""
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseNote"
                  aria-expanded="true"
                  aria-controls="collapseNote"
                >
                  <span className="badge border">
                    <b className=" text-black fw-normal text-xs">
                      <i className="ri-file-list-3-line me-1"></i> Add a note to
                      restaurant
                    </b>
                  </span>
                </div>
                <div>
                  <a href="#">
                    <span className="badge border">
                      <b className=" text-black fw-normal text-xs">
                        <i className="ri-restaurant-line me-1"></i> Don't send
                        cutlery
                      </b>
                    </span>
                  </a>
                </div>
              </div>
              <div
                id="collapseNote"
                className="accordion-collapse collapse mt-3"
                aria-labelledby="headingOne"
                data-bs-parent="#accordionExample"
              >
                <div className="accordion-body">
                  <div className=" input-group border border-radius-lg input-group-outline">
                    <textarea
                      className=" form-control border-radius-lg ms-2"
                      rows={3}
                      placeholder="Type your special instructions here"
                    ></textarea>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className=" card shadow-blur mt-2 border-radius-2xl px-1 mb-3">
            <div className=" p-2">
              <b className=" text-black-50 text-uppercase text-xs fw-bolder letter-spacing-2 ms-2">
                Savings Corner
              </b>
              <div className=" p-1 d-flex justify-content-between align-items-center mb-2 mt-2">
                <div>
                  <div className=" d-flex gap-2 align-items-start">
                    <div>
                      <span className="icon icon-shape icon-xs bg-primary shadow-dark text-center">
                        <i className="ri-discount-percent-fill text-white fs-6"></i>
                      </span>
                    </div>
                    <div className=" lh-sm">
                      <b className=" text-black fw-light-bold text-sm letter-normal">
                        Salar Shopping Voucher
                      </b>
                      <div>
                        <b className=" text-black-50 fw-light text-xs">
                          Available Amount -{" "}
                          <b className=" text-black-50 fw-bold">
                            <sup>₹</sup>12,000
                          </b>
                        </b>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <button className=" btn btn-outline-dark border-radius-lg btn-sm opacity-8">
                    Apply
                  </button>
                </div>
              </div>
              <hr className=" horizontal dark" />
              <div className=" p-1 d-flex justify-content-between align-items-center mb-2 mt-2">
                <div>
                  <div className=" d-flex gap-2 align-items-start">
                    <div>
                      <span className="icon icon-shape icon-xs bg-primary shadow-dark text-center">
                        <i className="ri-discount-percent-fill text-white fs-6"></i>
                      </span>
                    </div>
                    <div className=" lh-sm">
                      <b className=" text-black fw-light-bold text-sm letter-normal">
                        Salar Ruby
                      </b>
                      <div>
                        <b className=" text-black-50 fw-light text-xs">
                          Available Coins -{" "}
                          <b className=" text-black-50 fw-bold">1200</b>
                        </b>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <button className=" btn btn-outline-success border-radius-lg btn-sm opacity-8">
                    Applied
                  </button>
                </div>
              </div>
              <hr className=" horizontal dark" />
              <a href="/Coupons">
                <div className=" p-1 d-flex justify-content-between align-items-center mb-2 mt-2">
                  <div>
                    <div className=" d-flex gap-2 align-items-start">
                      <div>
                        <span className="icon icon-shape icon-xs bg-primary shadow-dark text-center">
                          <i className="ri-discount-percent-fill text-white fs-6"></i>
                        </span>
                      </div>
                      <div className=" lh-1">
                        <b className=" text-black fw-light-bold text-sm letter-normal">
                          View all coupons
                        </b>
                        <div>
                          <b className=" text-black-50 fw-light text-xs">
                            Save <b className=" text-black">₹150</b> on this
                            order
                          </b>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className=" pe-2">
                    <span>
                      <i className="bi bi-chevron-right text-md"></i>
                    </span>
                  </div>
                </div>
              </a>
            </div>
          </div>
          <div className=" card shadow-blur mt-2 border-radius-2xl px-2">
            <div className=" p-1">
              <div className="accordion" id="accordionPayDetails">
                <div className="accordion-item">
                  <div className="accordion-header" id="headingPayDetails">
                    <button
                      className="accordion-button"
                      type="button"
                      data-bs-toggle="collapse"
                      data-bs-target="#collapsePayDetails"
                      aria-expanded="true"
                      aria-controls="collapsePayDetails"
                    >
                      <div className=" mb-1 mt-2">
                        <div className=" d-flex justify-content-between align-items-center">
                          <div>
                            <div className=" d-flex gap-2 align-items-start">
                              <div>
                                <span className="icon icon-shape icon-xs bg-success shadow-dark text-center">
                                  <i className="ri-file-list-line text-white fs-6"></i>
                                </span>
                              </div>
                              <div className=" lh-1">
                                <b className=" text-black fw-bolder text-sm letter-normal">
                                  To Pay &nbsp;
                                  <b className=" text-black-50 fw-light-bold text-decoration-line-through">
                                    ₹1200
                                  </b>
                                  &nbsp;
                                  <b className=" text-black fw-light-bold">
                                    ₹700
                                  </b>
                                </b>
                                <div>
                                  <b className=" text-success fw-light-bold text-xs">
                                    ₹500 saved on the total{" "}
                                  </b>
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className=" pe-2">
                            <i className="bi bi-chevron-down text-black text-md"></i>
                          </div>
                        </div>
                      </div>
                    </button>
                  </div>
                  <div
                    id="collapsePayDetails"
                    className="accordion-collapse collapse"
                    aria-labelledby="headingOne"
                    data-bs-parent="#accordionPayDetails"
                  >
                    <div className="accordion-body">
                      <div className=" d-flex justify-content-between align-items-center p-1 px-1 mb-2">
                        <div>
                          <b className=" text-black fw-light-bold text-sm">
                            Total bill amount
                          </b>
                        </div>
                        <div>
                          <b className=" text-black fw-bold text-sm">₹1200</b>
                        </div>
                      </div>
                      <hr className=" horizontal dark" />
                      <div className=" d-flex justify-content-between align-items-start p-1 mt-n2 px-2 mb-2">
                        <div>
                          <b className=" text-black fw-light-bold text-sm text-decoration-underline-dotted">
                            Shopping Voucher
                          </b>
                        </div>
                        <div>
                          <b className=" text-success fw-bold text-sm">
                            - ₹300
                          </b>
                        </div>
                      </div>
                      <div className=" d-flex justify-content-between align-items-start p-1 mt-n2 px-2 mb-2">
                        <div className=" lh-sm">
                          <b className=" text-black fw-light-bold text-sm text-decoration-underline-dotted">
                            Salar Ruby - 100
                          </b>
                          <div>
                            <b className=" text-black-50 fw-normal text-xs">
                              Enjoy Discounted Offers!
                            </b>
                          </div>
                        </div>
                        <div>
                          <b className=" text-success fw-bold text-sm">
                            - ₹100
                          </b>
                        </div>
                      </div>
                      <div className=" d-flex justify-content-between align-items-start p-1 mt-n2 px-2 mb-2">
                        <div>
                          <b className=" text-black-50 fw-light-bold text-sm">
                            <b className=" text-black">Salar Code Applied</b>{" "}
                            <b className=" fw-normal">(SNM363537GH)</b>
                          </b>
                        </div>
                        <div>
                          <b className=" text-success fw-bold text-sm">
                            - ₹100
                          </b>
                        </div>
                      </div>
                      <hr className=" horizontal dark" />
                      <div className=" d-flex justify-content-between align-items-start p-1 px-2">
                        <div className=" lh-sm">
                          <b className=" text-black fw-light-bold text-sm">
                            Delivery Fee
                          </b>
                          <div>
                            <b className=" text-black-50 fw-normal text-xs">
                              Incl. all taxes & charges
                            </b>
                          </div>
                        </div>
                        <div>
                          <b className=" text-black fw-bold text-sm">₹20</b>
                        </div>
                      </div>
                      <hr className=" horizontal dark" />
                      <div className=" d-flex justify-content-between align-items-start p-1 mt-1 px-2 mb-2">
                        <div className=" lh-sm">
                          <b className=" text-black fw-bold text-md">To Pay</b>
                        </div>
                        <div>
                          <b className=" text-black fw-bolder text-md">₹730</b>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <nav className="navbar bootom-bar fixed-bottom navbar-light">
          <div className=" justify-content-center w-100 text-center align-items-center ">
            <div className="bg-white">
              <div className=" d-flex justify-content-center align-items-center gap-4">
                <a href="/PaymentOptions">
                  <div className="w-100 text-start lh-sm text-nowrap">
                    <div>
                      <b className=" text-black text-xs fw-normal">
                        <b className=" opacity-5">Pay Using </b>
                        <i className="bi bi-chevron-up text-xxs text-black"></i>
                      </b>
                    </div>
                    <div>
                      <b className=" text-black text-sm fw-bold">
                        Google Pay UPI
                      </b>
                    </div>
                  </div>
                </a>
                <div className="w-100">
                  <a href="/PaymentOptions">
                    <button className="fw-bolder w-100 btn btn-lg fs-6 btn-dark">
                      <div className=" d-flex justify-content-between align-items-center gap-4">
                        <div className=" text-start">
                          <div>
                            <b className=" text-white fw-bold text-sm">
                              ₹249.25
                            </b>
                          </div>
                          <div>
                            <b className=" text-white fw-normal text-xs">
                              Total
                            </b>
                          </div>
                        </div>
                        <div>
                          <div className=" text-nowrap">
                            <b className=" text-white fw-bold">Place Order</b>
                          </div>
                        </div>
                      </div>
                    </button>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </nav>
      </div>
      <div
        className="modal fade"
        id="exampleModal"
        aria-labelledby="exampleModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-md modal-dialog-centered modal-dialog-scrollable">
          <div className="modal-content">
            <div className="modal-header p-3 border-bottom">
              <h5 className="modal-title" id="exampleModalLabel">
                Apply Coupon
              </h5>
              <button
                type="button"
                className="btn-close"
                data-bs-dismiss="modal"
                aria-label="Close"
              ></button>
              <div className=" mt-n2">
                <div className=" input-group input-group-md input-group-outline border border-radius-lg">
                  <input
                    type="text"
                    className=" form-control fs-6 border-radius-xl ms-2"
                    placeholder="Have a coupon code? Type here"
                  />
                  <span className=" input-group-text px-2 mt-n2 me-2">
                    <b className=" text-black-50 fw-normal">Apply</b>
                  </span>
                </div>
              </div>
            </div>
            <div className="modal-body">
              <div className=" mb-3">
                <div className="px-2">
                  <h6 className=" text-black fw-bolder">Restaurant coupons</h6>
                </div>
                <CouponCards />
              </div>
              <div className=" mb-3">
                <div className="px-2">
                  <h6 className=" text-black fw-bolder">Payment coupons</h6>
                </div>
                <PaymentCoupons />
              </div>
            </div>
            <div className="modal-footer text-center">
              <div
                className="mb-1 mt-1 bg-white"
                data-bs-toggle="modal"
                data-bs-target="#couponModal"
              >
                <button className="fw-bolder w-100 btn btn-lg btn-dark">
                  Apply Offers
                </button>
              </div>
            </div>
          </div>
        </div>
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
      <div
        className="modal fade"
        id="addressModal"
        aria-labelledby="addressModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered modal-md">
          <div className="modal-content">
            <div className="modal-header p-3">
              <div className=" d-flex justify-content-between align-items-center">
                <div>
                  <h5 className="modal-title ms-2" id="addressModalLabel">
                    Add new address
                  </h5>
                </div>
                <div></div>
              </div>
            </div>
            <div className="modal-body">
              <NewAddress />
            </div>
          </div>
        </div>
      </div>
      <div
        className="offcanvas offcanvas-bottom min-vh-80 offcanvas-top-radius"
        id="offcanvasBottom"
        aria-labelledby="offcanvasBottomLabel"
      >
        <div className="offcanvas-header border-bottom shadow px-3">
          <div className=" d-flex justify-content-between align-items-center">
            <div>
              <div className=" d-flex align-items-center gap-1">
                <div>
                  <div className="blur-shadow-avatar">
                    <img
                      className="avatar avatar-md w-100 p-1"
                      src="../../assets/img/restaurants/rest-1.jpg"
                    />
                  </div>
                </div>
                <div>
                  <h6 className="offcanvas-title" id="offcanvasBottomLabel">
                    Chicken Fry
                  </h6>
                </div>
              </div>
            </div>
            <div>
              <button
                type="button"
                className="btn-close text-reset me-2"
                data-bs-dismiss="offcanvas"
                aria-label="Close"
              >
                <i className="ri-close-line fs-4 text-black"></i>
              </button>
            </div>
          </div>
        </div>
        <div className="offcanvas-body small bg-gray-100 p-3">
          <DetailAddItem />
        </div>
        <div className="offcanvas-footer small border-top p-3 shadow-dark">
          <div className=" d-flex justify-content-center align-items-center gap-2">
            <div className="">
              {" "}
              <div
                className="btn-group  border-radius-lg border w-100"
                role="group"
                aria-label="Basic example"
              >
                <button type="button" className="btn border-end text-success">
                  <span className="fs-5 fw-bolder">-</span>
                </button>
                <button type="button" className="btn border-end fw-bolder w-40">
                  1
                </button>
                <button type="button" className="btn">
                  <span className=" fs-5 ms-n1 text-success fw-bolder">+</span>
                </button>
              </div>
            </div>
            <div className="w-100">
              <a href="/CartPage">
                <button className=" btn btn-lg btn-dark fw-bolder text-nowrap w-100">
                  Add Item | <b>₹199</b>{" "}
                  <b className=" text-decoration-line-through ms-1">₹259.00</b>
                </button>
              </a>
            </div>
          </div>
        </div>
      </div>
      <div
        className="modal fade"
        id="addItemModal"
        aria-labelledby="addItemModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered modal-md modal-dialog-scrollable">
          <div className="modal-content">
            <div className="modal-header border-bottom p-2">
              <div className=" d-flex justify-content-between align-items-center">
                <div>
                  <div className=" d-flex align-items-center gap-1">
                    <div>
                      <div className="blur-shadow-avatar">
                        <img
                          className="avatar avatar-md w-100 p-1"
                          src="../../assets/img/restaurants/rest-1.jpg"
                        />
                      </div>
                    </div>
                    <div>
                      <h6 className="offcanvas-title" id="offcanvasBottomLabel">
                        Hyderabadi Fry piece biryani
                      </h6>
                    </div>
                  </div>
                </div>
                <div className=" text-end">
                  <button
                    type="button"
                    className="btn-close text-reset me-2"
                    data-bs-dismiss="modal"
                    aria-label="Close"
                  >
                    <i className="ri-close-line fs-4 text-black"></i>
                  </button>
                </div>
              </div>
            </div>
            <div className="modal-body">
              <DetailAddItem />
            </div>
            <div className="modal-footer">
              <div className=" d-flex justify-content-between align-items-center gap-4">
                <div className="">
                  {" "}
                  <div
                    className="btn-group  border-radius-lg border w-100"
                    role="group"
                    aria-label="Basic example"
                  >
                    <button
                      type="button"
                      className="btn border-end text-success"
                    >
                      <span className="fs-5 fw-bolder">-</span>
                    </button>
                    <button
                      type="button"
                      className="btn border-end fw-bolder w-40"
                    >
                      1
                    </button>
                    <button type="button" className="btn">
                      <span className=" fs-5 ms-n1 text-success fw-bolder">
                        +
                      </span>
                    </button>
                  </div>
                </div>
                <div className="w-100">
                  <a href="/CartPage">
                    <button className=" btn btn-lg btn-dark fw-bolder text-nowrap w-100">
                      Add Item | <b>₹199</b>{" "}
                      <b className=" text-decoration-line-through ms-1">
                        ₹259.00
                      </b>
                    </button>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CartPage;
