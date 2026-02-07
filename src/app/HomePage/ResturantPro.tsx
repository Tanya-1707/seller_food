"use client";
import React, { useEffect, useState } from "react";
import { foodService, Product } from "../../services/foodService";

const ResturantPro = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await foodService.getProducts();
        setProducts(data);
      } catch (error) {
        console.error("Failed to fetch special products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  if (loading) {
    return null; // Keep it silent during loading to avoid layout jump
  }

  return (
    <>
      <div className=" display-max">
        <div className=" d-flex justify-content-start align-items-center gap-3 overflow-sides mt-4">
          {products.slice(0, 8).map((product) => (
            <div className="col-3" key={product._id}>
              <div className="shadow-none mb-lg-0">
                <div className="card-image">
                  <div className=" p-1 position-absolute w-100">
                    <div>
                      <span className=" badge bg-light-subtle fw-boldest text-capitalize text-black-50 px-2 text-xxs">
                        Today's Special
                      </span>
                    </div>
                  </div>
                  <a href={`/DetailPage?id=${product._id}`}>
                    <div>
                      <img
                        className="product-cards-max"
                        src={product.image || "/assets/img/product-img/prod-1.jpg"}
                        alt={product.name}
                      />
                    </div>
                  </a>
                </div>
              </div>
              <div className=" mt-2 px-2">
                <a href={`/DetailPage?id=${product._id}`}>
                  <div className="resta-name-truncate">
                    <b className=" text-black fw-bolder">
                      {product.name}
                    </b>
                  </div>
                  <div className=" mt-0">
                    <div className=" d-flex align-items-center">
                      <div>
                        <i className="fi fi-sr-circle-star text-success fs-5"></i>
                      </div>
                      <div className=" mt-n1">
                        <span className=" ms-1">
                          <b className=" text-black fw-bolder text-sm">
                            {product.rating || "4.3"} (23K+)
                          </b>
                          <b className=" text-black-50 fw-bolder me-1 ms-1">
                            &#x2022;
                          </b>
                          <b className=" text-black fw-bolder text-sm">
                            {product.preparationTime || "45 - 55 mins"}
                          </b>
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className=" lh-sm">
                    <div>
                      <b className=" text-black-50 text-sm fw-light">
                        {product.description || "Biryani,Chinese, Hyderabadi"}
                      </b>
                    </div>
                  </div>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className=" display-mini display-mob">
        <div className=" d-flex justify-content-start align-items-center gap-1 overflow-sides">
          {products.slice(0, 8).map((product) => (
            <div className="col-6" key={product._id}>
              <div className="shadow-none mb-lg-0">
                <div className="card-image">
                  <div className=" p-1 position-absolute w-100">
                    <div>
                      <span className=" badge bg-light-subtle fw-boldest text-capitalize text-black-50 px-2 text-xxs">
                        Today's Special
                      </span>
                    </div>
                  </div>
                  <a href={`/DetailPage?id=${product._id}`}>
                    <div>
                      <img
                        className="product-cards-mini"
                        src={product.image || "/assets/img/product-img/prod-1.jpg"}
                        alt={product.name}
                      />
                    </div>
                    <div className="offer-text">
                      <div className="offer-price-mini">{product.name}</div>
                      <div className=" text-white-50 text-sm">
                        By {product.seller?.name || "Restaurant"}
                      </div>
                      <hr className=" horizontal white" />
                      <div className=" d-flex justify-content-start align-items-center gap-3">
                        <div>
                          <div className=" text-white text-sm">
                            <i className="fi fi-sr-alarm-clock text-xxs me-1"></i>
                            {product.preparationTime || "20 Min"}
                          </div>
                        </div>
                        <div>
                          <div className=" text-white text-sm">
                            <i className="fi fi-sr-map-marker text-xxs me-1"></i>
                            2.5KM
                          </div>
                        </div>
                      </div>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default ResturantPro;
