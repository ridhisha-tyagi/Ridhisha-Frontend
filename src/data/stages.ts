export type StageId =
  | 'overview'
  | 'work'
  | 'services'
  | 'capabilities'
  | 'about'
  | 'resume'
  | 'contact';

export interface StageMeta {
  id: StageId;
  index: string;
  label: string;
}

export const PORTFOLIO_STAGES: StageMeta[] = [
  { id: 'overview', index: '01', label: 'Overview' },
  { id: 'work', index: '02', label: 'Work' },
  { id: 'services', index: '03', label: 'Services' },
  { id: 'capabilities', index: '04', label: 'Capabilities' },
  { id: 'about', index: '05', label: 'About' },
  { id: 'resume', index: '06', label: 'Resume' },
  { id: 'contact', index: '07', label: 'Contact' },
];

export function isStageId(value: string): value is StageId {
  return PORTFOLIO_STAGES.some((stage) => stage.id === value);
}
