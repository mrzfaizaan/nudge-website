import type { ExpandedRowItem } from '../app-ui/NudgeExpandedView';

export const NUDGE_COPY = {
  workspaceFile: 'today.md',
  heading: 'Q3 Launch',
  breadcrumb: 'This Week',
  tasks: {
    done1: 'Finalize budget spreadsheet',
    done2: 'Book team workshop room',
    done3: 'Reply to Alex on timeline',
    pitchDeck: 'Finalize pitch deck slides',
    pitchNote: 'Keep opening slide under 10 words',
    proposalMaya: 'Send proposal to Maya',
    clientPrep: 'Prep notes for 2 pm client call',
    travelAdmin: 'Confirm travel for Friday',
    addedTask: 'Book dentist appointment',
  },
} as const;

export interface TaskCountState {
  done: number;
  total: number;
  counter: string;
  progressPct: number;
}

export function getTaskCountState(done: number, total: number): TaskCountState {
  return {
    done,
    total,
    counter: `${done} / ${total}`,
    progressPct: Math.round((done / total) * 100),
  };
}

export const TODAY_MARKDOWN_LINES = [
  '# Q3 Launch',
  '## This Week',
  '- [x] Finalize budget spreadsheet',
  '- [ ] Finalize pitch deck slides',
  '  * Keep opening slide under 10 words',
  '- [ ] Send proposal to Maya',
  '- [ ] Prep notes for 2 pm client call',
  '## Admin',
  '- [ ] Confirm travel for Friday',
] as const;

export function buildExpandedItems(opts: {
  pitchDone?: boolean;
  clientPrepDone?: boolean;
  reorderedProposalFirst?: boolean;
  includeAddedTask?: boolean;
}): ExpandedRowItem[] {
  const pitchItem: ExpandedRowItem = {
    id: 'pitch-deck',
    kind: 'task',
    text: NUDGE_COPY.tasks.pitchDeck,
    mode: 'action',
    done: Boolean(opts.pitchDone),
    active: !opts.reorderedProposalFirst && !opts.pitchDone,
    context: 'This Week',
  };

  const noteItem: ExpandedRowItem = {
    id: 'pitch-note',
    kind: 'task',
    text: NUDGE_COPY.tasks.pitchNote,
    mode: 'bullet',
    context: 'This Week',
  };

  const proposalItem: ExpandedRowItem = {
    id: 'proposal-maya',
    kind: 'task',
    text: NUDGE_COPY.tasks.proposalMaya,
    mode: 'action',
    done: false,
    active: Boolean(opts.reorderedProposalFirst),
    context: 'This Week',
  };

  const clientPrepItem: ExpandedRowItem = {
    id: 'client-prep',
    kind: 'task',
    text: NUDGE_COPY.tasks.clientPrep,
    mode: 'action',
    done: Boolean(opts.clientPrepDone),
    context: 'This Week',
  };

  const list: ExpandedRowItem[] = [
    { id: 'h-launch', kind: 'header', level: 1, text: NUDGE_COPY.heading },
    { id: 'h-week', kind: 'header', level: 2, text: NUDGE_COPY.breadcrumb },
  ];

  if (opts.reorderedProposalFirst) {
    list.push(proposalItem, pitchItem, noteItem, clientPrepItem);
  } else {
    list.push(pitchItem, noteItem, proposalItem, clientPrepItem);
  }

  if (opts.includeAddedTask) {
    list.push({
      id: 'added-dentist',
      kind: 'task',
      text: NUDGE_COPY.tasks.addedTask,
      mode: 'action',
      done: false,
      context: 'Admin',
    });
  }

  return list;
}
