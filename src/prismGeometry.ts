import { Point3D, Face } from './types';

// HEIGHT FOR STANDARDIZED DISPLAY
export const DEFAULT_HEIGHT = 1.6;

// ==========================================
// STATIC TRIANGULAR PRISM (For Main Modules)
// ==========================================
export const triangularPrismPoints: Point3D[] = [
  // Bottom Base (A', B', C') - y = -0.8
  { x: -0.6, y: -0.8, z: -0.4, label: "A'", originalLabel: "A'" },
  { x: 0.6, y: -0.8, z: -0.4, label: "B'", originalLabel: "B'" },
  { x: 0.0, y: -0.8, z: 0.5, label: "C'", originalLabel: "C'" },
  // Top Base (A, B, C) - y = 0.8
  { x: -0.6, y: 0.8, z: -0.4, label: "A", originalLabel: "A" },
  { x: 0.6, y: 0.8, z: -0.4, label: "B", originalLabel: "B" },
  { x: 0.0, y: 0.8, z: 0.5, label: "C", originalLabel: "C" },
];

export const triangularPrismFaces: Face[] = [
  { indices: [0, 1, 2], name: "Mặt đáy dưới (A'B'C')", color: "rgba(16, 185, 129, 0.12)", hoverColor: "rgba(16, 185, 129, 0.4)", type: 'base' },
  { indices: [3, 4, 5], name: "Mặt đáy trên (ABC)", color: "rgba(16, 185, 129, 0.12)", hoverColor: "rgba(16, 185, 129, 0.4)", type: 'base' },
  { indices: [3, 0, 1, 4], name: "Mặt bên trái (AA'B'B)", color: "rgba(99, 102, 241, 0.08)", hoverColor: "rgba(99, 102, 241, 0.35)", type: 'lateral' },
  { indices: [4, 1, 2, 5], name: "Mặt bên phải (BB'C'C)", color: "rgba(99, 102, 241, 0.08)", hoverColor: "rgba(99, 102, 241, 0.35)", type: 'lateral' },
  { indices: [5, 2, 0, 3], name: "Mặt bên sau (CC'A'A)", color: "rgba(99, 102, 241, 0.08)", hoverColor: "rgba(99, 102, 241, 0.35)", type: 'lateral' },
];

// ==========================================
// STATIC QUADRANGULAR PRISM (For Main Modules)
// ==========================================
export const quadrangularPrismPoints: Point3D[] = [
  // Bottom Base (A', B', C', D') - y = -0.8
  { x: -0.6, y: -0.8, z: 0.4, label: "A'", originalLabel: "A'" },
  { x: 0.6, y: -0.8, z: 0.4, label: "B'", originalLabel: "B'" },
  { x: 0.4, y: -0.8, z: -0.5, label: "C'", originalLabel: "C'" },
  { x: -0.4, y: -0.8, z: -0.5, label: "D'", originalLabel: "D'" },
  // Top Base (A, B, C, D) - y = 0.8
  { x: -0.6, y: 0.8, z: 0.4, label: "A", originalLabel: "A" },
  { x: 0.6, y: 0.8, z: 0.4, label: "B", originalLabel: "B" },
  { x: 0.4, y: 0.8, z: -0.5, label: "C", originalLabel: "C" },
  { x: -0.4, y: 0.8, z: -0.5, label: "D", originalLabel: "D" },
];

