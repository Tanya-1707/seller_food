const DetailMap = () => {
  return (
    <>
      <div className=" display-max">
        <div className=" mt-4 px-2 py-1">
          <h3 className=" fw-normal text-black">Where you’ll be</h3>
          <b className=" text-black-50 fw-normal">
            Hyderabad, Telangana, India
          </b>
          <div className=" mt-2 mb-2 border-radius-lg p-1 mb-2">
            <iframe
              className="border-radius-2xl"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d243647.34202920087!2d78.24323797206421!3d17.412281020208084!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb99daeaebd2c7%3A0xae93b78392bafbc2!2sHyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1752938721035!5m2!1sen!2sin"
              width="100%"
              height="500"
              title="map"
            ></iframe>
          </div>
        </div>
      </div>
      <div className=" display-mini display-mob">
        <div className=" mt-1 px-2 py-1">
          <div className=" lh-sm">
            <div>
              <b className=" fw-boldest text-black fs-6">Where you’ll be</b>
            </div>
            <div>
              <b className=" text-black-50 text-xs fw-normal">
                Hyderabad, Telangana, India
              </b>
            </div>
          </div>
          <div className=" mt-2 mb-2 border-radius-lg p-0 mb-2">
            <iframe
              className="border-radius-2xl"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d243647.34202920087!2d78.24323797206421!3d17.412281020208084!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb99daeaebd2c7%3A0xae93b78392bafbc2!2sHyderabad%2C%20Telangana!5e0!3m2!1sen!2sin!4v1752938721035!5m2!1sen!2sin"
              width="100%"
              height="200"
              loading="lazy"
              title="map"
            ></iframe>
          </div>
        </div>
      </div>
    </>
  );
};

export default DetailMap;
