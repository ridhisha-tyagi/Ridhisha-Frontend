export type StageId =
  | 'overview'
  | 'work'
  | 'capabilities'
  | 'contribute'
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
  { id: 'capabilities', index: '03', label: 'Capabilities' },
  { id: 'contribute', index: '04', label: 'Contribute' },
  { id: 'about', index: '05', label: 'About' },
  { id: 'resume', index: '06', label: 'Resume' },
  { id: 'contact', index: '07', label: 'Contact' },
];

export function isStageId(value: string): value is StageId {
  return PORTFOLIO_STAGES.some((stage) => stage.id === value);
}