export const quadrangularPrismFaces: Face[] = [
  { indices: [0, 1, 2, 3], name: "Mặt đáy dưới (A'B'C'D')", color: "rgba(16, 185, 129, 0.12)", hoverColor: "rgba(16, 185, 129, 0.4)", type: 'base' },
  { indices: [4, 5, 6, 7], name: "Mặt đáy trên (ABCD)", color: "rgba(16, 185, 129, 0.12)", hoverColor: "rgba(16, 185, 129, 0.4)", type: 'base' },
  { indices: [4, 5, 1, 0], name: "Mặt bên trước (ABB'A')", color: "rgba(99, 102, 241, 0.08)", hoverColor: "rgba(99, 102, 241, 0.35)", type: 'lateral' },
  { indices: [5, 6, 2, 1], name: "Mặt bên phải (BCC'B')", color: "rgba(99, 102, 241, 0.08)", hoverColor: "rgba(99, 102, 241, 0.35)", type: 'lateral' },
  { indices: [6, 7, 3, 2], name: "Mặt bên sau (CDD'C')", color: "rgba(99, 102, 241, 0.08)", hoverColor: "rgba(99, 102, 241, 0.35)", type: 'lateral' },
  { indices: [7, 4, 0, 3], name: "Mặt bên trái (DAA'D')", color: "rgba(99, 102, 241, 0.08)", hoverColor: "rgba(99, 102, 241, 0.35)", type: 'lateral' },
];

// ==========================================
// PARAMETRIC NET FOLDING GEOMETRY GENERATORS
// ==========================================

export interface FoldedFace {
  id: string;
  name: string;
  points: Point3D[];
  type: 'base' | 'lateral';
  color: string;
  isMoving: boolean;
}

/**
 * Computes parametric 3D vertices/faces of the folding net based on a current progress t (0 -> 1)
 */
