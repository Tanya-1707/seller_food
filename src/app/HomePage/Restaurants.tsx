"use client";
import React, { useEffect, useState } from "react";
import OfferResta from "./OfferResta";
import { foodService, Product } from "../../services/foodService";

const Restaurants = () => {
  const [restaurants, setRestaurants] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRestaurants = async () => {
      try {
        // const data = await foodService.getProducts();
        // setRestaurants(data);
        setRestaurants([]); // Temporary: API not available yet
      } catch (error) {
        console.error("Failed to fetch restaurants:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRestaurants();
  }, []);

  const RestaurantCard = ({ product }: { product: Product }) => (
    <div className="col-3">
      <div className="shadow-none mb-lg-0">
        <div className="card-image">
          <div className=" p-1 position-absolute text-end w-100">
            <div>
              <i className="fi fi-bs-heart text-white fs-5 me-1"></i>
            </div>
          </div>
          <a href={`/DetailPage?id=${product._id}`}>
            <div>
              <img
                className="resta-cards-mini"
                src={product.image || "/assets/img/restaurants/rest-1.jpg"}
                alt={product.name}
              />
            </div>
          </a>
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
                      {product.rating || "4.0"} (23K+)
                    </b>
                    <b className=" text-black-50 fw-bolder me-1 ms-1">
                      &#x2022;
                    </b>
                    <b className=" text-black fw-bolder text-sm">
                      {product.preparationTime || "30-40 mins"}
                    </b>
                  </span>
                </div>
              </div>
            </div>
            <div className=" lh-sm">
              <div>
                <b className=" text-black-50 text-sm fw-light">
                  {product.description || "Fast Food, Indian"}
                </b>
              </div>
              <div>
                <b className=" text-black-50 text-sm fw-light">
                  ₹{product.price} for one
                </b>
              </div>
            </div>
          </a>
        </div>
      </div>
    </div>
  );

  const MobileRestaurantCard = ({ product }: { product: Product }) => (
    <div className=" d-flex justify-content-start align-items-center gap-2 mb-3 px-1">
      <div>
        <div className="shadow-none mb-lg-0">
          <div className="card-image">
            <div className=" p-1 position-absolute text-end w-100">
              <div>
                <i className="fi fi-bs-heart text-white fs-5 me-1"></i>
              </div>
            </div>
            <a href={`/DetailPage?id=${product._id}`}>
              <div>
                <img
                  className="resta-cards-mini"
                  src={product.image || "/assets/img/restaurants/rest-6.jpg"}
                  alt={product.name}
                />
              </div>
            </a>
          </div>
        </div>
      </div>
      <div>
        <div className="text-end">
          <a href="#">
            <i className="fi fi-rr-menu-dots-vertical text-black-50"></i>
          </a>
        </div>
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
                    {product.rating || "4.0"} (23K+)
                  </b>
                  <b className=" text-black-50 fw-bolder me-1 ms-1">
                    &#x2022;
                  </b>
                  <b className=" text-black fw-bolder text-sm">
                    {product.preparationTime || "30-40 mins"}
                  </b>
                </span>
              </div>
            </div>
          </div>
          <div className=" lh-sm">
            <div>
              <b className=" text-black-50 text-sm fw-light">
                {product.description || "Fast Food, Indian"}
              </b>
            </div>
          </div>
        </a>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className=" display-max">
        <div className="row mt-4">
          {restaurants.map((rest) => (
            <RestaurantCard key={rest._id} product={rest} />
          ))}
          {restaurants.length === 0 && (
            <div className="text-center w-100">
              <p className="text-muted">No restaurants available</p>
            </div>
          )}
        </div>
        <OfferResta />
      </div>

      <div className=" display-mini display-mob">
        {restaurants.map((rest) => (
          <MobileRestaurantCard key={rest._id} product={rest} />
        ))}
        {restaurants.length === 0 && (
          <div className="text-center w-100">
            <p className="text-muted">No restaurants available</p>
          </div>
        )}
      </div>
    </>
  );
};

export default Restaurants;
