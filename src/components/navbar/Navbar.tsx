import Address from "./Address";

const Navbar = () => {
  return (
    <>
      <div className=" display-max">
        <nav className="navbar navbar-expand-lg flex-wrap navbar-custom z-index-3 bg-white top-0 mt-n4 position-fixed w-100">
          <div className="container-fluid">
            <a className="navbar-brand" href=".">
              <img
                src="../../assets/img/logo/salarlogo.png"
                height={100}
                className="w-100 object-fit-cover"
                alt=""
              />
            </a>
            <div className="collapse navbar-collapse">
              <div className=" w-100">
                <div
                  className="collapse navbar-collapse justify-content-center container"
                  id="navigation"
                >
                  <div className=" d-flex justify-content-start align-items-center border border-radius-section w-70">
                    <div
                      className="background w-40 px-3 p-1 lh-1 cursor-pointer dropdown"
                      id="dropdownLocation"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                    >
                      <div className=" d-flex justify-content-start align-items-center">
                        <div>
                          <i className="fi fi-sr-marker fs-5 text-primary"></i>
                        </div>
                        <div className="">
                          <p className=" text-black text-xxs fw-bold mt-1 text-nowrap ms-2">
                            Search Location, Address
                          </p>
                          <div className=" mt-n3">
                            <span className=" text-black-50 fw-normal">
                              <div className=" input-group input-group-sm">
                                <input
                                  type="text"
                                  className=" form-control text-xs"
                                  placeholder=" Search for Location"
                                />
                              </div>
                            </span>
                          </div>
                        </div>
                      </div>
                      <div
                        className="dropdown-menu dropdown-menu-animation  dropdown-lg nav-menu p-2 px-3 border-radius-2xl"
                        aria-labelledby="dropdownLocation"
                      >
                        <Address />
                      </div>
                    </div>
                    <span className=" text-gray opacity-2">|</span>
                    <div className=" w-100">
                      <div className="background d-flex justify-content-between px-1 align-items-center">
                        <div className="background lh-0 w-100 cursor-pointer">
                          <span className=" text-black-50 fw-normal">
                            <div className=" input-group h-small input-group-sm">
                              <input
                                type="text"
                                className=" form-control fw-normal fs-6"
                                placeholder=" Search for restaurant, dishes, item or More.."
                              />
                            </div>
                          </span>
                        </div>
                        <div>
                          <span className="input-group-text p-2 cursor-pointer w-auto rounded-circle btn btn-md btn-primary me-2">
                            <i className="bi bi-search text-white p-1 text-sm"></i>
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <ul className="navbar-nav gap-2">
                <div>
                  <div className="icon icon-shape bg-light border-radius-section text-center">
                    <i className="ri-notification-3-line text-black opacity-5 fs-5"></i>
                  </div>
                </div>
                <div className="avatar cutsom-avatar cursor-pointer border-radius-lg bg-light nav-button dropdown">
                  <div className=" d-flex justify-content-evenly align-items-end gap-2">
                    <div>
                      <div>
                        <i className="fi fi-rr-menu-burger fs-6 ms-2 text-black"></i>
                      </div>
                    </div>
                    <div>
                      <div>
                        <span className="input-group-text p-1 cursor-pointer rounded-circle btn btn-md btn-dark">
                          <div className="w-small">
                            <i className="fi fi-sr-user text-white text-xs"></i>
                          </div>
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </ul>
            </div>
          </div>
        </nav>
      </div>
      <div className=" display-mini display-mob">
        <div className="mb-2 page-background">
          <div className="card-image-2 detail-card-header shadow-lg min-height-350">
            <div className="position-absolute w-100 px-2 end-1 p-2">
              <div className=" d-flex justify-content-between align-items-center">
                <div
                  data-bs-toggle="offcanvas"
                  data-bs-target="#offcanvasMenu"
                  aria-controls="offcanvasMenu"
                >
                  <div className="icon icon-shape bg-light-gray border-radius-section text-center">
                    <i className="ri-menu-2-line text-white fs-5"></i>
                  </div>
                </div>
                <div
                  className=" text-center"
                  data-bs-toggle="offcanvas"
                  data-bs-target="#offcanvasAddress"
                  aria-controls="offcanvasAddress"
                >
                  <div>
                    <b className=" text-white fw-bold text-xs">
                      Delivery Location
                    </b>
                  </div>
                  <div className="">
                    <div className=" d-flex justify-content-start align-items-center gap-1">
                      <div>
                        <i className="fi fi-sr-marker text-white"></i>
                      </div>{" "}
                      <div>
                        <b className=" text-white fw-bolder text-md">
                          6-8/A KB LAYOUT
                        </b>{" "}
                      </div>
                      <div>
                        <i className="bi bi-chevron-down text-white"></i>
                      </div>
                    </div>
                  </div>
                </div>
                <div>
                  <div className="icon icon-shape bg-light-gray border-radius-section text-center">
                    <i className="ri-notification-3-line text-white fs-5"></i>
                  </div>
                </div>
              </div>
            </div>
            <img
              className=" w-100 object-fit-cover min-height-350"
              src="https://t4.ftcdn.net/jpg/02/78/69/37/360_F_278693728_O7t0fe2oDwwucHisBR1i8UhVxE5N229G.jpg"
              alt=""
            />
            <div className="nav-text container-fluid">
              <div className=" d-flex justify-content-center align-items-center text-center gap-1">
                <div>
                  <h1 className=" text-white fw-normal text-6xl">15%</h1>
                </div>
                <div className=" text-start lh-sm">
                  <div>
                    <b className=" text-white fw-bolder text-lg">Extra</b>
                  </div>
                  <div>
                    <b className=" text-white fw-normal">Discount</b>
                  </div>
                </div>
              </div>
              <div className=" mt-0 text-center lh-sm">
                <b className="text-white fw-normal fs-5">
                  Get your first order
                </b>{" "}
                <br />
                <b className="text-white fw-normal fs-5">delivery free!</b>
              </div>
            </div>
            <div className="nav-search container-fluid">
              <div className="d-flex justify-content-center align-items-center gap-1">
                <div className=" w-100">
                  <div
                    className=" input-group input-group-lg bg-white border-radius-lg border-0 input-group-lg"
                    data-bs-toggle="offcanvas"
                    data-bs-target="#offcanvasTop"
                    aria-controls="offcanvasTop"
                  >
                    <span className=" p-2 mt-0 ms-2">
                      <i className="bi bi-search text-dark fs-6 opacity-6"></i>
                    </span>
                    <input
                      type="text"
                      className=" form-control fs-6 border-radius-xl"
                      placeholder="Search for dishes, restaurants"
                    />
                    <span className=" input-group-text px-3">
                      <span className=" input-group-text px-3 me-5">
                        <a href="/">
                          <i className="bi bi-mic-fill ms-2 text-dark fs-6 opacity-6"></i>{" "}
                        </a>
                      </span>
                      <span className=" opacity-2 fs-6 me-2">|</span>
                      <a href="/">
                        {" "}
                        <img
                          src="../../assets/img/png/qr.png"
                          height={16}
                          alt=""
                          className=" opacity-6"
                        />
                      </a>
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
