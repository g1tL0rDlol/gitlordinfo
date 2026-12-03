document.addEventListener('DOMContentLoaded', () => {
  const dot = document.getElementById('status-dot');
  const text = document.getElementById('status-text');
  const timeEl = document.getElementById('local-time');
  if (!dot || !text || !timeEl) return;

  function updateStatus() {
    const now = new Date();
    const utc = now.getTime() + now.getTimezoneOffset() * 60000;
    const msk = new Date(utc + 3600000 * 3);

    const hours = msk.getHours();
    const mins = String(msk.getMinutes()).padStart(2, '0');
    const timeStr = `${String(hours).padStart(2, '0')}:${mins} MSK`;

    timeEl.textContent = `[${timeStr}]`;
    if if (hours >= 23 || hours < 6) {
      text.textContent = 'status: SLEEPING';
      dot.className = 'status-dot sleep';
    } else if (hours >= 6 && hours < 18) {
      text.textContent = 'status: AFK / GRINDING';
      dot.className = 'status-dot afk';
    } else {
      text.textContent = 'status: ONLINE / CODING';
      dot.className = 'status-dot online';
    }
  }

  updateStatus();
  setInterval(updateStatus, 30000);
});
