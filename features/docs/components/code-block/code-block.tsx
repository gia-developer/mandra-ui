import { Check, Copy } from 'lucide-react-native';
import { Fragment, useMemo } from 'react';
import { ScrollView, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

import { CODE_FONT_FAMILY } from '../../constants/docs-code';
import { DOCS_LABELS } from '../../constants/docs-content';
import { useCopyToClipboard } from '../../hooks/use-copy-to-clipboard';
import { tokenizeCode } from '../../utils/code-tokens';
import type { CodeBlockProps } from './code-block.types';

export function CodeBlock({ code, className }: CodeBlockProps) {
  const { copied, copy } = useCopyToClipboard();
  const lines = useMemo(() => tokenizeCode(code), [code]);

  return (
    <View className={cn('overflow-hidden rounded-2xl border border-border bg-card', className)}>
      <View className="h-12 flex-row items-center justify-between border-b border-border pl-4 pr-1">
        <Text variant="sm-medium" tone="muted">
          {DOCS_LABELS.code}
        </Text>
        <Button
          variant="ghost"
          size="icon-sm"
          icon={copied ? Check : Copy}
          accessibilityLabel={copied ? DOCS_LABELS.copied : DOCS_LABELS.copyCode}
          onPress={() => copy(code)}
        />
      </View>
      <ScrollView className="max-h-96" nestedScrollEnabled>
        <ScrollView horizontal contentContainerClassName="p-4">
          <Text
            variant="sm-normal"
            selectable
            className="text-card-foreground"
            style={{ fontFamily: CODE_FONT_FAMILY }}>
            {lines.map((line, lineIndex) => (
              <Fragment key={lineIndex}>
                {lineIndex > 0 ? '\n' : null}
                {line.map((token, tokenIndex) => (
                  <Text
                    key={tokenIndex}
                    variant="sm-normal"
                    tone={token.tone}
                    style={{ fontFamily: CODE_FONT_FAMILY }}>
                    {token.content}
                  </Text>
                ))}
              </Fragment>
            ))}
          </Text>
        </ScrollView>
      </ScrollView>
    </View>
  );
}
