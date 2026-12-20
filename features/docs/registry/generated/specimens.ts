import type { DocSpecimenSource } from '../../types/docs.types';

export const SPECIMENS: Record<string, Record<string, DocSpecimenSource[]>> = {
  'agent-approval-card': {
    States: [
      {
        label: 'pending',
        code: "import { AgentApprovalCard } from '@/components/organisms/agent-approval-card';\n\nconst noop = () => {};\n\nexport function AgentApprovalCardExample() {\n  return (\n    <AgentApprovalCard\n      state=\"pending\"\n      agent={{ name: 'Shopping Agent', company: 'by Acme AI', status: 'verified' }}\n      amountLabel=\"Wants to pay Grocer Co.\"\n      whole=\"€84\"\n      decimals=\".20\"\n      details={[\n        { label: 'Reason', value: 'Weekly groceries' },\n        { label: 'Left this month', value: '€50.00 of €200' },\n      ]}\n      approveAction={{ label: 'Approve', onPress: noop }}\n      declineAction={{ label: 'Decline', onPress: noop }}\n    />\n  );\n}",
      },
      {
        label: 'needs-auth',
        code: "import { AgentApprovalCard } from '@/components/organisms/agent-approval-card';\n\nconst noop = () => {};\n\nexport function AgentApprovalCardExample() {\n  return (\n    <AgentApprovalCard\n      state=\"needs-auth\"\n      agent={{ name: 'Shopping Agent', company: 'by Acme AI', status: 'verified' }}\n      amountLabel=\"Wants to pay TechStore\"\n      whole=\"€1,250\"\n      decimals=\".00\"\n      details={[\n        { label: 'Reason', value: 'Laptop replacement' },\n        { label: 'Approval limit', value: 'Above €500' },\n      ]}\n      approveAction={{ label: 'Approve with Face ID', onPress: noop }}\n      declineAction={{ label: 'Decline', onPress: noop }}\n    />\n  );\n}",
      },
      {
        label: 'approved',
        code: "import { AgentApprovalCard } from '@/components/organisms/agent-approval-card';\n\nconst noop = () => {};\n\nexport function AgentApprovalCardExample() {\n  return (\n    <AgentApprovalCard\n      state=\"approved\"\n      agent={{ name: 'Shopping Agent', company: 'by Acme AI', status: 'verified' }}\n      amountLabel=\"Wants to pay Grocer Co.\"\n      whole=\"€84\"\n      decimals=\".20\"\n      details={[\n        { label: 'Reason', value: 'Weekly groceries' },\n        { label: 'Left this month', value: '€50.00 of €200' },\n      ]}\n      approveAction={{ label: 'Approve', onPress: noop }}\n      declineAction={{ label: 'Decline', onPress: noop }}\n      resultText=\"Paid just now\"\n    />\n  );\n}",
      },
      {
        label: 'declined',
        code: "import { AgentApprovalCard } from '@/components/organisms/agent-approval-card';\n\nconst noop = () => {};\n\nexport function AgentApprovalCardExample() {\n  return (\n    <AgentApprovalCard\n      state=\"declined\"\n      agent={{ name: 'Shopping Agent', company: 'by Acme AI', status: 'verified' }}\n      amountLabel=\"Wants to pay Grocer Co.\"\n      whole=\"€84\"\n      decimals=\".20\"\n      details={[\n        { label: 'Reason', value: 'Weekly groceries' },\n        { label: 'Left this month', value: '€50.00 of €200' },\n      ]}\n      approveAction={{ label: 'Approve', onPress: noop }}\n      declineAction={{ label: 'Decline', onPress: noop }}\n      resultText=\"The agent was not charged\"\n    />\n  );\n}",
      },
    ],
  },
  'agent-identity': {
    Row: [
      {
        label: 'row, verified',
        code: 'import { AgentIdentity } from \'@/components/ui/agent-identity\';\n\nexport function AgentIdentityExample() {\n  return <AgentIdentity name="Shopping Agent" company="by Acme AI" status="verified" />;\n}',
      },
      {
        label: 'row, unverified',
        code: 'import { AgentIdentity } from \'@/components/ui/agent-identity\';\n\nexport function AgentIdentityExample() {\n  return <AgentIdentity name="Shopping Agent" company="by Acme AI" status="unverified" />;\n}',
      },
      {
        label: 'row, paused',
        code: 'import { AgentIdentity } from \'@/components/ui/agent-identity\';\n\nexport function AgentIdentityExample() {\n  return <AgentIdentity name="Shopping Agent" company="by Acme AI" status="paused" />;\n}',
      },
      {
        label: 'row, revoked',
        code: 'import { AgentIdentity } from \'@/components/ui/agent-identity\';\n\nexport function AgentIdentityExample() {\n  return <AgentIdentity name="Shopping Agent" company="by Acme AI" status="revoked" />;\n}',
      },
    ],
    Stacked: [
      {
        label: 'stacked, verified',
        code: 'import { AgentIdentity } from \'@/components/ui/agent-identity\';\n\nexport function AgentIdentityExample() {\n  return (\n    <AgentIdentity name="Shopping Agent" company="by Acme AI" status="verified" layout="stacked" />\n  );\n}',
      },
      {
        label: 'stacked, unverified',
        code: 'import { AgentIdentity } from \'@/components/ui/agent-identity\';\n\nexport function AgentIdentityExample() {\n  return (\n    <AgentIdentity\n      name="Shopping Agent"\n      company="by Acme AI"\n      status="unverified"\n      layout="stacked"\n    />\n  );\n}',
      },
      {
        label: 'stacked, paused',
        code: 'import { AgentIdentity } from \'@/components/ui/agent-identity\';\n\nexport function AgentIdentityExample() {\n  return (\n    <AgentIdentity name="Shopping Agent" company="by Acme AI" status="paused" layout="stacked" />\n  );\n}',
      },
      {
        label: 'stacked, revoked',
        code: 'import { AgentIdentity } from \'@/components/ui/agent-identity\';\n\nexport function AgentIdentityExample() {\n  return (\n    <AgentIdentity name="Shopping Agent" company="by Acme AI" status="revoked" layout="stacked" />\n  );\n}',
      },
    ],
  },
  'agent-permissions': {
    Statuses: [
      {
        label: 'active',
        code: "import { useState } from 'react';\n\nimport { AgentPermissions } from '@/components/organisms/agent-permissions';\n\nconst noop = () => {};\n\nexport function AgentPermissionsExample() {\n  const [groceries, setGroceries] = useState(true);\n\n  return (\n    <AgentPermissions\n      status=\"active\"\n      name=\"Shopping Agent\"\n      company=\"by Acme AI\"\n      expiry={{\n        title: 'Can buy until Dec 31',\n        description: \"This agent's permission ends automatically.\",\n      }}\n      limits={[\n        {\n          title: 'Spent this month',\n          description: '€150 of €200',\n          control: { type: 'progress', value: 75 },\n        },\n        {\n          title: 'Monthly limit',\n          description: 'Resets on the 1st',\n          control: { type: 'value', value: '€200', onPress: noop },\n        },\n        {\n          title: 'Groceries',\n          description: 'Allowed to buy',\n          control: { type: 'switch', checked: groceries, onCheckedChange: setGroceries },\n        },\n      ]}\n      toggleAction={{ label: 'Pause agent', onPress: noop }}\n      revokeAction={{ label: 'Revoke access', onPress: noop }}\n      revokedNotice={{\n        title: 'Access revoked',\n        description: 'This agent can no longer make payments. Connect it again to restore access.',\n      }}\n      reconnectAction={{ label: 'Connect again', onPress: noop }}\n    />\n  );\n}",
      },
      {
        label: 'paused',
        code: "import { useState } from 'react';\n\nimport { AgentPermissions } from '@/components/organisms/agent-permissions';\n\nconst noop = () => {};\n\nexport function AgentPermissionsExample() {\n  const [groceries, setGroceries] = useState(true);\n\n  return (\n    <AgentPermissions\n      status=\"paused\"\n      name=\"Shopping Agent\"\n      company=\"by Acme AI\"\n      expiry={{\n        title: 'Can buy until Dec 31',\n        description: \"This agent's permission ends automatically.\",\n      }}\n      limits={[\n        {\n          title: 'Spent this month',\n          description: '€150 of €200',\n          control: { type: 'progress', value: 75 },\n        },\n        {\n          title: 'Monthly limit',\n          description: 'Resets on the 1st',\n          control: { type: 'value', value: '€200', onPress: noop },\n        },\n        {\n          title: 'Groceries',\n          description: 'Allowed to buy',\n          control: { type: 'switch', checked: groceries, onCheckedChange: setGroceries },\n        },\n      ]}\n      toggleAction={{ label: 'Resume agent', onPress: noop }}\n      revokeAction={{ label: 'Revoke access', onPress: noop }}\n      revokedNotice={{\n        title: 'Access revoked',\n        description: 'This agent can no longer make payments. Connect it again to restore access.',\n      }}\n      reconnectAction={{ label: 'Connect again', onPress: noop }}\n    />\n  );\n}",
      },
      {
        label: 'revoked',
        code: "import { AgentPermissions } from '@/components/organisms/agent-permissions';\n\nconst noop = () => {};\n\nexport function AgentPermissionsExample() {\n  return (\n    <AgentPermissions\n      status=\"revoked\"\n      name=\"Shopping Agent\"\n      company=\"by Acme AI\"\n      expiry={{ title: 'Can buy until Dec 31' }}\n      limits={[]}\n      toggleAction={{ label: 'Pause agent', onPress: noop }}\n      revokeAction={{ label: 'Revoke access', onPress: noop }}\n      revokedNotice={{\n        title: 'Access revoked',\n        description: 'This agent can no longer make payments. Connect it again to restore access.',\n      }}\n      reconnectAction={{ label: 'Connect again', onPress: noop }}\n    />\n  );\n}",
      },
      {
        label: 'loading',
        code: "import { AgentPermissions } from '@/components/organisms/agent-permissions';\n\nexport function AgentPermissionsExample() {\n  return <AgentPermissions loading />;\n}",
      },
    ],
  },
  alert: {
    Variants: [
      {
        label: 'default',
        code: 'import { Alert } from \'@/components/ui/alert\';\n\nexport function AlertExample() {\n  return (\n    <Alert title="Heads up" description="Transfers to new recipients can take up to 2 hours." />\n  );\n}',
      },
      {
        label: 'warning',
        code: 'import { Alert } from \'@/components/ui/alert\';\n\nexport function AlertExample() {\n  return (\n    <Alert\n      variant="warning"\n      title="Needs your attention"\n      description="Check this before you continue."\n    />\n  );\n}',
      },
      {
        label: 'destructive',
        code: 'import { Alert } from \'@/components/ui/alert\';\n\nexport function AlertExample() {\n  return (\n    <Alert\n      variant="destructive"\n      title="Something went wrong"\n      description="We could not complete this. Try again."\n    />\n  );\n}',
      },
    ],
    Risk: [
      {
        label: 'risk-low',
        code: 'import { Alert } from \'@/components/ui/alert\';\n\nexport function AlertExample() {\n  return (\n    <Alert\n      variant="risk-low"\n      title="Low risk"\n      description="This recipient is in your contacts and the name matches."\n    />\n  );\n}',
      },
      {
        label: 'risk-medium',
        code: 'import { Alert } from \'@/components/ui/alert\';\n\nexport function AlertExample() {\n  return (\n    <Alert\n      variant="risk-medium"\n      title="Check before you pay"\n      description="This is a new recipient and the amount is higher than usual."\n    />\n  );\n}',
      },
      {
        label: 'risk-high, with action',
        code: 'import { Alert } from \'@/components/ui/alert\';\n\nconst noop = () => {};\n\nexport function AlertExample() {\n  return (\n    <Alert\n      variant="risk-high"\n      title="This could be a scam"\n      description="The account name does not match and you are on a call."\n      action={{ label: \'Stop payment\', onPress: noop }}\n    />\n  );\n}',
      },
    ],
    'Agent with action': [
      {
        label: 'agent, with action',
        code: 'import { Alert } from \'@/components/ui/alert\';\n\nconst noop = () => {};\n\nexport function AlertExample() {\n  return (\n    <Alert\n      variant="agent"\n      title="Your agent needs approval"\n      description="Shopping Agent wants to pay €84.20 to Grocer Co."\n      action={{ label: \'Review\', onPress: noop }}\n    />\n  );\n}',
      },
    ],
  },
  'alert-dialog': {
    Variants: [
      {
        label: 'default, press to open',
        code: 'import {\n  AlertDialog,\n  AlertDialogAction,\n  AlertDialogCancel,\n  AlertDialogContent,\n  AlertDialogDescription,\n  AlertDialogFooter,\n  AlertDialogHeader,\n  AlertDialogTitle,\n  AlertDialogTrigger,\n} from \'@/components/organisms/alert-dialog\';\nimport { Button } from \'@/components/ui/button\';\n\nexport function AlertDialogExample() {\n  return (\n    <AlertDialog>\n      <AlertDialogTrigger asChild>\n        <Button variant="outline">Freeze card</Button>\n      </AlertDialogTrigger>\n      <AlertDialogContent>\n        <AlertDialogHeader>\n          <AlertDialogTitle>Freeze this card?</AlertDialogTitle>\n          <AlertDialogDescription>\n            Payments with it will be declined until you unfreeze it.\n          </AlertDialogDescription>\n        </AlertDialogHeader>\n        <AlertDialogFooter>\n          <AlertDialogAction asChild>\n            <Button className="w-full">Freeze card</Button>\n          </AlertDialogAction>\n          <AlertDialogCancel asChild>\n            <Button variant="outline" className="w-full">\n              Cancel\n            </Button>\n          </AlertDialogCancel>\n        </AlertDialogFooter>\n      </AlertDialogContent>\n    </AlertDialog>\n  );\n}',
      },
      {
        label: 'destructive, press to open',
        code: 'import {\n  AlertDialog,\n  AlertDialogAction,\n  AlertDialogCancel,\n  AlertDialogContent,\n  AlertDialogDescription,\n  AlertDialogFooter,\n  AlertDialogHeader,\n  AlertDialogTitle,\n  AlertDialogTrigger,\n} from \'@/components/organisms/alert-dialog\';\nimport { Button } from \'@/components/ui/button\';\n\nexport function AlertDialogExample() {\n  return (\n    <AlertDialog>\n      <AlertDialogTrigger asChild>\n        <Button variant="destructive">Revoke access</Button>\n      </AlertDialogTrigger>\n      <AlertDialogContent>\n        <AlertDialogHeader>\n          <AlertDialogTitle>Revoke agent access?</AlertDialogTitle>\n          <AlertDialogDescription>\n            The agent will stop paying for you right away.\n          </AlertDialogDescription>\n        </AlertDialogHeader>\n        <AlertDialogFooter>\n          <AlertDialogCancel asChild>\n            <Button className="w-full">Cancel</Button>\n          </AlertDialogCancel>\n          <AlertDialogAction asChild>\n            <Button variant="destructive" className="w-full">\n              Revoke access\n            </Button>\n          </AlertDialogAction>\n        </AlertDialogFooter>\n      </AlertDialogContent>\n    </AlertDialog>\n  );\n}',
      },
    ],
  },
  'amount-display': {
    Sizes: [
      {
        label: 'default, visible',
        code: 'import { AmountDisplay } from \'@/components/ui/amount-display\';\n\nexport function AmountDisplayExample() {\n  return <AmountDisplay label="Available balance" whole="€12,480" decimals=".50" />;\n}',
      },
      {
        label: 'lg, visible',
        code: 'import { AmountDisplay } from \'@/components/ui/amount-display\';\n\nexport function AmountDisplayExample() {\n  return <AmountDisplay label="Available balance" whole="€12,480" decimals=".50" size="lg" />;\n}',
      },
    ],
    Centered: [
      {
        label: 'center, visible',
        code: 'import { AmountDisplay } from \'@/components/ui/amount-display\';\n\nexport function AmountDisplayExample() {\n  return <AmountDisplay label="Available balance" whole="€12,480" decimals=".50" align="center" />;\n}',
      },
      {
        label: 'center, hidden',
        code: 'import { AmountDisplay } from \'@/components/ui/amount-display\';\n\nexport function AmountDisplayExample() {\n  return (\n    <AmountDisplay\n      label="Available balance"\n      whole="€12,480"\n      decimals=".50"\n      align="center"\n      defaultHidden\n    />\n  );\n}',
      },
    ],
  },
  avatar: {
    Types: [
      {
        label: 'initials',
        code: 'import { Avatar } from \'@/components/ui/avatar\';\n\nexport function AvatarExample() {\n  return <Avatar type="initials" initials="MB" />;\n}',
      },
      {
        label: 'icon',
        code: "import { CreditCard } from 'lucide-react-native';\n\nimport { Avatar } from '@/components/ui/avatar';\n\nexport function AvatarExample() {\n  return <Avatar type=\"icon\" icon={CreditCard} />;\n}",
      },
      {
        label: 'image, no photo',
        code: 'import { Avatar } from \'@/components/ui/avatar\';\n\nexport function AvatarExample() {\n  return <Avatar type="image" accessibilityLabel="Profile photo" />;\n}',
      },
      {
        label: 'orb',
        code: 'import { Avatar } from \'@/components/ui/avatar\';\n\nexport function AvatarExample() {\n  return <Avatar type="orb" />;\n}',
      },
    ],
    Sizes: [
      {
        label: 'sm 32 px',
        code: 'import { Avatar } from \'@/components/ui/avatar\';\n\nexport function AvatarExample() {\n  return <Avatar type="initials" initials="MB" size="sm" />;\n}',
      },
      {
        label: 'default 40 px',
        code: 'import { Avatar } from \'@/components/ui/avatar\';\n\nexport function AvatarExample() {\n  return <Avatar type="initials" initials="MB" size="default" />;\n}',
      },
      {
        label: 'lg 56 px',
        code: 'import { Avatar } from \'@/components/ui/avatar\';\n\nexport function AvatarExample() {\n  return <Avatar type="initials" initials="MB" size="lg" />;\n}',
      },
    ],
  },
  backdrop: {
    Screen: [
      {
        label: 'Glow bottom',
        code: 'import { Backdrop } from \'@/components/ui/backdrop\';\n\nexport function BackdropExample() {\n  return <Backdrop glow="bottom" className="h-72 w-60" />;\n}',
      },
      {
        label: 'Glow top',
        code: 'import { Backdrop } from \'@/components/ui/backdrop\';\n\nexport function BackdropExample() {\n  return <Backdrop glow="top" className="h-72 w-60" />;\n}',
      },
    ],
    Post: [
      {
        label: 'Post, glow bottom',
        code: 'import { Backdrop } from \'@/components/ui/backdrop\';\n\nexport function BackdropExample() {\n  return <Backdrop format="post" className="h-60 w-60" />;\n}',
      },
    ],
  },
  badge: {
    Variants: [
      {
        label: 'default',
        code: 'import { Badge } from \'@/components/ui/badge\';\n\nexport function BadgeExample() {\n  return <Badge variant="default">Badge</Badge>;\n}',
      },
      {
        label: 'secondary',
        code: 'import { Badge } from \'@/components/ui/badge\';\n\nexport function BadgeExample() {\n  return <Badge variant="secondary">Badge</Badge>;\n}',
      },
      {
        label: 'outline',
        code: 'import { Badge } from \'@/components/ui/badge\';\n\nexport function BadgeExample() {\n  return <Badge variant="outline">Badge</Badge>;\n}',
      },
      {
        label: 'destructive',
        code: 'import { Badge } from \'@/components/ui/badge\';\n\nexport function BadgeExample() {\n  return <Badge variant="destructive">Badge</Badge>;\n}',
      },
      {
        label: 'success',
        code: 'import { Badge } from \'@/components/ui/badge\';\n\nexport function BadgeExample() {\n  return <Badge variant="success">Badge</Badge>;\n}',
      },
      {
        label: 'warning',
        code: 'import { Badge } from \'@/components/ui/badge\';\n\nexport function BadgeExample() {\n  return <Badge variant="warning">Badge</Badge>;\n}',
      },
      {
        label: 'info',
        code: 'import { Badge } from \'@/components/ui/badge\';\n\nexport function BadgeExample() {\n  return <Badge variant="info">Badge</Badge>;\n}',
      },
    ],
    Risk: [
      {
        label: 'risk-low',
        code: 'import { Badge } from \'@/components/ui/badge\';\n\nexport function BadgeExample() {\n  return <Badge variant="risk-low">Badge</Badge>;\n}',
      },
      {
        label: 'risk-medium',
        code: 'import { Badge } from \'@/components/ui/badge\';\n\nexport function BadgeExample() {\n  return <Badge variant="risk-medium">Badge</Badge>;\n}',
      },
      {
        label: 'risk-high',
        code: 'import { Badge } from \'@/components/ui/badge\';\n\nexport function BadgeExample() {\n  return <Badge variant="risk-high">Badge</Badge>;\n}',
      },
    ],
    'With icon or orb': [
      {
        label: 'With icon',
        code: "import { Check } from 'lucide-react-native';\n\nimport { Badge } from '@/components/ui/badge';\n\nexport function BadgeExample() {\n  return (\n    <Badge variant=\"success\" icon={Check}>\n      Verified\n    </Badge>\n  );\n}",
      },
      {
        label: 'agent',
        code: 'import { Badge } from \'@/components/ui/badge\';\n\nexport function BadgeExample() {\n  return <Badge variant="agent">Agent</Badge>;\n}',
      },
    ],
  },
  'balance-header': {
    States: [
      {
        label: 'default',
        code: "import { ArrowDownLeft, ArrowUpRight, Plus } from 'lucide-react-native';\n\nimport { BalanceHeader } from '@/components/organisms/balance-header';\nimport type { QuickActionProps } from '@/components/ui/quick-action';\n\nconst noop = () => {};\n\nconst ACTIONS: QuickActionProps[] = [\n  { label: 'Send', icon: ArrowUpRight, onPress: noop },\n  { label: 'Request', icon: ArrowDownLeft, onPress: noop },\n  { label: 'Top up', icon: Plus, onPress: noop },\n  { label: 'Agent', type: 'orb', onPress: noop },\n];\n\nexport function BalanceHeaderExample() {\n  return <BalanceHeader label=\"Total balance\" whole=\"€12,480\" decimals=\".50\" actions={ACTIONS} />;\n}",
      },
      {
        label: 'hidden',
        code: "import { ArrowDownLeft, ArrowUpRight, Plus } from 'lucide-react-native';\n\nimport { BalanceHeader } from '@/components/organisms/balance-header';\nimport type { QuickActionProps } from '@/components/ui/quick-action';\n\nconst noop = () => {};\n\nconst ACTIONS: QuickActionProps[] = [\n  { label: 'Send', icon: ArrowUpRight, onPress: noop },\n  { label: 'Request', icon: ArrowDownLeft, onPress: noop },\n  { label: 'Top up', icon: Plus, onPress: noop },\n  { label: 'Agent', type: 'orb', onPress: noop },\n];\n\nexport function BalanceHeaderExample() {\n  return (\n    <BalanceHeader\n      label=\"Total balance\"\n      whole=\"€12,480\"\n      decimals=\".50\"\n      defaultHidden\n      actions={ACTIONS}\n    />\n  );\n}",
      },
      {
        label: 'loading',
        code: "import { ArrowDownLeft, ArrowUpRight, Plus } from 'lucide-react-native';\n\nimport { BalanceHeader } from '@/components/organisms/balance-header';\nimport type { QuickActionProps } from '@/components/ui/quick-action';\n\nconst noop = () => {};\n\nconst ACTIONS: QuickActionProps[] = [\n  { label: 'Send', icon: ArrowUpRight, onPress: noop },\n  { label: 'Request', icon: ArrowDownLeft, onPress: noop },\n  { label: 'Top up', icon: Plus, onPress: noop },\n  { label: 'Agent', type: 'orb', onPress: noop },\n];\n\nexport function BalanceHeaderExample() {\n  return <BalanceHeader label=\"Total balance\" whole=\"\" loading actions={ACTIONS} />;\n}",
      },
    ],
  },
  'biometric-confirm': {
    States: [
      {
        label: 'idle',
        code: 'import { BiometricConfirm } from \'@/components/ui/biometric-confirm\';\n\nexport function BiometricConfirmExample() {\n  return (\n    <BiometricConfirm\n      state="idle"\n      title="Confirm with Face ID"\n      description="Look at your phone to approve."\n    />\n  );\n}',
      },
      {
        label: 'scanning',
        code: 'import { BiometricConfirm } from \'@/components/ui/biometric-confirm\';\n\nexport function BiometricConfirmExample() {\n  return (\n    <BiometricConfirm state="scanning" title="Scanning…" description="Hold still for a moment." />\n  );\n}',
      },
      {
        label: 'success',
        code: 'import { BiometricConfirm } from \'@/components/ui/biometric-confirm\';\n\nexport function BiometricConfirmExample() {\n  return (\n    <BiometricConfirm state="success" title="Approved" description="Your payment is on its way." />\n  );\n}',
      },
      {
        label: 'failed',
        code: 'import { BiometricConfirm } from \'@/components/ui/biometric-confirm\';\n\nexport function BiometricConfirmExample() {\n  return (\n    <BiometricConfirm\n      state="failed"\n      title="Face not recognized"\n      description="Try again or use your passcode."\n    />\n  );\n}',
      },
    ],
  },
  'bottom-sheet': {
    Default: [
      {
        label: 'Press to open',
        code: 'import {\n  BottomSheet,\n  BottomSheetBody,\n  BottomSheetClose,\n  BottomSheetContent,\n  BottomSheetDescription,\n  BottomSheetFooter,\n  BottomSheetHeader,\n  BottomSheetTitle,\n  BottomSheetTrigger,\n} from \'@/components/organisms/bottom-sheet\';\nimport { Button } from \'@/components/ui/button\';\nimport { CardPlaceholder } from \'@/components/ui/card\';\n\nexport function BottomSheetExample() {\n  return (\n    <BottomSheet>\n      <BottomSheetTrigger asChild>\n        <Button variant="outline">Open sheet</Button>\n      </BottomSheetTrigger>\n      <BottomSheetContent>\n        <BottomSheetHeader>\n          <BottomSheetTitle>Sheet title</BottomSheetTitle>\n          <BottomSheetDescription>\n            A short line that explains what this sheet is for.\n          </BottomSheetDescription>\n        </BottomSheetHeader>\n        <BottomSheetBody>\n          <CardPlaceholder>Content</CardPlaceholder>\n        </BottomSheetBody>\n        <BottomSheetFooter>\n          <BottomSheetClose asChild>\n            <Button size="lg" className="w-full">\n              Continue\n            </Button>\n          </BottomSheetClose>\n          <BottomSheetClose asChild>\n            <Button size="lg" variant="outline" className="w-full">\n              Cancel\n            </Button>\n          </BottomSheetClose>\n        </BottomSheetFooter>\n      </BottomSheetContent>\n    </BottomSheet>\n  );\n}',
      },
    ],
  },
  button: {
    Variants: [
      {
        label: 'default',
        code: 'import { Button } from \'@/components/ui/button\';\n\nexport function ButtonExample() {\n  return <Button variant="default">Button</Button>;\n}',
      },
      {
        label: 'secondary',
        code: 'import { Button } from \'@/components/ui/button\';\n\nexport function ButtonExample() {\n  return <Button variant="secondary">Button</Button>;\n}',
      },
      {
        label: 'outline',
        code: 'import { Button } from \'@/components/ui/button\';\n\nexport function ButtonExample() {\n  return <Button variant="outline">Button</Button>;\n}',
      },
      {
        label: 'ghost',
        code: 'import { Button } from \'@/components/ui/button\';\n\nexport function ButtonExample() {\n  return <Button variant="ghost">Button</Button>;\n}',
      },
      {
        label: 'link',
        code: 'import { Button } from \'@/components/ui/button\';\n\nexport function ButtonExample() {\n  return <Button variant="link">Button</Button>;\n}',
      },
      {
        label: 'destructive',
        code: 'import { Button } from \'@/components/ui/button\';\n\nexport function ButtonExample() {\n  return <Button variant="destructive">Button</Button>;\n}',
      },
      {
        label: 'inverse',
        code: 'import { Button } from \'@/components/ui/button\';\n\nexport function ButtonExample() {\n  return <Button variant="inverse">Button</Button>;\n}',
      },
      {
        label: 'glass',
        code: 'import { Button } from \'@/components/ui/button\';\n\nexport function ButtonExample() {\n  return <Button variant="glass">Button</Button>;\n}',
      },
    ],
    Sizes: [
      {
        label: 'sm 44 px',
        code: 'import { Button } from \'@/components/ui/button\';\n\nexport function ButtonExample() {\n  return <Button size="sm">Button</Button>;\n}',
      },
      {
        label: 'default 48 px',
        code: "import { Button } from '@/components/ui/button';\n\nexport function ButtonExample() {\n  return <Button>Button</Button>;\n}",
      },
      {
        label: 'lg 56 px',
        code: 'import { Button } from \'@/components/ui/button\';\n\nexport function ButtonExample() {\n  return <Button size="lg">Button</Button>;\n}',
      },
    ],
    'Icon sizes': [
      {
        label: 'icon-sm 44 px',
        code: 'import { Plus } from \'lucide-react-native\';\n\nimport { Button } from \'@/components/ui/button\';\n\nexport function ButtonExample() {\n  return <Button size="icon-sm" icon={Plus} accessibilityLabel="Add" />;\n}',
      },
      {
        label: 'icon 48 px',
        code: 'import { Plus } from \'lucide-react-native\';\n\nimport { Button } from \'@/components/ui/button\';\n\nexport function ButtonExample() {\n  return <Button size="icon" icon={Plus} accessibilityLabel="Add" />;\n}',
      },
      {
        label: 'icon-lg 56 px',
        code: 'import { Plus } from \'lucide-react-native\';\n\nimport { Button } from \'@/components/ui/button\';\n\nexport function ButtonExample() {\n  return <Button size="icon-lg" icon={Plus} accessibilityLabel="Add" />;\n}',
      },
      {
        label: 'icon, outline',
        code: 'import { Plus } from \'lucide-react-native\';\n\nimport { Button } from \'@/components/ui/button\';\n\nexport function ButtonExample() {\n  return <Button size="icon" variant="outline" icon={Plus} accessibilityLabel="Add" />;\n}',
      },
    ],
    'With icons': [
      {
        label: 'Leading icon',
        code: "import { Plus } from 'lucide-react-native';\n\nimport { Button } from '@/components/ui/button';\n\nexport function ButtonExample() {\n  return <Button leadingIcon={Plus}>Add money</Button>;\n}",
      },
      {
        label: 'Trailing icon',
        code: "import { ArrowRight } from 'lucide-react-native';\n\nimport { Button } from '@/components/ui/button';\n\nexport function ButtonExample() {\n  return (\n    <Button variant=\"outline\" trailingIcon={ArrowRight}>\n      Continue\n    </Button>\n  );\n}",
      },
    ],
    'Loading and disabled': [
      {
        label: 'Loading',
        code: "import { Button } from '@/components/ui/button';\n\nexport function ButtonExample() {\n  return <Button loading>Sending</Button>;\n}",
      },
      {
        label: 'Disabled',
        code: "import { Button } from '@/components/ui/button';\n\nexport function ButtonExample() {\n  return <Button disabled>Button</Button>;\n}",
      },
    ],
  },
  card: {
    Default: [
      {
        label: 'default, default',
        code: "import { Button } from '@/components/ui/button';\nimport {\n  Card,\n  CardDescription,\n  CardFooter,\n  CardHeader,\n  CardPlaceholder,\n  CardTitle,\n} from '@/components/ui/card';\n\nexport function CardExample() {\n  return (\n    <Card size=\"default\">\n      <CardHeader>\n        <CardTitle>Card title</CardTitle>\n        <CardDescription>Card description</CardDescription>\n      </CardHeader>\n      <CardPlaceholder>Content</CardPlaceholder>\n      <CardFooter>\n        <Button>Continue</Button>\n      </CardFooter>\n    </Card>\n  );\n}",
      },
      {
        label: 'default, lg',
        code: "import { Button } from '@/components/ui/button';\nimport {\n  Card,\n  CardDescription,\n  CardFooter,\n  CardHeader,\n  CardPlaceholder,\n  CardTitle,\n} from '@/components/ui/card';\n\nexport function CardExample() {\n  return (\n    <Card size=\"lg\">\n      <CardHeader>\n        <CardTitle>Card title</CardTitle>\n        <CardDescription>Card description</CardDescription>\n      </CardHeader>\n      <CardPlaceholder>Content</CardPlaceholder>\n      <CardFooter>\n        <Button>Continue</Button>\n      </CardFooter>\n    </Card>\n  );\n}",
      },
    ],
    Backdrop: [
      {
        label: 'backdrop, default',
        code: 'import { Card, CardDescription, CardHeader, CardTitle } from \'@/components/ui/card\';\n\nexport function CardExample() {\n  return (\n    <Card variant="backdrop" size="default">\n      <CardHeader>\n        <CardTitle>Card title</CardTitle>\n        <CardDescription>Card description</CardDescription>\n      </CardHeader>\n    </Card>\n  );\n}',
      },
      {
        label: 'backdrop, lg',
        code: 'import { Card, CardDescription, CardHeader, CardTitle } from \'@/components/ui/card\';\n\nexport function CardExample() {\n  return (\n    <Card variant="backdrop" size="lg">\n      <CardHeader>\n        <CardTitle>Card title</CardTitle>\n        <CardDescription>Card description</CardDescription>\n      </CardHeader>\n    </Card>\n  );\n}',
      },
      {
        label: 'backdrop-inverted, default',
        code: 'import { Card, CardDescription, CardHeader, CardTitle } from \'@/components/ui/card\';\n\nexport function CardExample() {\n  return (\n    <Card variant="backdrop-inverted" size="default">\n      <CardHeader>\n        <CardTitle>Card title</CardTitle>\n        <CardDescription>Card description</CardDescription>\n      </CardHeader>\n    </Card>\n  );\n}',
      },
      {
        label: 'backdrop-inverted, lg',
        code: 'import { Card, CardDescription, CardHeader, CardTitle } from \'@/components/ui/card\';\n\nexport function CardExample() {\n  return (\n    <Card variant="backdrop-inverted" size="lg">\n      <CardHeader>\n        <CardTitle>Card title</CardTitle>\n        <CardDescription>Card description</CardDescription>\n      </CardHeader>\n    </Card>\n  );\n}',
      },
    ],
  },
  checkbox: {
    Default: [
      {
        label: 'Interactive',
        code: "import { useState } from 'react';\nimport { View } from 'react-native';\n\nimport { Checkbox } from '@/components/ui/checkbox';\nimport { Label } from '@/components/ui/label';\n\nexport function CheckboxExample() {\n  const [checked, setChecked] = useState(true);\n\n  return (\n    <View className=\"flex-row items-center gap-3\">\n      <Checkbox checked={checked} onCheckedChange={setChecked} aria-labelledby=\"terms\" />\n      <Label nativeID=\"terms\" onPress={() => setChecked(!checked)}>\n        Accept terms\n      </Label>\n    </View>\n  );\n}",
      },
    ],
    States: [
      {
        label: 'Unchecked',
        code: 'import { Checkbox } from \'@/components/ui/checkbox\';\n\nconst noop = () => {};\n\nexport function CheckboxExample() {\n  return <Checkbox checked={false} onCheckedChange={noop} accessibilityLabel="Unchecked" />;\n}',
      },
      {
        label: 'Checked',
        code: 'import { Checkbox } from \'@/components/ui/checkbox\';\n\nconst noop = () => {};\n\nexport function CheckboxExample() {\n  return <Checkbox checked onCheckedChange={noop} accessibilityLabel="Checked" />;\n}',
      },
      {
        label: 'Error',
        code: 'import { Checkbox } from \'@/components/ui/checkbox\';\n\nconst noop = () => {};\n\nexport function CheckboxExample() {\n  return <Checkbox checked={false} onCheckedChange={noop} error accessibilityLabel="Error" />;\n}',
      },
      {
        label: 'Disabled',
        code: 'import { Checkbox } from \'@/components/ui/checkbox\';\n\nconst noop = () => {};\n\nexport function CheckboxExample() {\n  return <Checkbox checked={false} onCheckedChange={noop} disabled accessibilityLabel="Disabled" />;\n}',
      },
      {
        label: 'Checked, disabled',
        code: 'import { Checkbox } from \'@/components/ui/checkbox\';\n\nconst noop = () => {};\n\nexport function CheckboxExample() {\n  return <Checkbox checked onCheckedChange={noop} disabled accessibilityLabel="Checked disabled" />;\n}',
      },
    ],
  },
  countdown: {
    Running: [
      {
        label: 'running, live',
        code: "import { Countdown } from '@/components/ui/countdown';\nimport { useCountdown } from '@/hooks/use-countdown';\n\nconst TOTAL_SECONDS = 1800;\n\nconst LABELS = {\n  runningLabel: 'You can send this payment in',\n  readyLabel: 'Cooling-off period complete',\n  readyText: 'You can send now',\n  runningHelper: 'We added this pause because the payment looks risky. You can cancel any time.',\n  readyHelper: 'Check the details once more before you confirm.',\n};\n\nexport function CountdownExample() {\n  const remaining = useCountdown(TOTAL_SECONDS);\n\n  return <Countdown remainingSeconds={remaining} totalSeconds={TOTAL_SECONDS} {...LABELS} />;\n}",
      },
    ],
    Ready: [
      {
        label: 'ready',
        code: "import { Countdown } from '@/components/ui/countdown';\n\nconst TOTAL_SECONDS = 1800;\n\nconst LABELS = {\n  runningLabel: 'You can send this payment in',\n  readyLabel: 'Cooling-off period complete',\n  readyText: 'You can send now',\n  runningHelper: 'We added this pause because the payment looks risky. You can cancel any time.',\n  readyHelper: 'Check the details once more before you confirm.',\n};\n\nexport function CountdownExample() {\n  return <Countdown remainingSeconds={0} totalSeconds={TOTAL_SECONDS} {...LABELS} />;\n}",
      },
    ],
  },
  'detail-row': {
    'Text and badge': [
      {
        label: 'Text, with separator',
        code: 'import { DetailRow } from \'@/components/ui/detail-row\';\n\nexport function DetailRowExample() {\n  return <DetailRow label="Recipient" value="Marta Blanco" />;\n}',
      },
      {
        label: 'Badge, no separator',
        code: 'import { DetailRow } from \'@/components/ui/detail-row\';\n\nexport function DetailRowExample() {\n  return <DetailRow label="Status" value="Completed" badge="success" separator={false} />;\n}',
      },
    ],
  },
  dialog: {
    Default: [
      {
        label: 'Press to open',
        code: 'import {\n  Dialog,\n  DialogBody,\n  DialogClose,\n  DialogContent,\n  DialogDescription,\n  DialogFooter,\n  DialogHeader,\n  DialogTitle,\n  DialogTrigger,\n} from \'@/components/organisms/dialog\';\nimport { Button } from \'@/components/ui/button\';\nimport { Field } from \'@/components/ui/field\';\n\nexport function DialogExample() {\n  return (\n    <Dialog>\n      <DialogTrigger asChild>\n        <Button variant="outline">Edit nickname</Button>\n      </DialogTrigger>\n      <DialogContent>\n        <DialogHeader>\n          <DialogTitle>Edit nickname</DialogTitle>\n          <DialogDescription>Shown on your cards and payments.</DialogDescription>\n        </DialogHeader>\n        <DialogBody>\n          <Field label="Nickname" placeholder="Everyday" />\n        </DialogBody>\n        <DialogFooter>\n          <DialogClose asChild>\n            <Button className="w-full">Save changes</Button>\n          </DialogClose>\n          <DialogClose asChild>\n            <Button variant="outline" className="w-full">\n              Cancel\n            </Button>\n          </DialogClose>\n        </DialogFooter>\n      </DialogContent>\n    </Dialog>\n  );\n}',
      },
    ],
  },
  field: {
    Default: [
      {
        label: 'default, with message',
        code: 'import { Field } from \'@/components/ui/field\';\n\nexport function FieldExample() {\n  return (\n    <Field label="Email" placeholder="name@email.com" message="We will send the receipt here." />\n  );\n}',
      },
      {
        label: 'lg, required',
        code: 'import { Field } from \'@/components/ui/field\';\n\nexport function FieldExample() {\n  return <Field label="Full name" required size="lg" placeholder="As shown on your ID" />;\n}',
      },
    ],
    'Error and disabled': [
      {
        label: 'Error',
        code: 'import { Field } from \'@/components/ui/field\';\n\nexport function FieldExample() {\n  return (\n    <Field label="IBAN" defaultValue="ES12 3456" error message="Check the IBAN and try again." />\n  );\n}',
      },
      {
        label: 'Disabled',
        code: 'import { Field } from \'@/components/ui/field\';\n\nexport function FieldExample() {\n  return (\n    <Field label="Reference" disabled placeholder="Not editable" message="Set by the merchant." />\n  );\n}',
      },
    ],
  },
  icon: {
    Sizes: [
      {
        label: 'xs 14 px',
        code: "import { Bell } from 'lucide-react-native';\n\nimport { Icon } from '@/components/ui/icon';\n\nexport function IconExample() {\n  return <Icon as={Bell} size=\"xs\" />;\n}",
      },
      {
        label: 'sm 16 px',
        code: "import { Bell } from 'lucide-react-native';\n\nimport { Icon } from '@/components/ui/icon';\n\nexport function IconExample() {\n  return <Icon as={Bell} size=\"sm\" />;\n}",
      },
      {
        label: 'default 20 px',
        code: "import { Bell } from 'lucide-react-native';\n\nimport { Icon } from '@/components/ui/icon';\n\nexport function IconExample() {\n  return <Icon as={Bell} size=\"default\" />;\n}",
      },
      {
        label: 'lg 24 px',
        code: "import { Bell } from 'lucide-react-native';\n\nimport { Icon } from '@/components/ui/icon';\n\nexport function IconExample() {\n  return <Icon as={Bell} size=\"lg\" />;\n}",
      },
      {
        label: 'xl 28 px',
        code: "import { Bell } from 'lucide-react-native';\n\nimport { Icon } from '@/components/ui/icon';\n\nexport function IconExample() {\n  return <Icon as={Bell} size=\"xl\" />;\n}",
      },
      {
        label: '2xl 40 px',
        code: "import { Bell } from 'lucide-react-native';\n\nimport { Icon } from '@/components/ui/icon';\n\nexport function IconExample() {\n  return <Icon as={Bell} size=\"2xl\" />;\n}",
      },
    ],
    Tones: [
      {
        label: 'default',
        code: "import { Bell } from 'lucide-react-native';\nimport { View } from 'react-native';\n\nimport { Icon } from '@/components/ui/icon';\n\nexport function IconExample() {\n  return (\n    <View className=\"p-1\">\n      <Icon as={Bell} tone=\"default\" />\n    </View>\n  );\n}",
      },
      {
        label: 'muted',
        code: "import { Bell } from 'lucide-react-native';\nimport { View } from 'react-native';\n\nimport { Icon } from '@/components/ui/icon';\n\nexport function IconExample() {\n  return (\n    <View className=\"p-1\">\n      <Icon as={Bell} tone=\"muted\" />\n    </View>\n  );\n}",
      },
      {
        label: 'primary',
        code: "import { Bell } from 'lucide-react-native';\nimport { View } from 'react-native';\n\nimport { Icon } from '@/components/ui/icon';\n\nexport function IconExample() {\n  return (\n    <View className=\"p-1\">\n      <Icon as={Bell} tone=\"primary\" />\n    </View>\n  );\n}",
      },
      {
        label: 'success',
        code: "import { Bell } from 'lucide-react-native';\nimport { View } from 'react-native';\n\nimport { Icon } from '@/components/ui/icon';\n\nexport function IconExample() {\n  return (\n    <View className=\"p-1\">\n      <Icon as={Bell} tone=\"success\" />\n    </View>\n  );\n}",
      },
      {
        label: 'warning',
        code: "import { Bell } from 'lucide-react-native';\nimport { View } from 'react-native';\n\nimport { Icon } from '@/components/ui/icon';\n\nexport function IconExample() {\n  return (\n    <View className=\"p-1\">\n      <Icon as={Bell} tone=\"warning\" />\n    </View>\n  );\n}",
      },
      {
        label: 'destructive',
        code: "import { Bell } from 'lucide-react-native';\nimport { View } from 'react-native';\n\nimport { Icon } from '@/components/ui/icon';\n\nexport function IconExample() {\n  return (\n    <View className=\"p-1\">\n      <Icon as={Bell} tone=\"destructive\" />\n    </View>\n  );\n}",
      },
      {
        label: 'info',
        code: "import { Bell } from 'lucide-react-native';\nimport { View } from 'react-native';\n\nimport { Icon } from '@/components/ui/icon';\n\nexport function IconExample() {\n  return (\n    <View className=\"p-1\">\n      <Icon as={Bell} tone=\"info\" />\n    </View>\n  );\n}",
      },
      {
        label: 'agent',
        code: "import { Bell } from 'lucide-react-native';\nimport { View } from 'react-native';\n\nimport { Icon } from '@/components/ui/icon';\n\nexport function IconExample() {\n  return (\n    <View className=\"p-1\">\n      <Icon as={Bell} tone=\"agent\" />\n    </View>\n  );\n}",
      },
      {
        label: 'inverse',
        code: "import { Bell } from 'lucide-react-native';\nimport { View } from 'react-native';\n\nimport { Icon } from '@/components/ui/icon';\n\nexport function IconExample() {\n  return (\n    <View className=\"rounded-full bg-inverse p-1\">\n      <Icon as={Bell} tone=\"inverse\" />\n    </View>\n  );\n}",
      },
    ],
  },
  input: {
    Sizes: [
      {
        label: 'default 48 px',
        code: 'import { Input } from \'@/components/ui/input\';\n\nexport function InputExample() {\n  return <Input placeholder="Email" />;\n}',
      },
      {
        label: 'lg 56 px',
        code: 'import { Input } from \'@/components/ui/input\';\n\nexport function InputExample() {\n  return <Input size="lg" placeholder="Large" />;\n}',
      },
      {
        label: 'Filled',
        code: 'import { Input } from \'@/components/ui/input\';\n\nexport function InputExample() {\n  return <Input defaultValue="marta@email.com" />;\n}',
      },
    ],
    'With icons': [
      {
        label: 'Leading icon',
        code: "import { Search } from 'lucide-react-native';\n\nimport { Input } from '@/components/ui/input';\n\nexport function InputExample() {\n  return <Input leadingIcon={Search} placeholder=\"Search payments\" />;\n}",
      },
      {
        label: 'Trailing icon',
        code: "import { Eye } from 'lucide-react-native';\n\nimport { Input } from '@/components/ui/input';\n\nexport function InputExample() {\n  return <Input trailingIcon={Eye} placeholder=\"Password\" secureTextEntry />;\n}",
      },
    ],
    'Error and disabled': [
      {
        label: 'Error',
        code: 'import { Input } from \'@/components/ui/input\';\n\nexport function InputExample() {\n  return <Input error defaultValue="wrong@email" />;\n}',
      },
      {
        label: 'Disabled',
        code: 'import { Input } from \'@/components/ui/input\';\n\nexport function InputExample() {\n  return <Input disabled placeholder="Disabled" />;\n}',
      },
    ],
  },
  'input-otp': {
    Default: [
      {
        label: 'Empty, tap to type',
        code: 'import { InputOtp } from \'@/components/ui/input-otp\';\n\nexport function InputOtpExample() {\n  return <InputOtp accessibilityLabel="Verification code" />;\n}',
      },
    ],
    States: [
      {
        label: 'Typing',
        code: 'import { InputOtp } from \'@/components/ui/input-otp\';\n\nexport function InputOtpExample() {\n  return <InputOtp defaultValue="482" autoFocus accessibilityLabel="Typing code" />;\n}',
      },
      {
        label: 'Filled',
        code: 'import { InputOtp } from \'@/components/ui/input-otp\';\n\nexport function InputOtpExample() {\n  return <InputOtp defaultValue="482916" accessibilityLabel="Filled code" />;\n}',
      },
      {
        label: 'Error',
        code: 'import { InputOtp } from \'@/components/ui/input-otp\';\n\nexport function InputOtpExample() {\n  return <InputOtp defaultValue="482910" error accessibilityLabel="Wrong code" />;\n}',
      },
      {
        label: 'Disabled',
        code: 'import { InputOtp } from \'@/components/ui/input-otp\';\n\nexport function InputOtpExample() {\n  return <InputOtp disabled accessibilityLabel="Disabled code" />;\n}',
      },
    ],
  },
  label: {
    Default: [
      {
        label: 'Default',
        code: "import { Label } from '@/components/ui/label';\n\nexport function LabelExample() {\n  return <Label>Email</Label>;\n}",
      },
    ],
    Required: [
      {
        label: 'Required',
        code: "import { Label } from '@/components/ui/label';\n\nexport function LabelExample() {\n  return <Label required>Phone number</Label>;\n}",
      },
    ],
    Disabled: [
      {
        label: 'Disabled',
        code: "import { Label } from '@/components/ui/label';\n\nexport function LabelExample() {\n  return <Label disabled>Card number</Label>;\n}",
      },
    ],
  },
  'lift-to-pay': {
    'Idle and lifting': [
      {
        label: 'Interactive, drag the button up',
        code: "import { useState } from 'react';\n\nimport { LiftToPay } from '@/components/ui/lift-to-pay';\n\nconst SEND_DURATION_MS = 2000;\n\nexport function LiftToPayExample() {\n  const [sending, setSending] = useState(false);\n  const handleConfirm = () => {\n    setSending(true);\n    setTimeout(() => setSending(false), SEND_DURATION_MS);\n  };\n\n  return <LiftToPay onConfirm={handleConfirm} sending={sending} />;\n}",
      },
    ],
    Sending: [
      {
        label: 'sending',
        code: "import { LiftToPay } from '@/components/ui/lift-to-pay';\n\nconst noop = () => {};\n\nexport function LiftToPayExample() {\n  return <LiftToPay onConfirm={noop} sending />;\n}",
      },
    ],
  },
  'limit-row': {
    Controls: [
      {
        label: 'switch',
        code: "import { useState } from 'react';\n\nimport { LimitRow } from '@/components/ui/limit-row';\n\nexport function LimitRowExample() {\n  const [allowed, setAllowed] = useState(true);\n\n  return (\n    <LimitRow\n      title=\"Groceries\"\n      description=\"Allowed to buy\"\n      control={{ type: 'switch', checked: allowed, onCheckedChange: setAllowed }}\n    />\n  );\n}",
      },
      {
        label: 'value',
        code: "import { LimitRow } from '@/components/ui/limit-row';\n\nconst noop = () => {};\n\nexport function LimitRowExample() {\n  return (\n    <LimitRow\n      title=\"Monthly limit\"\n      description=\"Resets on the 1st\"\n      control={{ type: 'value', value: '€200', onPress: noop }}\n    />\n  );\n}",
      },
      {
        label: 'progress, with separator',
        code: 'import { LimitRow } from \'@/components/ui/limit-row\';\n\nexport function LimitRowExample() {\n  return (\n    <LimitRow\n      title="Spent this month"\n      description="€150 of €200"\n      control={{ type: \'progress\', value: 75 }}\n      separator\n    />\n  );\n}',
      },
    ],
  },
  'list-item': {
    Amounts: [
      {
        label: 'amount-sent, with agent badge',
        code: "import { ListItem } from '@/components/ui/list-item';\n\nconst noop = () => {};\n\nexport function ListItemExample() {\n  return (\n    <ListItem\n      title=\"Grocer Co.\"\n      subtitle=\"Today, 09:41\"\n      avatar={{ type: 'initials', initials: 'GC' }}\n      trailing={{ type: 'amount', amount: '−€84.20', status: 'sent' }}\n      agentLabel=\"Agent\"\n      onPress={noop}\n    />\n  );\n}",
      },
      {
        label: 'amount-received',
        code: "import { ListItem } from '@/components/ui/list-item';\n\nconst noop = () => {};\n\nexport function ListItemExample() {\n  return (\n    <ListItem\n      title=\"Marta Blanco\"\n      subtitle=\"Yesterday\"\n      avatar={{ type: 'initials', initials: 'MB' }}\n      trailing={{ type: 'amount', amount: '+€120.00', status: 'received' }}\n      onPress={noop}\n    />\n  );\n}",
      },
      {
        label: 'amount-pending',
        code: "import { ListItem } from '@/components/ui/list-item';\n\nconst noop = () => {};\n\nexport function ListItemExample() {\n  return (\n    <ListItem\n      title=\"City Gym\"\n      subtitle=\"Monthly plan\"\n      avatar={{ type: 'initials', initials: 'CG' }}\n      trailing={{ type: 'amount', amount: '−€39.00', status: 'pending' }}\n      onPress={noop}\n    />\n  );\n}",
      },
      {
        label: 'amount-reversed',
        code: "import { ListItem } from '@/components/ui/list-item';\n\nconst noop = () => {};\n\nexport function ListItemExample() {\n  return (\n    <ListItem\n      title=\"Airline refund\"\n      subtitle=\"Dec 2\"\n      avatar={{ type: 'initials', initials: 'AR' }}\n      trailing={{ type: 'amount', amount: '−€680.00', status: 'reversed' }}\n      onPress={noop}\n    />\n  );\n}",
      },
      {
        label: 'amount-failed',
        code: "import { ListItem } from '@/components/ui/list-item';\n\nconst noop = () => {};\n\nexport function ListItemExample() {\n  return (\n    <ListItem\n      title=\"Online store\"\n      subtitle=\"Dec 1\"\n      avatar={{ type: 'initials', initials: 'OS' }}\n      trailing={{ type: 'amount', amount: '−€15.99', status: 'failed' }}\n      onPress={noop}\n    />\n  );\n}",
      },
    ],
    'Chevron and none': [
      {
        label: 'chevron, with separator',
        code: "import { CreditCard } from 'lucide-react-native';\n\nimport { ListItem } from '@/components/ui/list-item';\n\nconst noop = () => {};\n\nexport function ListItemExample() {\n  return (\n    <ListItem\n      title=\"Cards\"\n      subtitle=\"2 active\"\n      avatar={{ type: 'icon', icon: CreditCard }}\n      trailing={{ type: 'chevron' }}\n      onPress={noop}\n      separator\n    />\n  );\n}",
      },
      {
        label: 'none',
        code: "import { ListItem } from '@/components/ui/list-item';\n\nexport function ListItemExample() {\n  return (\n    <ListItem\n      title=\"Marta Blanco\"\n      subtitle=\"ES12 3456 7890\"\n      avatar={{ type: 'initials', initials: 'MB' }}\n    />\n  );\n}",
      },
    ],
  },
  logo: {
    Sizes: [
      {
        label: 'default, orb 24 px',
        code: "import { Logo } from '@/components/ui/logo';\n\nexport function LogoExample() {\n  return <Logo />;\n}",
      },
      {
        label: 'sm, orb 17 px',
        code: 'import { Logo } from \'@/components/ui/logo\';\n\nexport function LogoExample() {\n  return <Logo size="sm" />;\n}',
      },
    ],
  },
  orb: {
    Sizes: [
      {
        label: 'sm 48 px',
        code: 'import { Orb } from \'@/components/ui/orb\';\n\nexport function OrbExample() {\n  return <Orb size="sm" />;\n}',
      },
      {
        label: 'md 96 px',
        code: 'import { Orb } from \'@/components/ui/orb\';\n\nexport function OrbExample() {\n  return <Orb size="md" />;\n}',
      },
      {
        label: 'lg 192 px',
        code: 'import { Orb } from \'@/components/ui/orb\';\n\nexport function OrbExample() {\n  return <Orb size="lg" />;\n}',
      },
    ],
  },
  'payment-review': {
    Interactive: [
      {
        label: 'Interactive, drag the button up',
        code: "import { useState } from 'react';\n\nimport { PaymentReview } from '@/components/organisms/payment-review';\n\nconst SEND_DURATION_MS = 2000;\n\nexport function PaymentReviewExample() {\n  const [sending, setSending] = useState(false);\n  const handleConfirm = () => {\n    setSending(true);\n    setTimeout(() => setSending(false), SEND_DURATION_MS);\n  };\n\n  return (\n    <PaymentReview\n      amountLabel=\"To Marco Bellini\"\n      whole=\"€680\"\n      decimals=\".00\"\n      recipient={{\n        name: 'Marco Bellini',\n        account: 'IT60 •••• 4821',\n        initials: 'MB',\n        result: 'match',\n        message: 'Name matches the account',\n      }}\n      details={[\n        { label: 'From', value: 'Everyday •• 4821' },\n        { label: 'Arrives', value: 'In seconds' },\n        { label: 'Reference', value: 'RENT-NOV' },\n      ]}\n      onConfirm={handleConfirm}\n      sending={sending}\n    />\n  );\n}",
      },
    ],
  },
  'permission-expiry': {
    States: [
      {
        label: 'active',
        code: 'import { PermissionExpiry } from \'@/components/ui/permission-expiry\';\n\nexport function PermissionExpiryExample() {\n  return (\n    <PermissionExpiry\n      state="active"\n      title="Can buy until Dec 31"\n      description="This agent\'s permission ends automatically."\n    />\n  );\n}',
      },
      {
        label: 'expiring-soon, with chevron',
        code: 'import { PermissionExpiry } from \'@/components/ui/permission-expiry\';\n\nconst noop = () => {};\n\nexport function PermissionExpiryExample() {\n  return (\n    <PermissionExpiry\n      state="expiring-soon"\n      title="Expires in 3 days"\n      description="Tap to renew and keep this agent active."\n      onPress={noop}\n    />\n  );\n}',
      },
      {
        label: 'expired',
        code: 'import { PermissionExpiry } from \'@/components/ui/permission-expiry\';\n\nexport function PermissionExpiryExample() {\n  return (\n    <PermissionExpiry\n      state="expired"\n      title="Expired on Dec 31"\n      description="This agent can no longer make payments."\n    />\n  );\n}',
      },
    ],
  },
  progress: {
    Values: [
      {
        label: '0%',
        code: 'import { Progress } from \'@/components/ui/progress\';\n\nexport function ProgressExample() {\n  return <Progress value={0} accessibilityLabel="0 percent" />;\n}',
      },
      {
        label: '25%',
        code: 'import { Progress } from \'@/components/ui/progress\';\n\nexport function ProgressExample() {\n  return <Progress value={25} accessibilityLabel="25 percent" />;\n}',
      },
      {
        label: '50%',
        code: 'import { Progress } from \'@/components/ui/progress\';\n\nexport function ProgressExample() {\n  return <Progress value={50} accessibilityLabel="50 percent" />;\n}',
      },
      {
        label: '75%',
        code: 'import { Progress } from \'@/components/ui/progress\';\n\nexport function ProgressExample() {\n  return <Progress value={75} accessibilityLabel="75 percent" />;\n}',
      },
      {
        label: '100%',
        code: 'import { Progress } from \'@/components/ui/progress\';\n\nexport function ProgressExample() {\n  return <Progress value={100} accessibilityLabel="100 percent" />;\n}',
      },
    ],
    Variants: [
      {
        label: 'default',
        code: 'import { Progress } from \'@/components/ui/progress\';\n\nexport function ProgressExample() {\n  return <Progress value={60} variant="default" />;\n}',
      },
      {
        label: 'success',
        code: 'import { Progress } from \'@/components/ui/progress\';\n\nexport function ProgressExample() {\n  return <Progress value={60} variant="success" />;\n}',
      },
      {
        label: 'warning',
        code: 'import { Progress } from \'@/components/ui/progress\';\n\nexport function ProgressExample() {\n  return <Progress value={60} variant="warning" />;\n}',
      },
      {
        label: 'destructive',
        code: 'import { Progress } from \'@/components/ui/progress\';\n\nexport function ProgressExample() {\n  return <Progress value={60} variant="destructive" />;\n}',
      },
      {
        label: 'agent',
        code: 'import { Progress } from \'@/components/ui/progress\';\n\nexport function ProgressExample() {\n  return <Progress value={60} variant="agent" />;\n}',
      },
    ],
  },
  'quick-action': {
    Default: [
      {
        label: 'icon',
        code: "import { ArrowUpRight } from 'lucide-react-native';\n\nimport { QuickAction } from '@/components/ui/quick-action';\n\nconst noop = () => {};\n\nexport function QuickActionExample() {\n  return <QuickAction label=\"Send\" icon={ArrowUpRight} onPress={noop} />;\n}",
      },
      {
        label: 'orb',
        code: 'import { QuickAction } from \'@/components/ui/quick-action\';\n\nconst noop = () => {};\n\nexport function QuickActionExample() {\n  return <QuickAction label="Agent" type="orb" onPress={noop} />;\n}',
      },
    ],
    States: [
      {
        label: 'icon, disabled',
        code: "import { ArrowUpRight } from 'lucide-react-native';\n\nimport { QuickAction } from '@/components/ui/quick-action';\n\nexport function QuickActionExample() {\n  return <QuickAction label=\"Send\" icon={ArrowUpRight} disabled />;\n}",
      },
      {
        label: 'orb, disabled',
        code: 'import { QuickAction } from \'@/components/ui/quick-action\';\n\nexport function QuickActionExample() {\n  return <QuickAction label="Agent" type="orb" disabled />;\n}',
      },
    ],
  },
  radio: {
    Default: [
      {
        label: 'Interactive',
        code: "import { useState } from 'react';\nimport { View } from 'react-native';\n\nimport { Label } from '@/components/ui/label';\nimport { Radio } from '@/components/ui/radio';\n\nconst OPTIONS = ['Standard', 'Instant'];\n\nexport function RadioExample() {\n  const [selected, setSelected] = useState(OPTIONS[0]);\n\n  return (\n    <View role=\"radiogroup\" className=\"gap-4\">\n      <View className=\"flex-row items-center gap-3\">\n        <Radio\n          checked={selected === 'Standard'}\n          onSelect={() => setSelected('Standard')}\n          aria-labelledby=\"Standard\"\n        />\n        <Label nativeID=\"Standard\" onPress={() => setSelected('Standard')}>\n          Standard\n        </Label>\n      </View>\n      <View className=\"flex-row items-center gap-3\">\n        <Radio\n          checked={selected === 'Instant'}\n          onSelect={() => setSelected('Instant')}\n          aria-labelledby=\"Instant\"\n        />\n        <Label nativeID=\"Instant\" onPress={() => setSelected('Instant')}>\n          Instant\n        </Label>\n      </View>\n    </View>\n  );\n}",
      },
    ],
    States: [
      {
        label: 'Unchecked',
        code: 'import { Radio } from \'@/components/ui/radio\';\n\nconst noop = () => {};\n\nexport function RadioExample() {\n  return <Radio checked={false} onSelect={noop} accessibilityLabel="Unchecked" />;\n}',
      },
      {
        label: 'Checked',
        code: 'import { Radio } from \'@/components/ui/radio\';\n\nconst noop = () => {};\n\nexport function RadioExample() {\n  return <Radio checked onSelect={noop} accessibilityLabel="Checked" />;\n}',
      },
      {
        label: 'Disabled',
        code: 'import { Radio } from \'@/components/ui/radio\';\n\nconst noop = () => {};\n\nexport function RadioExample() {\n  return <Radio checked={false} onSelect={noop} disabled accessibilityLabel="Disabled" />;\n}',
      },
      {
        label: 'Checked, disabled',
        code: 'import { Radio } from \'@/components/ui/radio\';\n\nconst noop = () => {};\n\nexport function RadioExample() {\n  return <Radio checked onSelect={noop} disabled accessibilityLabel="Checked disabled" />;\n}',
      },
    ],
  },
  'radio-group': {
    Default: [
      {
        label: 'Checked, unchecked and disabled',
        code: "import { RadioGroup } from '@/components/ui/radio-group';\n\nexport function RadioGroupExample() {\n  return (\n    <RadioGroup\n      accessibilityLabel=\"Transfer speed\"\n      defaultValue=\"standard\"\n      options={[\n        { value: 'standard', label: 'Standard', description: 'Free, arrives in 1 to 2 days' },\n        { value: 'instant', label: 'Instant', description: '€0.50, arrives in seconds' },\n        { value: 'scheduled', label: 'Scheduled', description: 'Pick a date', disabled: true },\n      ]}\n    />\n  );\n}",
      },
    ],
  },
  'recipient-check': {
    Results: [
      {
        label: 'checking',
        code: 'import { RecipientCheck } from \'@/components/ui/recipient-check\';\n\nexport function RecipientCheckExample() {\n  return (\n    <RecipientCheck\n      name="Marco Bellini"\n      account="IT60 •••• 4821"\n      initials="MB"\n      result="checking"\n      message="Checking recipient…"\n    />\n  );\n}',
      },
      {
        label: 'match',
        code: 'import { RecipientCheck } from \'@/components/ui/recipient-check\';\n\nexport function RecipientCheckExample() {\n  return (\n    <RecipientCheck\n      name="Marco Bellini"\n      account="IT60 •••• 4821"\n      initials="MB"\n      result="match"\n      message="Name matches the account"\n    />\n  );\n}',
      },
      {
        label: 'close-match',
        code: 'import { RecipientCheck } from \'@/components/ui/recipient-check\';\n\nexport function RecipientCheckExample() {\n  return (\n    <RecipientCheck\n      name="Marco Bellini"\n      account="IT60 •••• 4821"\n      initials="MB"\n      result="close-match"\n      message="Similar name. Did you mean Marco Bellini?"\n    />\n  );\n}',
      },
      {
        label: 'no-match',
        code: 'import { RecipientCheck } from \'@/components/ui/recipient-check\';\n\nexport function RecipientCheckExample() {\n  return (\n    <RecipientCheck\n      name="Marco Bellini"\n      account="IT60 •••• 4821"\n      initials="MB"\n      result="no-match"\n      message="Name doesn\'t match the account"\n    />\n  );\n}',
      },
      {
        label: 'unavailable',
        code: 'import { RecipientCheck } from \'@/components/ui/recipient-check\';\n\nexport function RecipientCheckExample() {\n  return (\n    <RecipientCheck\n      name="Marco Bellini"\n      account="IT60 •••• 4821"\n      initials="MB"\n      result="unavailable"\n      message="We couldn’t check this name"\n    />\n  );\n}',
      },
    ],
  },
  'scam-alert': {
    Risk: [
      {
        label: 'medium',
        code: "import { ArrowUpRight, User } from 'lucide-react-native';\n\nimport { ScamAlert } from '@/components/organisms/scam-alert';\n\nconst noop = () => {};\n\nexport function ScamAlertExample() {\n  return (\n    <ScamAlert\n      risk=\"medium\"\n      title=\"Check before you pay\"\n      description=\"This is a new recipient and the amount is higher than usual.\"\n      signalsTitle=\"What we noticed\"\n      signals={[\n        { icon: User, text: 'New recipient' },\n        { icon: ArrowUpRight, text: 'Amount is higher than usual' },\n      ]}\n      safeAction={{ label: 'Cancel payment', onPress: noop }}\n      continueAction={{ label: 'Continue anyway', onPress: noop }}\n    />\n  );\n}",
      },
      {
        label: 'high',
        code: 'import { Mic, User, X } from \'lucide-react-native\';\n\nimport { ScamAlert } from \'@/components/organisms/scam-alert\';\n\nconst noop = () => {};\n\nexport function ScamAlertExample() {\n  return (\n    <ScamAlert\n      risk="high"\n      title="This could be a scam"\n      description="The account name does not match and you are on a call."\n      signalsTitle="What we noticed"\n      signals={[\n        { icon: X, text: "Name doesn\'t match the account" },\n        { icon: Mic, text: "You\'re on a phone call" },\n        { icon: User, text: \'New recipient\' },\n      ]}\n      safeAction={{ label: \'Cancel payment\', onPress: noop }}\n      continueAction={{ label: \'Continue anyway\', onPress: noop }}\n    />\n  );\n}',
      },
    ],
  },
  'screen-heading': {
    Default: [
      {
        label: 'With description',
        code: 'import { ScreenHeading } from \'@/components/ui/screen-heading\';\n\nexport function ScreenHeadingExample() {\n  return (\n    <ScreenHeading\n      title="Enter your phone"\n      description="We will send you a code to check it\'s you."\n    />\n  );\n}',
      },
      {
        label: 'Title only',
        code: 'import { ScreenHeading } from \'@/components/ui/screen-heading\';\n\nexport function ScreenHeadingExample() {\n  return <ScreenHeading title="Choose a document" />;\n}',
      },
    ],
  },
  select: {
    Default: [
      {
        label: 'Empty',
        code: "import { Select } from '@/components/ui/select';\n\nconst CURRENCIES = [\n  { value: 'eur', label: 'Euro (EUR)' },\n  { value: 'usd', label: 'US dollar (USD)' },\n  { value: 'gbp', label: 'Pound sterling (GBP)' },\n];\n\nconst PLACEHOLDER = 'Select an option';\n\nexport function SelectExample() {\n  return <Select options={CURRENCIES} placeholder={PLACEHOLDER} accessibilityLabel=\"Currency\" />;\n}",
      },
      {
        label: 'Filled',
        code: "import { Select } from '@/components/ui/select';\n\nconst CURRENCIES = [\n  { value: 'eur', label: 'Euro (EUR)' },\n  { value: 'usd', label: 'US dollar (USD)' },\n  { value: 'gbp', label: 'Pound sterling (GBP)' },\n];\n\nconst PLACEHOLDER = 'Select an option';\n\nexport function SelectExample() {\n  return (\n    <Select\n      options={CURRENCIES}\n      defaultValue=\"eur\"\n      placeholder={PLACEHOLDER}\n      accessibilityLabel=\"Currency\"\n    />\n  );\n}",
      },
    ],
    'Error and disabled': [
      {
        label: 'Error, empty',
        code: "import { Select } from '@/components/ui/select';\n\nconst CURRENCIES = [\n  { value: 'eur', label: 'Euro (EUR)' },\n  { value: 'usd', label: 'US dollar (USD)' },\n  { value: 'gbp', label: 'Pound sterling (GBP)' },\n];\n\nconst PLACEHOLDER = 'Select an option';\n\nexport function SelectExample() {\n  return (\n    <Select options={CURRENCIES} error placeholder={PLACEHOLDER} accessibilityLabel=\"Currency\" />\n  );\n}",
      },
      {
        label: 'Error, filled',
        code: "import { Select } from '@/components/ui/select';\n\nconst CURRENCIES = [\n  { value: 'eur', label: 'Euro (EUR)' },\n  { value: 'usd', label: 'US dollar (USD)' },\n  { value: 'gbp', label: 'Pound sterling (GBP)' },\n];\n\nconst PLACEHOLDER = 'Select an option';\n\nexport function SelectExample() {\n  return (\n    <Select\n      options={CURRENCIES}\n      error\n      defaultValue=\"eur\"\n      placeholder={PLACEHOLDER}\n      accessibilityLabel=\"Currency\"\n    />\n  );\n}",
      },
      {
        label: 'Disabled, empty',
        code: "import { Select } from '@/components/ui/select';\n\nconst CURRENCIES = [\n  { value: 'eur', label: 'Euro (EUR)' },\n  { value: 'usd', label: 'US dollar (USD)' },\n  { value: 'gbp', label: 'Pound sterling (GBP)' },\n];\n\nconst PLACEHOLDER = 'Select an option';\n\nexport function SelectExample() {\n  return (\n    <Select options={CURRENCIES} disabled placeholder={PLACEHOLDER} accessibilityLabel=\"Currency\" />\n  );\n}",
      },
      {
        label: 'Disabled, filled',
        code: "import { Select } from '@/components/ui/select';\n\nconst CURRENCIES = [\n  { value: 'eur', label: 'Euro (EUR)' },\n  { value: 'usd', label: 'US dollar (USD)' },\n  { value: 'gbp', label: 'Pound sterling (GBP)' },\n];\n\nconst PLACEHOLDER = 'Select an option';\n\nexport function SelectExample() {\n  return (\n    <Select\n      options={CURRENCIES}\n      disabled\n      defaultValue=\"eur\"\n      placeholder={PLACEHOLDER}\n      accessibilityLabel=\"Currency\"\n    />\n  );\n}",
      },
    ],
  },
  separator: {
    Horizontal: [
      {
        label: 'Horizontal',
        code: 'import { View } from \'react-native\';\n\nimport { Separator } from \'@/components/ui/separator\';\nimport { Text } from \'@/components/ui/text\';\n\nexport function SeparatorExample() {\n  return (\n    <View className="w-full gap-4">\n      <Text variant="sm-medium">Account</Text>\n      <Separator />\n      <Text variant="sm-medium">Security</Text>\n    </View>\n  );\n}',
      },
    ],
    Vertical: [
      {
        label: 'Vertical',
        code: 'import { View } from \'react-native\';\n\nimport { Separator } from \'@/components/ui/separator\';\nimport { Text } from \'@/components/ui/text\';\n\nexport function SeparatorExample() {\n  return (\n    <View className="h-12 flex-row items-center gap-4">\n      <Text variant="sm-medium">Send</Text>\n      <Separator orientation="vertical" />\n      <Text variant="sm-medium">Request</Text>\n      <Separator orientation="vertical" />\n      <Text variant="sm-medium">Top up</Text>\n    </View>\n  );\n}',
      },
    ],
  },
  'signal-row': {
    Risk: [
      {
        label: 'low',
        code: 'import { User } from \'lucide-react-native\';\n\nimport { SignalRow } from \'@/components/ui/signal-row\';\n\nexport function SignalRowExample() {\n  return <SignalRow risk="low" icon={User} text="You have paid this person before" />;\n}',
      },
      {
        label: 'medium',
        code: 'import { Clock } from \'lucide-react-native\';\n\nimport { SignalRow } from \'@/components/ui/signal-row\';\n\nexport function SignalRowExample() {\n  return <SignalRow risk="medium" icon={Clock} text="The account was opened this week" />;\n}',
      },
      {
        label: 'high',
        code: 'import { UserX } from \'lucide-react-native\';\n\nimport { SignalRow } from \'@/components/ui/signal-row\';\n\nexport function SignalRowExample() {\n  return <SignalRow risk="high" icon={UserX} text="The name does not match the account" />;\n}',
      },
    ],
  },
  skeleton: {
    Shapes: [
      {
        label: 'circle',
        code: 'import { Skeleton } from \'@/components/ui/skeleton\';\n\nexport function SkeletonExample() {\n  return <Skeleton shape="circle" />;\n}',
      },
      {
        label: 'line',
        code: 'import { Skeleton } from \'@/components/ui/skeleton\';\n\nexport function SkeletonExample() {\n  return <Skeleton shape="line" />;\n}',
      },
      {
        label: 'block',
        code: 'import { Skeleton } from \'@/components/ui/skeleton\';\n\nexport function SkeletonExample() {\n  return <Skeleton shape="block" />;\n}',
      },
    ],
  },
  'state-message': {
    Variants: [
      {
        label: 'empty',
        code: "import { StateMessage } from '@/components/ui/state-message';\n\nconst noop = () => {};\n\nexport function StateMessageExample() {\n  return (\n    <StateMessage\n      variant=\"empty\"\n      title={'Nothing here yet'}\n      description={'Your payments and transfers will show up here.'}\n      primaryAction={{ label: 'Add money', onPress: noop }}\n    />\n  );\n}",
      },
      {
        label: 'error',
        code: "import { StateMessage } from '@/components/ui/state-message';\n\nconst noop = () => {};\n\nexport function StateMessageExample() {\n  return (\n    <StateMessage\n      variant=\"error\"\n      title={'Something went wrong'}\n      description={\"We couldn't load this. Try again in a moment.\"}\n      primaryAction={{ label: 'Try again', onPress: noop }}\n    />\n  );\n}",
      },
      {
        label: 'offline',
        code: "import { StateMessage } from '@/components/ui/state-message';\n\nconst noop = () => {};\n\nexport function StateMessageExample() {\n  return (\n    <StateMessage\n      variant=\"offline\"\n      title={\"You're offline\"}\n      description={'Check your connection. Nothing was sent.'}\n      primaryAction={{ label: 'Retry', onPress: noop }}\n    />\n  );\n}",
      },
      {
        label: 'payment-failed, with secondary action',
        code: "import { StateMessage } from '@/components/ui/state-message';\n\nconst noop = () => {};\n\nexport function StateMessageExample() {\n  return (\n    <StateMessage\n      variant=\"payment-failed\"\n      title={'Payment failed'}\n      description={'You have not been charged. No money left your account.'}\n      primaryAction={{ label: 'Try again', onPress: noop }}\n      secondaryAction={{ label: 'Contact support', onPress: noop }}\n    />\n  );\n}",
      },
      {
        label: 'success',
        code: "import { StateMessage } from '@/components/ui/state-message';\n\nconst noop = () => {};\n\nexport function StateMessageExample() {\n  return (\n    <StateMessage\n      variant=\"success\"\n      title={'Payment sent'}\n      description={'€680.00 is on its way to Marco Bellini.'}\n      primaryAction={{ label: 'Done', onPress: noop }}\n    />\n  );\n}",
      },
    ],
  },
  switch: {
    Default: [
      {
        label: 'Interactive',
        code: "import { useState } from 'react';\nimport { View } from 'react-native';\n\nimport { Label } from '@/components/ui/label';\nimport { Switch } from '@/components/ui/switch';\n\nexport function SwitchExample() {\n  const [checked, setChecked] = useState(true);\n\n  return (\n    <View className=\"flex-row items-center gap-3\">\n      <Switch checked={checked} onCheckedChange={setChecked} aria-labelledby=\"face-id\" />\n      <Label nativeID=\"face-id\" onPress={() => setChecked(!checked)}>\n        Face ID\n      </Label>\n    </View>\n  );\n}",
      },
    ],
    States: [
      {
        label: 'Off',
        code: 'import { Switch } from \'@/components/ui/switch\';\n\nconst noop = () => {};\n\nexport function SwitchExample() {\n  return <Switch checked={false} onCheckedChange={noop} accessibilityLabel="Off" />;\n}',
      },
      {
        label: 'On',
        code: 'import { Switch } from \'@/components/ui/switch\';\n\nconst noop = () => {};\n\nexport function SwitchExample() {\n  return <Switch checked onCheckedChange={noop} accessibilityLabel="On" />;\n}',
      },
      {
        label: 'Off, disabled',
        code: 'import { Switch } from \'@/components/ui/switch\';\n\nconst noop = () => {};\n\nexport function SwitchExample() {\n  return (\n    <Switch checked={false} onCheckedChange={noop} disabled accessibilityLabel="Off disabled" />\n  );\n}',
      },
      {
        label: 'On, disabled',
        code: 'import { Switch } from \'@/components/ui/switch\';\n\nconst noop = () => {};\n\nexport function SwitchExample() {\n  return <Switch checked onCheckedChange={noop} disabled accessibilityLabel="On disabled" />;\n}',
      },
    ],
  },
  'tab-bar': {
    Interactive: [
      {
        label: 'Interactive, tap a tab',
        code: "import { ChartPie, CreditCard, House, User } from 'lucide-react-native';\nimport { useState } from 'react';\n\nimport { TabBar, type TabBarItemValue } from '@/components/organisms/tab-bar';\n\nconst ITEMS: TabBarItemValue[] = [\n  { value: 'home', label: 'Home', icon: House },\n  { value: 'cards', label: 'Cards', icon: CreditCard },\n  { value: 'agent', label: 'Agent', type: 'orb' },\n  { value: 'insights', label: 'Insights', icon: ChartPie },\n  { value: 'profile', label: 'Profile', icon: User },\n];\n\nexport function TabBarExample() {\n  const [value, setValue] = useState('home');\n\n  return <TabBar items={ITEMS} value={value} onValueChange={setValue} />;\n}",
      },
    ],
  },
  tabs: {
    'Two and three options': [
      {
        label: '2 options',
        code: "import { Tabs } from '@/components/ui/tabs';\n\nexport function TabsExample() {\n  return (\n    <Tabs\n      accessibilityLabel=\"Period\"\n      options={[\n        { value: 'week', label: 'Week' },\n        { value: 'month', label: 'Month' },\n      ]}\n    />\n  );\n}",
      },
      {
        label: '3 options',
        code: "import { Tabs } from '@/components/ui/tabs';\n\nexport function TabsExample() {\n  return (\n    <Tabs\n      accessibilityLabel=\"Activity\"\n      options={[\n        { value: 'all', label: 'All' },\n        { value: 'in', label: 'Money in' },\n        { value: 'out', label: 'Money out' },\n      ]}\n    />\n  );\n}",
      },
    ],
  },
  text: {
    Variants: [
      {
        label: 'xs-normal',
        code: 'import { Text } from \'@/components/ui/text\';\n\nexport function TextExample() {\n  return (\n    <Text variant="xs-normal" numberOfLines={1}>\n      Send money in seconds\n    </Text>\n  );\n}',
      },
      {
        label: 'xs-medium',
        code: 'import { Text } from \'@/components/ui/text\';\n\nexport function TextExample() {\n  return (\n    <Text variant="xs-medium" numberOfLines={1}>\n      Send money in seconds\n    </Text>\n  );\n}',
      },
      {
        label: 'xs-semibold',
        code: 'import { Text } from \'@/components/ui/text\';\n\nexport function TextExample() {\n  return (\n    <Text variant="xs-semibold" numberOfLines={1}>\n      Send money in seconds\n    </Text>\n  );\n}',
      },
      {
        label: 'sm-normal',
        code: 'import { Text } from \'@/components/ui/text\';\n\nexport function TextExample() {\n  return (\n    <Text variant="sm-normal" numberOfLines={1}>\n      Send money in seconds\n    </Text>\n  );\n}',
      },
      {
        label: 'sm-medium',
        code: 'import { Text } from \'@/components/ui/text\';\n\nexport function TextExample() {\n  return (\n    <Text variant="sm-medium" numberOfLines={1}>\n      Send money in seconds\n    </Text>\n  );\n}',
      },
      {
        label: 'base-normal',
        code: 'import { Text } from \'@/components/ui/text\';\n\nexport function TextExample() {\n  return (\n    <Text variant="base-normal" numberOfLines={1}>\n      Send money in seconds\n    </Text>\n  );\n}',
      },
      {
        label: 'base-medium',
        code: 'import { Text } from \'@/components/ui/text\';\n\nexport function TextExample() {\n  return (\n    <Text variant="base-medium" numberOfLines={1}>\n      Send money in seconds\n    </Text>\n  );\n}',
      },
      {
        label: 'lg-medium',
        code: 'import { Text } from \'@/components/ui/text\';\n\nexport function TextExample() {\n  return (\n    <Text variant="lg-medium" numberOfLines={1}>\n      Send money in seconds\n    </Text>\n  );\n}',
      },
      {
        label: 'xl-medium',
        code: 'import { Text } from \'@/components/ui/text\';\n\nexport function TextExample() {\n  return (\n    <Text variant="xl-medium" numberOfLines={1}>\n      Send money in seconds\n    </Text>\n  );\n}',
      },
      {
        label: 'xl-semibold',
        code: 'import { Text } from \'@/components/ui/text\';\n\nexport function TextExample() {\n  return (\n    <Text variant="xl-semibold" numberOfLines={1}>\n      Send money in seconds\n    </Text>\n  );\n}',
      },
      {
        label: '2xl-semibold',
        code: 'import { Text } from \'@/components/ui/text\';\n\nexport function TextExample() {\n  return (\n    <Text variant="2xl-semibold" numberOfLines={1}>\n      Send money in seconds\n    </Text>\n  );\n}',
      },
      {
        label: '3xl-semibold',
        code: 'import { Text } from \'@/components/ui/text\';\n\nexport function TextExample() {\n  return (\n    <Text variant="3xl-semibold" numberOfLines={1}>\n      Send money in seconds\n    </Text>\n  );\n}',
      },
      {
        label: '4xl-semibold',
        code: 'import { Text } from \'@/components/ui/text\';\n\nexport function TextExample() {\n  return (\n    <Text variant="4xl-semibold" numberOfLines={1}>\n      Send money in seconds\n    </Text>\n  );\n}',
      },
      {
        label: '5xl-semibold',
        code: 'import { Text } from \'@/components/ui/text\';\n\nexport function TextExample() {\n  return (\n    <Text variant="5xl-semibold" numberOfLines={1}>\n      Send money in seconds\n    </Text>\n  );\n}',
      },
      {
        label: 'sm-medium-underline',
        code: 'import { Text } from \'@/components/ui/text\';\n\nexport function TextExample() {\n  return (\n    <Text variant="sm-medium-underline" numberOfLines={1}>\n      Send money in seconds\n    </Text>\n  );\n}',
      },
      {
        label: 'base-medium-underline',
        code: 'import { Text } from \'@/components/ui/text\';\n\nexport function TextExample() {\n  return (\n    <Text variant="base-medium-underline" numberOfLines={1}>\n      Send money in seconds\n    </Text>\n  );\n}',
      },
      {
        label: 'lg-medium-underline',
        code: 'import { Text } from \'@/components/ui/text\';\n\nexport function TextExample() {\n  return (\n    <Text variant="lg-medium-underline" numberOfLines={1}>\n      Send money in seconds\n    </Text>\n  );\n}',
      },
    ],
    Tones: [
      {
        label: 'default',
        code: 'import { Text } from \'@/components/ui/text\';\n\nexport function TextExample() {\n  return (\n    <Text variant="base-medium" tone="default">\n      Send money in seconds\n    </Text>\n  );\n}',
      },
      {
        label: 'muted',
        code: 'import { Text } from \'@/components/ui/text\';\n\nexport function TextExample() {\n  return (\n    <Text variant="base-medium" tone="muted">\n      Send money in seconds\n    </Text>\n  );\n}',
      },
      {
        label: 'primary',
        code: 'import { Text } from \'@/components/ui/text\';\n\nexport function TextExample() {\n  return (\n    <Text variant="base-medium" tone="primary">\n      Send money in seconds\n    </Text>\n  );\n}',
      },
      {
        label: 'success',
        code: 'import { Text } from \'@/components/ui/text\';\n\nexport function TextExample() {\n  return (\n    <Text variant="base-medium" tone="success">\n      Send money in seconds\n    </Text>\n  );\n}',
      },
      {
        label: 'warning',
        code: 'import { Text } from \'@/components/ui/text\';\n\nexport function TextExample() {\n  return (\n    <Text variant="base-medium" tone="warning">\n      Send money in seconds\n    </Text>\n  );\n}',
      },
      {
        label: 'destructive',
        code: 'import { Text } from \'@/components/ui/text\';\n\nexport function TextExample() {\n  return (\n    <Text variant="base-medium" tone="destructive">\n      Send money in seconds\n    </Text>\n  );\n}',
      },
      {
        label: 'info',
        code: 'import { Text } from \'@/components/ui/text\';\n\nexport function TextExample() {\n  return (\n    <Text variant="base-medium" tone="info">\n      Send money in seconds\n    </Text>\n  );\n}',
      },
      {
        label: 'agent',
        code: 'import { Text } from \'@/components/ui/text\';\n\nexport function TextExample() {\n  return (\n    <Text variant="base-medium" tone="agent">\n      Send money in seconds\n    </Text>\n  );\n}',
      },
      {
        label: 'inverse',
        code: 'import { View } from \'react-native\';\n\nimport { Text } from \'@/components/ui/text\';\n\nexport function TextExample() {\n  return (\n    <View className="self-start rounded-md bg-inverse px-2">\n      <Text variant="base-medium" tone="inverse">\n        Send money in seconds\n      </Text>\n    </View>\n  );\n}',
      },
    ],
  },
  textarea: {
    Default: [
      {
        label: 'Default',
        code: 'import { Textarea } from \'@/components/ui/textarea\';\n\nexport function TextareaExample() {\n  return <Textarea placeholder="Add a note for this payment" />;\n}',
      },
      {
        label: 'Filled',
        code: 'import { Textarea } from \'@/components/ui/textarea\';\n\nexport function TextareaExample() {\n  return <Textarea defaultValue="Dinner on Friday" />;\n}',
      },
    ],
    'Error and disabled': [
      {
        label: 'Error',
        code: 'import { Textarea } from \'@/components/ui/textarea\';\n\nexport function TextareaExample() {\n  return <Textarea error defaultValue="This note is too long" />;\n}',
      },
      {
        label: 'Disabled',
        code: 'import { Textarea } from \'@/components/ui/textarea\';\n\nexport function TextareaExample() {\n  return <Textarea disabled placeholder="Disabled" />;\n}',
      },
    ],
  },
  toast: {
    Variants: [
      {
        label: 'default',
        code: 'import { Toast } from \'@/components/ui/toast\';\n\nexport function ToastExample() {\n  return <Toast title="Card frozen" description="You can unfreeze it any time." />;\n}',
      },
      {
        label: 'success',
        code: 'import { Toast } from \'@/components/ui/toast\';\n\nexport function ToastExample() {\n  return (\n    <Toast variant="success" title="Payment sent" description="Marta will get it in seconds." />\n  );\n}',
      },
      {
        label: 'destructive, with action',
        code: 'import { Toast } from \'@/components/ui/toast\';\n\nconst noop = () => {};\n\nexport function ToastExample() {\n  return (\n    <Toast\n      variant="destructive"\n      title="Payment failed"\n      description="Your bank declined it."\n      action={{ label: \'Try again\', onPress: noop }}\n    />\n  );\n}',
      },
      {
        label: 'agent',
        code: 'import { Toast } from \'@/components/ui/toast\';\n\nexport function ToastExample() {\n  return (\n    <Toast\n      variant="agent"\n      title="Agent paid Grocer Co."\n      description="€84.20, within your weekly limit."\n    />\n  );\n}',
      },
    ],
  },
  'top-bar': {
    Variants: [
      {
        label: 'home',
        code: 'import { Bell } from \'lucide-react-native\';\n\nimport { TopBar } from \'@/components/organisms/top-bar\';\n\nconst noop = () => {};\n\nexport function TopBarExample() {\n  return (\n    <TopBar\n      variant="home"\n      greeting="Good morning"\n      name="Gianna"\n      initials="GR"\n      action={{ icon: Bell, accessibilityLabel: \'Notifications\', onPress: noop }}\n    />\n  );\n}',
      },
      {
        label: 'page',
        code: "import { Search } from 'lucide-react-native';\n\nimport { TopBar } from '@/components/organisms/top-bar';\n\nconst noop = () => {};\n\nexport function TopBarExample() {\n  return (\n    <TopBar\n      variant=\"page\"\n      title=\"Activity\"\n      onBack={noop}\n      action={{ icon: Search, accessibilityLabel: 'Search', onPress: noop }}\n    />\n  );\n}",
      },
      {
        label: 'modal',
        code: 'import { TopBar } from \'@/components/organisms/top-bar\';\n\nconst noop = () => {};\n\nexport function TopBarExample() {\n  return <TopBar variant="modal" title="Send money" onClose={noop} />;\n}',
      },
    ],
  },
  'transaction-detail': {
    Statuses: [
      {
        label: 'sent, paid by agent',
        code: "import {\n  TransactionDetail,\n  type TransactionDetailRow,\n} from '@/components/organisms/transaction-detail';\n\nconst noop = () => {};\n\nconst DETAILS: TransactionDetailRow[] = [\n  { label: 'To', value: 'Marco Bellini' },\n  { label: 'Date', value: 'Nov 14, 09:12' },\n  { label: 'Reference', value: 'RENT-NOV' },\n  { label: 'Transaction ID', value: 'TX-48210' },\n];\n\nconst BASE = {\n  avatar: { type: 'initials', initials: 'MB' } as const,\n  amountLabel: 'Sent to Marco Bellini',\n  whole: '€680',\n  decimals: '.00',\n  details: DETAILS,\n};\n\nexport function TransactionDetailExample() {\n  return (\n    <TransactionDetail\n      {...BASE}\n      status=\"sent\"\n      paidBy={{\n        label: 'Paid by',\n        name: 'Shopping Agent',\n        company: 'by Acme AI',\n        status: 'verified',\n      }}\n      action={{ label: 'Send again', onPress: noop }}\n    />\n  );\n}",
      },
      {
        label: 'received',
        code: "import {\n  TransactionDetail,\n  type TransactionDetailRow,\n} from '@/components/organisms/transaction-detail';\n\nconst DETAILS: TransactionDetailRow[] = [\n  { label: 'To', value: 'Marco Bellini' },\n  { label: 'Date', value: 'Nov 14, 09:12' },\n  { label: 'Reference', value: 'RENT-NOV' },\n  { label: 'Transaction ID', value: 'TX-48210' },\n];\n\nconst BASE = {\n  avatar: { type: 'initials', initials: 'MB' } as const,\n  amountLabel: 'Sent to Marco Bellini',\n  whole: '€680',\n  decimals: '.00',\n  details: DETAILS,\n};\n\nexport function TransactionDetailExample() {\n  return (\n    <TransactionDetail {...BASE} status=\"received\" amountLabel=\"From Marco Bellini\" whole=\"+€250\" />\n  );\n}",
      },
      {
        label: 'reverted',
        code: "import {\n  TransactionDetail,\n  type TransactionDetailRow,\n} from '@/components/organisms/transaction-detail';\n\nconst DETAILS: TransactionDetailRow[] = [\n  { label: 'To', value: 'Marco Bellini' },\n  { label: 'Date', value: 'Nov 14, 09:12' },\n  { label: 'Reference', value: 'RENT-NOV' },\n  { label: 'Transaction ID', value: 'TX-48210' },\n];\n\nconst BASE = {\n  avatar: { type: 'initials', initials: 'MB' } as const,\n  amountLabel: 'Sent to Marco Bellini',\n  whole: '€680',\n  decimals: '.00',\n  details: DETAILS,\n};\n\nexport function TransactionDetailExample() {\n  return (\n    <TransactionDetail\n      {...BASE}\n      status=\"reverted\"\n      notice={{\n        title: 'Payment reversed',\n        description: 'The money is back in your account.',\n      }}\n    />\n  );\n}",
      },
      {
        label: 'failed',
        code: "import {\n  TransactionDetail,\n  type TransactionDetailRow,\n} from '@/components/organisms/transaction-detail';\n\nconst noop = () => {};\n\nconst DETAILS: TransactionDetailRow[] = [\n  { label: 'To', value: 'Marco Bellini' },\n  { label: 'Date', value: 'Nov 14, 09:12' },\n  { label: 'Reference', value: 'RENT-NOV' },\n  { label: 'Transaction ID', value: 'TX-48210' },\n];\n\nconst BASE = {\n  avatar: { type: 'initials', initials: 'MB' } as const,\n  amountLabel: 'Sent to Marco Bellini',\n  whole: '€680',\n  decimals: '.00',\n  details: DETAILS,\n};\n\nexport function TransactionDetailExample() {\n  return (\n    <TransactionDetail\n      {...BASE}\n      status=\"failed\"\n      notice={{ title: 'Payment failed', description: 'Your bank declined it.' }}\n      action={{ label: 'Try again', variant: 'default', onPress: noop }}\n    />\n  );\n}",
      },
    ],
    Loading: [
      {
        label: 'loading',
        code: "import { TransactionDetail } from '@/components/organisms/transaction-detail';\n\nexport function TransactionDetailExample() {\n  return <TransactionDetail loading />;\n}",
      },
    ],
  },
  'transaction-list': {
    States: [
      {
        label: 'default',
        code: "import { ShoppingBag } from 'lucide-react-native';\n\nimport { TransactionList, type TransactionListItem } from '@/components/organisms/transaction-list';\n\nconst noop = () => {};\n\nconst ITEMS: TransactionListItem[] = [\n  {\n    id: 'grocer',\n    title: 'Grocer Co.',\n    subtitle: 'Today, 09:12',\n    avatar: { type: 'icon', icon: ShoppingBag },\n    trailing: { type: 'amount', amount: '-€84.20', status: 'sent' },\n    agentLabel: 'Paid by agent',\n    onPress: noop,\n  },\n  {\n    id: 'marco',\n    title: 'Marco Bellini',\n    subtitle: 'Yesterday',\n    avatar: { type: 'initials', initials: 'MB' },\n    trailing: { type: 'amount', amount: '+€250.00', status: 'received' },\n    onPress: noop,\n  },\n  {\n    id: 'rent',\n    title: 'Rent November',\n    subtitle: 'Nov 1',\n    avatar: { type: 'initials', initials: 'LA' },\n    trailing: { type: 'amount', amount: '-€680.00', status: 'failed' },\n    onPress: noop,\n  },\n];\n\nconst COPY = {\n  title: 'Recent activity',\n  emptyTitle: 'No activity yet',\n  emptyDescription: 'Your payments will show up here.',\n  seeAll: { label: 'See all', onPress: noop },\n};\n\nexport function TransactionListExample() {\n  return <TransactionList {...COPY} items={ITEMS} />;\n}",
      },
      {
        label: 'loading',
        code: "import { TransactionList } from '@/components/organisms/transaction-list';\n\nconst noop = () => {};\n\nconst COPY = {\n  title: 'Recent activity',\n  emptyTitle: 'No activity yet',\n  emptyDescription: 'Your payments will show up here.',\n  seeAll: { label: 'See all', onPress: noop },\n};\n\nexport function TransactionListExample() {\n  return <TransactionList {...COPY} items={[]} loading />;\n}",
      },
      {
        label: 'empty',
        code: "import { TransactionList } from '@/components/organisms/transaction-list';\n\nconst noop = () => {};\n\nconst COPY = {\n  title: 'Recent activity',\n  emptyTitle: 'No activity yet',\n  emptyDescription: 'Your payments will show up here.',\n  seeAll: { label: 'See all', onPress: noop },\n};\n\nexport function TransactionListExample() {\n  return <TransactionList {...COPY} items={[]} />;\n}",
      },
    ],
  },
};
