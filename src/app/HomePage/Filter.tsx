import React from "react";

const Filter = () => {
  return (
    <>
      <div className=" display-max"></div>
      <div className=" display-mini display-mob">
        <div className=" d-flex justify-content-start align-items-start gap-2 mt-n3">
          <div className=" col-4 border-end min-vh-65">
            <div
              className="nav nav-pills me-1"
              id="v-pills-tab"
              role="tablist"
              aria-orientation="vertical"
            >
              <button
                className="nav-link active mb-2 fw-bold"
                id="v-pills-sort-tab"
                data-bs-toggle="pill"
                data-bs-target="#v-pills-sort"
                type="button"
                role="tab"
                aria-controls="v-pills-sort"
                aria-selected="true"
              >
                Sort
              </button>
              <button
                className="nav-link mb-2 fw-bold"
                id="v-pills-benifits-tab"
                data-bs-toggle="pill"
                data-bs-target="#v-pills-benifits"
                type="button"
                role="tab"
                aria-controls="v-pills-benifits"
                aria-selected="false"
              >
                Aura Benifits
              </button>
              <button
                className="nav-link mb-2 fw-bold"
                id="v-pills-offers-tab"
                data-bs-toggle="pill"
                data-bs-target="#v-pills-offers"
                type="button"
                role="tab"
                aria-controls="v-pills-offers"
                aria-selected="false"
              >
                Offers
              </button>
              <button
                className="nav-link mb-2 fw-bold"
                id="v-pills-ratings-tab"
                data-bs-toggle="pill"
                data-bs-target="#v-pills-ratings"
                type="button"
                role="tab"
                aria-controls="v-pills-ratings"
                aria-selected="false"
              >
                Ratings
              </button>
              <button
                className="nav-link mb-2 fw-bold"
                id="v-pills-cost-tab"
                data-bs-toggle="pill"
                data-bs-target="#v-pills-cost"
                type="button"
                role="tab"
                aria-controls="v-pills-cost"
                aria-selected="false"
              >
                Cost for two
              </button>
              <button
                className="nav-link mb-2 fw-bold"
                id="v-pills-veg-tab"
                data-bs-toggle="pill"
                data-bs-target="#v-pills-veg"
                type="button"
                role="tab"
                aria-controls="v-pills-veg"
                aria-selected="false"
              >
                Veg/Non-Veg
              </button>
              <button
                className="nav-link mb-2 fw-bold"
                id="v-pills-cuisines-tab"
                data-bs-toggle="pill"
                data-bs-target="#v-pills-cuisines"
                type="button"
                role="tab"
                aria-controls="v-pills-cuisines"
                aria-selected="false"
              >
                Cusines
              </button>
            </div>
          </div>
          <div className=" col-8">
            <div className="tab-content" id="v-pills-tabContent">
              <div
                className="tab-pane fade show active"
                id="v-pills-sort"
                role="tabpanel"
                aria-labelledby="v-pills-sort-tab"
              >
                <div className="px-2 mt-3">
                  <h6 className=" text-black-50 fw-bolder text-uppercase letter-spacing-1">
                    Sort By
                  </h6>
                </div>
                <div className=" mt-3 mb-4">
                  <div className=" d-flex justify-content-start align-items-center">
                    <div>
                      <div className="form-check">
                        <input className="form-check-input" type="checkbox" />
                      </div>
                    </div>
                    <div className=" lh-sm ms-3 mt-0">
                      <b className=" text-black fw-normal text-md letter-normal">
                        Relevance (Default)
                      </b>
                    </div>
                  </div>
                </div>
                <div className=" mt-3 mb-4">
                  <div className=" d-flex justify-content-start align-items-center">
                    <div>
                      <div className="form-check">
                        <input className="form-check-input" type="checkbox" />
                      </div>
                    </div>
                    <div className=" lh-sm ms-3 mt-0">
                      <b className=" text-black fw-normal text-md letter-normal">
                        Delivery Time
                      </b>
                    </div>
                  </div>
                </div>
                <div className=" mt-3 mb-4">
                  <div className=" d-flex justify-content-start align-items-center">
                    <div>
                      <div className="form-check">
                        <input className="form-check-input" type="checkbox" />
                      </div>
                    </div>
                    <div className=" lh-sm ms-3 mt-0">
                      <b className=" text-black fw-normal text-md letter-normal">
                        Rating
                      </b>
                    </div>
                  </div>
                </div>
                <div className=" mt-3 mb-4">
                  <div className=" d-flex justify-content-start align-items-center">
                    <div>
                      <div className="form-check">
                        <input className="form-check-input" type="checkbox" />
                      </div>
                    </div>
                    <div className=" lh-sm ms-3 mt-0">
                      <b className=" text-black fw-normal text-md letter-normal">
                        Cost: Low to High
                      </b>
                    </div>
                  </div>
                </div>
                <div className=" mt-3 mb-4">
                  <div className=" d-flex justify-content-start align-items-center">
                    <div>
                      <div className="form-check">
                        <input className="form-check-input" type="checkbox" />
                      </div>
                    </div>
                    <div className=" lh-sm ms-3 mt-0">
                      <b className=" text-black fw-normal text-md letter-normal">
                        Cost: High to Low
                      </b>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="tab-pane fade"
                id="v-pills-benifits"
                role="tabpanel"
                aria-labelledby="v-pills-benifits-tab"
              >
                <div className="px-2 mt-3">
                  <h6 className=" text-black-50 fw-bold text-sm text-uppercase letter-spacing-1">
                    Restaurant with extra off
                  </h6>
                </div>
                <div className=" mt-3 mb-4">
                  <div className=" d-flex justify-content-start align-items-center">
                    <div>
                      <div className="form-check">
                        <input className="form-check-input" type="checkbox" />
                      </div>
                    </div>
                    <div className=" lh-sm ms-3 mt-0">
                      <b className=" text-black fw-normal text-md letter-normal">
                        Extra off
                      </b>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="tab-pane fade"
                id="v-pills-offers"
                role="tabpanel"
                aria-labelledby="v-pills-offers-tab"
              >
                <div className="px-2 mt-3">
                  <h6 className=" text-black-50 fw-bold text-sm text-uppercase letter-spacing-1">
                    Restaurant with
                  </h6>
                </div>
                <div className=" mt-3 mb-4">
                  <div className=" d-flex justify-content-start align-items-center">
                    <div>
                      <div className="form-check">
                        <input className="form-check-input" type="checkbox" />
                      </div>
                    </div>
                    <div className=" lh-sm ms-3 mt-0">
                      <b className=" text-black fw-normal text-md letter-normal">
                        Offers
                      </b>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="tab-pane fade"
                id="v-pills-ratings"
                role="tabpanel"
                aria-labelledby="v-pills-ratings-tab"
              >
                <div className="px-2 mt-3">
                  <h6 className=" text-black-50 fw-bold text-sm text-uppercase letter-spacing-1">
                    Filter By
                  </h6>
                </div>
                <div className=" mt-3 mb-4">
                  <div className=" d-flex justify-content-start align-items-center">
                    <div>
                      <div className="form-check">
                        <input className="form-check-input" type="checkbox" />
                      </div>
                    </div>
                    <div className=" lh-sm ms-3 mt-0">
                      <b className=" text-black fw-normal text-md letter-normal">
                        Ratings 4.5+
                      </b>
                    </div>
                  </div>
                </div>
                <div className=" mt-3 mb-4">
                  <div className=" d-flex justify-content-start align-items-center">
                    <div>
                      <div className="form-check">
                        <input className="form-check-input" type="checkbox" />
                      </div>
                    </div>
                    <div className=" lh-sm ms-3 mt-0">
                      <b className=" text-black fw-normal text-md letter-normal">
                        Ratings 4.0+
                      </b>
                    </div>
                  </div>
                </div>
                <div className=" mt-3 mb-4">
                  <div className=" d-flex justify-content-start align-items-center">
                    <div>
                      <div className="form-check">
                        <input className="form-check-input" type="checkbox" />
                      </div>
                    </div>
                    <div className=" lh-sm ms-3 mt-0">
                      <b className=" text-black fw-normal text-md letter-normal">
                        Ratings 3.5+
                      </b>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="tab-pane fade"
                id="v-pills-cost"
                role="tabpanel"
                aria-labelledby="v-pills-cost-tab"
              >
                <div className="px-2 mt-3">
                  <h6 className=" text-black-50 fw-bold text-sm text-uppercase letter-spacing-1">
                    Filter By
                  </h6>
                </div>
                <div className=" mt-3 mb-4">
                  <div className=" d-flex justify-content-start align-items-center">
                    <div>
                      <div className="form-check">
                        <input className="form-check-input" type="checkbox" />
                      </div>
                    </div>
                    <div className=" lh-sm ms-3 mt-0">
                      <b className=" text-black fw-normal text-md letter-normal">
                        Rs. 300-Rs. 600
                      </b>
                    </div>
                  </div>
                </div>
                <div className=" mt-3 mb-4">
                  <div className=" d-flex justify-content-start align-items-center">
                    <div>
                      <div className="form-check">
                        <input className="form-check-input" type="checkbox" />
                      </div>
                    </div>
                    <div className=" lh-sm ms-3 mt-0">
                      <b className=" text-black fw-normal text-md letter-normal">
                        Less than Rs. 300
                      </b>
                    </div>
                  </div>
                </div>
                <div className=" mt-3 mb-4">
                  <div className=" d-flex justify-content-start align-items-center">
                    <div>
                      <div className="form-check">
                        <input className="form-check-input" type="checkbox" />
                      </div>
                    </div>
                    <div className=" lh-sm ms-3 mt-0">
                      <b className=" text-black fw-normal text-md letter-normal">
                        Greater than Rs. 600
                      </b>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="tab-pane fade"
                id="v-pills-veg"
                role="tabpanel"
                aria-labelledby="v-pills-veg-tab"
              >
                <div className="px-2 mt-3">
                  <h6 className=" text-black-50 fw-bold text-sm text-uppercase letter-spacing-1">
                    Filter By
                  </h6>
                </div>
                <div className=" mt-3 mb-4">
                  <div className=" d-flex justify-content-start align-items-center">
                    <div>
                      <div className="form-check">
                        <input className="form-check-input" type="checkbox" />
                      </div>
                    </div>
                    <div className=" lh-sm ms-3 mt-0">
                      <b className=" text-black fw-normal text-md letter-normal">
                        Pure Veg
                      </b>
                    </div>
                  </div>
                </div>
                <div className=" mt-3 mb-4">
                  <div className=" d-flex justify-content-start align-items-center">
                    <div>
                      <div className="form-check">
                        <input className="form-check-input" type="checkbox" />
                      </div>
                    </div>
                    <div className=" lh-sm ms-3 mt-0">
                      <b className=" text-black fw-normal text-md letter-normal">
                        Non Veg
                      </b>
                    </div>
                  </div>
                </div>
              </div>
              <div
                className="tab-pane fade"
                id="v-pills-cuisines"
                role="tabpanel"
                aria-labelledby="v-pills-cuisines-tab"
              >
                <div className="px-2 mt-3">
                  <h6 className=" text-black-50 fw-bold text-sm text-uppercase letter-spacing-1">
                    Filter By Cuisine
                  </h6>
                </div>
                <div className=" mt-3 mb-3 px-2">
                  <div className=" input-group input-group-lg bg-white border-radius-lg border input-group-lg w-95">
                    <span className=" p-2 mt-0 ms-1">
                      <i className="bi bi-search text-black fs-6"></i>
                    </span>
                    <input
                      type="text"
                      className=" form-control fs-6 border-radius-xl"
                      placeholder="Search..."
                    />
                  </div>
                </div>
                <div className=" mt-3 mb-4">
                  <div className=" d-flex justify-content-start align-items-center">
                    <div>
                      <div className="form-check">
                        <input className="form-check-input" type="checkbox" />
                      </div>
                    </div>
                    <div className=" lh-sm ms-3 mt-0">
                      <b className=" text-black fw-normal text-md letter-normal">
                        American
                      </b>
                    </div>
                  </div>
                </div>
                <div className=" mt-3 mb-4">
                  <div className=" d-flex justify-content-start align-items-center">
                    <div>
                      <div className="form-check">
                        <input className="form-check-input" type="checkbox" />
                      </div>
                    </div>
                    <div className=" lh-sm ms-3 mt-0">
                      <b className=" text-black fw-normal text-md letter-normal">
                        Andhra
                      </b>
                    </div>
                  </div>
                </div>
                <div className=" mt-3 mb-4">
                  <div className=" d-flex justify-content-start align-items-center">
                    <div>
                      <div className="form-check">
                        <input className="form-check-input" type="checkbox" />
                      </div>
                    </div>
                    <div className=" lh-sm ms-3 mt-0">
                      <b className=" text-black fw-normal text-md letter-normal">
                        Arabian
                      </b>
                    </div>
                  </div>
                </div>
                <div className=" mt-3 mb-4">
                  <div className=" d-flex justify-content-start align-items-center">
                    <div>
                      <div className="form-check">
                        <input className="form-check-input" type="checkbox" />
                      </div>
                    </div>
                    <div className=" lh-sm ms-3 mt-0">
                      <b className=" text-black fw-normal text-md letter-normal">
                        Bakery
                      </b>
                    </div>
                  </div>
                </div>
                <div className=" mt-3 mb-4">
                  <div className=" d-flex justify-content-start align-items-center">
                    <div>
                      <div className="form-check">
                        <input className="form-check-input" type="checkbox" />
                      </div>
                    </div>
                    <div className=" lh-sm ms-3 mt-0">
                      <b className=" text-black fw-normal text-md letter-normal">
                        Barbeque
                      </b>
                    </div>
                  </div>
                </div>
                <div className=" mt-3 mb-4">
                  <div className=" d-flex justify-content-start align-items-center">
                    <div>
                      <div className="form-check">
                        <input className="form-check-input" type="checkbox" />
                      </div>
                    </div>
                    <div className=" lh-sm ms-3 mt-0">
                      <b className=" text-black fw-normal text-md letter-normal">
                        Batter
                      </b>
                    </div>
                  </div>
                </div>
                <div className=" mt-3 mb-4">
                  <div className=" d-flex justify-content-start align-items-center">
                    <div>
                      <div className="form-check">
                        <input className="form-check-input" type="checkbox" />
                      </div>
                    </div>
                    <div className=" lh-sm ms-3 mt-0">
                      <b className=" text-black fw-normal text-md letter-normal">
                        Bengali
                      </b>
                    </div>
                  </div>
                </div>
                <div className=" mt-3 mb-4">
                  <div className=" d-flex justify-content-start align-items-center">
                    <div>
                      <div className="form-check">
                        <input className="form-check-input" type="checkbox" />
                      </div>
                    </div>
                    <div className=" lh-sm ms-3 mt-0">
                      <b className=" text-black fw-normal text-md letter-normal">
                        Beverages
                      </b>
                    </div>
                  </div>
                </div>
                <div className=" mt-3 mb-4">
                  <div className=" d-flex justify-content-start align-items-center">
                    <div>
                      <div className="form-check">
                        <input className="form-check-input" type="checkbox" />
                      </div>
                    </div>
                    <div className=" lh-sm ms-3 mt-0">
                      <b className=" text-black fw-normal text-md letter-normal">
                        Biryani
                      </b>
                    </div>
                  </div>
                </div>
                <div className=" mt-3 mb-4">
                  <div className=" d-flex justify-content-start align-items-center">
                    <div>
                      <div className="form-check">
                        <input className="form-check-input" type="checkbox" />
                      </div>
                    </div>
                    <div className=" lh-sm ms-3 mt-0">
                      <b className=" text-black fw-normal text-md letter-normal">
                        Burgers
                      </b>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <nav className="navbar bootom-bar fixed-bottom navbar-light">
          <div className="container-fluid justify-content-center text-center align-items-center ">
            <footer className="w-100">
              <div className=" d-flex justify-content-between align-items-center">
                <div className="w-100">
                  <a href="#">
                    <b className=" fw-bold text-lg">Clear Filters</b>
                  </a>
                </div>
                <div className=" w-100">
                  <button className=" btn btn-lg btn-dark w-100">Apply</button>
                </div>
              </div>
            </footer>
          </div>
        </nav>
      </div>
    </>
  );
};

export default Filter;
