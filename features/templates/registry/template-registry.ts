import { AGENT_CONTROL_FLOW } from '../flows/agent-control';
import { AGENT_PAYMENT_FLOW } from '../flows/agent-payment';
import { BASICS_FLOW } from '../flows/basics';
import { CONNECT_AN_AGENT_FLOW } from '../flows/connect-an-agent';
import { SCAM_PREVENTION_FLOW } from '../flows/scam-prevention';
import type { TemplateFlowDef } from '../types/templates.types';

export const TEMPLATE_FLOWS: readonly TemplateFlowDef[] = [
  BASICS_FLOW,
  CONNECT_AN_AGENT_FLOW,
  AGENT_PAYMENT_FLOW,
  AGENT_CONTROL_FLOW,
  SCAM_PREVENTION_FLOW,
];

export const findFlow = (slug: string) => TEMPLATE_FLOWS.find((flow) => flow.slug === slug);

export const resolveScreen = (flow: string, screen?: string) => {
  const screens = findFlow(flow)?.screens ?? [];
  if (!screen) return screens[0];
  return (
    screens.find((item) => item.slug === screen) ?? screens.find((item) => item.number === screen)
  );
};

export const findScreen = (flow: string, screen: string) =>
  findFlow(flow)?.screens.find((item) => item.slug === screen);

export const getTemplateFlowSlugs = () => TEMPLATE_FLOWS.map((flow) => flow.slug);

export const getTemplateScreenParams = () =>
  TEMPLATE_FLOWS.flatMap((flow) =>
    flow.screens.map((screen) => ({ flow: flow.slug, step: screen.slug }))
  );
