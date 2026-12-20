import { Redirect } from 'expo-router';

import { DOCS_HOME_ROUTE } from '@/features/docs/constants/docs-routes';

export default function IndexScreen() {
  return <Redirect href={DOCS_HOME_ROUTE} />;
}
