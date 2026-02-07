const CartItems = () => {
  return (
    <>
      <div className=" display-max">
        <div className=" d-flex justify-content-between align-items-center mt-1 mb-4">
          <div className="lh-sm cart-items-truncate">
            <b className=" text-black fw-bold text-sm">
              <img
                src="../../assets/img/png/veg-logo.png"
                height={13}
                alt=""
                className=" me-1"
              />
              Paneer Lababdar
            </b>
            <div>
              <span>
                {" "}
                <b className=" text-black-50 fw-normal text-xs">
                  Onion and Lemon,{" "}
                  <b
                    className=" text-black ms-1 cursor-pointer"
                    data-bs-toggle="modal"
                    data-bs-target="#addItemModal"
                  >
                    Edit
                    <i className="ri-arrow-drop-down-line text-md"></i>
                  </b>
                </b>
              </span>
            </div>
          </div>
          <div className=" d-flex align-items-center gap-3">
            <div>
              <div
                className="btn-group border-radius-xl border w-100"
                role="group"
                aria-label="Basic example"
              >
                <button type="button" className="btn-mini">
                  <span className="fs-6 fw-bolder text-black">-</span>
                </button>
                <button type="button" className="btn-mini w-40">
                  1
                </button>
                <button type="button" className="btn-mini">
                  <span className=" fs-6 fw-bolder text-black">+</span>
                </button>
              </div>
            </div>
            <div>
              <div className=" lh-sm text-end">
                <div>
                  <b className=" text-black fw-normal text-md">₹199</b>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className=" d-flex justify-content-between align-items-center mt-3 mb-4">
          <div className="lh-sm cart-items-truncate">
            <b className=" text-black fw-bold text-sm">
              <img
                src="../../assets/img/png/veg-logo.png"
                height={13}
                alt=""
                className=" me-1"
              />
              Paneer Special Biryani
            </b>
            <div>
              <span>
                {" "}
                <b className=" text-black-50 fw-normal text-xs">
                  Customize{" "}
                  <b
                    className=" text-black ms-1 cursor-pointer"
                    data-bs-toggle="modal"
                    data-bs-target="#addItemModal"
                  >
                    Edit
                    <i className="ri-arrow-drop-down-line text-md"></i>
                  </b>
                </b>
              </span>
            </div>
          </div>
          <div className=" d-flex align-items-center gap-3">
            <div>
              <div
                className="btn-group border-radius-xl border w-100"
                role="group"
                aria-label="Basic example"
              >
                <button type="button" className="btn-mini">
                  <span className="fs-6 fw-bolder text-black">-</span>
                </button>
                <button type="button" className="btn-mini w-40">
                  1
                </button>
                <button type="button" className="btn-mini">
                  <span className=" fs-6 fw-bolder text-black">+</span>
                </button>
              </div>
            </div>
            <div>
              <div className=" lh-sm text-end">
                <div>
                  <b className=" text-black fw-normal text-md">₹189</b>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className=" d-flex justify-content-between align-items-center mt-3 mb-2">
          <div className="lh-sm cart-items-truncate">
            <b className=" text-black fw-bold text-sm">
              <img
                src="../../assets/img/png/non-veg-logo.png"
                height={13}
                alt=""
                className=" me-1"
              />
              Chicken Tandoori
            </b>
            <div>
              <span>
                {" "}
                <b className=" text-black-50 fw-normal text-xs">
                  Customize{" "}
                  <b
                    className=" text-black ms-1 cursor-pointer"
                    data-bs-toggle="modal"
                    data-bs-target="#addItemModal"
                  >
                    Edit
                    <i className="ri-arrow-drop-down-line text-md"></i>
                  </b>
                </b>
              </span>
            </div>
          </div>
          <div className=" d-flex align-items-center gap-3">
            <div>
              <div
                className="btn-group border-radius-xl border w-100"
                role="group"
                aria-label="Basic example"
              >
                <button type="button" className="btn-mini">
                  <span className="fs-6 fw-bolder text-black">-</span>
                </button>
                <button type="button" className="btn-mini w-40">
                  1
                </button>
                <button type="button" className="btn-mini">
                  <span className=" fs-6 fw-bolder text-black">+</span>
                </button>
              </div>
            </div>
            <div>
              <div className=" lh-sm text-end">
                <div>
                  <b className=" text-black fw-normal text-md">₹199</b>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className=" display-mini display-mob px-1">
        <div className=" d-flex justify-content-between align-items-center mt-1 mb-4">
          <div className="lh-sm cart-items-truncate">
            <b className=" text-black fw-bold text-sm">
              <img
                src="../../assets/img/png/veg-logo.png"
                height={13}
                alt=""
                className=" me-1"
              />
              Paneer Lababdar
            </b>
            <div>
              <span>
                {" "}
                <b className=" text-black-50 fw-normal text-xs">
                  Onion and Lemon,{" "}
                  <b
                    className=" text-black ms-1"
                    data-bs-toggle="offcanvas"
                    data-bs-target="#offcanvasBottom"
                    aria-controls="offcanvasBottom"
                  >
                    Edit
                    <i className="ri-arrow-drop-down-line text-md"></i>
                  </b>
                </b>
              </span>
            </div>
          </div>
          <div className=" d-flex align-items-center gap-2">
            <div>
              <div
                className="btn-group border-radius-xl border w-100"
                role="group"
                aria-label="Basic example"
              >
                <button type="button" className="btn-mini">
                  <span className="fs-6 fw-bolder text-black">-</span>
                </button>
                <button type="button" className="btn-mini w-40">
                  1
                </button>
                <button type="button" className="btn-mini">
                  <span className=" fs-6 fw-bolder text-black">+</span>
                </button>
              </div>
            </div>
            <div>
              <div className=" lh-sm text-end">
                <div>
                  <b className=" text-black fw-normal text-md">₹199</b>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className=" d-flex justify-content-between align-items-center mt-3 mb-4">
          <div className="lh-sm cart-items-truncate">
            <b className=" text-black fw-bold text-sm">
              <img
                src="../../assets/img/png/veg-logo.png"
                height={13}
                alt=""
                className=" me-1"
              />
              Paneer Tikka Kathi Roll
            </b>
            <div>
              <span>
                {" "}
                <b className=" text-black-50 fw-normal text-xs">
                  Customize
                  <b
                    className=" text-black ms-1"
                    data-bs-toggle="offcanvas"
                    data-bs-target="#offcanvasBottom"
                    aria-controls="offcanvasBottom"
                  >
                    Edit
                    <i className="ri-arrow-drop-down-line text-md"></i>
                  </b>
                </b>
              </span>
            </div>
          </div>
          <div className=" d-flex align-items-center gap-2">
            <div>
              <div
                className="btn-group border-radius-xl border w-100"
                role="group"
                aria-label="Basic example"
              >
                <button type="button" className="btn-mini">
                  <span className="fs-6 fw-bolder text-black">-</span>
                </button>
                <button type="button" className="btn-mini w-40">
                  1
                </button>
                <button type="button" className="btn-mini">
                  <span className=" fs-6 fw-bolder text-black">+</span>
                </button>
              </div>
            </div>
            <div>
              <div className=" lh-sm text-end">
                <div>
                  <b className=" text-black fw-normal text-md">₹199</b>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className=" d-flex justify-content-between align-items-center mt-3 mb-4">
          <div className="lh-sm cart-items-truncate">
            <b className=" text-black fw-bold text-sm">
              <img
                src="../../assets/img/png/non-veg-logo.png"
                height={13}
                alt=""
                className=" me-1"
              />
              Hyderbad Chicken Biryani
            </b>
            <div>
              <span>
                {" "}
                <b className=" text-black-50 fw-normal text-xs">
                  Onion and Lemon,{" "}
                  <b
                    className=" text-black ms-1"
                    data-bs-toggle="offcanvas"
                    data-bs-target="#offcanvasBottom"
                    aria-controls="offcanvasBottom"
                  >
                    Edit
                    <i className="ri-arrow-drop-down-line text-md"></i>
                  </b>
                </b>
              </span>
            </div>
          </div>
          <div className=" d-flex align-items-center gap-2">
            <div>
              <div
                className="btn-group border-radius-xl border w-100"
                role="group"
                aria-label="Basic example"
              >
                <button type="button" className="btn-mini">
                  <span className="fs-6 fw-bolder text-black">-</span>
                </button>
                <button type="button" className="btn-mini w-40">
                  1
                </button>
                <button type="button" className="btn-mini">
                  <span className=" fs-6 fw-bolder text-black">+</span>
                </button>
              </div>
            </div>
            <div>
              <div className=" lh-sm text-end">
                <div>
                  <b className=" text-black fw-normal text-md">₹219</b>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className=" d-flex justify-content-between align-items-center mt-3 mb-4">
          <div className="lh-sm cart-items-truncate">
            <b className=" text-black fw-bold text-sm">
              <img
                src="../../assets/img/png/veg-logo.png"
                height={13}
                alt=""
                className=" me-1"
              />
              Paneer Special Biryani
            </b>
            <div>
              <span>
                {" "}
                <b className=" text-black-50 fw-normal text-xs">
                  Customize{" "}
                  <b
                    className=" text-black ms-1"
                    data-bs-toggle="offcanvas"
                    data-bs-target="#offcanvasBottom"
                    aria-controls="offcanvasBottom"
                  >
                    Edit
                    <i className="ri-arrow-drop-down-line text-md"></i>
                  </b>
                </b>
              </span>
            </div>
          </div>
          <div className=" d-flex align-items-center gap-2">
            <div>
              <div
                className="btn-group border-radius-xl border w-100"
                role="group"
                aria-label="Basic example"
              >
                <button type="button" className="btn-mini">
                  <span className="fs-6 fw-bolder text-black">-</span>
                </button>
                <button type="button" className="btn-mini w-40">
                  1
                </button>
                <button type="button" className="btn-mini">
                  <span className=" fs-6 fw-bolder text-black">+</span>
                </button>
              </div>
            </div>
            <div>
              <div className=" lh-sm text-end">
                <div>
                  <b className=" text-black fw-normal text-md">₹189</b>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className=" d-flex justify-content-between align-items-center mt-3 mb-2">
          <div className="lh-sm cart-items-truncate">
            <b className=" text-black fw-bold text-sm">
              <img
                src="../../assets/img/png/non-veg-logo.png"
                height={13}
                alt=""
                className=" me-1"
              />
              Chicken Tandoori
            </b>
            <div>
              <span>
                {" "}
                <b className=" text-black-50 fw-normal text-xs">
                  Customize{" "}
                  <b
                    className=" text-black ms-1"
                    data-bs-toggle="offcanvas"
                    data-bs-target="#offcanvasBottom"
                    aria-controls="offcanvasBottom"
                  >
                    Edit
                    <i className="ri-arrow-drop-down-line text-md"></i>
                  </b>
                </b>
              </span>
            </div>
          </div>
          <div className=" d-flex align-items-center gap-2">
            <div>
              <div
                className="btn-group border-radius-xl border w-100"
                role="group"
                aria-label="Basic example"
              >
                <button type="button" className="btn-mini">
                  <span className="fs-6 fw-bolder text-black">-</span>
                </button>
                <button type="button" className="btn-mini w-40">
                  1
                </button>
                <button type="button" className="btn-mini">
                  <span className=" fs-6 fw-bolder text-black">+</span>
                </button>
              </div>
            </div>
            <div>
              <div className=" lh-sm text-end">
                <div>
                  <b className=" text-black fw-normal text-md">₹199</b>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CartItems;
