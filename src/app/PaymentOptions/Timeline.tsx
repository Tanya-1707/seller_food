const Timeline = () => {
  return (
    <>
      <div className=" display-max">
        <div
          className="timeline timeline-one-side ms-3 mb-2 z-index-0"
          data-timeline-axis-style="dotted"
        >
          <div className="timeline-block mb-2">
            <span className="timeline-step bg-info"></span>
            <div className="timeline-content">
              <b className="text-dark text-sm font-weight-bold mb-0">
                Seller Name{" "}
                <b className=" text-black-50 fw-normal text-sm">
                  | 5-12-227/b, Kosha The House...
                </b>
              </b>
            </div>
          </div>
          <div className="timeline-block mt-n2">
            <span className="timeline-step bg-info mt-0"></span>
            <div className="timeline-content">
              <h6 className="text-dark text-sm font-weight-bold mb-0">
                Customer Name
                <span className="text-black-50 fw-normal text-sm ms-2">
                  | 6-8-778/A KB Layout, Near...
                </span>
              </h6>
            </div>
          </div>
        </div>
      </div>
      <div className=" display-mini display-mob">
        <div
          className="timeline timeline-one-side ms-3 mt-7 z-index-0"
          data-timeline-axis-style="dotted"
        >
          <div className="timeline-block mb-2">
            <span className="timeline-step bg-info"></span>
            <div className="timeline-content">
              <b className="text-dark text-sm font-weight-bold mb-0">
                Seller Name{" "}
                <b className=" text-black-50 fw-normal text-sm">
                  | 5-12-227/b, Kosha The House...
                </b>
              </b>
            </div>
          </div>
          <div className="timeline-block mt-n2">
            <span className="timeline-step bg-info mt-0"></span>
            <div className="timeline-content">
              <h6 className="text-dark text-sm font-weight-bold mb-0">
                Customer Name
                <span className="text-black-50 fw-normal text-sm ms-2">
                  | 6-8-778/A KB Layout, Near...
                </span>
              </h6>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Timeline;
