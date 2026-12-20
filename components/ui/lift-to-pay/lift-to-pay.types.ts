export type LiftToPayState = 'idle' | 'lifting' | 'sending';

export type LiftToPayLabels = Record<LiftToPayState, string>;

export type LiftToPayProps = {
  onConfirm: () => void;
  sending?: boolean;
  labels?: Partial<LiftToPayLabels>;
  accessibilityLabel?: string;
  className?: string;
};
