import BottomNavbar from "../../components/bottom-navbar/BottomNavbar";

const CategoryList = () => {
  return (
    <>
      <div className=" display-max"></div>
      <div className=" display-mini display-mob pb-5">
        <div className=" w-100 px-2 p-3 z-index-2 bg-white">
          <div className=" d-flex justify-content-center align-items-center gap-2">
            <div>
              <a href="/DetailPage">
                <div className="icon icon-shape bg-light border-radius-section text-center">
                  <i className="ri-arrow-left-line text-black fs-4 me-1 opacity-7"></i>
                </div>
              </a>
            </div>
            <div className=" text-center w-100 lh-sm">
              <div>
                <b className=" text-black-50 fw-normal text-sm">
                  Search for dishes and restaurants{" "}
                </b>
              </div>
            </div>
            <div className=" d-flex justify-content-center align-items-center gap-3">
              <div>
                <div className="icon icon-shape bg-light border-radius-section text-center">
                  <i className="ri-share-2-fill text-black fs-5 opacity-7"></i>
                </div>
              </div>
            </div>
          </div>
          <div className=" mt-3 px-2">
            <div className="d-flex justify-content-center align-items-center gap-1">
              <div className=" w-100">
                <div className=" input-group input-group-lg border-radius-lg border input-group-lg">
                  <span className=" p-2 mt-0 ms-2">
                    <i className="bi bi-search text-dark fs-6 opacity-6"></i>
                  </span>
                  <input
                    type="text"
                    className=" form-control fs-6 border-radius-xl"
                    placeholder="Search for dishes, restaurants"
                  />
                  <span className=" input-group-text px-3">
                    <span className=" opacity-2 fs-6 me-1">|</span>
                    <a href="/">
                      <i className="bi bi-mic-fill ms-2 text-warning fs-5 opacity-8"></i>{" "}
                    </a>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className=" d-flex justify-content-between align-items-center px-2 mb-2">
          <div>
            <b className=" text-black-50 fw-bold letter-spacing-2 text-sm ms-2">
              Your Recent Searches
            </b>
          </div>
          <div>
            <a href="">
              <b className=" text-danger">Clear</b>
            </a>
          </div>
        </div>
        <div className=" d-flex justify-content-start align-items-center gap-2 mt-2 overflow-sides px-2 mt-2">
          <div>
            <a href="/ListPage">
              <button className=" btn btn-xs btn-outline-dark btn-border border-radius-section text-nowrap">
                <span className=" me-2">
                  <i className="ri-history-fill ms-1"></i>
                </span>
                Chicken Biryani
              </button>
            </a>
          </div>
          <div>
            <a href="/ListPage">
              <button className=" btn btn-xs btn-outline-dark btn-border border-radius-section text-nowrap">
                <span className=" me-2">
                  <i className="ri-history-fill ms-1"></i>
                </span>
                Mutton Biryani
              </button>
            </a>
          </div>
          <div>
            <a href="/ListPage">
              <button className=" btn btn-xs btn-outline-dark btn-border border-radius-section text-nowrap">
                <span className=" me-2">
                  <i className="ri-history-fill ms-1"></i>
                </span>
                Sweets
              </button>
            </a>
          </div>
          <div>
            <a href="/ListPage">
              <button className=" btn btn-xs btn-outline-dark btn-border border-radius-section text-nowrap">
                <span className=" me-2">
                  <i className="ri-history-fill ms-1"></i>
                </span>
                Dominos Pizza
              </button>
            </a>
          </div>
        </div>
        <div className=" mt-3">
          <div className=" d-flex justify-content-between align-items-center px-3 mb-3">
            <div className=" text-center">
              <a href="/ListPage">
                <div>
                  <img
                    src="../../assets/img/categories/cat-1.png"
                    alt=""
                    height={100}
                  />
                </div>
                <b className=" text-black-50 fw-normal text-xs">Biryani</b>
              </a>
            </div>
            <div className=" text-center">
              <a href="/ListPage">
                <div>
                  <img
                    src="../../assets/img/categories/cat-2.png"
                    alt=""
                    height={100}
                  />
                </div>
                <b className=" text-black-50 fw-normal text-xs">Pizza</b>
              </a>
            </div>
            <div className=" text-center">
              <a href="/ListPage">
                <div>
                  <img
                    src="../../assets/img/categories/cat-3.png"
                    alt=""
                    height={100}
                  />
                </div>
                <b className=" text-black-50 fw-normal text-xs">Chicken</b>
              </a>
            </div>
          </div>
          <div className=" d-flex justify-content-between align-items-center px-3 mb-3">
            <div className=" text-center">
              <a href="/ListPage">
                <div>
                  <img
                    src="../../assets/img/categories/cat-4.png"
                    alt=""
                    height={100}
                  />
                </div>
                <b className=" text-black-50 fw-normal text-xs">South Indian</b>
              </a>
            </div>
            <div className=" text-center">
              <a href="/ListPage">
                <div>
                  <img
                    src="../../assets/img/categories/cat-5.png"
                    alt=""
                    height={100}
                  />
                </div>
                <b className=" text-black-50 fw-normal text-xs">Fried Rice</b>
              </a>
            </div>
            <div className=" text-center">
              <a href="/ListPage">
                <div>
                  <img
                    src="../../assets/img/categories/cat-6.png"
                    alt=""
                    height={100}
                  />
                </div>
                <b className=" text-black-50 fw-normal text-xs">Burger</b>
              </a>
            </div>
          </div>
          <div className=" d-flex justify-content-between align-items-center px-3 mb-3">
            <div className=" text-center">
              <a href="/ListPage">
                <div>
                  <img
                    src="../../assets/img/categories/cat-7.png"
                    alt=""
                    height={100}
                  />
                </div>
                <b className=" text-black-50 fw-normal text-xs">Dosa</b>
              </a>
            </div>
            <div className=" text-center">
              <a href="/ListPage">
                <div>
                  <img
                    src="../../assets/img/categories/cat-8.png"
                    alt=""
                    height={100}
                  />
                </div>
                <b className=" text-black-50 fw-normal text-xs">Thaali</b>
              </a>
            </div>
            <div className=" text-center">
              <a href="/ListPage">
                <div>
                  <img
                    src="../../assets/img/categories/cat-9.png"
                    alt=""
                    height={100}
                  />
                </div>
                <b className=" text-black-50 fw-normal text-xs">North Indian</b>
              </a>
            </div>
          </div>
          <div className=" d-flex justify-content-between align-items-center px-3 mb-3">
            <div className=" text-center">
              <a href="/ListPage">
                <div>
                  <img
                    src="../../assets/img/categories/cat-10.png"
                    alt=""
                    height={100}
                  />
                </div>
                <b className=" text-black-50 fw-normal text-xs">Healthy</b>
              </a>
            </div>
            <div className=" text-center">
              <a href="/ListPage">
                <div>
                  <img
                    src="../../assets/img/categories/cat-11.png"
                    alt=""
                    height={100}
                  />
                </div>
                <b className=" text-black-50 fw-normal text-xs">Idli</b>
              </a>
            </div>
            <div className=" text-center">
              <a href="/ListPage">
                <div>
                  <img
                    src="../../assets/img/categories/cat-12.png"
                    alt=""
                    height={100}
                  />
                </div>
                <b className=" text-black-50 fw-normal text-xs">Party Cakes</b>
              </a>
            </div>
          </div>
        </div>
        <BottomNavbar />
      </div>
    </>
  );
};

export default CategoryList;
