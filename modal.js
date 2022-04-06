class Modal {
  constructor(elementId) {
    this.element = document.getElementById(elementId);
    this.element.style.display = 'none';
  }
  open() { this.element.style.display = 'block'; }
  close() { this.element.style.display = 'none'; }
  toggle() {
    this.element.style.display === 'none' ? this.open() : this.close();
  }
}
export default Modal;
