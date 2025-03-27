import { toast } from "react-toastify";

export const handleApiError = (apiName: string, error: unknown): string => {
  let errorMessage = "An unknown error occurred.";

  if (error instanceof Error) {
    errorMessage = error.message;
  } else if (typeof error === "string") {
    errorMessage = error;
  }

  console.error(apiName + "error:", errorMessage);
  toast.error(errorMessage);

  return errorMessage;
};

export const handleComponentError = (error: unknown): void => {
  console.error("Component Error:", error);
  toast.error("Something went wrong. Please try again.");
};
