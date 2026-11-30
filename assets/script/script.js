const previewTrigger = document.querySelector('.app-preview-trigger');
const imageViewer = document.querySelector('.image-viewer');
const closeButton = imageViewer?.querySelector('.image-viewer-close');

if (previewTrigger && imageViewer instanceof HTMLDialogElement) {
    previewTrigger.addEventListener('click', () => imageViewer.showModal());
    closeButton?.addEventListener('click', () => imageViewer.close());
    imageViewer.addEventListener('click', (event) => {
        if (event.target === imageViewer) {
            imageViewer.close();
        }
    });
    imageViewer.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') {
            event.preventDefault();
            imageViewer.close();
        }
    });
}