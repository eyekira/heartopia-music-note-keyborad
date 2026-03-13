export interface SampleNotation {
  id: string;
  label: string;
  input: string;
  expectedOutput: string;
}

export const SAMPLE_NOTATIONS: SampleNotation[] = [
  {
    id: 'sample-1',
    label: 'Sample 1: simple rising melody',
    input: '5 1^ 2^ 3^ 2^ 1^',
    expectedOutput: 'B Q W E W Q'
  },
  {
    id: 'sample-2',
    label: 'Sample 2: extended phrase',
    input: '5 1^ 2^ 3^ 2^ 1^ 2^ 3^',
    expectedOutput: 'B Q W E W Q W E'
  },
  {
    id: 'sample-3',
    label: 'Sample 3: repeated high notes',
    input: '3^ 4^ 5^ 5^ 5^ 5^ 5^ 3^ 1^',
    expectedOutput: 'E R T T T T T E Q'
  },
  {
    id: 'sample-4',
    label: 'Sample 4: full low octave walk',
    input: '1. 1#. 2. 2#. 3. 4. 4#. 5. 5#. 6. 6#. 7.',
    expectedOutput: ", L . ; / O - P [ ] = '"
  }
];
