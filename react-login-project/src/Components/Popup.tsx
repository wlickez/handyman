import { Button, Modal } from "react-bootstrap";

type PopupProps = {
  show: boolean;
  title: string;
  message: string;
  onClose: () => void;
  closeText?: string;
};

export default function Popup({
  show,
  title,
  message,
  onClose,
  closeText = "Cerrar",
}: PopupProps) {
  return (
    <Modal show={show} onHide={onClose} centered>
      <Modal.Header closeButton>
        <Modal.Title>{title}</Modal.Title>
      </Modal.Header>

      <Modal.Body>{message}</Modal.Body>

      <Modal.Footer>
        <Button onClick={onClose}>{closeText}</Button>
      </Modal.Footer>
    </Modal>
  );
}