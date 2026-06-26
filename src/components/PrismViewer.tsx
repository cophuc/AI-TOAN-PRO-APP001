/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';
import { Point3D, Face, HighlightMode } from '../types';
import { RotateCw, ZoomIn, ZoomOut, Info, Maximize2, X } from 'lucide-react';

interface PrismViewerProps {
  type: 'triangular' | 'quadrangular';
  points: Point3D[];
  faces: Face[];
  highlightMode: HighlightMode;
  onHighlightChange: (mode: HighlightMode) => void;
}

// Detailed educational manual of all vertices and edges for grade 8 students
const PRISM_DETAILS = {
  triangular: {
    vertices: [
      { id: 'A', name: 'Đỉnh A', desc: 'Đỉnh ở mặt đáy trên (ABC). Điểm xuất phát của 3 cạnh giao nhau: cạnh bên AA\', hai cạnh đáy AB và AC.' },
      { id: 'B', name: 'Đỉnh B', desc: 'Đỉnh ở mặt đáy trên (ABC). Điểm xuất phát của 3 cạnh giao nhau: cạnh bên BB\', hai cạnh đáy BA và BC.' },
      { id: 'C', name: 'Đỉnh C', desc: 'Đỉnh ở mặt đáy trên (ABC). Điểm xuất phát của 3 cạnh giao nhau: cạnh bên CC\', hai cạnh đáy CA và CB.' },
      { id: "A'", name: "Đỉnh A'", desc: "Đỉnh ở mặt đáy dưới (A'B'C'). Điểm xuất phát của 3 cạnh: cạnh bên AA', hai cạnh đáy A'B' và A'C'." },
      { id: "B'", name: "Đỉnh B'", desc: "Đỉnh ở mặt đáy dưới (A'B'C'). Điểm xuất phát của 3 cạnh: cạnh bên BB', hai cạnh đáy B'A' và B'C'." },
      { id: "C'", name: "Đỉnh C'", desc: "Đỉnh ở mặt đáy dưới (A'B'C'). Điểm xuất phát của 3 cạnh: cạnh bên CC', hai cạnh đáy C'A' và C'B'." },
    ],
    edges: [
      { id: 'A-B', name: 'Cạnh đáy AB', desc: 'Thuộc mặt đáy trên (ABC). Song song, độ dài bằng đúng cạnh đáy tương ứng ở đáy dưới A\'B\'.' },
      { id: 'B-C', name: 'Cạnh đáy BC', desc: 'Thuộc mặt đáy trên (ABC). Song song, độ dài bằng đúng cạnh đáy tương ứng ở đáy dưới B\'C\'.' },
      { id: 'C-A', name: 'Cạnh đáy CA', desc: 'Thuộc mặt đáy trên (ABC). Song song, độ dài bằng đúng cạnh đáy tương ứng ở đáy dưới C\'A\'.' },
      { id: "A'-B'", name: "Cạnh đáy A'B'", desc: "Thuộc mặt đáy dưới (A'B'C'). Song song, độ dài bằng đúng cạnh đáy tương ứng ở đáy trên AB." },
      { id: "B'-C'", name: "Cạnh đáy B'C'", desc: "Thuộc mặt đáy dưới (A'B'C'). Song song, độ dài bằng đúng cạnh đáy tương ứng ở đáy trên BC." },
      { id: "C'-A'", name: "Cạnh đáy C'A'", desc: "Thuộc mặt đáy dưới (A'B'C'). Song song, độ dài bằng đúng cạnh đáy tương ứng ở đáy trên CA." },
      { id: "A-A'", name: "Cạnh bên AA'", desc: "Cạnh bên nối đỉnh A đáy trên với đỉnh A' đáy dưới. Vuông góc hoàn toàn với 2 mặt đáy. Chiều dài bằng chiều cao h." },
      { id: "B-B'", name: "Cạnh bên BB'", desc: "Cạnh bên nối đỉnh B đáy trên với đỉnh B' đáy dưới. Vuông góc hoàn toàn với 2 mặt đáy. Chiều dài bằng chiều cao h." },
      { id: "C-C'", name: "Cạnh bên CC'", desc: "Cạnh bên nối đỉnh C đáy trên với đỉnh C' đáy dưới. Vuông góc hoàn toàn với 2 mặt đáy. Chiều dài bằng chiều cao h." },
    ]
  },
  quadrangular: {
    vertices: [
      { id: 'A', name: 'Đỉnh A', desc: 'Đỉnh ở mặt đáy trên (ABCD). Điểm xuất phát của 3 cạnh giao nhau: cạnh bên AA\', hai cạnh đáy AB và AD.' },
      { id: 'B', name: 'Đỉnh B', desc: 'Đỉnh ở mặt đáy trên (ABCD). Điểm xuất phát của 3 cạnh giao nhau: cạnh bên BB\', hai cạnh đáy BA và BC.' },
      { id: 'C', name: 'Đỉnh C', desc: 'Đỉnh ở mặt đáy trên (ABCD). Điểm xuất phát của 3 cạnh giao nhau: cạnh bên CC\', hai cạnh đáy CB và CD.' },
      { id: 'D', name: 'Đỉnh D', desc: 'Đỉnh ở mặt đáy trên (ABCD). Điểm xuất phát của 3 cạnh giao nhau: cạnh bên DD\', hai cạnh đáy DC và DA.' },
      { id: "A'", name: "Đỉnh A'", desc: "Đỉnh ở mặt đáy dưới (A'B'C'D'). Điểm xuất phát của 2 cạnh đáy A'B', A'D' và cạnh bên đứng AA'." },
      { id: "B'", name: "Đỉnh B'", desc: "Đỉnh ở mặt đáy dưới (A'B'C'D'). Điểm xuất phát của 2 cạnh đáy B'A', B'C' và cạnh bên đứng BB'." },
      { id: "C'", name: "Đỉnh C'", desc: "Đỉnh ở mặt đáy dưới (A'B'C'D'). Điểm xuất phát của 2 cạnh đáy C'B', C'D' và cạnh bên đứng CC'." },
      { id: "D'", name: "Đỉnh D'", desc: "Đỉnh ở mặt đáy dưới (A'B'C'D'). Điểm xuất phát của 2 cạnh đáy D'A', D'C' và cạnh bên đứng DD'." },
    ],
    edges: [
      { id: 'A-B', name: 'Cạnh đáy AB', desc: 'Cạnh đáy thuộc đáy phẳng trên (ABCD). Có chiều dài bằng đúng cạnh đáy tương ứng ở đáy dưới A\'B\'.' },
      { id: 'B-C', name: 'Cạnh đáy BC', desc: 'Cạnh đáy thuộc đáy phẳng trên (ABCD). Có chiều dài bằng đúng cạnh đáy tương ứng ở đáy dưới B\'C\'.' },
      { id: 'C-D', name: 'Cạnh đáy CD', desc: 'Cạnh đáy thuộc đáy phẳng trên (ABCD). Có chiều dài bằng đúng cạnh đáy tương ứng ở đáy dưới C\'D\'.' },
      { id: 'D-A', name: 'Cạnh đáy DA', desc: 'Cạnh đáy thuộc đáy phẳng trên (ABCD). Có chiều dài bằng đúng cạnh đáy tương ứng ở đáy dưới D\'A\'.' },
      { id: "A'-B'", name: "Cạnh đáy A'B'", desc: "Cạnh đáy thuộc đáy phẳng dưới (A'B'C'D'). Có chiều dài bằng đúng cạnh đáy tương ứng phía trên AB." },
      { id: "B'-C'", name: "Cạnh đáy B'C'", desc: "Cạnh đáy thuộc đáy phẳng dưới (A'B'C'D'). Có chiều dài bằng đúng cạnh đáy tương ứng phía trên BC." },
      { id: "C'-D'", name: "Cạnh đáy C'D'", desc: "Cạnh đáy thuộc đáy phẳng dưới (A'B'C'D'). Có chiều dài bằng đúng cạnh đáy tương ứng phía trên CD." },
      { id: "D'-A'", name: "Cạnh đáy D'A'", desc: "Cạnh đáy thuộc đáy phẳng dưới (A'B'C'D'). Có chiều dài bằng đúng cạnh đáy tương ứng phía trên DA." },
      { id: "A-A'", name: "Cạnh bên AA'", desc: "Cạnh bên vuông góc nối đáy trên (A) và đáy dưới (A'). Độ dốc 90 độ, biểu trưng trực tiếp cho chiều cao h." },
      { id: "B-B'", name: "Cạnh bên BB'", desc: "Cạnh bên vuông góc nối đáy trên (B) và đáy dưới (B'). Độ dốc 90 độ, biểu trưng trực tiếp cho chiều cao h." },
      { id: "C-C'", name: "Cạnh bên CC'", desc: "Cạnh bên vuông góc nối đáy trên (C) và đáy dưới (C'). Độ dốc 90 độ, biểu trưng trực tiếp cho chiều cao h." },
      { id: "D-D'", name: "Cạnh bên DD'", desc: "Cạnh bên vuông góc nối đáy trên (D) và đáy dưới (D'). Độ dốc 90 độ, biểu trưng trực tiếp cho chiều cao h." },
    ]
  }
};

