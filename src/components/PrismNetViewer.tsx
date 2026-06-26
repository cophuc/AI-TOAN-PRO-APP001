import React, { useState, useRef, useEffect } from 'react';
import { getFoldNetGeometry, FoldedFace } from '../prismGeometry';
import { Play, Pause, RotateCcw, FastForward, Sliders, ChevronRight } from 'lucide-react';

interface PrismNetViewerProps {
  type: 'triangular' | 'quadrangular';
}

export default function PrismNetViewer({ type }: PrismNetViewerProps) {
  const [progress, setProgress] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [speedMultiplier, setSpeedMultiplier] = useState<number>(1);
  
  // Angle states for orthographic rendering of the Net
  const [angleX, setAngleX] = useState<number>(-40);
  const [angleY, setAngleY] = useState<number>(-35);
  const [scale, setScale] = useState<number>(200);
  const [isDragging, setIsDragging] = useState<boolean>(false);

  const prevMouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  
  // Animation request timer references
  useEffect(() => {
    let animId: number;
    let lastTime = performance.now();

    const updateFrame = (now: number) => {
      if (isPlaying) {
        const delta = (now - lastTime) / 1000; // time in sec
        const speed = 0.22 * speedMultiplier; // full cycle takes about 4.5s at x1
        setProgress((prev) => {
          let next = prev + delta * speed;
          if (next >= 1.0) {
            next = 1.0;
            setIsPlaying(false);
          }
          return next;
        });
      }
      lastTime = now;
      animId = requestAnimationFrame(updateFrame);
    };

    animId = requestAnimationFrame(updateFrame);
    return () => cancelAnimationFrame(animId);
  }, [isPlaying, speedMultiplier]);

  // Drag-to-rotate in 3D for the Net
  const handleMouseDown = (e: React.MouseEvent<SVGSVGElement>) => {
    setIsDragging(true);
    prevMouseRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent<SVGSVGElement>) => {
    if (!isDragging) return;
    const dx = e.clientX - prevMouseRef.current.x;
    const dy = e.clientY - prevMouseRef.current.y;

    setAngleY((prev) => (prev + dx * 0.6) % 360);
    setAngleX((prev) => Math.max(-85, Math.min(85, prev - dy * 0.6)));

    prevMouseRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e: React.TouchEvent<SVGSVGElement>) => {
    if (e.touches.length === 1) {
      setIsDragging(true);
      prevMouseRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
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

  // Helper projection projection
  const centerX = 220;
  const centerY = 190;

  // Retrieve faces at current progress level
  const faces: FoldedFace[] = getFoldNetGeometry(type, progress);

  // Map 3d to 2d
  const projectedFaces = faces.map((fFace, fIndex) => {
    const projectedPoints = fFace.points.map((p) => {
      // Rotate along Y-axis (yaw)
      const radY = (angleY * Math.PI) / 180;
      const cosY = Math.cos(radY);
      const sinY = Math.sin(radY);
      const x1 = p.x * cosY - p.z * sinY;
      const z1 = p.x * sinY + p.z * cosY;

      // Rotate along X-axis (pitch)
      const radX = (angleX * Math.PI) / 180;
      const cosX = Math.cos(radX);
      const sinX = Math.sin(radX);
      const y2 = p.y * cosX - z1 * sinX;
      const z2 = p.y * sinX + z1 * cosX;

      const u = centerX + x1 * scale;
      const v = centerY - y2 * scale;

      return { u, v, z: z2 };
    });

    // Average Z depth for depth sorting
    const avgZ = projectedPoints.reduce((sum, p) => sum + p.z, 0) / projectedPoints.length;

    return {
      id: fFace.id,
      name: fFace.name,
      type: fFace.type,
      color: fFace.color,
      isMoving: fFace.isMoving,
      points2D: projectedPoints,
      avgZ,
    };
  });

  // Sort back to front
  const sortedNetFaces = [...projectedFaces].sort((a, b) => a.avgZ - b.avgZ);

  // Stage and comments based on progress Percentage
  const getFadingStepInfo = () => {
    if (progress === 0) {
      return {
        step: 1,
        title: 'Bước 1: Thiết kế hình phẳng khai triển',
        desc: 'Mặt phẳng lưới gỗ/giấy được cắt trải phẳng trên 1 mặt phẳng duy nhất. Các cạnh chung đang mở rộng góc phẳng 180°.',
        caption: 'Mạng phẳng trải rộng (0%)',
        color: 'bg-indigo-50 border-indigo-200 text-indigo-800',
      };
    } else if (progress > 0 && progress <= 0.5) {
      return {
        step: 2,
        title: 'Bước 2: Gấp dần các vách mặt bên',
        desc: 'Các nếp gấp dọc hông bắt đầu bẻ cong theo các góc xoay chuyển động. Mặt bên trái và phải đang gấp khép dần tụ lại làm vách đứng.',
        caption: 'Đang gấp các mặt bên...',
        color: 'bg-amber-50 border-amber-200 text-amber-800',
      };
    } else if (progress > 0.5 && progress < 1) {
      return {
        step: 3,
        title: 'Bước 3: Xoay gắn khép kín hai mặt đáy',
        desc: 'Vách hông đã vững, hai nắp đáy (trên và dưới) bắt đầu quay nếp gấp 90° để đậy nắp khép kín chiều cao lăng trụ đứng.',
        caption: 'Đang ghép mặt đáy...',
        color: 'bg-cyan-50 border-cyan-200 text-cyan-800',
      };
    } else {
      return {
        step: 4,
        title: 'Bước 4: Hoàn thành khối lăng trụ 3D',
        desc: 'Toàn bộ các nếp ráp khép kín hoàn toàn tạo nên khối lăng trụ đứng 3D chuẩn mực với các cạnh bên vững chãi vuông góc hai đáy.',
        caption: 'Khối lăng trụ hoàn thiện (100%)',
        color: 'bg-emerald-50 border-emerald-200 text-emerald-800',
      };
    }
  };

  const stepInfo = getFadingStepInfo();

  // Control actions
  const handlePlayToggle = () => {
    if (progress >= 1.0) {
      setProgress(0);
    }
    setIsPlaying(!isPlaying);
  };

  const handleReset = () => {
    setIsPlaying(false);
    setProgress(0);
  };

  const handleFastForward = () => {
    // Cycles speed: x1 -> x2.5 -> x1
    setSpeedMultiplier((curr) => (curr === 1 ? 2.5 : 1));
  };

  return (
    <div className="bg-white rounded-3xl border border-slate-100 p-4 md:p-6 shadow-sm flex flex-col lg:flex-row gap-6" id="net-unfold-visualizer">
      {/* 3D Net Canvas Block */}
      <div className="flex-1 flex flex-col bg-slate-900 rounded-2xl overflow-hidden relative border border-slate-800" id="net-stage-container">
        <div className="absolute top-3 left-4 text-xs font-mono text-slate-300 bg-slate-950/60 py-1.5 px-3 rounded-full border border-slate-800 backdrop-blur-xs select-none">
          ⚡ Tiến trình: <span className="font-bold text-indigo-400">{Math.round(progress * 100)}%</span>
        </div>

        {/* 3D Canvas rendering */}
        <div className="relative flex-1 min-h-[320px] max-h-[380px] flex items-center justify-center overflow-hidden cursor-grab active:cursor-grabbing select-none hover:bg-slate-900/95 transition-all">
          <svg
            width="100%"
            height="100%"
            viewBox="0 0 440 380"
            className="w-full h-full"
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUp}
            onMouseLeave={handleMouseUp}
            onTouchStart={handleTouchStart}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleMouseUp}
            id="net-svg-frame"
          >
            <rect width="100%" height="100%" fill="#090d16" />

            {/* Polygon renderings */}
            {sortedNetFaces.map((f) => {
              const pointsStr = f.points2D.map((p) => `${p.u},${p.v}`).join(' ');
              
              // Custom fills for nets
              let faceColor = f.color;
              let strokeColor = 'rgba(255,255,255,0.2)';
              let strokeW = 1.5;

              if (f.isMoving) {
                // Glow if presently rotating/folding!
                faceColor = f.type === 'base' ? 'rgba(16, 185, 129, 0.45)' : 'rgba(245, 158, 11, 0.45)';
                strokeColor = f.type === 'base' ? '#10b981' : '#f59e0b';
                strokeW = 2.5;
              } else if (progress === 1.0) {
                // Completed solid highlight
                faceColor = f.type === 'base' ? 'rgba(16, 185, 129, 0.25)' : 'rgba(99, 102, 241, 0.25)';
                strokeColor = f.type === 'base' ? 'rgba(16,185,129,0.7)' : 'rgba(99,102,241,0.7)';
                strokeW = 1.8;
              }

              return (
                <polygon
                  key={'net-face-' + f.id}
                  points={pointsStr}
                  fill={faceColor}
                  stroke={strokeColor}
                  strokeWidth={strokeW}
                  strokeLinejoin="round"
                  className="transition-all duration-150"
                />
              );
            })}

            {/* Display vertex connectors for folds only at t=0 for education */}
            {progress === 0 && (
              <g className="opacity-55 pointer-events-none text-[8px] sm:text-[9px] font-mono text-slate-400">
                <text x="220" y="45" textAnchor="middle" fill="#10b981">NẮP ĐÁY TRÊN</text>
                <text x="220" y="340" textAnchor="middle" fill="#10b981">NẮP ĐÁY DƯỚI</text>
                <text x="130" y="195" textAnchor="middle">MẶT TRÁI</text>
                <text x="220" y="195" textAnchor="middle" className="fill-indigo-300 font-semibold">MẠNG CHÍNH</text>
                <text x="310" y="195" textAnchor="middle">MẶT PHẢI</text>
              </g>
            )}
          </svg>

          {/* Quick Rotation Reset Button in overlay */}
          <button
            onClick={() => {
              setAngleX(-40);
              setAngleY(-35);
              setScale(200);
            }}
            className="absolute bottom-3 right-3 text-[10px] sm:text-xs text-slate-400 font-mono bg-slate-950/75 border border-slate-800 py-1 px-2.5 rounded-lg hover:text-white"
          >
            Reset góc quay
          </button>
        </div>

        {/* Progress Slider Overlay on top bottom */}
        <div className="bg-slate-950/80 p-4 border-t border-slate-800 flex flex-col gap-3">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400">
            <span className="flex items-center gap-1"><Sliders className="w-3.5 h-3.5 text-indigo-400" /> Kéo thủ công:</span>
            <span>Trạng thái: <b>{stepInfo.caption}</b></span>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={progress}
            onChange={(e) => {
              setIsPlaying(false);
              setProgress(parseFloat(e.target.value));
            }}
            className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
            id="net-slider"
          />
        </div>
      </div>

      {/* Control Panel / Step Instructions right side */}
      <div className="w-full lg:w-[325px] flex flex-col gap-5 justify-between">
        <div className="flex flex-col gap-4">
          <h3 className="font-display font-bold text-slate-950 text-lg flex items-center gap-1.5 border-b border-slate-100 pb-2">
            ⚙️ Ráp Khối 3D Học Tập
          </h3>

          {/* Direct state controls */}
          <div className="grid grid-cols-2 gap-2" id="net-layout-direct">
            <button
              onClick={() => {
                setIsPlaying(false);
                setProgress(0);
              }}
              className={`py-3 px-3 rounded-2xl border text-xs font-bold flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                progress === 0
                  ? 'bg-red-50 border-red-300 text-red-700 shadow-2xs'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-red-600'
              }`}
              id="btn-unfold-flat-direct"
            >
              <span className="text-lg select-none">🗺️</span>
              <span className="font-extrabold uppercase tracking-tight">Trải Phẳng (2D)</span>
            </button>
            <button
              onClick={() => {
                setIsPlaying(false);
                setProgress(1);
              }}
              className={`py-3 px-3 rounded-2xl border text-xs font-bold flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                progress === 1
                  ? 'bg-emerald-50 border-emerald-300 text-emerald-700 shadow-2xs'
                  : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50 hover:text-emerald-600'
              }`}
              id="btn-fold-prism-direct"
            >
              <span className="text-lg select-none">📦</span>
              <span className="font-extrabold uppercase tracking-tight">Gập Khối 3D</span>
            </button>
          </div>

          {/* Controls Bar */}
          <div className="grid grid-cols-2 gap-2" id="net-controllers">
            <button
              onClick={handlePlayToggle}
              className={`py-3 px-3 rounded-2xl border text-xs font-bold flex flex-col items-center justify-center gap-1.5 transition-all cursor-pointer ${
                isPlaying
                  ? 'bg-amber-500 border-amber-500 text-white shadow-md'
                  : 'bg-indigo-900 border-indigo-900 text-white hover:bg-indigo-950 shadow-md'
              }`}
              id="btn-play-net"
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-white" />}
              {isPlaying ? 'Tạm Dừng' : 'Ghép Tự Động'}
            </button>
            <button
              onClick={handleFastForward}
              className={`py-3 px-2 rounded-2xl border text-xs font-semibold flex flex-col items-center justify-center gap-1.5 transition-all shadow-xs cursor-pointer ${
                speedMultiplier > 1
                  ? 'bg-amber-50 border-amber-300 text-amber-800 font-bold scale-102'
                  : 'bg-white border-slate-200 text-slate-800 hover:bg-slate-50'
              }`}
              id="btn-fast-net"
            >
              <FastForward className="w-5 h-5" />
              {speedMultiplier > 1 ? 'Ghép Nhanh x2.5' : 'Ghép Thường x1'}
            </button>
          </div>

          {/* Active Step Indicator Badges */}
          <div className="flex gap-1.5 mt-2 overflow-x-auto pb-1">
            {[1, 2, 3, 4].map((step) => {
              const isCurrent = stepInfo.step === step;
              const isPassed = stepInfo.step > step;
              return (
                <div
                  key={step}
                  onClick={() => {
                    setIsPlaying(false);
                    if (step === 1) setProgress(0);
                    if (step === 2) setProgress(0.25);
                    if (step === 3) setProgress(0.75);
                    if (step === 4) setProgress(1.0);
                  }}
                  className={`flex-1 py-1 px-1 rounded-lg text-[10px] font-bold text-center transition-all cursor-pointer border ${
                    isCurrent
                      ? 'bg-indigo-600 border-indigo-600 text-white shadow-xs'
                      : isPassed
                      ? 'bg-emerald-100 border-emerald-200 text-emerald-800'
                      : 'bg-slate-50 border-slate-200 text-slate-400 hover:bg-slate-100'
                  }`}
                >
                  B.{step}
                </div>
              );
            })}
          </div>

          {/* Step description card */}
          <div className={`p-4 rounded-2xl border transition-all duration-300 ${stepInfo.color} mt-2`}>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="text-[10px] uppercase font-mono tracking-wider font-bold px-2 py-0.5 rounded-full bg-black/10 select-none">
                Mô tả Bước {stepInfo.step}
              </span>
            </div>
            <h4 className="font-display font-extrabold text-sm sm:text-base leading-tight mb-1.5">
              {stepInfo.title}
            </h4>
            <p className="text-xs text-slate-700 leading-relaxed font-sans">
              {stepInfo.desc}
            </p>
          </div>
        </div>

        {/* Instructive Pedagogical summary */}
        <div className="p-3 bg-indigo-50 border border-indigo-100 rounded-2xl text-[11px] sm:text-xs text-indigo-900 leading-relaxed flex gap-2 items-start mt-auto">
          <span className="text-sm select-none">💡</span>
          <p>
            <b>Ý nghĩa Học Tập:</b> Gập nếp phản ánh quy luật chuyển hóa chiều không gian từ phẳng 2D sang khối 3D. Hãy quan sát cách các đa giác kề nhau tự động tìm thấy các cạnh chung trùng khớp khi góc tiến sát về trạng thái lăng trụ đóng!
          </p>
        </div>
      </div>
    </div>
  );
}
