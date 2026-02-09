import React from "react";
import { Review, RatingDistribution } from "../../services/reviewService";
import { Product } from "../../services/foodService";

import ReviewForm from "./ReviewForm";

interface Props {
  reviews: Review[];
  distribution: RatingDistribution[];
  product: Product | null;
  onReviewSuccess?: () => void;
}

const ReviewItem = ({ review }: { review: Review }) => (
  <div className=" w-80">
    <div className=" mb-4">
      <div className=" d-flex justify-content-start align-items-center gap-2">
        <div className="avatar avatar-lg rounded-circle bg-gray-200">
          <img src="/assets/img/bruce-mars.jpg" alt="" />
        </div>
        <div className=" lh-1">
          <b className=" text-black fw-normal fs-5">User</b>
          <div>
            <a href=".">
              <b className=" text-black fw-normal text-xxs">
                Verified Customer
              </b>
            </a>
          </div>
        </div>
      </div>
      <div className=" align-items-center">
        {[...Array(5)].map((_, starIndex) => (
          <i key={starIndex} className={`bi bi-star-fill ${starIndex < review.rating ? 'text-success' : 'text-gray-300'} text-xxs me-1`}></i>
        ))}
        <b className=" text-xs ms-1 text-black-50 fw-normal">
          - {new Date(review.createdAt).toLocaleDateString()}
        </b>
      </div>
      <div className=" mt-2">
        <p className=" text-sm text-black fw-normal">
          {review.description}
        </p>
      </div>
      {review.images && review.images.length > 0 && (
        <div className="d-flex gap-2 mt-2">
          {review.images.map((imgSrc, imgIdx) => (
            <img key={imgIdx} src={imgSrc} alt="Review" className="rounded-lg shadow-sm" height={60} width={60} style={{ objectFit: 'cover' }} />
          ))}
        </div>
      )}
    </div>
  </div>
);

const Reviews = ({ reviews, distribution, product, onReviewSuccess }: Props) => {
  const averageRating = product?.rating || 0;

  return (
    <>
      <div className=" display-max">
        <div className="mt-5 pt-3">
          <div className=" w-100">
            <div className=" d-flex align-items-center justify-content-center text-center">
              <div>
                <img
                  src="/assets/img/png/flower-black-1.png"
                  height="130"
                  alt=""
                />
              </div>
              <div className=" text-center mt-n5">
                <b className=" text-black fw-bolder text-9xl">{averageRating.toFixed(1)}</b>
              </div>
              <div>
                <img
                  src="/assets/img/png/flower-black-2.png"
                  height="130"
                  alt=""
                />
              </div>
            </div>
          </div>
          <div className=" text-center lh-sm">
            <b className=" text-black fw-normal">
              Based on {product?.reviewCount || reviews.length} ratings and reviews
            </b>
          </div>

          {/* Rating Distribution */}
          <div className="row mt-4 justify-content-center">
            <div className="col-md-6">
              {Array.isArray(distribution) && distribution.map((distItem) => (
                <div key={distItem.rating} className="d-flex align-items-center mb-1">
                  <span className="text-sm me-2" style={{ width: '20px' }}>{distItem.rating}</span>
                  <div className="progress w-100" style={{ height: '8px' }}>
                    <div className="progress-bar bg-success" role="progressbar" style={{ width: `${distItem.percentage}%` }}></div>
                  </div>
                  <span className="text-sm ms-2" style={{ width: '40px' }}>{distItem.percentage}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className=" mt-3 text-end">
            <button
              className=" time btn btn-md border fs-6 text-black"
              data-bs-toggle="modal"
              data-bs-target="#reviewFormModal"
            >
              Write a Review
            </button>
          </div>

          <div className=" mt-4 pt-4 row mb-3">
            {reviews.length > 0 ? (
              reviews.map((review) => (
                <div className="col-md-6" key={review._id}>
                  <ReviewItem review={review} />
                </div>
              ))
            ) : (
              <div className="text-center w-100 p-4">
                <p className="text-muted">No reviews yet. Be the first to review!</p>
              </div>
            )}
          </div>

          <div className=" mt-3">
            <button
              className=" btn btn-md btn-light fs-5 text-black"
              data-bs-toggle="modal"
              data-bs-target="#reviewsModal"
            >
              Show all reviews
            </button>
          </div>
        </div>
      </div>

      <div className=" display-mini display-mob">
        <div className=" w-100 ">
          <div className=" d-flex align-items-baseline justify-content-center text-center mt-3">
            <div>
              <img
                src="/assets/img/png/flower-black-1.png"
                height="70"
                alt=""
              />
            </div>
            <div className=" text-center lh-0">
              <b className=" text-black text-5xl fw-bolder">{averageRating.toFixed(1)}</b>
            </div>
            <div>
              <img
                src="/assets/img/png/flower-black-2.png"
                height="70"
                alt=""
              />
            </div>
          </div>
        </div>
        <div className=" text-center">
          <b className=" text-black fw-normal">Customer Reviews</b>
          <div className="lh-1">
            <b className=" text-black fw-normal text-xs">
              Based on {product?.reviewCount || reviews.length} reviews
            </b>
          </div>
        </div>
        <div className=" w-100 p-2 mt-3 ">
          {reviews.map((review) => (
            <div key={review._id} className="mb-4">
              <div className=" d-flex justify-content-start align-items-center gap-2">
                <div className="avatar avatar-lg rounded-circle bg-gray-200">
                  <img src="/assets/img/bruce-mars.jpg" alt="" />
                </div>
                <div className=" lh-1">
                  <b className=" text-black fw-normal fs-5">User</b>
                </div>
              </div>
              <div className=" align-items-center mt-1">
                {[...Array(5)].map((_, mobStarIdx) => (
                  <i key={mobStarIdx} className={`bi bi-star-fill ${mobStarIdx < review.rating ? 'text-success' : 'text-gray-300'} text-xxs me-1`}></i>
                ))}
                <b className=" text-xs ms-1 text-black-50 fw-normal">
                  - {new Date(review.createdAt).toLocaleDateString()}
                </b>
              </div>
              <div className=" mt-2">
                <p className=" text-sm text-black fw-normal">
                  {review.description}
                </p>
              </div>
            </div>
          ))}
          {reviews.length === 0 && (
            <div className="text-center p-3">
              <p className="text-muted">No reviews available</p>
            </div>
          )}
        </div>
      </div>
      <ReviewForm
        productId={product?._id || ""}
        sellerId={product?.seller?._id || "65bdb06f85e4a5001bd6a47b"}
        onSuccess={onReviewSuccess}
      />
    </>
  );
};

export default Reviews;
