"use client";
import React, { useEffect, useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import BottomNavbar from "../../components/bottom-navbar/BottomNavbar";
import Navbar from "../../components/navbar/Navbar";
import Search from "../../components/navbar/Search";
import FilterList from "../HomePage/FilterList";
import DetailAddItem from "./DetailAddItem";
import DetailMap from "./DetailMap";
import DetailPageHeader from "./DetailPageHeader";
import DetailProducts from "./DetailProducts";
import OfferCards from "./OfferCards";
import OutletTimings from "./OutletTimings";
import RestaurantDetails from "./RestaurantDetails";
import ReviewModal from "./ReviewModal";
import Reviews from "./Reviews";
import { foodService, Product } from "../../services/foodService";
import { reviewService, Review, RatingDistribution } from "../../services/reviewService";

const DetailPageContent = () => {
  const searchParams = useSearchParams();
  const productId = searchParams.get("id");

  const [product, setProduct] = useState<Product | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [ratingDistribution, setRatingDistribution] = useState<RatingDistribution[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!productId) {
      setLoading(false);
      return;
    }

    const fetchData = async () => {
      try {
        const [productData, reviewsData, distributionData] = await Promise.all([
          foodService.getProductById(productId),
          reviewService.getReviewsByProductId(productId),
          reviewService.getProductRatingDistribution(productId)
        ]);

        setProduct(productData);
        setReviews(reviewsData.reviews);
        setRatingDistribution(distributionData);
      } catch (error) {
        console.error("Failed to fetch detail page data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [productId]);

  if (loading) {
    return (
      <div className="text-center mt-5 p-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (!productId || (!product && !loading)) {
    return (
      <div className="text-center mt-5 p-5">
        <h3>Product not found</h3>
        <a href="/HomePage" className="btn btn-primary mt-3">Back to Home</a>
      </div>
    );
  }

  return (
    <>
      <div className=" display-max">
        <Navbar />
        <div className=" pt-8 container">
          <DetailPageHeader product={product} />
          <div className=" row d-flex justify-content-between align-items-end">
            <div className=" col-lg-8">
              <RestaurantDetails product={product} />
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
                  src="/assets/img/png/qr-2.png"
                  alt=""
                  className=" w-100 object-fit-contain"
                  height={200}
                />
                <div className=" mb-3 mt-2 text-center">
                  <b className=" text-black fw-light-bold text-xl">
                    {product?.name || "Restaurant Name"}
                  </b>
                  <div>
                    <b className=" text-black fw-bold text-xl">
                      Merchant Id:{" "}
                      <b className=" text-black fw-normal">
                        {product?.seller?.merchantId || "SNM1423GHG"}
                      </b>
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
                placeholder="Search for dishes"
              />
            </div>
          </div>
          <div className=" mt-4 mb-4 ms-1 w-65">
            <FilterList />
          </div>
          <div className=" mt-4 mb-3">
            {/* If product has items/menu, pass them here. 
                 For now, if product itself is the item, we might just show similar products */}
            <DetailProducts product={product} />
          </div>
          <div className=" mt-2 mb-3 px-2">
            <Reviews reviews={reviews} distribution={ratingDistribution} product={product} />
          </div>
          <div className=" mt-4 mb-3 px-2">
            <OutletTimings />
          </div>
          <div className=" mt-4 mb-5 px-2">
            <DetailMap />
          </div>
        </div>
      </div>

      <div className=" display-mini display-mob">
        <DetailPageHeader product={product} />
        <div className=" pt-2 container-fluid">
          <OfferCards />
          <DetailProducts product={product} />
          <Reviews reviews={reviews} distribution={ratingDistribution} product={product} />
          <OutletTimings />
          <DetailMap />
        </div>
        <BottomNavbar />
      </div>
    </>
  );
};

const DetailPage = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <DetailPageContent />
    </Suspense>
  );
};

export default DetailPage;
