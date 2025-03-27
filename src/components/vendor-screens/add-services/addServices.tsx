import React, { useState, ChangeEvent, FormEvent, useEffect } from "react";
import { postRequest, getRequest } from "../../../services/apiService";
import "./addServices.css";
import { handleApiError } from "../../../error-handling/errorHandler";
import CategoriesModal from "../../shared-components/categories-modal/categoriesModal";

interface Category {
  id: string;
  category_name: string;
}

interface FormData {
  user_id: string;
  title: string;
  price: string;
  description: string;
  category: Category[]; // Now it's an array
  image: File | null;
}

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const AddService: React.FC = () => {
  const [categoriesData, setCategoriesData] = useState<
    { id: string; category_name: string }[]
  >([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState<boolean>(false); // Modal state
  const [fileName, setFileName] = useState("No file chosen");

  const [formData, setFormData] = useState<FormData>({
    user_id: "",
    title: "",
    price: "",
    description: "",
    category: [],
    image: null,
  });

  useEffect(() => {
    fetchCategories();
    const res = localStorage.getItem("userData");
    if (res) {
      const parsedData = JSON.parse(res);
      setFormData((prev) => ({ ...prev, user_id: parsedData.id }));
    }
  }, []);

  useEffect(() => {
    console.log(categoriesData);
  }, [categoriesData]);

  const fetchCategories = async () => {
    try {
      const response = await getRequest("categories");
      setCategoriesData(response.categories);
    } catch (error: any) {
      setError(error);
      handleApiError("categories", error);
    }
  };

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleCategoryChange = (selectedCategories: Category[]) => {
    if (selectedCategories.length > 1) {
      alert("You can one category only");
      return;
    }
    setFormData({ ...formData, category: selectedCategories });
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];

      if (file.size > MAX_FILE_SIZE) {
        alert("File size must be less than 5MB.");
        return;
      } 
      setFileName(e.target.files[0].name);
      setFormData({ ...formData, image: file });
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.image) {
      alert("Please select an image which doesn't exceed 5MB size.");
      return;
    }

    if (!formData.user_id) {
      alert("User ID is missing. Please log in again.");
      return;
    }

    setLoading(true);

    const formDataToSend = new FormData();
    formDataToSend.append("user_id", formData.user_id);
    formDataToSend.append("title", formData.title);
    formDataToSend.append("price", formData.price);
    formDataToSend.append("description", formData.description);
    formDataToSend.append("category", JSON.stringify(formData.category));
    formDataToSend.append("image", formData.image);

    try {
      const response = await postRequest("add-service", formDataToSend, true);
      if (response.status === true) {
        alert(response.message);
      } else {
        alert(response.message);
      }
    } catch (error: any) {
      setError(error.message || "Failed to add service.");
      handleApiError("add-service", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading)
    return (
      <div className="slider-loading-container">
        <div className="loading-spinner"></div>
      </div>
    );

  if (error) return <div className="error-message">Error: {error}</div>;

  return (
    <div className="add-services-container">
      <h3 className="profile-title">Add Service</h3>
      <form
        className="profile-form"
        onSubmit={handleSubmit}
        encType="multipart/form-data"
      >
        <h3 className="add-services-input-heading">Title</h3>
        <input
          className="add-services-field"
          type="text"
          name="title"
          placeholder="Enter Service Title"
          value={formData.title}
          onChange={handleChange}
          required
        />
        <h3 className="add-services-input-heading">Price</h3>
        <input
          className="add-services-field"
          type="number"
          name="price"
          placeholder="Enter Price"
          value={formData.price}
          onChange={handleChange}
          required
        />
        <h3 className="add-services-input-heading">Description</h3>
        <div>
          <textarea
            className="description-field"
            name="description"
            placeholder="Enter Service Description"
            maxLength={300}
            value={formData.description}
            onChange={handleChange}
            required
          />
          <p className="category-note">Max 300 characters*</p>
        </div>
        <h3 className="add-services-input-heading">Category</h3>
        <div>
          <button
            type="button"
            className="category-field"
            onClick={() => setModalOpen(true)}
          >
            <p className="selected-categories">
              {formData.category.length > 0
                ? formData.category.map((cat) => cat.category_name).join(", ")
                : "Select Category"}
            </p>
          </button>

          {modalOpen && (
            <CategoriesModal
              categories={categoriesData}
              selectedCategories={formData.category}
              onClose={() => setModalOpen(false)}
              onSelect={handleCategoryChange}
            />
          )}
          <p className="category-note">Select up to 5 categories*</p>
        </div>

        <h3 className="add-services-input-heading">Image</h3>
        <div className="image-field">
          <input
            className="image-field-hidden"
            type="file"
            accept="image/png, image/jpeg"
            id="fileInput"
            onChange={handleFileChange}
            required
          />
          <label htmlFor="fileInput" className="image-file-upload">
            {fileName}
          </label>
        </div>

        <div className="add-services-footer-container">
          <button className="add-services-button" type="submit">
            Add Service
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddService;
