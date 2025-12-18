export function initCountdown() {
  const countdownElement = document.getElementById("countdown");
  if (!countdownElement) return;

  // Set target date (example: 30 days from now)
  const targetDate = new Date();
  targetDate.setDate(targetDate.getDate() + 30);

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDate.getTime() - now;

    if (distance < 0) {
      countdownElement.innerHTML =
        '<div class="countdown-expired">Event Starting Soon</div>';
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor(
      (distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
    );
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    countdownElement.innerHTML = `
      <div class="countdown-item">
        <div class="countdown-value">${days.toString().padStart(2, "0")}</div>
        <div class="countdown-label">Days</div>
      </div>
      <div class="countdown-separator">:</div>
      <div class="countdown-item">
        <div class="countdown-value">${hours.toString().padStart(2, "0")}</div>
        <div class="countdown-label">Hours</div>
      </div>
      <div class="countdown-separator">:</div>
      <div class="countdown-item">
        <div class="countdown-value">${minutes
          .toString()
          .padStart(2, "0")}</div>
        <div class="countdown-label">Minutes</div>
      </div>
      <div class="countdown-separator">:</div>
      <div class="countdown-item">
        <div class="countdown-value">${seconds
          .toString()
          .padStart(2, "0")}</div>
        <div class="countdown-label">Seconds</div>
      </div>
    `;
  }

  updateCountdown();
  setInterval(updateCountdown, 1000);
}
