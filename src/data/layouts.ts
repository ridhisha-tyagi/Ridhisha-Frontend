export type PortfolioLayoutId = 'dossier' | 'broadsheet' | 'stages';

export interface PortfolioLayoutOption {
  id: PortfolioLayoutId;
  index: string;
  label: string;
  description: string;
}

export const PORTFOLIO_LAYOUTS: PortfolioLayoutOption[] = [
  {
    id: 'dossier',
    index: '01',
    label: 'Studio Dossier',
    description: 'Left navigation rail with interactive project showcase',
  },
  {
    id: 'broadsheet',
    index: '02',
    label: 'Monograph Broadsheet',
    description: 'Editorial masthead with horizontal project spreads',
  },
  {
    id: 'stages',
    index: '03',
    label: 'Original Stages',
    description: 'Top stage bar with two-column gallery cards',
  },
];

export function isPortfolioLayoutId(value: string): value is PortfolioLayoutId {
  return PORTFOLIO_LAYOUTS.some((layout) => layout.id === value);
}
