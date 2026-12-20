import { View } from 'react-native';

import { RecipientCheck } from '@/components/ui/recipient-check';

import { DocsSpecimen } from '../../../components/docs-specimen';

export function RecipientCheckResultsExample() {
  return (
    <View className="w-full max-w-xs gap-6">
      <DocsSpecimen label="checking" fill>
        <RecipientCheck
          name="Marco Bellini"
          account="IT60 •••• 4821"
          initials="MB"
          result="checking"
          message="Checking recipient…"
        />
      </DocsSpecimen>
      <DocsSpecimen label="match" fill>
        <RecipientCheck
          name="Marco Bellini"
          account="IT60 •••• 4821"
          initials="MB"
          result="match"
          message="Name matches the account"
        />
      </DocsSpecimen>
      <DocsSpecimen label="close-match" fill>
        <RecipientCheck
          name="Marco Bellini"
          account="IT60 •••• 4821"
          initials="MB"
          result="close-match"
          message="Similar name. Did you mean Marco Bellini?"
        />
      </DocsSpecimen>
      <DocsSpecimen label="no-match" fill>
        <RecipientCheck
          name="Marco Bellini"
          account="IT60 •••• 4821"
          initials="MB"
          result="no-match"
          message="Name doesn't match the account"
        />
      </DocsSpecimen>
      <DocsSpecimen label="unavailable" fill>
        <RecipientCheck
          name="Marco Bellini"
          account="IT60 •••• 4821"
          initials="MB"
          result="unavailable"
          message="We couldn’t check this name"
        />
      </DocsSpecimen>
    </View>
  );
}
