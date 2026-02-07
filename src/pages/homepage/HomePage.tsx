import BottomNavbar from "../../components/bottom-navbar/BottomNavbar";
import Address from "../../components/navbar/Address";
import Navbar from "../../components/navbar/Navbar";
import Search from "../../components/navbar/Search";
import AdCards from "./AdCards";
import Categories from "./Categories";
import FilterList from "./FilterList";
import Groceries from "./Groceries";
import HeroSection from "./HeroSection";
import HomeCards from "./HomeCards";
import Restaurants from "./Restaurants";
import ResturantPro from "./ResturantPro";
import SalarList from "./SalarList";

const HomePage = () => {
  return (
    <>
      <div className=" display-max">
        <Navbar />
        <div className=" pt-7 mt-3 container">
          <HeroSection />
          <HomeCards />
          <div className=" text-center mt-6">
            <b className=" text-black text-5xl roboto letter-spacing-4">
              Categories to Explore
            </b>
          </div>
          <Categories />
          <div className=" text-start mt-6">
            <b className=" text-black text-2xl roboto letter-spacing-2">
              Shop Groceries at SALAR
            </b>
          </div>
          <Groceries />
          <div className=" text-start mt-6">
            <b className=" text-black text-2xl">
              Top restaurant chains in Tirupati
            </b>
          </div>
          <ResturantPro />
          <div className=" text-start mt-6">
            <b className=" text-black text-2xl">
              Restaurants with online food delivery in Tirupati
            </b>
          </div>
          <Restaurants />
        </div>
      </div>
      <div className=" display-mini display-mob pb-5">
        <Navbar />
        <div className="px-2 mt-3 mb-3">
          <Categories />
        </div>
        <div className=" mt-1 mb-1 px-2">
          <FilterList />
        </div>
        <div className=" mt-3 mb-3 px-2">
          <ResturantPro />
        </div>
        <div className=" mt-3 mb-3 px-2">
          <AdCards />
        </div>
        <div className="px-2 ms-1">
          <h6 className=" text-black fw-bolder">
            Top 340 restaurants to explore
          </h6>
        </div>
        <div className=" mt-3 mb-3">
          <Restaurants />
        </div>
        <BottomNavbar />
      </div>
      <div
        className="offcanvas offcanvas-top h-35 border-radius-top-offcanvas"
        id="offcanvasTop"
        aria-labelledby="offcanvasTopLabel"
      >
        <div className="offcanvas-header">
          <div className=" d-flex justify-content-between align-items-center w-100">
            <div>
              <a href="/HomePage">
                <div className="icon icon-shape bg-gray-200 border-radius-section text-center">
                  <i className="ri-arrow-left-line text-black fs-4 opacity-7"></i>
                </div>
              </a>
            </div>
            <div>
              <b className=" text-black-50 fw-normal text-sm">
                Search for dishes, restaurants
              </b>
            </div>
            <div>
              <div
                className="icon icon-shape bg-gray-200 text-reset border-radius-section text-center"
                data-bs-dismiss="offcanvas"
                aria-label="Close"
              >
                <i className="ri-close-line fs-4 text-black"></i>
              </div>
            </div>
          </div>
        </div>
        <div className="offcanvas-body">
          <Search />
        </div>
      </div>
      <div
        className="offcanvas offcanvas-bottom min-vh-100 bg-gray-100"
        id="offcanvasAddress"
        aria-labelledby="offcanvasAddressLabel"
      >
        <div className="offcanvas-body small px-2 p-3">
          <Address />
        </div>
      </div>
      <div
        className="offcanvas offcanvas-top h-45 border-radius-top-offcanvas"
        id="offcanvasMenu"
        aria-labelledby="offcanvasMenuLabel"
      >
        <div className="offcanvas-header">
          <div className=" d-flex justify-content-between align-items-center w-100">
            <div>
              <a href="/HomePage">
                <div className="icon icon-shape bg-gray-200 border-radius-section text-center">
                  <i className="ri-arrow-left-line text-black fs-4 opacity-7"></i>
                </div>
              </a>
            </div>
            <div>
              <b className=" text-black-50 fw-normal text-sm">
                Select your Favourites
              </b>
            </div>
            <div>
              <div
                className="icon icon-shape bg-gray-200 text-reset border-radius-section text-center"
                data-bs-dismiss="offcanvas"
                aria-label="Close"
              >
                <i className="ri-close-line fs-4 text-black"></i>
              </div>
            </div>
          </div>
        </div>
        <div className="offcanvas-body p-3">
          <SalarList />
        </div>
      </div>
    </>
  );
};

export default HomePage;
