"use client";
import React, { useState, useEffect } from "react";
import Categories from "../../app/HomePage/Categories";
import { searchService, SearchSuggestion } from "../../services/searchService";

const Search = () => {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchSuggestions = async () => {
      if (query.trim().length < 2) {
        setSuggestions([]);
        return;
      }

      setLoading(true);
      try {
        const data = await searchService.getSuggestions(query);
        setSuggestions(data);
      } catch (error) {
        console.error("Failed to fetch suggestions:", error);
      } finally {
        setLoading(false);
      }
    };

    const debounceTimer = setTimeout(fetchSuggestions, 300);
    return () => clearTimeout(debounceTimer);
  }, [query]);

  return (
    <>
      <div className=" display-max"></div>
      <div className=" display-mini display-mob">
        <div className="d-flex justify-content-center align-items-center gap-1 px-2">
          <div className=" w-100">
            <div className=" input-group input-group-lg bg-white border-radius-lg border input-group-lg">
              <span className=" p-2 mt-0 ms-2">
                <i className="bi bi-search text-black fs-6"></i>
              </span>
              <input
                type="text"
                className=" form-control fs-6 border-radius-xl"
                placeholder="Search for dishes, restaurants"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              {loading && (
                <span className="input-group-text bg-transparent border-0 pe-3">
                  <div className="spinner-border spinner-border-sm text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                </span>
              )}
              <span className=" input-group-text px-3">
                <span className=" opacity-2 fs-6 me-4">|</span>
                <span className=" input-group-text me-3 mt-0">
                  <a href="/">
                    <i className="bi bi-mic-fill ms-2 text-black fs-5"></i>{" "}
                  </a>
                </span>
              </span>
            </div>
          </div>
        </div>

        {suggestions.length > 0 && (
          <div className="mt-2 px-2">
            <div className="list-group shadow-sm border-radius-lg">
              {suggestions.map((suggestion, index) => (
                <a
                  key={index}
                  href={`/ListPage?q=${encodeURIComponent(suggestion.text)}`}
                  className="list-group-item list-group-item-action border-0 d-flex align-items-center gap-3 py-3"
                >
                  <div>
                    <i className="bi bi-search text-black-50 text-sm"></i>
                  </div>
                  <div className="lh-1">
                    <div className="text-black fw-bold text-sm">
                      {suggestion.text}
                    </div>
                    {suggestion.metadata?.categoryHierarchy?.category && (
                      <div className="text-black-50 text-xs mt-1">
                        in {suggestion.metadata.categoryHierarchy.category}
                      </div>
                    )}
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}

        {query.length < 2 && (
          <>
            <div className=" mt-1 mb-3 px-3">
              <b className=" text-black fw-bold text-xs text-uppercase">
                Recently searched restaurants
              </b>
            </div>
            <div className=" d-flex justify-content-start align-items-center gap-2 mt-2 overflow-sides px-2">
              {["Di Table9", "Andhra Spice", "Domino's Pizza", "Burger King"].map((item, idx) => (
                <div key={idx}>
                  <a href={`/ListPage?q=${encodeURIComponent(item)}`}>
                    <button className=" btn btn-xs btn-outline-dark btn-border border-radius-section text-nowrap">
                      <span className=" me-2">
                        <i className="ri-history-fill ms-1"></i>
                      </span>
                      {item}
                    </button>
                  </a>
                </div>
              ))}
            </div>
          </>
        )}

        <div className="px-2 mt-3 mb-3">
          <Categories />
        </div>
      </div>
    </>
  );
};

export default Search;
