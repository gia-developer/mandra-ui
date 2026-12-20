export type CountdownProps = {
  remainingSeconds: number;
  totalSeconds: number;
  runningLabel: string;
  readyLabel: string;
  readyText: string;
  runningHelper?: string;
  readyHelper?: string;
  className?: string;
};
