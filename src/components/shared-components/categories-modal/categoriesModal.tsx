import React, { useState } from "react";
import "./categoriesModal.css";

interface Category {
  id: string;
  category_name: string;
}

interface CategoryModalProps {
  categories: Category[];
  selectedCategories: Category[];
  onClose: () => void;
  onSelect: (selected: Category[]) => void;
}

const CategoriesModal: React.FC<CategoryModalProps> = ({
  categories,
  selectedCategories,
  onClose,
  onSelect,
}) => {
  const [selected, setSelected] = useState<Category[]>(selectedCategories);

  const handleCategoryClick = (category: Category) => {
    let updatedSelection = [...selected];

    if (updatedSelection.some((c) => c.id === category.id)) {
      updatedSelection = updatedSelection.filter((c) => c.id !== category.id);
    } else {
      if (updatedSelection.length < 1) {
        updatedSelection.push(category);
      } else {
        alert("You can one category only");
        return;
      }
    }

    setSelected(updatedSelection);
  };

  const handleConfirm = () => {
    onSelect(selected);
    onClose();
  };

  return (
    <div className="categories-modal-overlay">
      <div className="categories-modal-content">
        <h3>Select Categories</h3>
        <div className="category-grid">
          {categories.map((category) => (
            <div
              key={category.id}
              className={`category-modal-card ${
                selected.some((c) => c.id === category.id) ? "selected" : ""
              }`}
              onClick={() => handleCategoryClick(category)}
            >
              {category.category_name}
            </div>
          ))}
        </div>
        <div className="modal-buttons">
          <button onClick={onClose} className="category-cancel-button">
            Cancel
          </button>
          <button onClick={handleConfirm} className="category-submit-button">
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

export default CategoriesModal;
