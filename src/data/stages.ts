export type StageId =
  | 'overview'
  | 'work'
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
  { id: 'capabilities', index: '03', label: 'Capabilities' },
  { id: 'about', index: '04', label: 'About' },
  { id: 'resume', index: '05', label: 'Resume' },
  { id: 'contact', index: '06', label: 'Contact' },
];

export function isStageId(value: string): value is StageId {
  return PORTFOLIO_STAGES.some((stage) => stage.id === value);
}
