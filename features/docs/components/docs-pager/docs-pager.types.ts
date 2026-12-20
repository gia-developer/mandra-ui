import type { NavItem } from '../../types/docs.types';

export type DocsPagerProps = {
  previous?: NavItem;
  next?: NavItem;
};

export type DocsPagerLinkProps = {
  item: NavItem;
  label: string;
  align: 'start' | 'end';
};
