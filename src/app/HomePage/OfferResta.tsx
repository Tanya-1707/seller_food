"use client";
import React, { useEffect, useState } from "react";
import { foodService, Product } from "../../services/foodService";

const OfferResta = () => {
  const [offerProducts, setOfferProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOffers = async () => {
      try {
        const data = await foodService.getProductsWithDeals();
        setOfferProducts(data);
      } catch (error) {
        console.error("Failed to fetch top offers:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchOffers();
  }, []);

  if (loading) return null;
  if (offerProducts.length === 0) return null;

  return (
    <>
      <div className=" display-max">
        <div className=" mt-4">
          <h4 className=" text-black fw-bolder">Top Offers For You</h4>
          <div className=" row mt-3">
            {offerProducts.map((product) => (
              <div className="col-lg-3 col-md-4 col-6 mb-4" key={product._id}>
                <div className="card-image position-relative">
                  <a href={`/DetailPage?id=${product._id}`}>
                    <img
                      className="offer-cards-mini w-100 border-radius-lg"
                      src={product.image || "/assets/img/restaurants/rest-2.jpg"}
                      alt={product.name}
                      style={{ height: '200px', objectFit: 'cover' }}
                    />
                    <div className="offer-text p-2" style={{ position: 'absolute', bottom: 0, left: 0, right: 0, background: 'linear-gradient(transparent, rgba(0,0,0,0.8))' }}>
                      <div className="offer-price-mini text-xs text-uppercase text-white">
                        Limited Deal
                      </div>
                      <div className=" text-white text-lg fw-bolder">
                        UP TO ₹120 OFF
                      </div>
                    </div>
                  </a>
                </div>
                <div className=" mt-2">
                  <a href={`/DetailPage?id=${product._id}`} className="text-decoration-none">
                    <div className="resta-name-truncate">
                      <b className=" text-black fw-bolder text-sm">
                        {product.name}
                      </b>
                    </div>
                    <div className=" d-flex align-items-center mt-1">
                      <i className="fi fi-sr-circle-star text-success text-sm me-1"></i>
                      <b className=" text-black fw-bolder text-xs">{product.rating || "4.3"}</b>
                      <span className=" text-black-50 mx-1">•</span>
                      <b className=" text-black fw-bolder text-xs">{product.preparationTime || "30-40 mins"}</b>
                    </div>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className=" display-mini display-mob">
        <div className=" bg-gray-200 p-2">
          <div className=" mt-2">
            <h6 className=" text-black fw-bolder">Top Offers</h6>
          </div>
          <div className=" mt-2 mb-2">
            <div className=" d-flex justify-content-start align-items-center gap-2 overflow-sides">
              {offerProducts.map((product) => (
                <div className="col-5" key={product._id}>
                  <div className="shadow-none mb-lg-0">
                    <div className="card-image position-relative">
                      <a href={`/DetailPage?id=${product._id}`}>
                        <img
                          className="offer-cards-mini border-radius-lg"
                          src={product.image || "/assets/img/restaurants/rest-2.jpg"}
                          alt={product.name}
                        />
                        <div className="offer-text">
                          <div className="offer-price-mini text-xs text-uppercase">
                            Flat Deal
                          </div>
                          <div className=" text-white text-xl fw-bolder">
                            50% OFF
                          </div>
                        </div>
                      </a>
                    </div>
                  </div>
                  <a href={`/DetailPage?id=${product._id}`}>
                    <div className=" lh-0 mt-1">
                      <div className="resta-offer-truncate px-1">
                        <b className=" text-black fw-bolder text-xs">
                          {product.name}
                        </b>
                      </div>
                      <div className=" d-flex align-items-center px-1 mt-1">
                        <i className="fi fi-sr-circle-star text-success text-xs me-1"></i>
                        <b className=" text-black fw-bolder text-xs">{product.rating || "4.3"}</b>
                        <span className=" text-black-50 mx-1">•</span>
                        <b className=" text-black fw-bolder text-xs">{product.preparationTime || "30-40"}</b>
                      </div>
                    </div>
                  </a>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default OfferResta;
