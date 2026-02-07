import React from "react";
import ReviewCard from "./ReviewCard";

const RestaurantDetails = () => {
  return (
    <>
      <div className=" display-max">
        <div className=" d-flex justify-content-start align-items-start px-2">
          <div className=" lh-sm">
            <b className=" text-black fw-light-bold text-3xl">
              Kosha The House Of Cuisines
            </b>
            <div className="mb-1 me-1 align-items-center d-flex gap-2">
              <div>
                <span className=" text-black fw-bold text-md letter-spacing-1">
                  South Indian
                </span>
              </div>
              <div>
                <b className=" text-lg text-black">&#183;</b>
              </div>
              <div>
                <span className=" text-black fw-bold text-md letter-spacing-1">
                  Chinese
                </span>
              </div>
              <div>
                <b className=" text-lg text-black">&#183;</b>
              </div>
              <div>
                <span className=" text-black fw-bold text-md letter-spacing-1">
                  Biryani
                </span>
              </div>
              <div>
                <b className=" text-lg text-black">&#183;</b>
              </div>
              <div>
                <span className=" text-black fw-bold text-md letter-spacing-1">
                  North Indian
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className=" ps-2 mb-2 mt-2">
          <div className=" d-flex align-items-start">
            <i className="fi fi-sr-marker fs-5 text-primary me-2"></i>
            <b className=" text-black fw-normal text-sm">
              23-8-153/4, New Balaji Colony, Chennayyagunta, Revenue Ward 23,
              Air Bypass Road, <br /> Tata Nagar, Tirupati, 517501.
            </b>
          </div>
          <b className=" text-black fw-normal fs-6"></b>
        </div>
        <a href="/">
          <div className=" ps-2 d-flex align-items-start">
            <i className="fi fi-sr-phone-call fs-5 text-primary me-2"></i>
            <b className=" text-black fw-light-bold fs-5">+91 8919123456</b>
          </div>
        </a>
        <div className=" row d-flex justify-content-start align-items-start mt-2">
          <div className=" col-lg-12">
            <div className=" d-flex justify-content-start align-items-center gap-2">
              <div
                className="time p-2 px-3 cursor-pointer border border-radius-lg"
                data-bs-toggle="modal"
                data-bs-target="#exampleOutletTimimgs"
              >
                <div className=" mb-0">
                  <b className=" text-black fw-normal text-xxs">
                    Opens till :{" "}
                    <b className=" text-black fw-bold fs-6 text-decoration-underline">
                      11:00{" "}
                      <span className=" text-black fw-normal text-sm">
                        PM{" "}
                        <i className="bi bi-chevron-down text-black ms-1"></i>
                      </span>
                    </b>
                  </b>
                </div>
              </div>
              <div>
                {" "}
                <a href="#">
                  <div className="icon icon-shape-max bg-gray-100 border-radius-lg text-center">
                    <i className="fi fi-sr-phone-24h text-black opacity-7 fs-5"></i>
                  </div>
                </a>
              </div>
              <div>
                {" "}
                <a href="#">
                  <div className="icon icon-shape-max bg-gray-100 border-radius-lg text-center">
                    <i className="fi fi-sr-marker text-black opacity-7 fs-5"></i>
                  </div>
                </a>
              </div>
              <div className=" d-flex justify-content-start align-items-center gap-1">
                <div>
                  <div className=" p-1 border-radius-section bg-gray-100 vw-30 px-1">
                    <div className=" d-flex justify-content-start align-items-center ">
                      <div>
                        <div className="icon icon-shape-min bg-white border-radius-section text-center">
                          <i className="ri-e-bike-2-line text-black fs-4 opacity-5"></i>
                        </div>
                      </div>
                      <div>
                        <div className=" mx-auto text-start px-2 lh-sm text-nowrap">
                          <div>
                            <b className=" text-black-50 fw-normal text-sm">
                              {" "}
                              Delivery Time
                            </b>
                          </div>
                          <div>
                            <b className=" text-black fw-bold text-sm">
                              25 min
                            </b>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <div className=" p-1 px-1 border-radius-section bg-gray-100 vw-30">
                    <div className=" d-flex justify-content-start align-items-center ">
                      <div>
                        <div className="icon icon-shape-min bg-white border-radius-section text-center">
                          <i className="bi bi-star-fill text-success fs-4 opacity-9"></i>
                        </div>
                      </div>
                      <div>
                        <div className=" mx-auto text-start px-2 lh-sm text-nowrap">
                          <div>
                            <b className=" text-black-50 fw-normal text-sm">
                              {" "}
                              Ratings
                            </b>
                          </div>
                          <div>
                            <b className=" text-black fw-bold text-sm">
                              4.4 (+23k)
                            </b>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <ReviewCard />
          </div>
        </div>
      </div>
    </>
  );
};

export default RestaurantDetails;
