import { useEffect, useState } from 'react';
import { Animated, PanResponder, Platform } from 'react-native';

import { LIFT_TO_PAY_MAX_LIFT, LIFT_TO_PAY_THRESHOLD } from './lift-to-pay.constants';

type LiftGestureOptions = {
  enabled: boolean;
  onConfirm: () => void;
};

const createLiftController = (offset: Animated.Value, setLifting: (lifting: boolean) => void) => {
  let lifting = false;
  let enabled = true;
  let confirm = () => {};

  const settle = () => {
    lifting = false;
    setLifting(false);
    Animated.spring(offset, { toValue: 0, useNativeDriver: Platform.OS !== 'web' }).start();
  };

  const responder = PanResponder.create({
    onStartShouldSetPanResponder: () => enabled,
    onMoveShouldSetPanResponder: () => enabled,
    onPanResponderMove: (_, gesture) => {
      const lift = Math.min(LIFT_TO_PAY_MAX_LIFT, Math.max(0, -gesture.dy));
      offset.setValue(-lift);
      const isLifting = lift >= LIFT_TO_PAY_THRESHOLD;
      if (isLifting !== lifting) {
        lifting = isLifting;
        setLifting(isLifting);
      }
    },
    onPanResponderRelease: () => {
      const shouldConfirm = lifting;
      settle();
      if (shouldConfirm) {
        confirm();
      }
    },
    onPanResponderTerminate: settle,
  });

  const update = (nextEnabled: boolean, nextConfirm: () => void) => {
    enabled = nextEnabled;
    confirm = nextConfirm;
  };

  return { panHandlers: responder.panHandlers, update };
};

export function useLiftGesture({ enabled, onConfirm }: LiftGestureOptions) {
  const [lifting, setLifting] = useState(false);
  const [offset] = useState(() => new Animated.Value(0));
  const [controller] = useState(() => createLiftController(offset, setLifting));

  useEffect(() => {
    controller.update(enabled, onConfirm);
  }, [controller, enabled, onConfirm]);

  return { lifting, offset, panHandlers: controller.panHandlers };
}
