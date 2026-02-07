import NewAddress from "../address/NewAddress";
import BottomNavbar from "../bottom-navbar/BottomNavbar";

const Address = () => {
  return (
    <>
      <div className=" display-max">
        <div className=" text-center">
          <button className=" btn btn-outline-light btn-md border-radius-section w-100">
            <div className=" d-flex justify-content-start align-items-center gap-1">
              <div>
                <i className="bi bi-crosshair2 text-danger fs-5 opacity-8 me-1"></i>{" "}
              </div>
              <div className=" text-start lh-sm">
                <div>
                  <b className=" text-black fw-normal text-xs">
                    {" "}
                    Auto-detect current location
                  </b>
                </div>
                <div>
                  <b className=" text-black-50 text-xxs fw-normal">
                    {" "}
                    Using GPS
                  </b>
                </div>
              </div>
            </div>
          </button>
        </div>
        <hr className=" horizontal dark mt-3" />
        <div className=" d-flex justify-content-start align-items-center loc-select gap-2 mb-3 p-1">
          <div>
            <div className=" info-horizontal">
              <div className="icon icon-shape icon-md text-center">
                <img src="../../assets/img/png/loc-1.png" height={45} alt="" />
              </div>
            </div>
          </div>
          <div>
            <div>
              <b className=" text-black fw-light-bold text-xs">Home Address</b>
            </div>
            <div className=" mt-1">
              <b className=" text-black-50 fw-normal text-xxs">
                6-8-778/A, KB Layout, Near City Mall, Hyderabad
              </b>
            </div>
          </div>
        </div>
        <div className=" d-flex justify-content-start align-items-center gap-2 loc-select mb-3 p-1">
          <div>
            <div className=" info-horizontal">
              <div className="icon icon-shape icon-md text-center">
                <img src="../../assets/img/png/loc-2.png" height={45} alt="" />
              </div>
            </div>
          </div>
          <div>
            <div>
              <b className=" text-black fw-light-bold text-xs">
                Office Address
              </b>
            </div>
            <div className=" mt-1">
              <b className=" text-black-50 fw-normal text-xxs">
                23-15-40/1/A4, 100 Ft Rd, opp. to Mahila University Road, near
                Central GST Office,
              </b>
            </div>
          </div>
        </div>
        <div className=" d-flex justify-content-start align-items-center gap-2 loc-select mb-3 p-1">
          <div>
            <div className=" info-horizontal">
              <div className="icon icon-shape icon-md text-center">
                <img src="../../assets/img/png/loc-3.png" height={45} alt="" />
              </div>
            </div>
          </div>
          <div>
            <div>
              <b className=" text-black fw-light-bold text-xs">
                Home-2 Address
              </b>
            </div>
            <div className=" mt-1">
              <b className=" text-black-50 fw-normal text-xxs">
                3rd Floor, Skyline Building, MG Road, 3rd Cross, Padmavathi
                Nagar, Avilali, Andhra Pradesh 517502
              </b>
            </div>
          </div>
        </div>
      </div>
      <div className=" display-mini display-mob pb-7">
        <div className=" d-flex justify-content-between align-items-center px-2">
          <div>
            <div className=" d-flex align-items-center gap-1">
              <h6 className="offcanvas-title" id="offcanvasBottomLabel">
                Select Location
              </h6>
            </div>
          </div>
          <div>
            <button
              type="button"
              className="btn-close text-reset me-2"
              data-bs-dismiss="offcanvas"
              aria-label="Close"
            >
              <i className="ri-close-line fs-4 text-black"></i>
            </button>
          </div>
        </div>
        <div className=" mt-3 mb-3">
          <div className="d-flex justify-content-center align-items-center gap-1">
            <div className=" w-100">
              <div className=" input-group input-group-lg bg-white border-radius-lg border-0 input-group-lg">
                <span className=" p-2 mt-0 ms-2">
                  <i className="bi bi-search text-dark fs-6 opacity-6"></i>
                </span>
                <input
                  type="text"
                  className=" form-control fs-6 border-radius-xl"
                  placeholder="Search for area, street name..."
                />
              </div>
            </div>
          </div>
        </div>
        <div className="card border-radius-2xl shadow-none border mb-3">
          <div className=" d-flex justify-content-between align-items-start gap-2 p-3 px-3 border-bottom">
            <div className=" d-flex justify-content-start align-items-center gap-3">
              <div>
                <i className="fi fi-sr-location-crosshairs text-danger opacity-8 fs-4"></i>
              </div>
              <div className="lh-1">
                <b className=" text-black">Use current location</b>
                <div className="lh-sm mt-1">
                  <b className=" text-black-50 fw-normal text-xs">
                    To find restaurants near you
                  </b>
                </div>
              </div>
            </div>
            <div>
              <i className="fi fi-rr-angle-small-right text-black opacity-5 fs-4"></i>
            </div>
          </div>
          <div
            className=" d-flex justify-content-between align-items-start gap-2 p-3 px-3"
            data-bs-toggle="collapse"
            data-bs-target="#collapseNewAddress"
            aria-expanded="true"
            aria-controls="collapseNewAddress"
          >
            <div className=" d-flex justify-content-start align-items-center gap-3">
              <div>
                <i className="fi fi-sr-add text-danger opacity-8 fs-4"></i>
              </div>
              <div className=" mt-n2">
                <b className=" text-black text-sm">Add Address</b>
              </div>
            </div>
            <div>
              <i className="fi fi-rr-angle-small-right text-black opacity-5 fs-4"></i>
            </div>
          </div>
          <div
            id="collapseNewAddress"
            className="accordion-collapse collapse"
            aria-labelledby="address"
            data-bs-parent="#accordionNewAddress"
          >
            <div className="accordion-body ">
              <div className="  border-radius-2xl">
                <NewAddress />
              </div>
            </div>
          </div>
        </div>
        <div className=" mt-3">
          <div className=" mt-0 mb-3 px-1">
            <b className=" text-black fw-bold text-xs text-uppercase letter-spacing-2">
              Saved Address
            </b>
          </div>
          <div className="card border-radius-2xl shadow-none border mb-3">
            <div className=" d-flex justify-content-start align-items-start gap-2 p-3">
              <div>
                <i className="fi fi-rr-city text-black opacity-5 fs-4"></i>
              </div>
              <div className=" ms-2">
                <b className=" text-black">Office Address</b>
                <div className="lh-sm mt-2">
                  <b className=" text-black-50 fw-normal text-xs">
                    23-15-40/1/A4, 100 Ft Rd, opp. to Mahila University Road,
                    near Central GST Office, 3rd Cross, Padmavathi Nagar,
                    Avilali, Andhra Pradesh 517502
                  </b>
                </div>
                <div className=" d-flex justify-content-start align-items-center gap-3 mt-3">
                  <div>
                    <a href="#">
                      <b className=" text-black-50 fw-bold text-xs">Edit</b>
                    </a>
                  </div>
                  <div>
                    <b className=" text-black-50 fw-bold text-xs">|</b>
                  </div>
                  <div>
                    <a href="/">
                      <b className=" text-black-50 fw-bold text-xs">Delete</b>
                    </a>
                  </div>
                  <div>
                    <b className=" text-black-50 fw-bold text-xs">|</b>
                  </div>
                  <div>
                    <a href="/">
                      <b className=" text-black-50 fw-bold text-xs">Share</b>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="card border-radius-2xl shadow-none border mb-3">
            <div className=" d-flex justify-content-start align-items-start gap-2 px-3 p-3">
              <div>
                <i className="fi fi-rr-house-chimney opacity-5 text-black fs-4"></i>
              </div>
              <div className=" ms-2">
                <b className=" text-black">Home Address</b>
                <div className="lh-sm mt-2">
                  <b className=" text-black-50 fw-normal text-xs">
                    23-15-40/1/A4, 100 Ft Rd, opp. to Mahila University Road,
                    near Central GST Office, 3rd Cross, Padmavathi Nagar,
                    Avilali, Andhra Pradesh 517502
                  </b>
                </div>
                <div className=" d-flex justify-content-start align-items-center gap-3 mt-3">
                  <div>
                    <a href="#">
                      <b className=" text-black-50 fw-bold text-xs">Edit</b>
                    </a>
                  </div>
                  <div>
                    <b className=" text-black-50 fw-bold text-xs">|</b>
                  </div>
                  <div>
                    <a href="/">
                      <b className=" text-black-50 fw-bold text-xs">Delete</b>
                    </a>
                  </div>
                  <div>
                    <b className=" text-black-50 fw-bold text-xs">|</b>
                  </div>
                  <div>
                    <a href="/">
                      <b className=" text-black-50 fw-bold text-xs">Share</b>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="card border-radius-2xl shadow-none border mb-3">
            <div className=" d-flex justify-content-start align-items-start gap-2 px-3 p-3">
              <div>
                <i className="fi fi-rr-following opacity-5 text-black fs-4"></i>
              </div>
              <div className=" ms-2">
                <b className=" text-black">Friend Address</b>
                <div className="lh-sm mt-2">
                  <b className=" text-black-50 fw-normal text-xs">
                    23-15-40/1/A4, 100 Ft Rd, opp. to Mahila University Road,
                    near Central GST Office, 3rd Cross, Padmavathi Nagar,
                    Avilali, Andhra Pradesh 517502
                  </b>
                </div>
                <div className=" d-flex justify-content-start align-items-center gap-3 mt-3">
                  <div>
                    <a href="#">
                      <b className=" text-black-50 fw-bold text-xs">Edit</b>
                    </a>
                  </div>
                  <div>
                    <b className=" text-black-50 fw-bold text-xs">|</b>
                  </div>
                  <div>
                    <a href="/">
                      <b className=" text-black-50 fw-bold text-xs">Delete</b>
                    </a>
                  </div>
                  <div>
                    <b className=" text-black-50 fw-bold text-xs">|</b>
                  </div>
                  <div>
                    <a href="/">
                      <b className=" text-black-50 fw-bold text-xs">Share</b>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <BottomNavbar />
      </div>
    </>
  );
};

export default Address;
