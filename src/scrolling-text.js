export function initScrollingText() {
  const scrollingTexts = document.querySelectorAll(".scrolling-text-wrapper");

  scrollingTexts.forEach((wrapper) => {
    const text = wrapper.querySelector(".scrolling-text");
    if (!text) return;

    // Duplicate text for seamless loop
    const duplicatedText = text.cloneNode(true);
    duplicatedText.setAttribute("aria-hidden", "true");
    wrapper.appendChild(duplicatedText);

    // Reset animation on mouse enter (optional pause effect)
    wrapper.addEventListener("mouseenter", () => {
      wrapper.style.animationPlayState = "paused";
    });

    wrapper.addEventListener("mouseleave", () => {
      wrapper.style.animationPlayState = "running";
    });
  });
}
