export type BiometricState = 'idle' | 'scanning' | 'success' | 'failed';

export type BiometricConfirmProps = {
  state: BiometricState;
  title: string;
  description?: string;
  className?: string;
};
