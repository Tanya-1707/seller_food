const HeroSection = () => {
  return (
    <>
      <div>
        <div className="row d-flex justify-content-between align-items-center">
          <div className="col-lg-7">
            <div className=" mb-3">
              <b className=" text-black fw-normal text-xl">
                Savor Every Bite{" "}
                <b className=" ms-1 text-black-50 opacity-7">________</b>
              </b>
            </div>
            <div className=" lh-sm">
              <b>
                <b className=" text-black text-7xl roboto">Delicious</b>
                <br />
                <b className=" text-black text-7xl roboto">Fresh Flavours,</b>
                <br />
                <b className=" text-black text-7xl roboto">Nature's Finest</b>
                <br />
                <b className=" text-black text-7xl roboto">Bounty</b>
                <br />
              </b>
            </div>
            <div className=" mt-4 mb-4">
              <b className=" text-black-50 fw-normal letter-spacing-1">
                From your order to your doorstep, we deliver seamless service,
                trust, and comfort—bringing everyday needs right on time, every
                time.
              </b>
            </div>
          </div>
          <div className="col-lg-5">
            <img
              src="../assets/img/png/land-1.png"
              height={600}
              alt=""
              className="rotating-bowl"
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default HeroSection;
