import React from "react";
import Categories from "../../pages/homepage/Categories";

const Search = () => {
  return (
    <>
      <div className=" display-max"></div>
      <div className=" display-mini display-mob">
        <div className="d-flex justify-content-center align-items-center gap-1 px-2">
          <div className=" w-100">
            <div className=" input-group input-group-lg bg-white border-radius-lg border input-group-lg">
              <span className=" p-2 mt-0 ms-2">
                <i className="bi bi-search text-black fs-6"></i>
              </span>
              <input
                type="text"
                className=" form-control fs-6 border-radius-xl"
                placeholder="Search for dishes, restaurants"
              />
              <span className=" input-group-text px-3">
                <span className=" opacity-2 fs-6 me-4">|</span>
                <span className=" input-group-text me-3 mt-0">
                  <a href="/">
                    <i className="bi bi-mic-fill ms-2 text-black fs-5"></i>{" "}
                  </a>
                </span>
              </span>
            </div>
          </div>
        </div>
        <div className=" mt-1 mb-3 px-3">
          <b className=" text-black fw-bold text-xs text-uppercase">
            Recently searched restaurants
          </b>
        </div>
        <div className=" d-flex justify-content-start align-items-center gap-2 mt-2 overflow-sides px-2">
          <div>
            <a href="/ListPage">
              <button className=" btn btn-xs btn-outline-dark btn-border border-radius-section text-nowrap">
                <span className=" me-2">
                  <i className="ri-history-fill ms-1"></i>
                </span>
                Di Table9
              </button>
            </a>
          </div>
          <div>
            <a href="/ListPage">
              <button className=" btn btn-xs btn-outline-dark btn-border border-radius-section text-nowrap">
                <span className=" me-2">
                  <i className="ri-history-fill ms-1"></i>
                </span>
                Andhra Spice
              </button>
            </a>
          </div>
          <div>
            <a href="/ListPage">
              <button className=" btn btn-xs btn-outline-dark btn-border border-radius-section text-nowrap">
                <span className=" me-2">
                  <i className="ri-history-fill ms-1"></i>
                </span>
                Domino's Pizza
              </button>
            </a>
          </div>
          <div>
            <a href="/ListPage">
              <button className=" btn btn-xs btn-outline-dark btn-border border-radius-section text-nowrap">
                <span className=" me-2">
                  <i className="ri-history-fill ms-1"></i>
                </span>
                Burger King
              </button>
            </a>
          </div>
        </div>
        <div className="px-2 mt-3 mb-3">
          <Categories />
        </div>
      </div>
    </>
  );
};

export default Search;
