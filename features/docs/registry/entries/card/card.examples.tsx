import { View } from 'react-native';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardPlaceholder,
  CardTitle,
} from '@/components/ui/card';

import { DocsSpecimen } from '../../../components/docs-specimen';

export function CardDefaultExample() {
  return (
    <View className="w-full max-w-xs gap-6">
      <DocsSpecimen label="default, default" fill>
        <Card size="default">
          <CardHeader>
            <CardTitle>Card title</CardTitle>
            <CardDescription>Card description</CardDescription>
          </CardHeader>
          <CardPlaceholder>Content</CardPlaceholder>
          <CardFooter>
            <Button>Continue</Button>
          </CardFooter>
        </Card>
      </DocsSpecimen>
      <DocsSpecimen label="default, lg" fill>
        <Card size="lg">
          <CardHeader>
            <CardTitle>Card title</CardTitle>
            <CardDescription>Card description</CardDescription>
          </CardHeader>
          <CardPlaceholder>Content</CardPlaceholder>
          <CardFooter>
            <Button>Continue</Button>
          </CardFooter>
        </Card>
      </DocsSpecimen>
    </View>
  );
}

export function CardBackdropExample() {
  return (
    <View className="w-full max-w-xs gap-6">
      <DocsSpecimen label="backdrop, default" fill>
        <Card variant="backdrop" size="default">
          <CardHeader>
            <CardTitle>Card title</CardTitle>
            <CardDescription>Card description</CardDescription>
          </CardHeader>
        </Card>
      </DocsSpecimen>
      <DocsSpecimen label="backdrop, lg" fill>
        <Card variant="backdrop" size="lg">
          <CardHeader>
            <CardTitle>Card title</CardTitle>
            <CardDescription>Card description</CardDescription>
          </CardHeader>
        </Card>
      </DocsSpecimen>
      <DocsSpecimen label="backdrop-inverted, default" fill>
        <Card variant="backdrop-inverted" size="default">
          <CardHeader>
            <CardTitle>Card title</CardTitle>
            <CardDescription>Card description</CardDescription>
          </CardHeader>
        </Card>
      </DocsSpecimen>
      <DocsSpecimen label="backdrop-inverted, lg" fill>
        <Card variant="backdrop-inverted" size="lg">
          <CardHeader>
            <CardTitle>Card title</CardTitle>
            <CardDescription>Card description</CardDescription>
          </CardHeader>
        </Card>
      </DocsSpecimen>
    </View>
  );
}
