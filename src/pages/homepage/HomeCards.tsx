const HomeCards = () => {
  return (
    <>
      <div className=" mt-3 mb-3">
        <div className=" d-flex justify-content-start align-items-center gap-3">
          <div className=" col-lg-4">
            <div className=" card border-radius-lg p-3 border-0 bg-black-10">
              <div className=" d-flex justify-content-between align-items-center">
                <div className=" w-100 lh-sm px-3">
                  <b className=" text-black fw-bolder fs-3 letter-spacing-2">
                    Select a <br />
                    restaurant
                  </b>
                  <div className=" mt-2">
                    <b className=" text-black-50 fw-normal text-xs letter-spacing-2">
                      Find your go-to spots or explore <br /> something new it's
                      all
                    </b>
                  </div>
                </div>
                <div className="w-30 text-center">
                  <i className="fi fi-bs-restaurant fs-1 text-black opacity-7"></i>
                </div>
              </div>
            </div>
          </div>
          <div className=" col-lg-4">
            <div className=" card border-radius-lg bg-light-10 border-0 p-3">
              <div className=" d-flex justify-content-between align-items-center">
                <div className=" w-100 lh-sm px-3">
                  <b className=" text-black fw-bolder fs-3 letter-spacing-2">
                    Find tasty <br />
                    Choices
                  </b>
                  <div className=" mt-2">
                    <b className=" text-black-50 fw-normal text-xs letter-spacing-2">
                      Explore the full menu __ add
                      <br />
                      appetizer, entrees, drinks & more
                    </b>
                  </div>
                </div>
                <div className="w-30 text-center">
                  <i className="fi fi-sr-salad fs-1 text-black opacity-7"></i>
                </div>
              </div>
            </div>
          </div>
          <div className=" col-lg-4">
            <div className=" card border-radius-lg bg-blue-10 border-0 p-3">
              <div className=" d-flex justify-content-between align-items-center">
                <div className=" w-100 lh-sm px-3">
                  <b className=" text-black fw-bolder fs-3 letter-spacing-2">
                    Wait for <br />
                    delivery
                  </b>
                  <div className=" mt-2">
                    <b className=" text-black-50 fw-normal text-xs">
                      Find your go-to spots or explore something
                      <br />
                      new it's all
                    </b>
                  </div>
                </div>
                <div className="w-30 text-center">
                  <i className="fi fi-sr-shipping-timed fs-1 text-black opacity-7"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default HomeCards;
