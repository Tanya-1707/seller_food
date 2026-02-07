import BottomNavbar from "../../components/bottom-navbar/BottomNavbar";
import Navbar from "../../components/navbar/Navbar";
import FilterList from "../homepage/FilterList";
import Restaurants from "../homepage/Restaurants";

const ListPage = () => {
  return (
    <>
      <div className=" display-max">
        <Navbar />
        <div className=" pt-7 mt-3 container">
          <div className=" lh-sm">
            <div className=" mt-3 d-flex justify-content-start align-items-center gap-1">
              <div>
                <img
                  src="../../assets/img/png/max-categories/max-cat-1.png"
                  className="p-1"
                  height={80}
                  alt=""
                />
              </div>
              <div>
                <h3 className=" text-black fw-normal">Biryani</h3>
              </div>
            </div>
            <div className=" mt-1 ms-3">
              <b className=" text-black fs-5 fw-normal">
                When cravings hit, nothing beats a hearty Biryani packed with
                flavor and warmth.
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
              <Restaurants />
              <Restaurants />
            </div>
          </div>
        </div>
      </div>
      <div className=" display-mini display-mob">
        <div className=" position-fixed border-bottom w-100 px-2 p-3 z-index-2 bg-white">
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
        <div className="pt-9 px-2 pb-4">
          <FilterList />
          <div className=" d-flex justify-content-start align-items-center gap-2 mb-3 px-2 mt-3">
            <div>
              <div className="shadow-none mb-lg-0">
                <div className="card-image">
                  <div className=" p-1 position-absolute text-end w-100">
                    <div>
                      <i className="fi fi-bs-heart text-white fs-5 me-1"></i>
                    </div>
                  </div>
                  <a href="/DetailPage">
                    <div>
                      <img
                        className="resta-cards-mini"
                        src="../../assets/img/restaurants/rest-6.jpg"
                        alt=""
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
              <a href="/DetailPage">
                <div className="resta-name-truncate">
                  <b className=" text-black fw-bolder">
                    Chillies Restaurant - KT.Road, Tirupati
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
                          4.3 (23K+)
                        </b>
                        <b className=" text-black-50 fw-bolder me-1 ms-1">
                          &#x2022;
                        </b>
                        <b className=" text-black fw-bolder text-sm">
                          45 - 55 mins
                        </b>
                      </span>
                    </div>
                  </div>
                </div>
                <div className=" lh-sm">
                  <div>
                    <b className=" text-black-50 text-sm fw-light">
                      Biryani,Chinese, Hyderabadi
                    </b>
                  </div>
                  <div>
                    <b className=" text-black-50 text-sm fw-light">
                      KT Road &#x2022; 4.7 km
                    </b>
                  </div>
                </div>
                <div className=" mt-2 d-flex px-3 offer-badges p-2 align-items-center gap-2 justify-content-between">
                  <div className="">
                    <b className=" text-warning fw-bolder text-uppercase text-sm">
                      Free Delivery
                    </b>
                  </div>
                  <div className=" text-center lh-1">
                    <div>
                      <b className=" text-warning fw-bolder fs-5">Aura</b>
                    </div>
                    <div>
                      <b className=" text-warning fw-normal text-uppercase letter-spacing-2 text-xs">
                        Benifits
                      </b>
                    </div>
                  </div>
                </div>
              </a>
            </div>
          </div>
          <div className=" d-flex justify-content-start align-items-center gap-2 mb-3 px-2">
            <div>
              <div className="shadow-none mb-lg-0">
                <div className="card-image">
                  <div className=" p-1 position-absolute text-end w-100">
                    <div>
                      <i className="fi fi-bs-heart text-white fs-5 me-1"></i>
                    </div>
                  </div>
                  <a href="/DetailPage">
                    <div>
                      <img
                        className="resta-cards-mini"
                        src="../../assets/img/restaurants/rest-3.jpg"
                        alt=""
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
              <a href="/DetailPage">
                <div className="resta-name-truncate">
                  <b className=" text-black fw-bolder">
                    Andhra Spice Restaurant - KT.Road, Tirupati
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
                          4.3 (23K+)
                        </b>
                        <b className=" text-black-50 fw-bolder me-1 ms-1">
                          &#x2022;
                        </b>
                        <b className=" text-black fw-bolder text-sm">
                          45 - 55 mins
                        </b>
                      </span>
                    </div>
                  </div>
                </div>
                <div className=" lh-sm">
                  <div>
                    <b className=" text-black-50 text-sm fw-light">
                      Biryani,Chinese, Hyderabadi
                    </b>
                  </div>
                  <div>
                    <b className=" text-black-50 text-sm fw-light">
                      KT Road &#x2022; 4.7 km
                    </b>
                  </div>
                </div>
                <div className=" mt-2 d-flex px-3 offer-badges p-2 align-items-center gap-2 justify-content-between">
                  <div className="">
                    <b className=" text-warning fw-bolder text-uppercase text-sm">
                      Free Delivery
                    </b>
                  </div>
                  <div className=" text-center lh-1">
                    <div>
                      <b className=" text-warning fw-bolder fs-5">Aura</b>
                    </div>
                    <div>
                      <b className=" text-warning fw-normal text-uppercase letter-spacing-2 text-xs">
                        Benifits
                      </b>
                    </div>
                  </div>
                </div>
              </a>
            </div>
          </div>
          <div className=" d-flex justify-content-start align-items-center gap-2 mb-3 px-2">
            <div>
              <div className="shadow-none mb-lg-0">
                <div className="card-image">
                  <div className=" p-1 position-absolute text-end w-100">
                    <div>
                      <i className="fi fi-bs-heart text-white fs-5 me-1"></i>
                    </div>
                  </div>
                  <a href="/DetailPage">
                    <div>
                      <img
                        className="resta-cards-mini"
                        src="../../assets/img/restaurants/rest-4.jpg"
                        alt=""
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
              <a href="/DetailPage">
                <div className="resta-name-truncate">
                  <b className=" text-black fw-bolder">
                    Di Table 9 - Bustand Road, Tirupati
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
                          4.3 (23K+)
                        </b>
                        <b className=" text-black-50 fw-bolder me-1 ms-1">
                          &#x2022;
                        </b>
                        <b className=" text-black fw-bolder text-sm">
                          45 - 55 mins
                        </b>
                      </span>
                    </div>
                  </div>
                </div>
                <div className=" lh-sm">
                  <div>
                    <b className=" text-black-50 text-sm fw-light">
                      Biryani,Chinese, Hyderabadi
                    </b>
                  </div>
                  <div>
                    <b className=" text-black-50 text-sm fw-light">
                      KT Road &#x2022; 4.7 km
                    </b>
                  </div>
                </div>
                <div className=" mt-2 d-flex px-3 offer-badges p-2 align-items-center gap-2 justify-content-between">
                  <div className="">
                    <b className=" text-warning fw-bolder text-uppercase text-sm">
                      Free Delivery
                    </b>
                  </div>
                  <div className=" text-center lh-1">
                    <div>
                      <b className=" text-warning fw-bolder fs-5">Aura</b>
                    </div>
                    <div>
                      <b className=" text-warning fw-normal text-uppercase letter-spacing-2 text-xs">
                        Benifits
                      </b>
                    </div>
                  </div>
                </div>
              </a>
            </div>
          </div>
          <div className=" d-flex justify-content-start align-items-center gap-2 mb-3 px-2">
            <div>
              <div className="shadow-none mb-lg-0">
                <div className="card-image">
                  <div className=" p-1 position-absolute text-end w-100">
                    <div>
                      <i className="fi fi-bs-heart text-white fs-5 me-1"></i>
                    </div>
                  </div>
                  <a href="/DetailPage">
                    <div>
                      <img
                        className="resta-cards-mini"
                        src="../../assets/img/restaurants/rest-1.jpg"
                        alt=""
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
              <a href="/DetailPage">
                <div className="resta-name-truncate">
                  <b className=" text-black fw-bolder">
                    Kosha Restaurant - KT.Road, Tirupati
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
                          4.3 (23K+)
                        </b>
                        <b className=" text-black-50 fw-bolder me-1 ms-1">
                          &#x2022;
                        </b>
                        <b className=" text-black fw-bolder text-sm">
                          45 - 55 mins
                        </b>
                      </span>
                    </div>
                  </div>
                </div>
                <div className=" lh-sm">
                  <div>
                    <b className=" text-black-50 text-sm fw-light">
                      Biryani,Chinese, Hyderabadi
                    </b>
                  </div>
                  <div>
                    <b className=" text-black-50 text-sm fw-light">
                      KT Road &#x2022; 4.7 km
                    </b>
                  </div>
                </div>
                <div className=" mt-2 d-flex px-3 offer-badges p-2 align-items-center gap-2 justify-content-between">
                  <div className="">
                    <b className=" text-warning fw-bolder text-uppercase text-sm">
                      Free Delivery
                    </b>
                  </div>
                  <div className=" text-center lh-1">
                    <div>
                      <b className=" text-warning fw-bolder fs-5">Aura</b>
                    </div>
                    <div>
                      <b className=" text-warning fw-normal text-uppercase letter-spacing-2 text-xs">
                        Benifits
                      </b>
                    </div>
                  </div>
                </div>
              </a>
            </div>
          </div>
          <div className=" d-flex justify-content-start align-items-center gap-2 mb-3 px-2">
            <div>
              <div className="shadow-none mb-lg-0">
                <div className="card-image">
                  <div className=" p-1 position-absolute text-end w-100">
                    <div>
                      <i className="fi fi-bs-heart text-white fs-5 me-1"></i>
                    </div>
                  </div>
                  <a href="/DetailPage">
                    <div>
                      <img
                        className="resta-cards-mini"
                        src="../../assets/img/restaurants/rest-7.jpg"
                        alt=""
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
              <a href="/DetailPage">
                <div className="resta-name-truncate">
                  <b className=" text-black fw-bolder">
                    Hotel Dwaraka - KT.Road, Tirupati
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
                          4.3 (23K+)
                        </b>
                        <b className=" text-black-50 fw-bolder me-1 ms-1">
                          &#x2022;
                        </b>
                        <b className=" text-black fw-bolder text-sm">
                          45 - 55 mins
                        </b>
                      </span>
                    </div>
                  </div>
                </div>
                <div className=" lh-sm">
                  <div>
                    <b className=" text-black-50 text-sm fw-light">
                      Biryani,Chinese, Hyderabadi
                    </b>
                  </div>
                  <div>
                    <b className=" text-black-50 text-sm fw-light">
                      KT Road &#x2022; 4.7 km
                    </b>
                  </div>
                </div>
                <div className=" mt-2 d-flex px-3 offer-badges p-2 align-items-center gap-2 justify-content-between">
                  <div className="">
                    <b className=" text-warning fw-bolder text-uppercase text-sm">
                      Free Delivery
                    </b>
                  </div>
                  <div className=" text-center lh-1">
                    <div>
                      <b className=" text-warning fw-bolder fs-5">Aura</b>
                    </div>
                    <div>
                      <b className=" text-warning fw-normal text-uppercase letter-spacing-2 text-xs">
                        Benifits
                      </b>
                    </div>
                  </div>
                </div>
              </a>
            </div>
          </div>
          <div className=" d-flex justify-content-start align-items-center gap-2 mb-3 px-2">
            <div>
              <div className="shadow-none mb-lg-0">
                <div className="card-image">
                  <div className=" p-1 position-absolute text-end w-100">
                    <div>
                      <i className="fi fi-bs-heart text-white fs-5 me-1"></i>
                    </div>
                  </div>
                  <a href="/DetailPage">
                    <div>
                      <img
                        className="resta-cards-mini"
                        src="../../assets/img/restaurants/rest-8.jpg"
                        alt=""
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
              <a href="/DetailPage">
                <div className="resta-name-truncate">
                  <b className=" text-black fw-bolder">
                    Seasons's Mall Restaurant - KT.Road, Tirupati
                  </b>
                </div>
                <div className=" mt-0">
                  <div className=" d-flex align-items-center">
                    <div>
                      <i className="fi fi-sr-circle-star text-success fs-5"></i>
                    </div>
                    <div className=" mt-n2">
                      <span className=" ms-1">
                        <b className=" text-black fw-bolder text-sm">
                          4.3 (23K+)
                        </b>
                        <b className=" text-black-50 fw-bolder me-1 ms-1">
                          &#x2022;
                        </b>
                        <b className=" text-black fw-bolder text-sm">
                          45 - 55 mins
                        </b>
                      </span>
                    </div>
                  </div>
                </div>
                <div className=" lh-sm">
                  <div>
                    <b className=" text-black-50 text-sm fw-light">
                      Biryani,Chinese, Hyderabadi
                    </b>
                  </div>
                  <div>
                    <b className=" text-black-50 text-sm fw-light">
                      KT Road &#x2022; 4.7 km
                    </b>
                  </div>
                </div>
                <div className=" mt-2 d-flex px-3 offer-badges p-2 align-items-center gap-2 justify-content-between">
                  <div className="">
                    <b className=" text-warning fw-bolder text-uppercase text-sm">
                      Free Delivery
                    </b>
                  </div>
                  <div className=" text-center lh-1">
                    <div>
                      <b className=" text-warning fw-bolder fs-5">Aura</b>
                    </div>
                    <div>
                      <b className=" text-warning fw-normal text-uppercase letter-spacing-2 text-xs">
                        Benifits
                      </b>
                    </div>
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
        <BottomNavbar />
      </div>
    </>
  );
};

export default ListPage;
