import React from "react";
import { Product } from "../../services/foodService";

interface Props {
  product: Product | null;
}

const DetailPageHeader = ({ product }: Props) => {
  return (
    <>
      <div className=" display-max">
        <div className=" d-flex justify-content-start align-items-center gap-2">
          <div className=" w-100">
            <img
              src={product?.image || "/assets/img/restaurant-img/detail-main.jpg"}
              className="detail-image-max"
              alt={product?.name || "Product Image"}
            />
          </div>
          <div className=" w-50">
            <img
              src="/assets/img/restaurant-img/detail-mini-1.jpg"
              className="detail-image-mini mb-2"
              alt=""
            />
            <img
              src="/assets/img/restaurant-img/detail-mini-2.jpg"
              className="detail-image-mini mb-2"
              alt=""
            />
          </div>
          <div className=" w-50">
            <img
              src="/assets/img/restaurant-img/detail-mini-3.jpg"
              className="detail-image-mini detail-header-img-mini-sides-1 mb-2"
              alt=""
            />
            <img
              src="/assets/img/restaurant-img/detail-mini-4.jpg"
              className="detail-image-mini detail-header-img-mini-sides-2 mb-2"
              alt=""
            />
          </div>
        </div>
      </div>
      <div className=" display-mini display-mob">
        <div className="mb-2 page-background">
          <div className="card-image-2 detail-card-header shadow-lg min-height-500">
            <div className="position-absolute w-100 px-2 end-1 p-2">
              <div className=" d-flex justify-content-between align-items-center">
                <div>
                  <a href="/HomePage">
                    <div className="icon icon-shape bg-light-gray border-radius-section text-center">
                      <i className="ri-arrow-left-line text-white fs-4 me-1 opacity-7"></i>
                    </div>
                  </a>
                </div>
                <div className=" d-flex justify-content-center align-items-center gap-3">
                  <div>
                    <a href="#">
                      <div className="icon icon-shape bg-light-gray border-radius-section text-center">
                        <i className="ri-heart-3-line text-white fs-5 opacity-7"></i>
                      </div>
                    </a>
                  </div>
                  <div>
                    <a href="#">
                      <div className="icon icon-shape bg-light-gray border-radius-section text-center">
                        <i className="ri-share-2-fill text-white fs-5 opacity-7"></i>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>
            <img
              className=" w-100 object-fit-cover min-height-500"
              src={product?.image || "/assets/img/restaurants/rest-8.jpg"}
              alt={product?.name || "Product Image"}
            />
            <div className="offer-text-detail container-fluid">
              <div className="card border-radius-2xl p-0">
                <div className="d-flex justify-content-between align-items-center gap-2 px-3 mt-2 p-0">
                  <div className=" lh-sm">
                    <b className="text-black text-2xl">{product?.name || "Product Name"}</b>
                    <div>
                      <b className=" text-black-50 text-sm fw-light">
                        {product?.description?.split(',').map((headerTag, headerIdx) => (
                          <React.Fragment key={headerIdx}>
                            {headerTag.trim()} {headerIdx < (product?.description?.split(',').length || 0) - 1 && <b className=" text-black-50">&#x2022;</b>}
                          </React.Fragment>
                        )) || "Fast Food"}
                      </b>
                    </div>
                  </div>
                  <div>
                    <div className="text-end justify-content-end">
                      <div className="blur-shadow-avatar">
                        <img
                          className="avatar avatar-lg rounded-circle w-100 p-1  border"
                          src={product?.seller?.logo || "/assets/img/png/logo-rest.png"}
                          alt="Seller Logo"
                        />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="px-3 mb-2">
                  <div className=" lh-1 mt-1">
                    <b className=" fw-normal text-xs text-black">
                      {product?.seller?.address || "Restaurant Address"}
                    </b>
                  </div>
                  <div className="mt-3 mb-2">
                    <div className="d-flex justify-content-start gap-2 align-items-center">
                      <div>
                        <span className=" badge badge-lite badge-md bg-gray-100 text-normal ms-0">
                          <b className=" text-success text-capitalize me-1">
                            {" "}
                            Open till :{" "}
                          </b>
                          <span className="fw-bold">
                            <b className="text-black fw-normal">{product?.seller?.openingTime || "12:30"}</b>{" "}
                            <b className="fw-normal text-black">AM</b>{" "}
                            <span>
                              <i className="bi bi-chevron-down text-black text-xs"></i>
                            </span>
                          </span>
                        </span>
                      </div>
                      <div>
                        {product?.seller?.phone && (
                          <a href={`tel:${product.seller.phone}`}>
                            <li className="avatar avatar-sm border-radius-lg bg-gray-100">
                              <span className=" badge badge-lite badge-sm text-normal ms-0">
                                <b className=" text-success text-capitalize">
                                  {" "}
                                  <i className="fi fi-sr-phone-call text-black fs-6"></i>
                                </b>
                              </span>
                            </li>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="mb-2 px-2">
                  <div className=" d-flex justify-content-start align-items-center gap-1">
                    <div className=" w-100">
                      <div className=" p-2 border-radius-section bg-gray-100">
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
                                  {product?.preparationTime || "25 min"}
                                </b>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className=" w-100">
                      <div className=" p-2 border-radius-section bg-gray-100">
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
                                  {product?.rating || "4.4"} ({product?.reviewCount || "+23k"})
                                </b>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default DetailPageHeader;