export function getFoldNetGeometry(type: 'triangular' | 'quadrangular', t: number): FoldedFace[] {
  const H = 1.4; // Prism Height in folding net
  
  // Phase 1: Lateral faces fold (t from 0 to 0.5)
  const tLateral = Math.max(0, Math.min(1, t * 2));
  // Phase 2: Bases fold (t from 0.5 to 1.0)
  const tBase = Math.max(0, Math.min(1, (t - 0.5) * 2));

  if (type === 'triangular') {
    // Triangular Base specifications: Sides L1 = 0.54, L2 = 0.9 (Anchor), L3 = 0.72
    // A perfect 3-4-5 right triangle: 0.54^2 + 0.72^2 = 0.2916 + 0.5184 = 0.81 = 0.9^2
    const L2 = 0.9;
    const L1 = 0.54;
    const L3 = 0.72;
    
    // Angles opposite to L1 and L3
    const beta = Math.acos(L3 / L2); // angle near Left end of base (approx 53.13 deg)
    const alpha = Math.acos(L1 / L2); // angle near Right end of base (approx 36.87 deg)
    
    // Hinges and folded angles
    const thetaLeft = tLateral * (Math.PI - alpha);
    const thetaRight = tLateral * (Math.PI - beta);
    const thetaBase = tBase * (Math.PI / 2);

    const faces: FoldedFace[] = [];

    // 1. ANCHOR FACE (Middle / Face 2) - Never moves
    faces.push({
      id: 'lat-anchor',
      name: 'Mặt bên nằm yên làm trụ',
      type: 'lateral',
      color: 'rgba(99, 102, 241, 0.1)',
      isMoving: false,
      points: [
        { x: -L2/2, y: H/2, z: 0 },
        { x: L2/2, y: H/2, z: 0 },
        { x: L2/2, y: -H/2, z: 0 },
        { x: -L2/2, y: -H/2, z: 0 },
      ]
    });

    // 2. LEFT LATERAL FACE (Face 1) - Attached at x = -L2/2, swings forward
    const xOuterLeft = -L2/2 - L1 * Math.cos(thetaLeft);
    const zOuterLeft = L1 * Math.sin(thetaLeft);
    faces.push({
      id: 'lat-left',
      name: 'Mặt bên trái (đang gấp)',
      type: 'lateral',
      color: 'rgba(99, 102, 241, 0.2)',
      isMoving: tLateral > 0 && tLateral < 1,
      points: [
        { x: -L2/2, y: H/2, z: 0 },
        { x: xOuterLeft, y: H/2, z: zOuterLeft },
        { x: xOuterLeft, y: -H/2, z: zOuterLeft },
        { x: -L2/2, y: -H/2, z: 0 },
      ]
    });

    // 3. RIGHT LATERAL FACE (Face 3) - Attached at x = L2/2, swings forward
    const xOuterRight = L2/2 + L3 * Math.cos(thetaRight);
    const zOuterRight = L3 * Math.sin(thetaRight);
    faces.push({
      id: 'lat-right',
      name: 'Mặt bên phải (đang gấp)',
      type: 'lateral',
      color: 'rgba(99, 102, 241, 0.2)',
      isMoving: tLateral > 0 && tLateral < 1,
      points: [
        { x: L2/2, y: H/2, z: 0 },
        { x: xOuterRight, y: H/2, z: zOuterRight },
        { x: xOuterRight, y: -H/2, z: zOuterRight },
        { x: L2/2, y: -H/2, z: 0 },
      ]
    });

    // 4. BOTTOM BASE (Triangle) - Hinged around y = -H/2, folds up
    // In flat net (tBase = 0), apex sits at x = -L2/2 + 0.324 (projection), y = -H/2 - 0.432, z = 0
    const xApex = -L2/2 + (L1 * L1) / L2; // projection point along base
    const apexHeight = (L1 * L3) / L2; // height of base triangle: 0.54 * 0.72 / 0.9 = 0.432
    
    const yApexBottom = -H/2 - apexHeight * Math.cos(thetaBase);
    const zApexBottom = apexHeight * Math.sin(thetaBase);

    faces.push({
      id: 'base-bottom',
      name: 'Mặt đáy dưới (đang xoay)',
      type: 'base',
      color: 'rgba(16, 185, 129, 0.2)',
      isMoving: tBase > 0 && tBase < 1,
      points: [
        { x: -L2/2, y: -H/2, z: 0 },
        { x: L2/2, y: -H/2, z: 0 },
        { x: xApex, y: yApexBottom, z: zApexBottom }
      ]
    });

    // 5. TOP BASE (Triangle) - Hinged around y = H/2, folds down
    const yApexTop = H/2 + apexHeight * Math.cos(thetaBase);
    const zApexTop = apexHeight * Math.sin(thetaBase);

    faces.push({
      id: 'base-top',
      name: 'Mặt đáy trên (đang xoay)',
      type: 'base',
      color: 'rgba(16, 185, 129, 0.2)',
      isMoving: tBase > 0 && tBase < 1,
      points: [
        { x: -L2/2, y: H/2, z: 0 },
        { x: L2/2, y: H/2, z: 0 },
        { x: xApex, y: yApexTop, z: zApexTop }
      ]
    });

    return faces;
  } else {
    // Quadrangular / Trapezoidal Prism specifications:
    // Back Base L2 = 0.9 (Anchor)
    // Lateral sides L1 = L3 = 0.72. Left and Right faces swing inward.
    // Front Base width L4 = 0.45.
    // Base is symmetric trapezoid: Projection is (0.9 - 0.45)/2 = 0.225.
    // Height of trapezoid = sqrt(0.72^2 - 0.225^2) = sqrt(0.5184 - 0.0506) = sqrt(0.4678) approx 0.684.
    const L2 = 0.9;
    const L1 = 0.72;
    const L3 = 0.72;
    const L4 = 0.45;
    
    // Base angle alpha
    const alpha = Math.acos(0.225 / 0.72); // approx 71.8 deg
    
    const thetaLeft = tLateral * (Math.PI - alpha);
    const thetaRight = tLateral * (Math.PI - alpha);
    const thetaBase = tBase * (Math.PI / 2);

    const faces: FoldedFace[] = [];

    // 1. ANCHOR FACE (Middle / Face 2) - Never moves
    faces.push({
      id: 'lat-anchor',
      name: 'Mặt bên nằm yên làm trụ',
      type: 'lateral',
      color: 'rgba(99, 102, 241, 0.1)',
      isMoving: false,
      points: [
        { x: -L2/2, y: H/2, z: 0 },
        { x: L2/2, y: H/2, z: 0 },
        { x: L2/2, y: -H/2, z: 0 },
        { x: -L2/2, y: -H/2, z: 0 },
      ]
    });

    // 2. LEFT LATERAL FACE (Face 1) - Attached at x = -L2/2, swings forward
    const xOuterLeft = -L2/2 - L1 * Math.cos(thetaLeft);
    const zOuterLeft = L1 * Math.sin(thetaLeft);
    faces.push({
      id: 'lat-left',
      name: 'Mặt bên trái (đang gấp)',
      type: 'lateral',
      color: 'rgba(99, 102, 241, 0.18)',
      isMoving: tLateral > 0 && tLateral < 1,
      points: [
        { x: -L2/2, y: H/2, z: 0 },
        { x: xOuterLeft, y: H/2, z: zOuterLeft },
        { x: xOuterLeft, y: -H/2, z: zOuterLeft },
        { x: -L2/2, y: -H/2, z: 0 },
      ]
    });

    // 3. RIGHT LATERAL FACE (Face 3) - Attached at x = L2/2, swings forward
    const xOuterRight = L2/2 + L3 * Math.cos(thetaRight);
    const zOuterRight = L3 * Math.sin(thetaRight);
    faces.push({
      id: 'lat-right',
      name: 'Mặt bên phải (đang gấp)',
      type: 'lateral',
      color: 'rgba(99, 102, 241, 0.18)',
      isMoving: tLateral > 0 && tLateral < 1,
      points: [
        { x: L2/2, y: H/2, z: 0 },
        { x: xOuterRight, y: H/2, z: zOuterRight },
        { x: xOuterRight, y: -H/2, z: zOuterRight },
        { x: L2/2, y: -H/2, z: 0 },
      ]
    });

    // 4. FRONT LATERAL FACE (Face 4) - Attached to outer edge of Face 3!
    // Absolute angle starts flat (facing right) and rotates smoothly to parallel the anchor face (facing left)
    const phi4 = thetaRight + tLateral * alpha;
    const xFrontOuter = xOuterRight + L4 * Math.cos(phi4);
    const zFrontOuter = zOuterRight + L4 * Math.sin(phi4);

    faces.push({
      id: 'lat-front',
      name: 'Mặt bên trước (đang gấp kép)',
      type: 'lateral',
      color: 'rgba(99, 102, 241, 0.22)',
      isMoving: tLateral > 0 && tLateral < 1,
      points: [
        { x: xOuterRight, y: H/2, z: zOuterRight },
        { x: xFrontOuter, y: H/2, z: zFrontOuter },
        { x: xFrontOuter, y: -H/2, z: zFrontOuter },
        { x: xOuterRight, y: -H/2, z: zOuterRight },
      ]
    });

    // 5. BOTTOM BASE (Symmetric Trapezoid) - Hinged around y = -H/2, folds up
    const trapHeight = 0.684;
    const yTrapOuterBottom = -H/2 - trapHeight * Math.cos(thetaBase);
    const zTrapOuterBottom = trapHeight * Math.sin(thetaBase);

    faces.push({
      id: 'base-bottom',
      name: 'Mặt đáy dưới (đang xoay)',
      type: 'base',
      color: 'rgba(16, 185, 129, 0.2)',
      isMoving: tBase > 0 && tBase < 1,
      points: [
        { x: -L2/2, y: -H/2, z: 0 },
        { x: L2/2, y: -H/2, z: 0 },
        { x: L4/2, y: yTrapOuterBottom, z: zTrapOuterBottom },
        { x: -L4/2, y: yTrapOuterBottom, z: zTrapOuterBottom }
      ]
    });

    // 6. TOP BASE (Symmetric Trapezoid) - Hinged around y = H/2, folds down
    const yTrapOuterTop = H/2 + trapHeight * Math.cos(thetaBase);
    const zTrapOuterTop = trapHeight * Math.sin(thetaBase);

    faces.push({
      id: 'base-top',
      name: 'Mặt đáy trên (đang xoay)',
      type: 'base',
      color: 'rgba(16, 185, 129, 0.2)',
      isMoving: tBase > 0 && tBase < 1,
      points: [
        { x: -L2/2, y: H/2, z: 0 },
        { x: L2/2, y: H/2, z: 0 },
        { x: L4/2, y: yTrapOuterTop, z: zTrapOuterTop },
        { x: -L4/2, y: yTrapOuterTop, z: zTrapOuterTop }
      ]
    });

    return faces;
  }
}
