import Modal from "react-modal";
import { TEXTS } from "../i18n/texts";
import useTranslate from "../i18n/useTranslate";
import Icon from "./Icon";

export default function Dialog({ title, onClose, isWide = false, children }) {
  const translate = useTranslate();
  return (
    <Modal
      isOpen
      onRequestClose={onClose}
      contentLabel={title}
      className={isWide ? "dialog wide" : "dialog"}
      overlayClassName="overlay"
      bodyOpenClassName="no-scroll"
    >
      <header className="dialog-head">
        <h2>{title}</h2>
        <button
          type="button"
          className="icon-button"
          onClick={onClose}
          aria-label={translate(TEXTS.app.close)}
        >
          <Icon name="close" />
        </button>
      </header>
      {children}
    </Modal>
  );
}
