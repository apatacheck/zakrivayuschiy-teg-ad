const saveButton = document.querySelector('.save-button');
const modal = document.getElementById('save-modal');

if (saveButton && modal) {
  saveButton.addEventListener('click', () => {
    modal.showModal();
  });
}