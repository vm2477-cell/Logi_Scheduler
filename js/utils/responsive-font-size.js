function updateElementFontSize(element) {
    const scale = Number(element.dataset.responsiveFontScale);
    if (!Number.isFinite(scale)) return;

    const viewportWidth = element.ownerDocument.defaultView?.innerWidth || window.innerWidth;
    const clampedWidth = Math.min(Math.max(viewportWidth, 360), 1440);
    const baseSize = 17 + ((clampedWidth - 360) / 1080) * 8;
    element.style.fontSize = `${baseSize * scale / 100}px`;
}

export function applyResponsiveFontSize(element, percentage) {
    if (!element) return;

    element.dataset.responsiveFontScale = String(percentage);
    updateElementFontSize(element);
}

window.addEventListener('resize', () => {
    updateElementFontSize(document.documentElement);

    const analysisFrame = document.querySelector('iframe[title="파일 분석"]');
    const frameDocumentElement = analysisFrame?.contentDocument?.documentElement;
    if (frameDocumentElement) {
        updateElementFontSize(frameDocumentElement);
    }
});
