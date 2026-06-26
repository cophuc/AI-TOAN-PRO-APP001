/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export enum ActiveTab {
  INTRO = 'gioi-thieu',
  TRIANGLE = 'lang-tru-tam-giac',
  QUAD = 'lang-tru-tu-giac',
  COMPARE = 'so-sanh',
  DEVELOP = 'khai-trien',
  CHALLENGE_TRI = 'trac-nghiem-tam-giac',
  CHALLENGE_QUAD = 'trac-nghiem-tu-giac',
  MEMORIZE = 'ghi-nho',
}

export type HighlightMode =
  | 'none'
  | 'vertices'
  | 'base_edges'
  | 'lateral_edges'
  | 'bases'
  | 'lateral_faces'
  | 'height'
  | 'all';

export interface Point3D {
  x: number;
  y: number;
  z: number;
  label?: string;
  originalLabel?: string;
}

export interface Face {
  indices: number[];
  color: string;
  hoverColor: string;
  name: string;
  type: 'base' | 'lateral';
}

export interface QuizQuestion {
  id: number;
  text: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
  hintFormula?: string;
  hintSteps?: string[];
}
