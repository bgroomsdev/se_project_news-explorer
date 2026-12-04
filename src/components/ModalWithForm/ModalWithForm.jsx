import "./ModalWithForm.css";
import { Modal } from "../Modal/Modal.jsx";

function ModalWithForm({
  title,
  name,
  buttonText,
  isOpen,
  onClose,
  onSubmit,
  isSubmitDisabled,
  switchText,
  onSwitchClick,
  errorMessage,
  children,
}) {
  if (!isOpen) return null;

  return (
    <Modal name={name} onClose={onClose}>
      <h2 className="modal__title">{title}</h2>

      {buttonText ? (
        <>
          <form
            className="modal__form"
            name={name}
            onSubmit={onSubmit}
            noValidate
          >
            {children}
            {errorMessage && (
              <span className="modal__error">{errorMessage}</span>
            )}
            <button
              type="submit"
              className={`modal__submit-button ${
                isSubmitDisabled ? "modal__submit-button_disabled" : ""
              }`}
              disabled={isSubmitDisabled}
            >
              {buttonText}
            </button>
          </form>

          {switchText && (
            <p className="modal__switch">
              or{" "}
              <button
                type="button"
                className="modal__switch-button"
                onClick={onSwitchClick}
              >
                {switchText}
              </button>
            </p>
          )}
        </>
      ) : (
        <button
          type="button"
          className="modal__switch-button modal__switch-button_standalone"
          onClick={onSwitchClick}
        >
          {switchText}
        </button>
      )}
    </Modal>
  );
}

export default ModalWithForm;
