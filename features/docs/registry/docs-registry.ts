import type { DocEntry } from '../types/docs.types';
import { BOTTOM_SHEET_ENTRY } from './entries/bottom-sheet/bottom-sheet.entry';
import { LOGO_ENTRY } from './entries/logo/logo.entry';
import { SCAM_ALERT_ENTRY } from './entries/scam-alert/scam-alert.entry';
import { AGENT_APPROVAL_CARD_ENTRY } from './entries/agent-approval-card/agent-approval-card.entry';
import { AGENT_PERMISSIONS_ENTRY } from './entries/agent-permissions/agent-permissions.entry';
import { TOP_BAR_ENTRY } from './entries/top-bar/top-bar.entry';
import { TAB_BAR_ENTRY } from './entries/tab-bar/tab-bar.entry';
import { BALANCE_HEADER_ENTRY } from './entries/balance-header/balance-header.entry';
import { TRANSACTION_LIST_ENTRY } from './entries/transaction-list/transaction-list.entry';
import { TRANSACTION_DETAIL_ENTRY } from './entries/transaction-detail/transaction-detail.entry';
import { PAYMENT_REVIEW_ENTRY } from './entries/payment-review/payment-review.entry';
import { DIALOG_ENTRY } from './entries/dialog/dialog.entry';
import { ALERT_DIALOG_ENTRY } from './entries/alert-dialog/alert-dialog.entry';
import { STATE_MESSAGE_ENTRY } from './entries/state-message/state-message.entry';
import { SCREEN_HEADING_ENTRY } from './entries/screen-heading/screen-heading.entry';
import { AGENT_IDENTITY_ENTRY } from './entries/agent-identity/agent-identity.entry';
import { LIMIT_ROW_ENTRY } from './entries/limit-row/limit-row.entry';
import { PERMISSION_EXPIRY_ENTRY } from './entries/permission-expiry/permission-expiry.entry';
import { BIOMETRIC_CONFIRM_ENTRY } from './entries/biometric-confirm/biometric-confirm.entry';
import { LIFT_TO_PAY_ENTRY } from './entries/lift-to-pay/lift-to-pay.entry';
import { RECIPIENT_CHECK_ENTRY } from './entries/recipient-check/recipient-check.entry';
import { SIGNAL_ROW_ENTRY } from './entries/signal-row/signal-row.entry';
import { COUNTDOWN_ENTRY } from './entries/countdown/countdown.entry';
import { FIELD_ENTRY } from './entries/field/field.entry';
import { SELECT_ENTRY } from './entries/select/select.entry';
import { RADIO_GROUP_ENTRY } from './entries/radio-group/radio-group.entry';
import { INPUT_OTP_ENTRY } from './entries/input-otp/input-otp.entry';
import { CARD_ENTRY } from './entries/card/card.entry';
import { TABS_ENTRY } from './entries/tabs/tabs.entry';
import { LIST_ITEM_ENTRY } from './entries/list-item/list-item.entry';
import { DETAIL_ROW_ENTRY } from './entries/detail-row/detail-row.entry';
import { AMOUNT_DISPLAY_ENTRY } from './entries/amount-display/amount-display.entry';
import { QUICK_ACTION_ENTRY } from './entries/quick-action/quick-action.entry';
import { ALERT_ENTRY } from './entries/alert/alert.entry';
import { TOAST_ENTRY } from './entries/toast/toast.entry';
import { AVATAR_ENTRY } from './entries/avatar/avatar.entry';
import { BACKDROP_ENTRY } from './entries/backdrop/backdrop.entry';
import { BADGE_ENTRY } from './entries/badge/badge.entry';
import { BUTTON_ENTRY } from './entries/button/button.entry';
import { CHECKBOX_ENTRY } from './entries/checkbox/checkbox.entry';
import { ICON_ENTRY } from './entries/icon/icon.entry';
import { INPUT_ENTRY } from './entries/input/input.entry';
import { LABEL_ENTRY } from './entries/label/label.entry';
import { ORB_ENTRY } from './entries/orb/orb.entry';
import { PROGRESS_ENTRY } from './entries/progress/progress.entry';
import { RADIO_ENTRY } from './entries/radio/radio.entry';
import { SEPARATOR_ENTRY } from './entries/separator/separator.entry';
import { SKELETON_ENTRY } from './entries/skeleton/skeleton.entry';
import { SWITCH_ENTRY } from './entries/switch/switch.entry';
import { TEXT_ENTRY } from './entries/text/text.entry';
import { TEXTAREA_ENTRY } from './entries/textarea/textarea.entry';

export const DOCS_ENTRIES: readonly DocEntry[] = [
  ICON_ENTRY,
  TEXT_ENTRY,
  LABEL_ENTRY,
  SEPARATOR_ENTRY,
  BADGE_ENTRY,
  AVATAR_ENTRY,
  BUTTON_ENTRY,
  INPUT_ENTRY,
  TEXTAREA_ENTRY,
  CHECKBOX_ENTRY,
  RADIO_ENTRY,
  SWITCH_ENTRY,
  PROGRESS_ENTRY,
  SKELETON_ENTRY,
  BACKDROP_ENTRY,
  ORB_ENTRY,
  LOGO_ENTRY,
  FIELD_ENTRY,
  SELECT_ENTRY,
  RADIO_GROUP_ENTRY,
  INPUT_OTP_ENTRY,
  CARD_ENTRY,
  TABS_ENTRY,
  LIST_ITEM_ENTRY,
  DETAIL_ROW_ENTRY,
  AMOUNT_DISPLAY_ENTRY,
  QUICK_ACTION_ENTRY,
  ALERT_ENTRY,
  TOAST_ENTRY,
  STATE_MESSAGE_ENTRY,
  SCREEN_HEADING_ENTRY,
  AGENT_IDENTITY_ENTRY,
  LIMIT_ROW_ENTRY,
  PERMISSION_EXPIRY_ENTRY,
  BIOMETRIC_CONFIRM_ENTRY,
  LIFT_TO_PAY_ENTRY,
  RECIPIENT_CHECK_ENTRY,
  SIGNAL_ROW_ENTRY,
  COUNTDOWN_ENTRY,
  TOP_BAR_ENTRY,
  TAB_BAR_ENTRY,
  BALANCE_HEADER_ENTRY,
  TRANSACTION_LIST_ENTRY,
  TRANSACTION_DETAIL_ENTRY,
  PAYMENT_REVIEW_ENTRY,
  DIALOG_ENTRY,
  ALERT_DIALOG_ENTRY,
  BOTTOM_SHEET_ENTRY,
  SCAM_ALERT_ENTRY,
  AGENT_APPROVAL_CARD_ENTRY,
  AGENT_PERMISSIONS_ENTRY,
];

export const getDocEntry = (slug: string) => DOCS_ENTRIES.find((entry) => entry.slug === slug);

export const getDocSlugs = () => DOCS_ENTRIES.map((entry) => entry.slug);
