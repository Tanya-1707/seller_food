"use client";
import React, { useEffect, useState } from "react";
import { foodService, Category } from "../../services/foodService";

const Categories = () => {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const data = await foodService.getCategories();
        setCategories(data);
      } catch (error) {
        console.error("Failed to fetch categories:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCategories();
  }, []);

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
        <div className=" d-flex justify-content-start align-items-center gap-5 overflow-sides mt-5">
          {categories.map((category) => (
            <a href={`/ListPage?categoryId=${category._id}`} key={category._id}>
              <div className=" lh-0 text-center">
                <div>
                  <img
                    src={category.image || "/assets/img/png/max-categories/max-cat-1.png"}
                    className="catergory-image-max p-1"
                    alt={category.name}
                  />
                </div>
                <div className=" mt-1">
                  <small className=" text-black fw-normal text-sm">{category.name}</small>
                </div>
              </div>
            </a>
          ))}
          {/* Fallback if no categories from API */}
          {categories.length === 0 && (
            <div className="text-center w-100">
              <p className="text-muted">No categories available</p>
            </div>
          )}
        </div>
      </div>

      <div className=" display-mini display-mob">
        <div className=" d-flex justify-content-start align-items-center gap-3 overflow-sides">
          {categories.map((category) => (
            <div className=" col-2" key={category._id}>
              <a href={`/ListPage?categoryId=${category._id}`}>
                <div className=" lh-0 text-center">
                  <div className="category-background">
                    <img
                      src={category.image || "/assets/img/categories/cat-1.png"}
                      className="catergory-image"
                      alt={category.name}
                    />
                  </div>
                  <div>
                    <small className=" text-black fw-normal text-xs">{category.name}</small>
                  </div>
                </div>
              </a>
            </div>
          ))}
          {categories.length === 0 && (
            <div className="text-center w-100">
              <p className="text-muted">No categories available</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default Categories;
