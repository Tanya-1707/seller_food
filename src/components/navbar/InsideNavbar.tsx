const InsideNavbar = () => {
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
                  <h3 className=" text-black fw-normal">Checkout</h3>
                </div>
              </div>
              <ul className="navbar-nav gap-2">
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
      <div className=" display-mini display-mob"></div>
    </>
  );
};

export default InsideNavbar;
