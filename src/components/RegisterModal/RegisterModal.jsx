import ModalWithForm from "../ModalWithForm/ModalWithForm.jsx";
import { useFormAndValidation } from "../../hooks/useFormAndValidation.js";

function RegisterModal({
  isOpen,
  onClose,
  onRegister,
  onSwitchToLogin,
  errorMessage,
}) {
  const { values, handleChange, errors, isValid, resetForm } =
    useFormAndValidation();

  function handleClose() {
    resetForm();
    onClose();
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!isValid) return;
    onRegister({
      email: values.email || "",
      password: values.password || "",
      name: (values.name || "").trim(),
    });
  }

  return (
    <ModalWithForm
      title="Sign up"
      name="register"
      buttonText="Sign up"
      isOpen={isOpen}
      onClose={handleClose}
      onSubmit={handleSubmit}
      isSubmitDisabled={!isValid}
      errorMessage={errorMessage}
      switchText="Sign in"
      onSwitchClick={() => {
        handleClose();
        onSwitchToLogin();
      }}
    >
      <label className="modal__label" htmlFor="register-email">
        Email
      </label>
      <input
        id="register-email"
        name="email"
        type="email"
        className="modal__input"
        placeholder="Enter email"
        value={values.email || ""}
        onChange={handleChange}
        required
      />
      <span className="modal__error">{errors.email || ""}</span>

      <label className="modal__label" htmlFor="register-password">
        Password
      </label>
      <input
        id="register-password"
        name="password"
        type="password"
        className="modal__input"
        placeholder="Enter password"
        value={values.password || ""}
        onChange={handleChange}
        minLength={6}
        required
      />
      <span className="modal__error">{errors.password || ""}</span>

      <label className="modal__label" htmlFor="register-name">
        Username
      </label>
      <input
        id="register-name"
        name="name"
        type="text"
        className="modal__input"
        placeholder="Enter your username"
        value={values.name || ""}
        onChange={handleChange}
        minLength={2}
        required
      />
      <span className="modal__error">{errors.name || ""}</span>
    </ModalWithForm>
  );
}

export default RegisterModal;
