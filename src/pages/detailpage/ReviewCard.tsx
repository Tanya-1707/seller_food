const ReviewCard = () => {
  return (
    <>
      <div className=" display-max">
        <div
          className=" border border-radius-lg w-100 p-2 px-3 mt-4 cursor-pointer"
          data-bs-toggle="modal"
          data-bs-target="#reviewsModal"
        >
          <div className=" d-flex justify-content-start align-items-center">
            <div className=" w-60 ">
              <div className=" d-flex align-items-center">
                <div>
                  <img
                    src="../../assets/img/png/flower-black-1.png"
                    height="60"
                    className=" mt-3"
                    alt=""
                  />
                </div>
                <div className=" text-center lh-1">
                  <b className=" text-black fs-6">
                    Customer <br /> Reviews
                  </b>
                </div>
                <div>
                  <img
                    src="../../assets/img/png/flower-black-2.png"
                    height="60"
                    className=" mt-3"
                    alt=""
                  />
                </div>
              </div>
            </div>
            <div className=" w-100 lh-sm text-center">
              <b className=" fw-bold text-black">
                One of the most loved Restaurant on SALAR, <br /> according to
                reviews.
              </b>
            </div>
            <div className=" w-50 lh-sm text-center">
              <div>
                <h4>5.0</h4>
              </div>
              <div className=" mt-n1">
                <i className="bi bi-star-fill text-success"></i>
                <i className="bi bi-star-fill text-success ms-1"></i>
                <i className="bi bi-star-fill text-success ms-1"></i>
                <i className="bi bi-star-fill text-success ms-1"></i>
                <i className="bi bi-star-half text-success ms-1"></i>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className=" display-mini display-mob"></div>
    </>
  );
};

export default ReviewCard;
