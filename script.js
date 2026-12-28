const BIRTH_YEAR = 2002;
const BIRTH_MONTH = 1; // 0-indexed (1 = February)
const BIRTH_DAY = 26;
const LIFESPAN_YEARS = 80;

const birthDate = new Date(BIRTH_YEAR, BIRTH_MONTH, BIRTH_DAY, 0, 0, 0, 0);
const targetDate = new Date(BIRTH_YEAR + LIFESPAN_YEARS, BIRTH_MONTH, BIRTH_DAY, 0, 0, 0, 0);
const totalDurationMs = targetDate.getTime() - birthDate.getTime();
const birthUtcMs = Date.UTC(BIRTH_YEAR, BIRTH_MONTH, BIRTH_DAY);
const MS_PER_DAY = 1000 * 60 * 60 * 24;

const percentageEl = document.getElementById("percentage");
const progressTrackEl = document.getElementById("progress-track");
const progressFillEl = document.getElementById("progress-fill");
const daysCountEl = document.getElementById("days-count");

function updateProgress() {
  const now = new Date();

  const elapsedMs = Math.max(0, now.getTime() - birthDate.getTime());
  const rawPercent = (elapsedMs / totalDurationMs) * 100;
  const clampedPercent = Math.min(100, Math.max(0, rawPercent));

  const todayUtcMs = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  const daysLived = Math.max(0, Math.floor((todayUtcMs - birthUtcMs) / MS_PER_DAY));

  percentageEl.textContent = `${clampedPercent.toFixed(2)}%`;
  progressFillEl.style.width = `${clampedPercent}%`;
  progressTrackEl.setAttribute("aria-valuenow", clampedPercent.toFixed(2));
  daysCountEl.textContent = daysLived.toLocaleString();
}

updateProgress();
setInterval(updateProgress, 60 * 1000);