export default function PrismViewer({
  type,
  points,
  faces,
  highlightMode,
  onHighlightChange,
}: PrismViewerProps) {
  // Angle states for Y-axis (yaw) and X-axis (pitch) on Main Stage
  const [angleX, setAngleX] = useState<number>(-22);
  const [angleY, setAngleY] = useState<number>(35);
  const [scale, setScale] = useState<number>(200);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const hoverFaceIndexRef = useRef<number | null>(null);
  const [hoverFaceIndex, setHoverFaceIndex] = useState<number | null>(null);

  const prevMouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const containerRef = useRef<SVGSVGElement | null>(null);

  // Click vs Drag Detection states for opening Fullscreen Modal
  const dragStartPos = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const dragStartTime = useRef<number>(0);

  // Fullscreen Modal States
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [modalAngleX, setModalAngleX] = useState<number>(-22);
  const [modalAngleY, setModalAngleY] = useState<number>(35);
  const [modalScale, setModalScale] = useState<number>(260);
  const [isModalDragging, setIsModalDragging] = useState<boolean>(false);
  const [modalTab, setModalTab] = useState<'vertices' | 'edges'>('vertices');
  const [selectedDetail, setSelectedDetail] = useState<{ type: 'vertex' | 'edge'; id: string } | null>(null);

  const prevModalMouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });

  // Open Fullscreen Modal and copy the current active rotation angles
  const openModal = () => {
    setModalAngleX(angleX);
    setModalAngleY(angleY);
    setModalScale(260);
    setSelectedDetail(null);
    setIsModalOpen(true);
  };

  // Reset angles to standard perspective
  const handleReset = () => {
    setAngleX(-22);
    setAngleY(35);
    setScale(200);
  };

  const handleModalReset = () => {
    setModalAngleX(-22);
    setModalAngleY(35);
    setModalScale(260);
  };

  // Dragging event handlers for the main view
  const handleMouseDown = (e: React.MouseEvent<SVGSVGElement>) => {
    setIsDragging(true);
    const pos = { x: e.clientX, y: e.clientY };
    prevMouseRef.current = pos;
    dragStartPos.current = pos;
    dragStartTime.current = Date.now();
  };

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!isDragging) return;
    const dx = e.clientX - prevMouseRef.current.x;
    const dy = e.clientY - prevMouseRef.current.y;

    setAngleY((prev) => (prev + dx * 0.6) % 360);
    setAngleX((prev) => Math.max(-85, Math.min(85, prev - dy * 0.6)));

    prevMouseRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUp = (e: React.MouseEvent<SVGSVGElement>) => {
    setIsDragging(false);

    // Detect if this was a quick click instead of a dragging movement
    const dx = e.clientX - dragStartPos.current.x;
    const dy = e.clientY - dragStartPos.current.y;
    const dist = Math.sqrt(dx * dx + dy * dy);
    const duration = Date.now() - dragStartTime.current;

    if (dist < 6 && duration < 250) {
      openModal();
    }
  };

  const handleMouseLeave = () => {
    setIsDragging(false);
  };

  // Touch event handlers for mobile devices on main view
  const handleTouchStart = (e: React.TouchEvent<SVGSVGElement>) => {
    if (e.touches.length === 1) {
      setIsDragging(true);
      const pos = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      prevMouseRef.current = pos;
      dragStartPos.current = pos;
      dragStartTime.current = Date.now();
    }
  };

  const handleTouchMove = (e: React.TouchEvent<SVGSVGElement>) => {
    if (!isDragging || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - prevMouseRef.current.x;
    const dy = e.touches[0].clientY - prevMouseRef.current.y;

    setAngleY((prev) => (prev + dx * 0.6) % 360);
    setAngleX((prev) => Math.max(-85, Math.min(85, prev - dy * 0.6)));

    prevMouseRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent<SVGSVGElement>) => {
    setIsDragging(false);
    if (e.changedTouches.length === 1) {
      const touch = e.changedTouches[0];
      const dx = touch.clientX - dragStartPos.current.x;
      const dy = touch.clientY - dragStartPos.current.y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const duration = Date.now() - dragStartTime.current;

      if (dist < 8 && duration < 250) {
        openModal();
      }
    }
  };

  // Dragging event handlers for the Modal view
  const handleModalMouseDown = (e: React.MouseEvent<SVGSVGElement>) => {
    setIsModalDragging(true);
    prevModalMouseRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleModalMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!isModalDragging) return;
    const dx = e.clientX - prevModalMouseRef.current.x;
    const dy = e.clientY - prevModalMouseRef.current.y;

    setModalAngleY((prev) => (prev + dx * 0.6) % 360);
    setModalAngleX((prev) => Math.max(-85, Math.min(85, prev - dy * 0.6)));

    prevModalMouseRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleModalMouseUp = () => {
    setIsModalDragging(false);
  };

  const handleModalTouchStart = (e: React.TouchEvent<SVGSVGElement>) => {
    if (e.touches.length === 1) {
      setIsModalDragging(true);
      prevModalMouseRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    }
  };

  const handleModalTouchMove = (e: React.TouchEvent<SVGSVGElement>) => {
    if (!isModalDragging || e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - prevModalMouseRef.current.x;
    const dy = e.touches[0].clientY - prevModalMouseRef.current.y;

    setModalAngleY((prev) => (prev + dx * 0.6) % 360);
    setModalAngleX((prev) => Math.max(-85, Math.min(85, prev - dy * 0.6)));

    prevModalMouseRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  // Math projection details
  const centerX = 220;
  const centerY = 200;

  // Main interactive render project
  const rotatedAndProjected = points.map((p) => {
    // 1. Rotation along Y-axis (yaw)
    const radY = (angleY * Math.PI) / 180;
    const cosY = Math.cos(radY);
    const sinY = Math.sin(radY);
    const x1 = p.x * cosY - p.z * sinY;
    const z1 = p.x * sinY + p.z * cosY;

    // 2. Rotation along X-axis (pitch)
    const radX = (angleX * Math.PI) / 180;
    const cosX = Math.cos(radX);
    const sinX = Math.sin(radX);
    const y2 = p.y * cosX - z1 * sinX;
    const z2 = p.y * sinX + z1 * cosX;

    // 3. Orthographic projection to 2D
    const u = centerX + x1 * scale;
    const v = centerY - y2 * scale;

    return { u, v, z: z2, originalLabel: p.originalLabel };
  });

  const sumU = rotatedAndProjected.reduce((acc, p) => acc + p.u, 0);
  const sumV = rotatedAndProjected.reduce((acc, p) => acc + p.v, 0);
  const centroid = { u: sumU / points.length, v: sumV / points.length };

  const labels = rotatedAndProjected.map((p) => {
    const du = p.u - centroid.u;
    const dv = p.v - centroid.v;
    const dist = Math.sqrt(du * du + dv * dv) || 1;
    return {
      u: p.u + (du / dist) * 18,
      v: p.v + (du / dist) * 0 + (dv / dist) * 18 + 4,
      text: p.originalLabel,
    };
  });

  const faceZDepth = faces.map((face, index) => {
    const avgZ = face.indices.reduce((sum, idx) => sum + rotatedAndProjected[idx].z, 0) / face.indices.length;
    return { face, index, avgZ };
  });

  const sortedFaces = [...faceZDepth].sort((a, b) => a.avgZ - b.avgZ);

  // Check highlights
  const isFaceHighlighted = (face: Face) => {
    if (highlightMode === 'all') return true;
    if (highlightMode === 'bases' && face.type === 'base') return true;
    if (highlightMode === 'lateral_faces' && face.type === 'lateral') return true;
    return false;
  };

  const edgesMap: { [key: string]: { from: number; to: number; isBaseEdge: boolean } } = {};
  faces.forEach((face) => {
    const indices = face.indices;
    const len = indices.length;
    const isBase = face.type === 'base';
    for (let i = 0; i < len; i++) {
      const from = indices[i];
      const to = indices[(i + 1) % len];
      const key = Math.min(from, to) + '-' + Math.max(from, to);
      const existing = edgesMap[key];
      edgesMap[key] = {
        from,
        to,
        isBaseEdge: existing ? (existing.isBaseEdge || isBase) : isBase,
      };
    }
  });

  const isEdgeHighlighted = (from: number, to: number, isBaseEdge: boolean) => {
    if (highlightMode === 'all') return true;
    if (highlightMode === 'base_edges' && isBaseEdge) return true;
    if (highlightMode === 'lateral_edges' && !isBaseEdge) return true;
    if (highlightMode === 'height' && !isBaseEdge) return true;
    return false;
  };

  const isVertexHighlighted = () => {
    return highlightMode === 'vertices' || highlightMode === 'all';
  };

  const getExplanation = () => {
    switch (highlightMode) {
      case 'vertices':
        return {
          title: `Đỉnh (Các đỉnh của lăng trụ đứng)`,
          desc: `Lăng trụ đứng ${
            type === 'triangular' ? 'tam giác có 6 đỉnh (A, B, C, A\', B\', C\')' : 'tứ giác có 8 đỉnh (A, B, C, D, A\', B\', C\', D\')'
          }. Đỉnh là giao điểm của các cạnh phẳng tương ứng.`,
          badge: 'Đỉnh Toán 8'
        };
      case 'base_edges':
        return {
          title: 'Cạnh đáy (Các cạnh thuộc hai mặt đáy)',
          desc: `Lăng trụ đứng ${
            type === 'triangular' ? 'tam giác có 6 cạnh đáy' : 'tứ giác có 8 cạnh đáy'
          }, phân bố ở đáy trên và đáy dưới. Các cạnh đáy tương ứng của 2 đáy song song luôn bằng nhau.`,
          badge: 'Cạnh đáy'
        };
      case 'lateral_edges':
        return {
          title: 'Cạnh bên (Các cạnh thẳng đứng nối hai đáy)',
          desc: `Gồm ${
            type === 'triangular' ? '3 cạnh bên: AA\', BB\', CC\'' : '4 cạnh bên: AA\', BB\', CC\', DD\''
          }. Chúng song song, bằng nhau và hoàn toàn vuông góc với hai đáy phẳng.`,
          badge: 'Cạnh bên'
        };
      case 'bases':
        return {
          title: 'Mặt đáy (2 đáy song song)',
          desc: `Có hai mặt đáy (trên và dưới) song song và bằng nhau hoàn toàn. Mặt đáy là ${
            type === 'triangular' ? 'hình tam giác' : 'hình tứ giác'
          }.`,
          badge: 'Đáy song song'
        };
      case 'lateral_faces':
        return {
          title: 'Mặt bên (Diện tích xung quanh)',
          desc: `Có ${
            type === 'triangular' ? '3 mặt bên xung quanh' : '4 mặt bên xung quanh'
          }. Toàn bộ mặt bên đều là các HÌNH CHỮ NHẬT vuông góc đứng thẳng từ đáy.`,
          badge: 'Mặt bên hình chữ nhật'
        };
      case 'height':
        return {
          title: 'Chiều cao (Đột cao vuông góc h)',
          desc: 'Khoảng cách thẳng đứng tuyệt đối nối giữa 2 mặt đáy phẳng. Ở lăng trụ đứng, chiều cao trùng khít với chiều dài các cạnh bên (AA\', BB\', CC\').',
          badge: 'Chiều cao h'
        };
      case 'all':
        return {
          title: 'Cấu tạo toàn phần lăng trụ',
          desc: `Mô tả đầy đủ tất cả Đỉnh, Cạnh, Mặt đáy và Mặt bên hình học của lăng trụ đứng ${
            type === 'triangular' ? 'tam giác' : 'tứ giác'
          }.`,
          badge: 'Toàn vẹn visual'
        };
      default:
        return {
          title: 'Khám phá mô hình 3D tương tác',
          desc: 'Nhấp giữ chuột (hoặc chạm cảm ứng) và DI CHUYỂN để xoay khối nhiều góc độ khác nhau. Nhấp một lần vào bất kỳ nơi nào trên mô hình để phóng to Fullscreen chuyên sâu!',
          badge: 'Chế độ xem 3D'
        };
    }
  };

  const activeExplanation = getExplanation();

  // ----------------------------------------------------
  // PROJECTION CALCULATIONS FOR FULLSCREEN MODAL
  // Realized on another rotation frame (to support dedicated exploration)
  // ----------------------------------------------------
  const modalRotated = points.map((p) => {
    const radY = (modalAngleY * Math.PI) / 180;
    const cosY = Math.cos(radY);
    const sinY = Math.sin(radY);
    const x1 = p.x * cosY - p.z * sinY;
    const z1 = p.x * sinY + p.z * cosY;

    const radX = (modalAngleX * Math.PI) / 180;
    const cosX = Math.cos(radX);
    const sinX = Math.sin(radX);
    const y2 = p.y * cosX - z1 * sinX;
    const z2 = p.y * sinX + z1 * cosX;

    const u = centerX + x1 * modalScale;
    const v = centerY - y2 * modalScale;

    return { u, v, z: z2, originalLabel: p.originalLabel };
  });

  const modalSumU = modalRotated.reduce((acc, p) => acc + p.u, 0);
  const modalSumV = modalRotated.reduce((acc, p) => acc + p.v, 0);
  const modalCentroid = { u: modalSumU / points.length, v: modalSumV / points.length };

  const modalLabels = modalRotated.map((p) => {
    const du = p.u - modalCentroid.u;
    const dv = p.v - modalCentroid.v;
    const dist = Math.sqrt(du * du + dv * dv) || 1;
    return {
      u: p.u + (du / dist) * 22,
      v: p.v + (dv / dist) * 22 + 4,
      text: p.originalLabel,
    };
  });

  const modalFaceZDepth = faces.map((face, index) => {
    const avgZ = face.indices.reduce((sum, idx) => sum + modalRotated[idx].z, 0) / face.indices.length;
    return { face, index, avgZ };
  });

  const modalSortedFaces = [...modalFaceZDepth].sort((a, b) => a.avgZ - b.avgZ);

  // Detail panel highlight matches
  const isDetailVertexSelected = (lbl?: string) => {
    return selectedDetail?.type === 'vertex' && selectedDetail.id === lbl;
  };

  const isDetailEdgeSelected = (fromLbl?: string, toLbl?: string) => {
    if (!selectedDetail || selectedDetail.type !== 'edge') return false;
    const id = selectedDetail.id;
    return id === `${fromLbl}-${toLbl}` || id === `${toLbl}-${fromLbl}`;
  };

  const modalPrismDetails = PRISM_DETAILS[type];
  const activeDetailObject = selectedDetail
    ? (selectedDetail.type === 'vertex'
        ? modalPrismDetails.vertices.find((v) => v.id === selectedDetail.id)
        : modalPrismDetails.edges.find((e) => e.id === selectedDetail.id))
    : null;

  return (
    <div className="flex flex-col h-full bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm" id="prism-3d-visualizer">
      {/* 3D Canvas stage */}
      <div className="relative flex-1 min-h-[300px] bg-slate-900 flex items-center justify-center p-2 select-none overflow-hidden touch-none" id="prism-stage">
        <svg
          ref={containerRef}
          width="100%"
          height="100%"
          viewBox="0 0 440 400"
          className="cursor-pointer active:cursor-grabbing w-full h-full max-h-[360px]"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseLeave}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          id="prism-svg-canvas"
        >
          {/* Subtle grid background pattern inside SVG */}
          <defs>
            <radialGradient id="stage-bg" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#0f172a" />
            </radialGradient>
          </defs>

          <rect width="100%" height="100%" fill="url(#stage-bg)" rx="16" />

          {/* 3D Coords Helper Indicator */}
          <g transform="translate(45, 345)" className="opacity-60 text-xs font-mono select-none pointer-events-none">
            <line x1="0" y1="0" x2="30" y2="0" stroke="#f43f5e" strokeWidth="1.5" />
            <text x="34" y="4" fill="#f43f5e">x</text>
            <line x1="0" y1="0" x2="0" y2="-30" stroke="#10b981" strokeWidth="1.5" />
            <text x="-3" y="-34" fill="#10b981">y</text>
            <line x1="0" y1="0" x2="-20" y2="20" stroke="#0ea5e9" strokeWidth="1.5" />
            <text x="-32" y="24" fill="#0ea5e9">z</text>
            <text x="-25" y="-15" fill="#94a3b8" className="text-[10px]">Xoay 3D</text>
          </g>

          {/* Render faces with Painter's depth sorting */}
          {sortedFaces.map(({ face, index }) => {
            const isHighlighted = isFaceHighlighted(face);
            const isHovered = hoverFaceIndex === index;
            
            const pointsString = face.indices
              .map((idx) => `${rotatedAndProjected[idx].u},${rotatedAndProjected[idx].v}`)
              .join(' ');

            let faceFill = face.color;
            let faceStroke = 'rgba(255, 255, 255, 0.25)';
            let faceStrokeWidth = 1.5;

            if (isHighlighted) {
              if (face.type === 'base') {
                faceFill = 'rgba(16, 185, 129, 0.45)';
                faceStroke = '#10b981';
                faceStrokeWidth = 2.5;
              } else {
                faceFill = 'rgba(245, 158, 11, 0.45)';
                faceStroke = '#f59e0b';
                faceStrokeWidth = 2.5;
              }
            } else if (isHovered) {
              faceFill = face.hoverColor;
              faceStroke = '#6366f1';
              faceStrokeWidth = 2;
            }

            return (
              <polygon
                key={'face-' + index}
                points={pointsString}
                fill={faceFill}
                stroke={faceStroke}
                strokeWidth={faceStrokeWidth}
                strokeLinejoin="round"
                className="transition-all duration-250 cursor-pointer"
                onMouseEnter={() => {
                  hoverFaceIndexRef.current = index;
                  setHoverFaceIndex(index);
                }}
                onMouseLeave={() => {
                  if (hoverFaceIndexRef.current === index) {
                    hoverFaceIndexRef.current = null;
                    setHoverFaceIndex(null);
                  }
                }}
              />
            );
          })}

          {/* Render edges */}
          {Object.keys(edgesMap).map((key) => {
            const edge = edgesMap[key];
            const pFrom = rotatedAndProjected[edge.from];
            const pTo = rotatedAndProjected[edge.to];
            const isHighlighted = isEdgeHighlighted(edge.from, edge.to, edge.isBaseEdge);

            let strokeColor = 'rgba(255,255,255,0.4)';
            let strokeWidth = 1.5;
            let strokeDasharray = undefined;

            if (isHighlighted) {
              if (highlightMode === 'base_edges') {
                strokeColor = '#ef4444';
                strokeWidth = 3.5;
              } else if (highlightMode === 'lateral_edges') {
                strokeColor = '#3b82f6';
                strokeWidth = 3.5;
              } else if (highlightMode === 'height') {
                strokeColor = '#0ea5e9';
                strokeWidth = 3.5;
                strokeDasharray = '5,4';
              } else {
                strokeColor = '#3b82f6';
                strokeWidth = 3;
              }
            } else {
              const avgZ = (pFrom.z + pTo.z) / 2;
              if (avgZ < -0.2) {
                strokeColor = 'rgba(255,255,255,0.18)';
                strokeDasharray = '4,4';
              }
            }

            return (
              <line
                key={'edge-' + key}
                x1={pFrom.u}
                y1={pFrom.v}
                x2={pTo.u}
                y2={pTo.v}
                stroke={strokeColor}
                strokeWidth={strokeWidth}
                strokeDasharray={strokeDasharray}
                className="transition-all duration-300 pointer-events-none"
              />
            );
          })}

          {/* Render vertices */}
          {rotatedAndProjected.map((p, idx) => {
            const isHighlighted = isVertexHighlighted();
            return (
              <g key={'vert-' + idx} className="pointer-events-none">
                {isHighlighted && (
                  <circle
                    cx={p.u}
                    cy={p.v}
                    r="8"
                    fill="rgba(239, 68, 68, 0.4)"
                    className="animate-pulse"
                  />
                )}
                <circle
                  cx={p.u}
                  cy={p.v}
                  r={isHighlighted ? '5' : '3.5'}
                  fill={isHighlighted ? '#ef4444' : '#ffffff'}
                  stroke={isHighlighted ? '#ffffff' : '#334155'}
                  strokeWidth="1.5"
                  className="transition-all duration-200"
                />
              </g>
            );
          })}

          {/* Render outer-directed Labels */}
          {labels.map((lbl, idx) => {
            const isHighlighted = isVertexHighlighted();
            return (
              <text
                key={'lbl-' + idx}
                x={lbl.u}
                y={lbl.v}
                fill={isHighlighted ? '#ef4444' : '#e2e8f0'}
                fontSize={isHighlighted ? '14' : '12'}
                fontWeight={isHighlighted ? 'bold' : 'normal'}
                textAnchor="middle"
                className="font-display font-semibold transition-all duration-200 pointer-events-none"
              >
                {lbl.text}
              </text>
            );
          })}
        </svg>

        {/* Float Controls Overlay */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 bg-slate-950/70 p-1.5 rounded-2xl border border-slate-800 backdrop-blur-md z-10">
          <button
            onClick={() => setScale((s) => Math.min(300, s + 20))}
            className="p-1.5 my-0.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            title="Phóng to"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={() => setScale((s) => Math.max(120, s - 20))}
            className="p-1.5 my-0.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            title="Thu nhỏ"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <button
            onClick={openModal}
            className="p-1.5 my-0.5 rounded-lg text-amber-300 hover:text-amber-100 hover:bg-indigo-950/60 transition-colors cursor-pointer flex items-center justify-center animate-bounce-slow"
            title="Xem toàn màn hình chi tiết"
          >
            <Maximize2 className="w-4 h-4" />
          </button>
          <button
            onClick={handleReset}
            className="p-1.5 my-0.5 rounded-lg text-slate-300 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            title="Đặt lại góc quay"
          >
            <RotateCw className="w-4 h-4" />
          </button>
        </div>

        {/* Dynamic click visual tip */}
        <div className="absolute bottom-3 left-3 bg-indigo-950/70 border border-indigo-500/20 rounded-xl px-2.5 py-1 backdrop-blur-md text-[10px] text-indigo-200 pointer-events-none">
          🔎 Nhấp mô hình để xem Fullscreen chi tiết
        </div>

        {/* Tip Badge */}
        <div className="absolute bottom-3 right-3 bg-slate-950/60 px-2.5 py-1 rounded-full border border-slate-800 backdrop-blur-md text-[10px] text-slate-300 font-sans pointer-events-none">
          👆 Chạm kéo để xoay khối
        </div>

        {/* Live Face Hover tooltip inside canvas */}
        {hoverFaceIndex !== null && (
          <div className="absolute bottom-11 left-3 bg-indigo-950/90 py-1.5 px-3 rounded-xl border border-indigo-500/30 text-xs text-indigo-200 font-sans backdrop-blur-sm shadow-lg pointer-events-none">
            ⭐ {faces[hoverFaceIndex].name}
          </div>
        )}
      </div>

      {/* Control Buttons & Explanations */}
      <div className="p-4 md:p-6 bg-slate-50 border-t border-slate-100 flex flex-col gap-4">
        {/* Highlight triggers Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {[
            { mode: 'vertices', label: 'Xem Đỉnh', color: 'border-red-200 hover:bg-red-50 text-red-700' },
            { mode: 'base_edges', label: 'Cạnh Đáy', color: 'border-rose-200 hover:bg-rose-50 text-rose-700' },
            { mode: 'lateral_edges', label: 'Cạnh Bên', color: 'border-blue-200 hover:bg-blue-50 text-blue-700' },
            { mode: 'bases', label: 'Mặt Đáy', color: 'border-emerald-200 hover:bg-emerald-50 text-emerald-700' },
            { mode: 'lateral_faces', label: 'Mặt Bên', color: 'border-amber-200 hover:bg-amber-50 text-amber-700' },
            { mode: 'height', label: 'Chiều Cao h', color: 'border-sky-200 hover:bg-sky-50 text-sky-700' },
            { mode: 'all', label: 'Tất Cả', color: 'border-slate-300 hover:bg-slate-200 text-slate-800 col-span-2' },
          ].map((btn) => {
            const isActive = highlightMode === btn.mode;
            return (
              <button
                key={btn.mode}
                id={`btn-highlight-${btn.mode}-${type}`}
                onClick={() => onHighlightChange(btn.mode as HighlightMode)}
                className={`py-2 px-3 text-xs md:text-sm font-semibold rounded-xl border text-center transition-all cursor-pointer ${
                  isActive
                    ? 'bg-slate-900 border-slate-900 text-white shadow-sm scale-[1.02]'
                    : `bg-white shadow-xs ${btn.color}`
                }`}
              >
                {btn.label}
              </button>
            );
          })}
        </div>

        {/* Live pedagogical Explanation box */}
        <div id={`explanation-box-${type}`} className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs flex gap-3.5 items-start">
          <div className="p-2.5 rounded-xl bg-slate-900 text-white flex-shrink-0">
            <Info className="w-5 h-5 min-w-[20px]" />
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 flex-wrap mb-1">
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-800 font-display">
                {activeExplanation.badge}
              </span>
              {highlightMode !== 'none' && (
                <button
                  onClick={() => onHighlightChange('none')}
                  className="text-xs text-indigo-600 hover:text-indigo-850 font-semibold transition"
                >
                  (Tắt tiêu điểm)
                </button>
              )}
            </div>
            <h4 className="font-display font-bold text-slate-950 text-sm md:text-base">
              {activeExplanation.title}
            </h4>
            <p className="text-xs md:text-sm text-slate-600 leading-relaxed mt-1">
              {activeExplanation.desc}
            </p>
          </div>
        </div>
      </div>

      {/* ======================================================== */}
      {/* FULLSCREEN STUDY MODAL                                    */}
      {/* ======================================================== */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/98 backdrop-blur-xl flex flex-col md:flex-row transition-all duration-300"
          id="fullscreen-3d-modal"
        >
          {/* Close button in top-right corner of viewport */}
          <button
            onClick={() => setIsModalOpen(false)}
            className="absolute top-4 right-4 z-50 bg-slate-800 hover:bg-slate-700 hover:scale-105 active:scale-95 text-white p-3 rounded-full shadow-2xl transition duration-150 cursor-pointer border border-slate-700/50"
            title="Đóng chế độ toàn màn hình"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left Area (Canvas Container) */}
          <div className="flex-1 flex flex-col relative min-h-[350px] md:min-h-0 border-b md:border-b-0 md:border-r border-slate-800 bg-linear-to-b from-slate-950 via-slate-900 to-slate-950">
            {/* Modal Title Banner */}
            <div className="absolute top-5 left-6 text-white pointer-events-none select-none z-10 max-w-sm">
              <span className="px-2.5 py-1 bg-amber-500/20 text-amber-300 text-[10px] tracking-wider uppercase font-extrabold rounded-md border border-amber-500/20">
                CHUYÊN SÂU 3D
              </span>
              <h3 className="text-lg md:text-xl font-display font-extrabold tracking-tight mt-1 text-white">
                Mô Hình Toàn Cảnh: Lăng Trụ Đứng {type === 'triangular' ? 'Tam Giác' : 'Tứ Giác'}
              </h3>
              <p className="text-slate-400 text-xs mt-1">
                Kéo chuột để xoay đa hướng nhằm soi rõ từng chi tiết đỉnh, cạnh đáy, cạnh bên. 
              </p>
            </div>

            {/* Massive SVG Renderer */}
            <div className="flex-1 w-full h-full flex items-center justify-center p-4">
              <svg
                width="100%"
                height="100%"
                viewBox="0 0 440 400"
                className="w-full max-w-[620px] max-h-[500px] cursor-grab active:cursor-grabbing"
                onMouseDown={handleModalMouseDown}
                onMouseMove={handleModalMouseMove}
                onMouseUp={handleModalMouseUp}
                onMouseLeave={handleModalMouseUp}
                onTouchStart={handleModalTouchStart}
                onTouchMove={handleModalTouchMove}
                onTouchEnd={handleModalMouseUp}
                id="modal-svg-canvas"
              >
                {/* Faces projection details sorting */}
                {modalSortedFaces.map(({ face, index }) => {
                  const pointsString = face.indices
                    .map((idx) => `${modalRotated[idx].u},${modalRotated[idx].v}`)
                    .join(' ');

                  let faceFill = face.color;
                  let faceStroke = 'rgba(255, 255, 255, 0.2)';
                  let faceStrokeWidth = 1.2;

                  // Dim other faces slightly if a specific detail edge or vertex is focused
                  const isAnyFocused = selectedDetail !== null;

                  if (isAnyFocused) {
                    faceFill = face.type === 'base' ? 'rgba(16, 185, 129, 0.03)' : 'rgba(99, 102, 241, 0.02)';
                    faceStroke = 'rgba(255, 255, 255, 0.08)';
                  } else if (face.type === 'base') {
                    faceFill = 'rgba(16, 185, 129, 0.2)';
                    faceStroke = 'rgba(16, 185, 129, 0.6)';
                    faceStrokeWidth = 1.8;
                  } else {
                    faceFill = 'rgba(99, 102, 241, 0.12)';
                    faceStroke = 'rgba(99, 102, 241, 0.4)';
                    faceStrokeWidth = 1.5;
                  }

                  return (
                    <polygon
                      key={'modal-face-' + index}
                      points={pointsString}
                      fill={faceFill}
                      stroke={faceStroke}
                      strokeWidth={faceStrokeWidth}
                      strokeLinejoin="round"
                    />
                  );
                })}

                {/* Edges projection */}
                {Object.keys(edgesMap).map((key) => {
                  const edge = edgesMap[key];
                  const pFrom = modalRotated[edge.from];
                  const pTo = modalRotated[edge.to];
                  const isHighlighted = isDetailEdgeSelected(pFrom.originalLabel, pTo.originalLabel);

                  let strokeColor = edge.isBaseEdge ? 'rgba(16, 185, 129, 0.6)' : 'rgba(99, 102, 241, 0.6)';
                  let strokeWidth = 1.8;
                  let strokeDasharray = undefined;

                  const avgZ = (pFrom.z + pTo.z) / 2;
                  if (avgZ < -0.2 && !isHighlighted) {
                    strokeColor = 'rgba(255, 255, 255, 0.15)';
                    strokeDasharray = '5,5';
                  }

                  if (isHighlighted) {
                    // Massive pink glowing backdrop for selected edge
                    return (
                      <g key={'modal-edge-group-' + key}>
                        <line
                          x1={pFrom.u}
                          y1={pFrom.v}
                          x2={pTo.u}
                          y2={pTo.v}
                          stroke="rgba(236, 72, 153, 0.45)"
                          strokeWidth="10"
                          strokeLinecap="round"
                          className="blur-xs animate-pulse"
                        />
                        <line
                          x1={pFrom.u}
                          y1={pFrom.v}
                          x2={pTo.u}
                          y2={pTo.v}
                          stroke="#f43f5e"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                        />
                      </g>
                    );
                  }

                  return (
                    <line
                      key={'modal-edge-' + key}
                      x1={pFrom.u}
                      y1={pFrom.v}
                      x2={pTo.u}
                      y2={pTo.v}
                      stroke={strokeColor}
                      strokeWidth={strokeWidth}
                      strokeDasharray={strokeDasharray}
                      className="transition-all duration-300"
                    />
                  );
                })}

                {/* Vertices projection */}
                {modalRotated.map((p, idx) => {
                  const isVertexFocused = isDetailVertexSelected(p.originalLabel);

                  if (isVertexFocused) {
                    return (
                      <g key={'modal-vert-focused-' + idx}>
                        <circle
                          cx={p.u}
                          cy={p.v}
                          r="15"
                          fill="rgba(245, 158, 11, 0.4)"
                          className="animate-ping"
                        />
                        <circle
                          cx={p.u}
                          cy={p.v}
                          r="9"
                          fill="#f59e0b"
                          stroke="#ffffff"
                          strokeWidth="2.5"
                        />
                      </g>
                    );
                  }

                  return (
                    <circle
                      key={'modal-vert-' + idx}
                      cx={p.u}
                      cy={p.v}
                      r="4.5"
                      fill="#ffffff"
                      stroke="#1e293b"
                      strokeWidth="2"
                    />
                  );
                })}

                {/* Vertex names mapping with glow when focused */}
                {modalLabels.map((lbl, idx) => {
                  const isVertexFocused = isDetailVertexSelected(lbl.text);
                  return (
                    <text
                      key={'modal-lbl-' + idx}
                      x={lbl.u}
                      y={lbl.v}
                      fill={isVertexFocused ? '#f59e0b' : '#f8fafc'}
                      fontSize={isVertexFocused ? '18' : '14'}
                      fontWeight={isVertexFocused ? 'extrabold' : 'bold'}
                      textAnchor="middle"
                      className="font-display transition-all duration-200 pointer-events-none drop-shadow-[0_1.5px_2px_rgba(0,0,0,0.9)]"
                    >
                      {lbl.text}
                    </text>
                  );
                })}
              </svg>
            </div>

            {/* Float Controls Overlay */}
            <div className="absolute bottom-5 left-6 flex gap-2 z-10">
              <button
                onClick={() => setModalScale((s) => Math.min(400, s + 30))}
                className="px-3.5 py-2 bg-slate-900 border border-slate-850 rounded-xl text-xs text-slate-200 font-semibold hover:bg-slate-800 transition cursor-pointer"
              >
                🔍 Phóng to
              </button>
              <button
                onClick={() => setModalScale((s) => Math.max(140, s - 30))}
                className="px-3.5 py-2 bg-slate-900 border border-slate-850 rounded-xl text-xs text-slate-200 font-semibold hover:bg-slate-800 transition cursor-pointer"
              >
                🔎 Thu nhỏ
              </button>
              <button
                onClick={handleModalReset}
                className="px-3.5 py-2 bg-slate-900 border border-slate-850 rounded-xl text-xs text-slate-200 font-semibold hover:bg-slate-800 transition cursor-pointer flex gap-1.5 items-center"
              >
                <RotateCw className="w-3.5 h-3.5" /> Khôi phục góc xoay
              </button>
            </div>
          </div>

          {/* Right Area (Sidebar details panel for counting and observing) */}
          <div className="w-full md:w-[350px] bg-slate-900 text-slate-100 flex flex-col p-5 md:p-6 select-text overflow-y-auto" id="modal-details-panel">
            <div className="flex items-center gap-2 mb-4">
              <div className="p-2 bg-indigo-600 rounded-xl">
                <Info className="w-5 h-5 text-indigo-100" />
              </div>
              <div>
                <h4 className="font-display font-semibold text-white tracking-tight">Sổ tay Đỉnh &amp; Cạnh</h4>
                <p className="text-[10px] text-indigo-300">Nhấp chọn để soi sáng trên mô hình 3D</p>
              </div>
            </div>

            {/* Tabs selection: Đỉnh vs Cạnh */}
            <div className="grid grid-cols-2 gap-2 bg-slate-950 p-1 rounded-xl mb-4 border border-slate-850">
              <button
                onClick={() => {
                  setModalTab('vertices');
                  setSelectedDetail(null);
                }}
                className={`py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  modalTab === 'vertices'
                    ? 'bg-slate-800 text-white shadow-xs'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                💥 Đỉnh ({modalPrismDetails.vertices.length})
              </button>
              <button
                onClick={() => {
                  setModalTab('edges');
                  setSelectedDetail(null);
                }}
                className={`py-2 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                  modalTab === 'edges'
                    ? 'bg-slate-800 text-white shadow-xs'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                📏 Cạnh ({modalPrismDetails.edges.length})
              </button>
            </div>

            {/* List scroll wrapper */}
            <div className="flex-1 min-h-[160px] max-h-[300px] md:max-h-none overflow-y-auto mb-4 border border-slate-800 bg-slate-950/60 rounded-xl p-3 scrollbar-none flex flex-col gap-1.5">
              {modalTab === 'vertices' ? (
                <div className="grid grid-cols-3 md:grid-cols-2 gap-2">
                  {modalPrismDetails.vertices.map((v) => {
                    const isSelected = isDetailVertexSelected(v.id);
                    return (
                      <button
                        key={'details-v-' + v.id}
                        id={`modal-btn-vert-${v.id}`}
                        onClick={() => setSelectedDetail({ type: 'vertex', id: v.id })}
                        className={`py-2 px-3 rounded-lg border text-xs font-bold transition-all text-center cursor-pointer ${
                          isSelected
                            ? 'bg-amber-500 border-amber-500 text-slate-950 shadow-md transform scale-[1.03]'
                            : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white'
                        }`}
                      >
                        📍 Đỉnh {v.id}
                      </button>
                    );
                  })}
                </div>
              ) : (
                <div className="grid grid-cols-2 md:grid-cols-1 gap-1.5">
                  {modalPrismDetails.edges.map((e) => {
                    const isSelected = isDetailEdgeSelected(e.id.split('-')[0], e.id.split('-')[1]);
                    const isLateral = e.id.includes('-') && !e.id.endsWith("'") && e.id.split('-')[1].endsWith("'");
                    return (
                      <button
                        key={'details-e-' + e.id}
                        id={`modal-btn-edge-${e.id}`}
                        onClick={() => setSelectedDetail({ type: 'edge', id: e.id })}
                        className={`py-1.5 px-2.5 rounded-lg border text-[11px] font-bold transition-all text-left flex justify-between items-center cursor-pointer ${
                          isSelected
                            ? 'bg-rose-500 border-rose-500 text-white shadow-md'
                            : 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800 hover:text-white'
                        }`}
                      >
                        <span>{e.name}</span>
                        <span className="text-[9px] px-1.5 py-0.5 rounded-sm bg-slate-950/40 text-slate-400 font-mono">
                          {isLateral ? 'Cạnh bên' : 'Cạnh đáy'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Dynamic visual pedagogical explanation card in sidebar */}
            <div className="bg-slate-950 p-4 rounded-xl border border-slate-850 flex flex-col justify-between min-h-[140px]">
              {activeDetailObject ? (
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className={`text-[10px] font-extrabold px-2 py-0.5 rounded-sm ${
                      selectedDetail?.type === 'vertex' 
                        ? 'bg-amber-500/20 text-amber-300' 
                        : 'bg-rose-500/20 text-rose-300'
                    }`}>
                      {selectedDetail?.type === 'vertex' ? '📍 Đỉnh lăng trụ' : '📏 Cạnh lăng trụ'}
                    </span>
                    <button 
                      onClick={() => setSelectedDetail(null)}
                      className="text-[10px] text-slate-500 hover:text-slate-300 transition"
                    >
                      Bỏ chọn
                    </button>
                  </div>
                  <h4 className="font-display font-extrabold text-white text-sm mb-1.5 flex items-center gap-1.5">
                    {activeDetailObject.name}
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {activeDetailObject.desc}
                  </p>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center text-center py-6 h-full text-slate-500">
                  <span className="text-2xl mb-1 select-none">💡</span>
                  <p className="text-xs">
                    Hãy nhấp chọn bất kỳ một Đỉnh hoặc Cạnh bên danh sách để xem thuyết minh chi tiết vị trí và các liên kết hình phẳng đặc trưng.
                  </p>
                </div>
              )}
            </div>
            
            <div className="bg-slate-950 px-3 py-2 border-t border-slate-850/60 rounded-xl mt-3 text-center text-[10px] text-slate-500">
              Mô hình STEM tương tác 3D - Bộ môn Toán học không gian lớp 8
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
