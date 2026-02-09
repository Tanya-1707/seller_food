"use client";
import React, { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import BottomNavbar from "../../components/bottom-navbar/BottomNavbar";
import Navbar from "../../components/navbar/Navbar";
import FilterList from "../HomePage/FilterList";
import { searchService, SearchResult } from "../../services/searchService";

const ListPageContent = () => {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const [results, setResults] = useState<SearchResult | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchResults = async () => {
      if (!query) return;
      setLoading(true);
      try {
        const data = await searchService.executeSearch(query);
        setResults(data);
      } catch (error) {
        console.error("Search failed:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchResults();
  }, [query]);

  return (
    <>
      <div className=" display-max">
        <Navbar />
        <div className=" pt-7 mt-3 container">
          <div className=" lh-sm">
            <div className=" mt-3 d-flex justify-content-start align-items-center gap-1">
              <div>
                <img
                  src="/assets/img/png/max-categories/max-cat-1.png"
                  className="p-1"
                  height={80}
                  alt=""
                />
              </div>
              <div>
                <h3 className=" text-black fw-normal">
                  {query ? `Results for "${query}"` : "Explore Restaurants"}
                </h3>
              </div>
            </div>
            <div className=" mt-1 ms-3">
              <b className=" text-black fs-5 fw-normal">
                {results?.total || 0} restaurants found near you.
              </b>
            </div>
          </div>
          <div className=" mt-4">
            <div>
              <FilterList />
              <div className=" mt-2 mb-2">
                <b className=" text-black text-2xl ms-2 roboto letter-spacing-2">
                  Restaurants to Explore
                </b>
              </div>

              {loading ? (
                <div className="text-center py-5">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                </div>
              ) : results?.items.length ? (
                <div className="row mt-4">
                  {results.items.map((item: any) => (
                    <div key={item.id} className="col-lg-3 col-md-4 col-sm-6 mb-4">
                      <a href={`/DetailPage?id=${item.id}`} className="text-decoration-none">
                        <div className="card border-0 shadow-sm hover-zoom">
                          <img
                            src={item.image || "/assets/img/restaurants/rest-1.jpg"}
                            className="card-img-top border-radius-lg"
                            alt={item.name}
                            style={{ height: '180px', objectFit: 'cover' }}
                          />
                          <div className="card-body px-1">
                            <h6 className="text-black fw-bold mb-1 truncate">{item.name}</h6>
                            <div className="d-flex align-items-center gap-1 mb-1">
                              <i className="fi fi-sr-circle-star text-success"></i>
                              <span className="text-black fw-bold text-xs">{item.rating || "4.0"}</span>
                              <span className="text-black-50 text-xs">• {item.deliveryTime || "30-40 mins"}</span>
                            </div>
                            <p className="text-black-50 text-xs mb-0 truncate">
                              {item.categoryHierarchy?.category || "Multi-cuisine"}
                            </p>
                          </div>
                        </div>
                      </a>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-5">
                  <h5 className="text-black-50">No restaurants found for "{query}"</h5>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className=" display-mini display-mob">
        {/* Mobile Header / Search Bar */}
        <div className=" position-fixed border-bottom w-100 px-2 p-3 z-index-2 bg-white">
          <div className=" d-flex justify-content-center align-items-center gap-2">
            <div>
              <a href="/HomePage">
                <div className="icon icon-shape bg-light border-radius-section text-center">
                  <i className="ri-arrow-left-line text-black fs-4 me-1 opacity-7"></i>
                </div>
              </a>
            </div>
            <div className=" text-center w-100 lh-sm">
              <div>
                <b className=" text-black-50 fw-normal text-sm">
                  Search results for "{query}"
                </b>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 px-2 pb-4">
          <FilterList />

          {loading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : results?.items.length ? (
            <div className="mt-3">
              {results.items.map((item: any) => (
                <div key={item.id} className="d-flex justify-content-start align-items-center gap-3 mb-4 px-2">
                  <div className="card-image flex-shrink-0">
                    <a href={`/DetailPage?id=${item.id}`}>
                      <img
                        className="resta-cards-mini border-radius-lg"
                        src={item.image || "/assets/img/restaurants/rest-3.jpg"}
                        alt={item.name}
                        style={{ width: '100px', height: '100px', objectFit: 'cover' }}
                      />
                    </a>
                  </div>
                  <div className="flex-grow-1 overflow-hidden">
                    <a href={`/DetailPage?id=${item.id}`} className="text-decoration-none">
                      <div className="resta-name-truncate">
                        <b className=" text-black fw-bold">{item.name}</b>
                      </div>
                      <div className="d-flex align-items-center mt-1">
                        <i className="fi fi-sr-circle-star text-success me-1"></i>
                        <span className="text-black fw-bold text-sm">{item.rating || "4.2"}</span>
                        <span className="text-black-50 mx-1">•</span>
                        <span className="text-black fw-bold text-sm">{item.deliveryTime || "25-35 mins"}</span>
                      </div>
                      <div className="lh-sm mt-1">
                        <div className="text-black-50 text-sm fw-light truncate">
                          {item.categoryHierarchy?.category || "Restaurant"}
                        </div>
                      </div>
                    </a>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-5">
              <h6 className="text-black-50">No results found</h6>
            </div>
          )}
        </div>
        <BottomNavbar />
      </div>
    </>
  );
};

const ListPage = () => {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <ListPageContent />
    </Suspense>
  );
};

export default ListPage;
