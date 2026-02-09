"use client";
import React, { useEffect, useState } from "react";
import { couponService, Coupon } from "../../services/couponService";

const CouponCards = () => {
  const [coupons, setCoupons] = useState<Coupon[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCoupons = async () => {
      try {
        const data = await couponService.getCoupons();
        setCoupons(data);
      } catch (error) {
        console.error("Failed to fetch coupons:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCoupons();
  }, []);

  if (loading) {
    return (
      <div className="text-center py-4">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (coupons.length === 0) {
    return (
      <div className="card mt-2 border-0 shadow-none text-center p-4">
        <p className="text-black-50 mb-0">No coupons available at the moment.</p>
      </div>
    );
  }

  return (
    <>
      <div className=" display-max">
        {coupons.map((coupon) => (
          <div className=" card mt-2 inner-curve border-0 mb-3" key={coupon._id}>
            <div className=" d-flex justify-content-center align-items-center">
              <div className=" col-2 bg-gray-300 side-offer-radius text-center">
                <div className="left-text side-offer ms-3">
                  <b className=" fs-4 text-white fw-bolder">
                    {coupon.discountType === 'PERCENTAGE' ? `${coupon.discountValue}%` : `₹${coupon.discountValue}`} OFF
                  </b>
                </div>
              </div>
              <div className=" col-10 p-0 border ">
                <div className=" px-2 mb-2 mt-3">
                  <div className=" d-flex justify-content-between align-items-center">
                    <div>
                      <b className=" text-black fw-bolder text-uppercase fs-6">
                        {coupon.code}
                      </b>
                    </div>
                    <div className=" text-end">
                      <button className=" btn text-black fw-bolder text-sm">
                        Apply
                      </button>
                    </div>
                  </div>
                  <div>
                    <b className=" text-black opacity-7 fw-bolder text-sm">
                      {coupon.minOrderValue ? `Orders above ₹${coupon.minOrderValue}` : 'No minimum order'}
                    </b>
                  </div>
                  <div className=" mt-1">
                    <b className=" text-black opacity-5 fw-bold text-sm">
                      {coupon.description || `Get ${coupon.discountValue}% off`}
                    </b>
                  </div>
                </div>
                <hr className=" horizontal dark" />
                <div className=" px-3 mt-2 mb-2">
                  <div className=" lh-sm">
                    <b className=" text-black opacity-5 fw-normal text-xs">
                      Use code {coupon.code} & get {coupon.discountValue}{coupon.discountType === 'PERCENTAGE' ? '%' : ''} off.
                      {coupon.maxDiscountAmount ? ` Maximum discount: ₹${coupon.maxDiscountAmount}.` : ''}
                    </b>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className=" display-mini display-mob">
        {coupons.map((coupon) => (
          <div className=" card mt-2 inner-curve border-0 mb-3" key={coupon._id}>
            <div className=" d-flex justify-content-center align-items-center">
              <div className=" col-2 bg-gray-300 side-offer-radius text-center">
                <div className="left-text side-offer ms-3">
                  <b className=" fs-4 text-white fw-bolder">
                    {coupon.discountType === 'PERCENTAGE' ? `${coupon.discountValue}%` : `₹${coupon.discountValue}`} OFF
                  </b>
                </div>
              </div>
              <div className=" col-10 p-0">
                <div className=" px-2 mb-2 mt-2">
                  <div className=" d-flex justify-content-between align-items-center">
                    <div>
                      <b className=" text-black fw-bolder text-uppercase fs-6">
                        {coupon.code}
                      </b>
                    </div>
                    <div className=" text-end">
                      <button className=" btn text-black fw-bolder text-sm">
                        Apply
                      </button>
                    </div>
                  </div>
                  <div>
                    <b className=" text-black opacity-7 fw-bolder text-sm">
                      {coupon.minOrderValue ? `Orders above ₹${coupon.minOrderValue}` : 'No minimum order'}
                    </b>
                  </div>
                  <div className=" mt-1">
                    <b className=" text-black opacity-5 fw-bold text-sm">
                      {coupon.description || `Get ${coupon.discountValue}% off`}
                    </b>
                  </div>
                </div>
                <hr className=" horizontal dark" />
                <div className=" px-3 mt-2 mb-2">
                  <div className=" lh-sm">
                    <b className=" text-black opacity-5 fw-normal text-xs">
                      Use code {coupon.code} & get {coupon.discountValue}{coupon.discountType === 'PERCENTAGE' ? '%' : ''} off.
                    </b>
                  </div>
                  <div className=" mt-1">
                    <b className=" text-black fw-bolder text-xs text-uppercase">
                      +More
                    </b>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default CouponCards;
