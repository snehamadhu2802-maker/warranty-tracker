import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddProduct() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    category: "",
    purchaseDate: "",
    warrantyPeriod: "",
    warrantyUnit: "Years",
    price: "",
    description: "",
    image: ""
  });

  const [loading, setLoading] = useState(false);


  // Handle input changes
  const handleChange = (e) => {

    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value
    });

  };


  // Submit form
  const handleSubmit = async (e) => {

    e.preventDefault();

    setLoading(true);

    try {

      const response = await fetch(
        "http://localhost:3000/products",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            ...formData,
            warrantyPeriod: Number(formData.warrantyPeriod),
            price: Number(formData.price)
          })
        }
      );


      if (!response.ok) {
        throw new Error("Failed to add product");
      }


      alert("Product added successfully!");

      navigate("/products");


    } catch (error) {

      console.error(error);

      alert(
        "Failed to add product. Please try again."
      );


    } finally {

      setLoading(false);

    }

  };


  // Reset form
  const handleReset = () => {

    setFormData({
      name: "",
      category: "",
      purchaseDate: "",
      warrantyPeriod: "",
      warrantyUnit: "Years",
      price: "",
      description: "",
      image: ""
    });

  };


  return (

    <div className="container-fluid py-5 px-4 px-md-5">


      {/* Page Header */}

      <div className="mb-4">

        <h1 className="fw-bold">

          <i className="bi bi-plus-circle text-primary me-2"></i>

          Add Product

        </h1>

        <p className="text-muted">

          Add a new product and its warranty information.

        </p>

      </div>



      {/* Form Card */}

      <div className="card shadow-sm border-0">

        <div className="card-body p-4 p-md-5">

          <form onSubmit={handleSubmit}>

            <div className="row g-4">


              {/* Product Name */}

              <div className="col-md-6">

                <label className="form-label fw-semibold">

                  Product Name

                </label>

                <input
                  type="text"
                  className="form-control"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter product name"
                  required
                />

              </div>



              {/* Category */}

              <div className="col-md-6">

                <label className="form-label fw-semibold">

                  Category

                </label>

                <select
                  className="form-select"
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  required
                >

                  <option value="">
                    Select category
                  </option>

                  <option value="Laptop">
                    Laptop
                  </option>

                  <option value="Mobile">
                    Mobile
                  </option>

                  <option value="TV">
                    TV
                  </option>

                  <option value="Refrigerator">
                    Refrigerator
                  </option>

                  <option value="Washing Machine">
                    Washing Machine
                  </option>

                  <option value="Electronics">
                    Electronics
                  </option>

                  <option value="Other">
                    Other
                  </option>

                </select>

              </div>



              {/* Purchase Date */}

              <div className="col-md-6">

                <label className="form-label fw-semibold">

                  Purchase Date

                </label>

                <input
                  type="date"
                  className="form-control"
                  name="purchaseDate"
                  value={formData.purchaseDate}
                  onChange={handleChange}
                  required
                />

              </div>



              {/* Warranty */}

              <div className="col-md-6">

                <label className="form-label fw-semibold">

                  Warranty Period

                </label>

                <div className="input-group">

                  <input
                    type="number"
                    className="form-control"
                    name="warrantyPeriod"
                    value={formData.warrantyPeriod}
                    onChange={handleChange}
                    placeholder="Enter period"
                    min="1"
                    required
                  />

                  <select
                    className="form-select"
                    name="warrantyUnit"
                    value={formData.warrantyUnit}
                    onChange={handleChange}
                  >

                    <option value="Years">
                      Years
                    </option>

                    <option value="Months">
                      Months
                    </option>

                  </select>

                </div>

              </div>



              {/* Price */}

              <div className="col-md-6">

                <label className="form-label fw-semibold">

                  Purchase Price

                </label>

                <div className="input-group">

                  <span className="input-group-text">
                    ₹
                  </span>

                  <input
                    type="number"
                    className="form-control"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="Enter price"
                    min="0"
                    required
                  />

                </div>

              </div>



              {/* Description */}

              <div className="col-12">

                <label className="form-label fw-semibold">

                  Description

                </label>

                <textarea
                  className="form-control"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  rows="4"
                  placeholder="Enter product description"
                ></textarea>

              </div>



              {/* Product Image URL */}

              <div className="col-12">

                <label className="form-label fw-semibold">

                  Product Image URL

                </label>

                <div className="input-group">

                  <span className="input-group-text">

                    <i className="bi bi-image"></i>

                  </span>

                  <input
                    type="url"
                    className="form-control"
                    name="image"
                    value={formData.image}
                    onChange={handleChange}
                    placeholder="Paste product image URL here"
                  />

                </div>

                <div className="form-text">

                  Copy the image address from your browser
                  and paste it here.

                </div>

              </div>



              {/* Image Preview */}

              {formData.image && (

                <div className="col-12">

                  <div className="card border">

                    <div className="card-body">

                      <h6 className="fw-semibold mb-3">

                        <i className="bi bi-eye me-2"></i>

                        Image Preview

                      </h6>


                      <div className="text-center">

                        <img
                          src={formData.image}
                          alt="Product Preview"
                          className="img-fluid rounded border"
                          style={{
                            maxHeight: "300px",
                            maxWidth: "100%",
                            objectFit: "contain"
                          }}
                          onError={(e) => {
                            e.currentTarget.style.display = "none";
                          }}
                        />

                      </div>

                    </div>

                  </div>

                </div>

              )}



              {/* Buttons */}

              <div className="col-12">

                <hr />

                <div className="d-flex gap-2 flex-wrap">


                  {/* Add Product */}

                  <button
                    type="submit"
                    className="btn btn-primary"
                    disabled={loading}
                  >

                    {loading ? (

                      <>

                        <span
                          className="spinner-border spinner-border-sm me-2"
                        ></span>

                        Adding...

                      </>

                    ) : (

                      <>

                        <i className="bi bi-plus-circle me-2"></i>

                        Add Product

                      </>

                    )}

                  </button>



                  {/* Reset */}

                  <button
                    type="button"
                    className="btn btn-outline-secondary"
                    onClick={handleReset}
                    disabled={loading}
                  >

                    <i className="bi bi-arrow-counterclockwise me-2"></i>

                    Reset

                  </button>



                  {/* Cancel */}

                  <button
                    type="button"
                    className="btn btn-outline-danger"
                    onClick={() => navigate("/products")}
                    disabled={loading}
                  >

                    <i className="bi bi-x-circle me-2"></i>

                    Cancel

                  </button>

                </div>

              </div>


            </div>

          </form>

        </div>

      </div>

    </div>

  );

}

export default AddProduct;