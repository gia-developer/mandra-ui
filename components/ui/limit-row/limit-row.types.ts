export type LimitRowControl =
  | { type: 'switch'; checked: boolean; onCheckedChange: (checked: boolean) => void }
  | { type: 'value'; value: string; onPress?: () => void }
  | { type: 'progress'; value: number };

export type LimitRowProps = {
  title: string;
  description?: string;
  control: LimitRowControl;
  separator?: boolean;
  className?: string;
};
