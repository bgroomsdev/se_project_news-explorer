import ModalWithForm from "../ModalWithForm/ModalWithForm.jsx";
import { useFormAndValidation } from "../../hooks/useFormAndValidation.js";

function LoginModal({
  isOpen,
  onClose,
  onLogin,
  onSwitchToRegister,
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
    onLogin({
      email: values.email || "",
      password: values.password || "",
    });
  }

  return (
    <ModalWithForm
      title="Sign in"
      name="login"
      buttonText="Sign in"
      isOpen={isOpen}
      onClose={handleClose}
      onSubmit={handleSubmit}
      isSubmitDisabled={!isValid}
      errorMessage={errorMessage}
      switchText="Sign up"
      onSwitchClick={() => {
        handleClose();
        onSwitchToRegister();
      }}
    >
      <label className="modal__label" htmlFor="login-email">
        Email
      </label>
      <input
        id="login-email"
        name="email"
        type="email"
        className="modal__input"
        placeholder="Enter email"
        value={values.email || ""}
        onChange={handleChange}
        required
      />
      <span className="modal__error">{errors.email || ""}</span>

      <label className="modal__label" htmlFor="login-password">
        Password
      </label>
      <input
        id="login-password"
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
    </ModalWithForm>
  );
}

export default LoginModal;
