const NewAddress = () => {
  return (
    <>
      <div className=" display-max">
        <div className=" p-1 px-2 border-radius-0 bg-white p-2 px-3">
          <div className=" d-flex justify-content-between align-items-center gap-3 mb-3">
            <div className=" w-100 ">
              <label className=" form-label text-black fw-bold">
                Full Name
              </label>
              <div className=" input-group input-group-outline border border-radius-lg input-group-lg">
                <input
                  type="text"
                  className=" form-control ms-2"
                  placeholder="Enter Full Name"
                />
              </div>
            </div>
          </div>
          <div className=" d-flex justify-content-between align-items-center gap-3 mb-3">
            <div className=" w-100 ">
              <label className=" form-label text-black fw-bold">Country</label>
              <div className=" input-group input-group-outline border border-radius-lg input-group-lg">
                <select name="" className=" form-control ms-2 " id="">
                  <option value="">Select Country</option>
                </select>
              </div>
            </div>
            <div className=" w-100 ">
              <label className=" form-label text-black fw-bold">State</label>
              <div className=" input-group input-group-outline border border-radius-lg input-group-lg">
                <select name="" className=" form-control ms-2" id="">
                  <option value="">Select State</option>
                </select>
              </div>
            </div>
          </div>
          <div className=" d-flex justify-content-between align-items-center gap-3 mb-3">
            <div className=" w-100 ">
              <label className=" form-label text-black fw-bold">District</label>
              <div className=" input-group input-group-outline border border-radius-lg input-group-lg">
                <select name="" className=" form-control ms-2" id="">
                  <option value="">Select District</option>
                </select>
              </div>
            </div>
            <div className=" w-100 ">
              <label className=" form-label text-black fw-bold">City</label>
              <div className=" input-group input-group-outline border border-radius-lg input-group-lg">
                <select name="" className=" form-control ms-2" id="">
                  <option value="">Select City</option>
                </select>
              </div>
            </div>
          </div>
          <div className=" d-flex justify-content-between align-items-center gap-3 mb-3">
            <div className=" w-100 ">
              <label className=" form-label text-black fw-bold">
                E-mail Id
              </label>
              <div className=" input-group input-group-outline border border-radius-lg input-group-lg">
                <input
                  type="text"
                  className=" form-control ms-2"
                  placeholder="Enter e-mail Id"
                />
              </div>
            </div>
            <div className=" w-100 ">
              <label className=" form-label text-black fw-bold">
                Mobile Number
              </label>
              <div className=" input-group input-group-outline border border-radius-lg input-group-lg">
                <input
                  type="text"
                  className=" form-control ms-2"
                  placeholder="Enter mobile number"
                />
              </div>
            </div>
          </div>
          <div className=" d-flex justify-content-between align-items-center gap-3 mb-3">
            <div className=" w-100 ">
              <label className=" form-label text-black fw-bold">
                Address Line 1
              </label>
              <div className=" input-group input-group-outline border border-radius-lg input-group-lg">
                <input
                  type="text"
                  className=" form-control ms-2"
                  placeholder="Address Line 1"
                />
              </div>
            </div>
            <div className=" w-100 ">
              <label className=" form-label text-black fw-bold">
                Address Line 2
              </label>
              <div className=" input-group input-group-outline border border-radius-lg input-group-lg">
                <input
                  type="text"
                  className=" form-control ms-2"
                  placeholder="Address Line 2"
                />
              </div>
            </div>
          </div>
          <div className=" d-flex justify-content-between align-items-center gap-3 mb-3">
            <div className=" w-100 ">
              <label className=" form-label text-black fw-bold">Landmark</label>
              <div className=" input-group input-group-outline border border-radius-lg input-group-lg">
                <input
                  type="text"
                  className=" form-control ms-2"
                  placeholder="Landmark (optional)"
                />
              </div>
            </div>
            <div className=" w-100 ">
              <label className=" form-label text-black fw-bold">Pincode</label>
              <div className=" input-group input-group-outline border border-radius-lg input-group-lg">
                <input
                  type="text"
                  className=" form-control ms-2"
                  placeholder="Enter pincode"
                />
              </div>
            </div>
          </div>
          <div className="form-check">
            <input
              className="form-check-input"
              type="checkbox"
              value=""
              id="fcustomCheck1"
            />
            <label className="custom-control-label">
              Save this information for next time
            </label>
          </div>
          <div className=" text-center mb-1 pt-4">
            <button className=" btn btn-dark w-80 btn-md">Submit</button>
          </div>
        </div>
      </div>
      <div className=" display-mini display-mob">
        <div className="border-radius-0 mb-4 bg-white px-3">
          <div className=" d-flex justify-content-between align-items-center gap-3 mb-3 mt-2">
            <div className=" w-100 ">
              <label className=" form-label text-black fw-bold">
                Full Name
              </label>
              <div className=" input-group border border-radius-lg input-group-outline input-group-lg">
                <input
                  type="text"
                  className=" form-control ms-1"
                  placeholder="Enter Full Name"
                />
              </div>
            </div>
          </div>
          <div className=" w-100">
            <label className=" form-label text-black fw-bold">Country</label>
            <div className=" input-group border border-radius-lg input-group-outline input-group-lg mb-3">
              <select name="" className=" form-control ms-2" id="">
                <option value="">Select Country</option>
              </select>
            </div>
            <div className=" w-100">
              <label className=" form-label text-black fw-bold">State</label>
              <div className=" input-group border border-radius-lg input-group-outline input-group-lg mb-3">
                <select name="" className=" form-control ms-2" id="">
                  <option value="">Select State</option>
                </select>
              </div>
            </div>
          </div>
          <div className=" w-100 ">
            <label className=" form-label text-black fw-bold">District</label>
            <div className=" input-group border border-radius-lg input-group-outline input-group-lg mb-3">
              <select name="" className=" form-control ms-2 " id="">
                <option value="">Select District</option>
              </select>
            </div>
          </div>
          <div className=" w-100 ">
            <label className=" form-label text-black fw-bold">City</label>
            <div className=" input-group border border-radius-lg input-group-outline input-group-lg mb-3">
              <select name="" className=" form-control ms-2 " id="">
                <option value="">Select City</option>
              </select>
            </div>
          </div>
          <div className=" w-100 ">
            <label className=" form-label text-black fw-bold">E-mail Id</label>
            <div className=" input-group border border-radius-lg input-group-outline input-group-lg mb-3">
              <input
                type="text"
                className=" form-control ms-2"
                placeholder="Enter e-mail Id"
              />
            </div>
          </div>
          <div className=" w-100 ">
            <label className=" form-label text-black fw-bold">
              Mobile Number
            </label>
            <div className=" input-group border border-radius-lg input-group-outline input-group-lg mb-3">
              <input
                type="text"
                className=" form-control ms-2"
                placeholder="Enter mobile number"
              />
            </div>
          </div>
          <div className=" w-100 ">
            <label className=" form-label text-black fw-bold">
              Address Line 1
            </label>
            <div className=" input-group border border-radius-lg input-group-outline input-group-lg mb-3">
              <input
                type="text"
                className=" form-control ms-2"
                placeholder="Address Line 1"
              />
            </div>
          </div>
          <div className=" w-100 ">
            <label className=" form-label text-black fw-bold">
              Address Line 2
            </label>
            <div className=" input-group border border-radius-lg input-group-outline input-group-lg mb-3">
              <input
                type="text"
                className=" form-control ms-2"
                placeholder="Address Line 2"
              />
            </div>
          </div>
          <div className=" w-100 ">
            <label className=" form-label text-black fw-bold">Landmark</label>
            <div className=" input-group border border-radius-lg input-group-outline input-group-lg mb-3">
              <input
                type="text"
                className=" form-control ms-2"
                placeholder="Landmark (optional)"
              />
            </div>
          </div>
          <div className=" w-100 ">
            <label className=" form-label text-black fw-bold">Pincode</label>
            <div className=" input-group border border-radius-lg input-group-outline input-group-lg mb-3">
              <input
                type="text"
                className=" form-control ms-2"
                placeholder="Enter pincode"
              />
            </div>
          </div>
          <div className="form-check">
            <input
              className="form-check-input"
              type="checkbox"
              value=""
              id="fcustomCheck1"
            />
            <label className="custom-control-label">
              Save this information for next time
            </label>
          </div>
          <div className=" text-center mb-2 pt-2">
            <button className=" btn btn-dark w-80 btn-md">Submit</button>
          </div>
        </div>
      </div>
    </>
  );
};

export default NewAddress;
