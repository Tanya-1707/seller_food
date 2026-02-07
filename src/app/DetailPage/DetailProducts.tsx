"use client";
import React, { useEffect, useState } from "react";
import { foodService, Product } from "../../services/foodService";

interface Props {
  product: Product | null;
}

const DetailProducts = ({ product }: Props) => {
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchRelated = async () => {
      if (!product || !product.category) {
        setLoading(false);
        return;
      }
      try {
        // Fetch products in the same category
        const data = await foodService.getProducts({ categoryId: product.category });
        setRelatedProducts(data.filter(p => p._id !== product._id));
      } catch (error) {
        console.error("Failed to fetch related products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchRelated();
  }, [product]);

  const ProductCard = ({ p }: { p: Product }) => (
    <div className=" w-100">
      <div className="shadow-none mb-lg-0">
        <div className="card-image">
          <div className=" p-1 position-absolute w-100">
            <div>
              <span className=" badge bg-light-subtle fw-boldest text-capitalize text-black-50 px-2 text-xxs">
                Menu Item
              </span>
            </div>
          </div>
          <a href={`/DetailPage?id=${p._id}`}>
            <div>
              <img
                className="detail-product"
                src={p.image || "/assets/img/product-img/prod-1.jpg"}
                alt={p.name}
              />
            </div>
          </a>
        </div>
        <div className=" mt-1 mb-2">
          <div className=" d-flex justify-content-between align-items-center px-1">
            <div>
              <b className=" text-black fw-bold text-sm">
                <img
                  src={p.isVeg ? "/assets/img/png/veg-logo.png" : "/assets/img/png/non-veg-logo.png"}
                  height={16}
                  alt={p.isVeg ? "Veg" : "Non-Veg"}
                  className=" me-1"
                />
                {p.rating && p.rating > 4 ? "Best Seller" : "Popular"}
              </b>
            </div>
            <div>
              <span className=" badge badge-sm text-white bg-gradient-success border fw-bolder">
                <i className="bi bi-star-fill text-white opacity-9"></i>{" "}
                {p.rating || "4.0"}
              </span>
            </div>
          </div>
          <div className=" ms-1">
            <b className=" text-black fw-bolder">
              {p.name}
            </b>
          </div>
          <div className=" d-flex justify-content-between align-items-end px-2 mt-2">
            <div>
              <b className=" text-black fw-bolder tetx-md">
                <sup>₹</sup>{p.price}
              </b>
            </div>
            <div>
              <div className=" text-end">
                <button
                  className="btn btn-yellow btn-sm w-100"
                  data-bs-toggle="modal"
                  data-bs-target="#addItemModal"
                >
                  Add
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  if (loading) return null;

  return (
    <>
      <div className=" display-max">
        <div className="row">
          {/* Show current product first if it's the main focus */}
          {product && (
            <div className="col-md-3 mb-4">
              <ProductCard p={product} />
            </div>
          )}
          {/* Show related products (Menu) */}
          {relatedProducts.map((p) => (
            <div className="col-md-3 mb-4" key={p._id}>
              <ProductCard p={p} />
            </div>
          ))}
        </div>
        {relatedProducts.length === 0 && !product && (
          <p className="text-muted text-center p-4">No products found for this category.</p>
        )}
      </div>

      <div className=" display-mini display-mob">
        <div className="row">
          {product && (
            <div className="col-12 mb-3">
              <ProductCard p={product} />
            </div>
          )}
          {relatedProducts.map((p) => (
            <div className="col-6 mb-3" key={p._id}>
              <ProductCard p={p} />
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default DetailProducts;
