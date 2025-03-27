import React from "react";
import "./alert.css";

interface AlertProps {
  title?: string;
  message?: string;
  isOpen: boolean;
  onCancelButtonClick: () => void;
  onSubmitButtonClick: () => void;
  submitText?: string;
  cancelText?: string;
}

const Alert: React.FC<AlertProps> = ({
  title = "Confirm Action",
  message = "Are you sure you want to proceed?",
  isOpen,
  onCancelButtonClick,
  onSubmitButtonClick,
  submitText = "Yes",
  cancelText = "Cancel",
}) => {
  if (!isOpen) return null;

  return (
    <div className="custom-modal-overlay">
      <div className="custom-modal">
        <h2>{title}</h2>
        <label>{message}</label>
        <div className="modal-buttons">
          <button onClick={onCancelButtonClick} className="submit-button">
            {cancelText}
          </button>
          <button onClick={onSubmitButtonClick} className="cancel-button">
            {submitText}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Alert;
