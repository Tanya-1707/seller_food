const ReviewModal = () => {
  return (
    <>
      <div className=" display-max">
        <div className=" row d-flex justify-content-start align-items-start px-3">
          <div className=" col-lg-3 position-sticky top-1">
            <div className=" w-100 ">
              <div className=" d-flex align-items-center justify-content-center text-center">
                <div>
                  <img
                    src="../../assets/img/png/flower-black-1.png"
                    height="80"
                    alt=""
                  />
                </div>
                <div className=" text-center lh-1 mt-n4">
                  <b className=" text-black fw-bolder fs-1">5.0</b>
                </div>
                <div>
                  <img
                    src="../../assets/img/png/flower-black-2.png"
                    height="80"
                    alt=""
                  />
                </div>
              </div>
            </div>
            <div className=" text-center">
              <b className=" text-black fw-normal">Customer Reviews</b>
              <div className="lh-1">
                <b className=" text-black fw-normal text-xs">
                  This product is in the{" "}
                  <b className=" text-black fs-6">top 10%</b> of eligible
                  listings based on ratings, reviews and reliability
                </b>
              </div>
            </div>
            <hr className=" border mt-5 mb-4" />
            <div>
              <b className=" text-black fw-normal">Overall rating</b>
            </div>
            <div className=" mt-n3">
              <div className="progress-wrapper progress-width text-end">
                <div className="progress-info">
                  <div className="progress-percentage">
                    <span className="text-xs font-weight-bold">80%</span>
                  </div>
                </div>
                <div className="progress">
                  <div
                    className="progress-bar bg-dark"
                    role="progressbar"
                    style={{ width: "80%" }}
                  ></div>
                </div>
              </div>
              <div className="progress-wrapper progress-width text-end">
                <div className="progress-info">
                  <div className="progress-percentage">
                    <span className="text-xs font-weight-bold">60%</span>
                  </div>
                </div>
                <div className="progress">
                  <div
                    className="progress-bar bg-dark"
                    role="progressbar"
                    style={{ width: "60%" }}
                  ></div>
                </div>
              </div>
              <div className="progress-wrapper progress-width text-end">
                <div className="progress-info">
                  <div className="progress-percentage">
                    <span className="text-xs font-weight-bold">40%</span>
                  </div>
                </div>
                <div className="progress">
                  <div
                    className="progress-bar bg-dark"
                    role="progressbar"
                    style={{ width: "40%" }}
                  ></div>
                </div>
              </div>
              <div className="progress-wrapper progress-width text-end">
                <div className="progress-info">
                  <div className="progress-percentage">
                    <span className="text-xs font-weight-bold">20%</span>
                  </div>
                </div>
                <div className="progress">
                  <div
                    className="progress-bar bg-dark"
                    role="progressbar"
                    style={{ width: "20%" }}
                  ></div>
                </div>
              </div>
              <div className="progress-wrapper progress-width text-end">
                <div className="progress-info">
                  <div className="progress-percentage">
                    <span className="text-xs font-weight-bold">10%</span>
                  </div>
                </div>
                <div className="progress">
                  <div
                    className="progress-bar bg-dark"
                    role="progressbar"
                    style={{ width: "10%" }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
          <div className=" col-lg-8 px-4">
            <div className=" d-flex justify-content-between align-items-start mb-4">
              <div className=" lh-1">
                <b className=" text-black fw-normal fs-3">21 reviews</b>
              </div>
              <div>
                <button className=" btn btn-outline-dark btn-sm border-radius-lg dropdown-toggle">
                  Most Recent
                </button>
                <button className=" btn btn-outline-dark btn-sm border-radius-lg dropdown-toggle ms-2">
                  Write a Review
                </button>
              </div>
            </div>
            <div className=" d-flex justify-content-start text-nowrap align-items-center gap-2 p-0 mb-2">
              <div className="higlight-info border border-radius-lg px-3 p-2">
                <b className=" text-sm fw-bold text-black">Most Recent</b>
              </div>
              <div className="higlight-info border border-radius-lg px-3 p-2">
                <b className=" text-sm fw-bold text-black">Top Rating</b>
              </div>
              <div className="higlight-info border border-radius-lg px-3 p-2">
                <b className=" text-sm fw-bold text-black">High Recommended</b>
              </div>
              <div className="higlight-info border border-radius-lg px-3 p-2">
                <b className=" text-sm fw-bold text-black">Positive Reviews</b>
              </div>
              <div className="higlight-info border border-radius-lg px-3 p-2">
                <b className=" text-sm fw-bold text-black">4+ Ratings</b>
              </div>
            </div>
            <div className=" d-flex justify-content-start text-nowrap align-items-center gap-2 p-0 mt-2 mb-2">
              <div className="higlight-info border border-radius-lg px-3 p-2">
                <b className=" text-sm fw-bold text-black">Mixed Reviews</b>
              </div>
            </div>
            <div className=" mb-4 mt-4">
              <div className=" d-flex justify-content-start align-items-center gap-2">
                <div className="avatar avatar-lg rounded-circle">
                  <img src="../../assets/img/bruce-mars.jpg" alt="" />
                </div>
                <div className=" lh-1">
                  <b className=" text-black fw-normal fs-5">Ashwani</b>
                  <div>
                    <a href=".">
                      <b className=" text-black fw-normal text-xxs">
                        8 years on Salar
                      </b>
                    </a>
                  </div>
                </div>
              </div>
              <div className=" align-items-center">
                <i className="bi bi-star-fill text-success text-xxs"></i>
                <i className="bi bi-star-fill text-success ms-1 text-xxs"></i>
                <i className="bi bi-star-fill text-success ms-1 text-xxs"></i>
                <i className="bi bi-star-fill text-success ms-1 text-xxs"></i>
                <i className="bi bi-star-fill text-success ms-1 text-xxs"></i>
                <b className=" text-xs ms-1 text-black-50 fw-normal">
                  - 2 weeks ago
                </b>
              </div>
              <div className=" mt-2">
                <p className=" text-sm text-black fw-normal">
                  Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                  Animi atque recusandae magnam, molestias est amet et ad eos
                  sapiente, quos excepturi? Amet praesentium cum tempora
                  laudantium pariatur hic modi at. Lorem ipsum dolor sit amet
                  consectetur adipisicing elit. Ut autem nobis, officiis hic
                  animi optio magnam nam laudantium magni at expedita! Ducimus
                  ea quas, adipisci sequi possimus reiciendis repudiandae
                  accusantium? Lorem ipsum dolor, sit amet consectetur
                  adipisicing elit. Eligendi ratione magni suscipit explicabo ex
                  accusantium expedita consectetur fuga? Rerum numquam nostrum
                  perferendis voluptate quisquam aliquid quia ab laborum impedit
                  ex.{" "}
                </p>
              </div>
            </div>
            <div className=" mb-4">
              <div className=" d-flex justify-content-start align-items-center gap-2">
                <div className="avatar avatar-lg rounded-circle">
                  <img src="../../assets/img/bruce-mars.jpg" alt="" />
                </div>
                <div className=" lh-1">
                  <b className=" text-black fw-normal fs-5">Ashwani</b>
                  <div>
                    <a href=".">
                      <b className=" text-black fw-normal text-xxs">
                        8 years on Salar
                      </b>
                    </a>
                  </div>
                </div>
              </div>
              <div className=" align-items-center">
                <i className="bi bi-star-fill text-success text-xxs"></i>
                <i className="bi bi-star-fill text-success ms-1 text-xxs"></i>
                <i className="bi bi-star-fill text-success ms-1 text-xxs"></i>
                <i className="bi bi-star-fill text-success ms-1 text-xxs"></i>
                <i className="bi bi-star-fill text-success ms-1 text-xxs"></i>
                <b className=" text-xs ms-1 text-black-50 fw-normal">
                  - 2 weeks ago
                </b>
              </div>
              <div className=" mt-2">
                <p className=" text-sm text-black fw-normal">
                  Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                  Animi atque recusandae magnam, molestias est amet et ad eos
                  sapiente, quos excepturi? Amet praesentium cum tempora
                  laudantium pariatur hic modi at. Lorem ipsum dolor sit amet
                  consectetur adipisicing elit. Ut autem nobis, officiis hic
                  animi optio magnam nam laudantium magni at expedita! Ducimus
                  ea quas, adipisci sequi possimus reiciendis repudiandae
                  accusantium? Lorem ipsum dolor, sit amet consectetur
                  adipisicing elit. Eligendi ratione magni suscipit explicabo ex
                  accusantium expedita consectetur fuga? Rerum numquam nostrum
                  perferendis voluptate quisquam aliquid quia ab laborum impedit
                  ex.{" "}
                </p>
              </div>
            </div>
            <div className=" mb-4">
              <div className=" d-flex justify-content-start align-items-center gap-2">
                <div className="avatar avatar-lg rounded-circle">
                  <img src="../../assets/img/bruce-mars.jpg" alt="" />
                </div>
                <div className=" lh-1">
                  <b className=" text-black fw-normal fs-5">Ashwani</b>
                  <div>
                    <a href=".">
                      <b className=" text-black fw-normal text-xxs">
                        8 years on Salar
                      </b>
                    </a>
                  </div>
                </div>
              </div>
              <div className=" align-items-center">
                <i className="bi bi-star-fill text-success text-xxs"></i>
                <i className="bi bi-star-fill text-success ms-1 text-xxs"></i>
                <i className="bi bi-star-fill text-success ms-1 text-xxs"></i>
                <i className="bi bi-star-fill text-success ms-1 text-xxs"></i>
                <i className="bi bi-star-fill text-success ms-1 text-xxs"></i>
                <b className=" text-xs ms-1 text-black-50 fw-normal">
                  - 2 weeks ago
                </b>
              </div>
              <div className=" mt-2">
                <p className=" text-sm text-black fw-normal">
                  Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                  Animi atque recusandae magnam, molestias est amet et ad eos
                  sapiente, quos excepturi? Amet praesentium cum tempora
                  laudantium pariatur hic modi at. Lorem ipsum dolor sit amet
                  consectetur adipisicing elit. Ut autem nobis, officiis hic
                  animi optio magnam nam laudantium magni at expedita! Ducimus
                  ea quas, adipisci sequi possimus reiciendis repudiandae
                  accusantium? Lorem ipsum dolor, sit amet consectetur
                  adipisicing elit. Eligendi ratione magni suscipit explicabo ex
                  accusantium expedita consectetur fuga? Rerum numquam nostrum
                  perferendis voluptate quisquam aliquid quia ab laborum impedit
                  ex.{" "}
                </p>
              </div>
            </div>
            <div className=" mb-4">
              <div className=" d-flex justify-content-start align-items-center gap-2">
                <div className="avatar avatar-lg rounded-circle">
                  <img src="../../assets/img/bruce-mars.jpg" alt="" />
                </div>
                <div className=" lh-1">
                  <b className=" text-black fw-normal fs-5">Ashwani</b>
                  <div>
                    <a href=".">
                      <b className=" text-black fw-normal text-xxs">
                        8 years on Salar
                      </b>
                    </a>
                  </div>
                </div>
              </div>
              <div className=" align-items-center">
                <i className="bi bi-star-fill text-success text-xxs"></i>
                <i className="bi bi-star-fill text-success ms-1 text-xxs"></i>
                <i className="bi bi-star-fill text-success ms-1 text-xxs"></i>
                <i className="bi bi-star-fill text-success ms-1 text-xxs"></i>
                <i className="bi bi-star-fill text-success ms-1 text-xxs"></i>
                <b className=" text-xs ms-1 text-black-50 fw-normal">
                  - 2 weeks ago
                </b>
              </div>
              <div className=" mt-2">
                <p className=" text-sm text-black fw-normal">
                  Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                  Animi atque recusandae magnam, molestias est amet et ad eos
                  sapiente, quos excepturi? Amet praesentium cum tempora
                  laudantium pariatur hic modi at. Lorem ipsum dolor sit amet
                  consectetur adipisicing elit. Ut autem nobis, officiis hic
                  animi optio magnam nam laudantium magni at expedita! Ducimus
                  ea quas, adipisci sequi possimus reiciendis repudiandae
                  accusantium? Lorem ipsum dolor, sit amet consectetur
                  adipisicing elit. Eligendi ratione magni suscipit explicabo ex
                  accusantium expedita consectetur fuga? Rerum numquam nostrum
                  perferendis voluptate quisquam aliquid quia ab laborum impedit
                  ex.{" "}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className=" display-mini display-mob">
        <div className=" display-mini display-mob">
          <div className=" w-100 ">
            <div className=" d-flex align-items-baseline justify-content-center text-center">
              <div>
                <img
                  src="../../assets/img/flower-black-1.png"
                  height="110"
                  alt=""
                />
              </div>
              <div className=" text-center lh-0">
                <b className=" text-black text-8xl fw-bolder">5.0</b>
              </div>
              <div>
                <img
                  src="../../assets/img/flower-black-2.png"
                  height="110"
                  alt=""
                />
              </div>
            </div>
          </div>
          <div className=" text-center mt-0">
            <b className=" text-black fw-normal">Customer Reviews</b>
            <div className="lh-1">
              <b className=" text-black fw-normal text-xs">
                This store is in the <b className=" text-black fs-6">top 10%</b>{" "}
                of eligible listings based on ratings, reviews and reliability
              </b>
            </div>
          </div>
          <div className=" w-100 p-2 mt-3 ">
            <div className=" input-group-text input-group input-group-outline input-group-lg mb-1">
              <input
                type="text"
                className=" form-control"
                placeholder="Search reviews"
              />{" "}
              <span className="input-group-text p-2 cursor-pointer w-auto rounded-circle position-absolute">
                <i className="bi bi-search text-black p-1 text-lg"></i>
              </span>
            </div>
            <div className=" d-flex justify-content-start text-nowrap align-items-center gap-1 p-0 mb-2">
              <div className="higlight-info border border-radius-lg px-2 p-2">
                <b className=" text-sm fw-bold text-black">Most Recent</b>
              </div>
              <div className="higlight-info border border-radius-lg px-2 p-2">
                <b className=" text-sm fw-bold text-black">Top Rating</b>
              </div>
              <div className="higlight-info border border-radius-lg px-2 p-2">
                <b className=" text-sm fw-bold text-black">High Recommended</b>
              </div>
            </div>
            <div className=" d-flex justify-content-start text-nowrap align-items-center gap-1 p-0 mb-2">
              <div className="higlight-info border border-radius-lg px-2 p-2">
                <b className=" text-sm fw-bold text-black">Positve Reviews</b>
              </div>
              <div className="higlight-info border border-radius-lg px-2 p-2">
                <b className=" text-sm fw-bold text-black">4+ Ratings</b>
              </div>
              <div className="higlight-info border border-radius-lg px-2 p-2">
                <b className=" text-sm fw-bold text-black">Mixed Reviews</b>
              </div>
            </div>
            <div className=" mb-3 mt-4">
              <div className=" d-flex justify-content-start align-items-center gap-2">
                <div className="avatar avatar-lg rounded-circle">
                  <img src="../../assets/img/bruce-mars.jpg" alt="" />
                </div>
                <div className=" lh-1">
                  <b className=" text-black fw-normal fs-5">Ashwani</b>
                  <div>
                    <a href=".">
                      <b className=" text-black fw-normal text-xxs">
                        8 years on Salar
                      </b>
                    </a>
                  </div>
                </div>
              </div>
              <div className=" align-items-center">
                <i className="bi bi-star-fill text-black text-xxs"></i>
                <i className="bi bi-star-fill text-black ms-1 text-xxs"></i>
                <i className="bi bi-star-fill text-black ms-1 text-xxs"></i>
                <i className="bi bi-star-fill text-black ms-1 text-xxs"></i>
                <i className="bi bi-star-fill text-black ms-1 text-xxs"></i>
                <b className=" text-xs ms-1 text-black-50 fw-normal">
                  - 2 weeks ago
                </b>
              </div>
              <div className=" mt-2">
                <p className=" text-sm text-black fw-normal">
                  Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                  Animi atque recusandae magnam, molestias est amet et ad eos
                  sapiente, quos excepturi? Amet praesentium cum tempora
                  laudantium pariatur hic modi at. Lorem ipsum dolor sit amet
                  consectetur adipisicing elit. Ut autem nobis, officiis hic
                  animi optio magnam nam laudantium magni at expedita! Ducimus
                  ea quas, adipisci sequi possimus reiciendis repudiandae
                  accusantium? Lorem ipsum dolor, sit amet consectetur
                  adipisicing elit. Eligendi ratione magni suscipit explicabo ex
                  accusantium expedita consectetur fuga? Rerum numquam nostrum
                  perferendis voluptate quisquam aliquid quia ab laborum impedit
                  ex.{" "}
                </p>
              </div>
            </div>
            <div className=" mb-3">
              <div className=" d-flex justify-content-start align-items-center gap-2">
                <div className="avatar avatar-lg rounded-circle">
                  <img src="../../assets/img/bruce-mars.jpg" alt="" />
                </div>
                <div className=" lh-1">
                  <b className=" text-black fw-normal fs-5">Ashwani</b>
                  <div>
                    <a href=".">
                      <b className=" text-black fw-normal text-xxs">
                        8 years on Salar
                      </b>
                    </a>
                  </div>
                </div>
              </div>
              <div className=" align-items-center">
                <i className="bi bi-star-fill text-black text-xxs"></i>
                <i className="bi bi-star-fill text-black ms-1 text-xxs"></i>
                <i className="bi bi-star-fill text-black ms-1 text-xxs"></i>
                <i className="bi bi-star-fill text-black ms-1 text-xxs"></i>
                <i className="bi bi-star-fill text-black ms-1 text-xxs"></i>
                <b className=" text-xs ms-1 text-black-50 fw-normal">
                  - 2 weeks ago
                </b>
              </div>
              <div className=" mt-2">
                <p className=" text-sm text-black fw-normal">
                  Lorem ipsum dolor, sit amet consectetur adipisicing elit.
                  Animi atque recusandae magnam, molestias est amet et ad eos
                  sapiente, quos excepturi? Amet praesentium cum tempora
                  laudantium pariatur hic modi at. Lorem ipsum dolor sit amet
                  consectetur adipisicing elit. Ut autem nobis, officiis hic
                  animi optio magnam nam laudantium magni at expedita! Ducimus
                  ea quas, adipisci sequi possimus reiciendis repudiandae
                  accusantium? Lorem ipsum dolor, sit amet consectetur
                  adipisicing elit. Eligendi ratione magni suscipit explicabo ex
                  accusantium expedita consectetur fuga? Rerum numquam nostrum
                  perferendis voluptate quisquam aliquid quia ab laborum impedit
                  ex.{" "}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default ReviewModal;
