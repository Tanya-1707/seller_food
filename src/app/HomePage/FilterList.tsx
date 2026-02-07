import React from "react";
import Filter from "./Filter";

const FilterList = () => {
  return (
    <>
      <div className=" display-max">
        <div className=" d-flex justify-content-start align-items-center gap-2 px-1 overflow-sides">
          <div>
            <button className=" btn btn-xs btn-outline-dark btn-border text-nowrap">
              Filters{" "}
              <span className=" ms-0">
                <i className="ri-equalizer-3-line ms-1"></i>
              </span>
            </button>
          </div>
          <div className=" ms-1 dropdown">
            <button
              className=" btn btn-xs btn-outline-dark btn-border text-nowrap"
              type="button"
              id="dropdownMenuButton1"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              Sort By{" "}
              <span className=" ms-0">
                <i className="bi bi-chevron-down ms-1"></i>
              </span>
            </button>
            <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
              <li>
                <a className="dropdown-item" href="#">
                  Action
                </a>
              </li>
              <li>
                <a className="dropdown-item" href="#">
                  Another action
                </a>
              </li>
              <li>
                <a className="dropdown-item" href="#">
                  Something else here
                </a>
              </li>
            </ul>
          </div>
          <div className=" ms-1">
            <button className=" btn btn-xs btn-outline-dark btn-border text-nowrap">
              Offers{" "}
            </button>
          </div>
          <div className=" ms-1">
            <button className=" btn btn-xs btn-outline-dark btn-border text-nowrap">
              Ratings 4.0+
            </button>
          </div>
          <div className=" ms-1">
            <button className=" btn btn-xs btn-outline-dark btn-border text-nowrap">
              Rs. 300-Rs. 600
            </button>
          </div>
          <div className=" ms-1">
            <button className=" btn btn-xs btn-outline-dark btn-border text-nowrap">
              Less than Rs. 300
            </button>
          </div>
          <div className=" ms-1">
            <button className=" btn btn-xs btn-outline-dark btn-border text-nowrap">
              Pure veg
            </button>
          </div>
          <div className=" ms-1">
            <button className=" btn btn-xs btn-outline-dark btn-border text-nowrap">
              Non veg
            </button>
          </div>
          <div className=" ms-1">
            <button className=" btn btn-xs btn-outline-dark btn-border text-nowrap">
              Cuisines
              <span className=" ms-0">
                <i className="bi bi-chevron-down ms-1"></i>
              </span>
            </button>
          </div>
        </div>
      </div>
      <div className=" display-mini display-mob">
        <div className=" d-flex justify-content-start align-items-center gap-2 px-1 overflow-sides">
          <div>
            <button
              className=" btn btn-xs btn-outline-dark btn-border text-nowrap"
              data-bs-toggle="offcanvas"
              data-bs-target="#offcanvasFilterBottom"
              aria-controls="offcanvasFilterBottom"
            >
              Filters{" "}
              <span className=" ms-0">
                <i className="ri-equalizer-3-line ms-1"></i>
              </span>
            </button>
          </div>
          <div className=" ms-1 dropdown">
            <button
              className=" btn btn-xs btn-outline-dark btn-border text-nowrap"
              type="button"
              id="dropdownMenuButton1"
              data-bs-toggle="dropdown"
              aria-expanded="false"
            >
              Sort By{" "}
              <span className=" ms-0">
                <i className="bi bi-chevron-down ms-1"></i>
              </span>
            </button>
            <ul className="dropdown-menu" aria-labelledby="dropdownMenuButton1">
              <li>
                <a className="dropdown-item" href="#">
                  Action
                </a>
              </li>
              <li>
                <a className="dropdown-item" href="#">
                  Another action
                </a>
              </li>
              <li>
                <a className="dropdown-item" href="#">
                  Something else here
                </a>
              </li>
            </ul>
          </div>
          <div className=" ms-1">
            <button className=" btn btn-xs btn-outline-dark btn-border text-nowrap">
              Offers{" "}
            </button>
          </div>
          <div className=" ms-1">
            <button className=" btn btn-xs btn-outline-dark btn-border text-nowrap">
              Ratings 4.0+
            </button>
          </div>
          <div className=" ms-1">
            <button className=" btn btn-xs btn-outline-dark btn-border text-nowrap">
              Rs. 300-Rs. 600
            </button>
          </div>
          <div className=" ms-1">
            <button className=" btn btn-xs btn-outline-dark btn-border text-nowrap">
              Less than Rs. 300
            </button>
          </div>
          <div className=" ms-1">
            <button className=" btn btn-xs btn-outline-dark btn-border text-nowrap">
              Pure veg
            </button>
          </div>
          <div className=" ms-1">
            <button className=" btn btn-xs btn-outline-dark btn-border text-nowrap">
              Non veg
            </button>
          </div>
          <div className=" ms-1">
            <button className=" btn btn-xs btn-outline-dark btn-border text-nowrap">
              Cuisines
              <span className=" ms-0">
                <i className="bi bi-chevron-down ms-1"></i>
              </span>
            </button>
          </div>
        </div>
      </div>
      <div
        className="offcanvas offcanvas-bottom  min-vh-80 offcanvas-top-radius"
        tabIndex={-1}
        id="offcanvasFilterBottom"
        aria-labelledby="offcanvasFilterBottomLabel"
      >
        <div className="offcanvas-header border-bottom px-3">
          <div className=" d-flex justify-content-between align-items-center">
            <div>
              <div className=" d-flex align-items-center gap-1">
                <h6 className="offcanvas-title" id="offcanvasBottomLabel">
                  Filter
                </h6>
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
        <div className="offcanvas-body small pt-3">
          <Filter />
        </div>
      </div>
    </>
  );
};

export default FilterList;
