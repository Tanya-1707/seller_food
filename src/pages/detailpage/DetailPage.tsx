import BottomNavbar from "../../components/bottom-navbar/BottomNavbar";
import Navbar from "../../components/navbar/Navbar";
import Search from "../../components/navbar/Search";
import FilterList from "../homepage/FilterList";
import DetailAddItem from "./DetailAddItem";
import DetailMap from "./DetailMap";
import DetailPageHeader from "./DetailPageHeader";
import DetailProducts from "./DetailProducts";
import OfferCards from "./OfferCards";
import OutletTimings from "./OutletTimings";
import RestaurantDetails from "./RestaurantDetails";
import ReviewModal from "./ReviewModal";
import Reviews from "./Reviews";

const DetailPage = () => {
  return (
    <>
      <div className=" display-max">
        <Navbar />
        <div className=" pt-8 container">
          <DetailPageHeader />
          <div className=" row d-flex justify-content-between align-items-end">
            <div className=" col-lg-8">
              <RestaurantDetails />
              <div className=" mt-2 mb-3 px-2">
                <div className=" text-start mt-4 mb-2">
                  <b className=" text-black text-2xl roboto letter-spacing-1">
                    Deals for you
                  </b>
                </div>
                <OfferCards />
              </div>
            </div>
            <div className=" col-lg-3">
              <div className=" card p-2 border-radius-2xl shadow">
                <img
                  src="../../assets/img/png/qr-2.png"
                  alt=""
                  className=" w-100 object-fit-contain"
                  height={200}
                />
                <div className=" mb-3 mt-2 text-center">
                  <b className=" text-black fw-light-bold text-xl">
                    Restaurant Name
                  </b>
                  <div>
                    <b className=" text-black fw-bold text-xl">
                      Merchant Id:{" "}
                      <b className=" text-black fw-normal">SNM1423GHG</b>
                    </b>
                  </div>
                  <div className=" mt-2">
                    <button className=" btn btn-md btn-dark w-50">
                      Scan Me
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className=" mt-2 mb-3 px-2 w-50">
            <div className=" text-start mt-4 mb-2">
              <b className=" text-black text-2xl roboto letter-spacing-1">
                Menu
              </b>
            </div>
            <div className=" input-group input-group-lg border-radius-lg border input-group-lg">
              <span className=" p-2 mt-0 ms-2">
                <i className="bi bi-search text-dark fs-6 opacity-6"></i>
              </span>
              <input
                type="text"
                className=" form-control fs-6 border-radius-xl"
                placeholder="Search for dishes, restaurants"
              />
              <span className=" input-group-text px-3">
                <span className=" input-group-text px-3 me-5">
                  <a href="/">
                    <i className="bi bi-mic-fill ms-2 text-dark fs-6 opacity-6"></i>{" "}
                  </a>
                </span>
                <span className=" opacity-2 fs-6 me-2">|</span>
                <a href="/">
                  {" "}
                  <img
                    src="../../assets/img/png/qr.png"
                    height={16}
                    alt=""
                    className=" opacity-6"
                  />
                </a>
              </span>
            </div>
          </div>
          <div className=" mt-4 mb-4 ms-1 w-65">
            <FilterList />
          </div>
          <div className=" mt-4 mb-3">
            <DetailProducts />
          </div>
          <div className=" mt-4 mb-3">
            <Reviews />
          </div>
          <div className=" mt-4 mb-3">
            <div className=" mt-3 mb-3 px-2">
              <DetailMap />
            </div>
          </div>
        </div>
      </div>
      <div className=" display-mini display-mob pb-5">
        <DetailPageHeader />
        <div className=" mt-2 mb-3 px-2">
          <OfferCards />
        </div>
        <div className=" mt-3 mb-3 px-2">
          <div className="d-flex justify-content-center align-items-center gap-1">
            <div className=" w-100">
              <div
                className=" input-group input-group-lg border-radius-lg border input-group-lg"
                data-bs-toggle="offcanvas"
                data-bs-target="#offcanvasTop"
                aria-controls="offcanvasTop"
              >
                <span className=" p-2 mt-0 ms-2">
                  <i className="bi bi-search text-dark fs-6 opacity-6"></i>
                </span>
                <input
                  type="text"
                  className=" form-control fs-6 border-radius-xl"
                  placeholder="Search for dishes, restaurants"
                />
                <span className=" input-group-text px-3">
                  <span className=" input-group-text px-3 me-5">
                    <a href="/">
                      <i className="bi bi-mic-fill ms-2 text-dark fs-6 opacity-6"></i>{" "}
                    </a>
                  </span>
                  <span className=" opacity-2 fs-6 me-2">|</span>
                  <a href="/">
                    {" "}
                    <img
                      src="../../assets/img/png/qr.png"
                      height={16}
                      alt=""
                      className=" opacity-6"
                    />
                  </a>
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className=" mt-2 mb-3 px-2">
          <FilterList />
        </div>
        <div className="px-2 mb-3">
          <h6 className=" text-black fw-bolder">Recommended (10)</h6>
        </div>
        <div className=" mt-2 mb-3 px-2">
          <DetailProducts />
        </div>
        <div className=" mt-3 mb-3 px-2">
          <DetailMap />
        </div>
        <div className=" mt-4 mb-3 px-3">
          <Reviews />
        </div>
        <BottomNavbar />
      </div>
      <div
        className="offcanvas offcanvas-top h-35 border-radius-top-offcanvas"
        id="offcanvasTop"
        aria-labelledby="offcanvasTopLabel"
      >
        <div className="offcanvas-header">
          <div className=" d-flex justify-content-between align-items-center w-100">
            <div>
              <a href="/HomePage">
                <div className="icon icon-shape bg-gray-200 border-radius-section text-center">
                  <i className="ri-arrow-left-line text-black fs-4 opacity-7"></i>
                </div>
              </a>
            </div>
            <div>
              <b className=" text-black-50 fw-normal text-sm">
                Search for dishes, restaurants
              </b>
            </div>
            <div>
              <div
                className="icon icon-shape bg-gray-200 text-reset border-radius-section text-center"
                data-bs-dismiss="offcanvas"
                aria-label="Close"
              >
                <i className="ri-close-line fs-4 text-black"></i>
              </div>
            </div>
          </div>
        </div>
        <div className="offcanvas-body">
          <Search />
        </div>
      </div>
      <div
        className="modal fade"
        id="exampleOutletTimimgs"
        role="dialog"
        aria-labelledby="exampleOutletTimimgsLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered" role="document">
          <div className="modal-content">
            <div className="modal-header border-0 p-3">
              <div
                data-bs-dismiss="modal"
                aria-label="Close"
                className=" mt-1 cursor-pointer"
              >
                <i className="bi bi-x fs-4 text-black"></i>
              </div>
            </div>
            <div className="modal-body">
              <OutletTimings />
            </div>
          </div>
        </div>
      </div>
      <div
        className="modal fade"
        id="reviewsModal"
        aria-labelledby="reviewsModalLabel"
        aria-hidden="true"
      >
        <div className="modal-dialog modal-dialog-centered modal-xl modal-dialog-scrollable">
          <div className="modal-content">
            <div className="modal-header border-0 p-3">
              <div
                data-bs-dismiss="modal"
                aria-label="Close"
                className=" mt-1 cursor-pointer"
              >
                <i className="bi bi-x fs-4 text-black"></i>
              </div>
            </div>
            <div className="modal-body mb-4">
              <ReviewModal />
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

export default DetailPage;
