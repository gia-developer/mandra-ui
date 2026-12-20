const SECONDS_PER_MINUTE = 60;

export const formatCountdown = (seconds: number) => {
  const safe = Math.max(0, Math.ceil(seconds));
  const minutes = Math.floor(safe / SECONDS_PER_MINUTE);
  const rest = safe % SECONDS_PER_MINUTE;
  return `${String(minutes).padStart(2, '0')}:${String(rest).padStart(2, '0')}`;
};

export const countdownProgress = (remaining: number, total: number) =>
  total > 0 ? ((total - Math.max(0, remaining)) / total) * 100 : 100;
