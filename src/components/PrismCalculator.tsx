import React, { useState } from 'react';
import { HelpCircle, Calculator, Percent, ChevronRight, Check } from 'lucide-react';

export default function PrismCalculator() {
  const [prismType, setPrismType] = useState<'triangular' | 'quadrangular'>('triangular');

  // Input States for Triangular
  const [triA, setTriA] = useState<number>(3);
  const [triB, setTriB] = useState<number>(4);
  const [triC, setTriC] = useState<number>(5);
  const [triH, setTriH] = useState<number>(10);

  // Input States for Quadrangular / Rectangular
  const [quadW, setQuadW] = useState<number>(5);
  const [quadL, setQuadL] = useState<number>(6);
  const [quadH, setQuadH] = useState<number>(10);

  // Validations helper
  const isTriangleValid = (a: number, b: number, c: number) => {
    return a + b > c && b + c > a && a + c > b;
  };

  // Calculations for Triangular Prism
  const semip = (triA + triB + triC) / 2;
  const baseAreaTri = isTriangleValid(triA, triB, triC)
    ? Math.sqrt(semip * (semip - triA) * (semip - triB) * (semip - triC))
    : 0;
  const basePerimeterTri = triA + triB + triC;
  const lateralAreaTri = basePerimeterTri * triH;
  const totalAreaTri = lateralAreaTri + 2 * baseAreaTri;
  const volumeTri = baseAreaTri * triH;

  // Calculations for Quadrangular / Rectangular Prism
  const baseAreaQuad = quadW * quadL;
  const basePerimeterQuad = 2 * (quadW + quadL);
  const lateralAreaQuad = basePerimeterQuad * quadH;
  const totalAreaQuad = lateralAreaQuad + 2 * baseAreaQuad;
  const volumeQuad = baseAreaQuad * quadH;

  return (
    <div className="bg-white rounded-3xl border border-slate-100 p-5 sm:p-6 shadow-sm flex flex-col xl:flex-row gap-6" id="stem-prism-calculator">
      {/* Parameters Panel */}
      <div className="flex-1 flex flex-col gap-5">
        <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
          <Calculator className="w-5 h-5 text-indigo-600" />
          <h3 className="font-display font-bold text-slate-950 text-base">
            Nhập Các Kích Thước Thực Nghiệm (cm)
          </h3>
        </div>

        {/* Shape Type Selector */}
        <div className="flex bg-slate-100 p-1 rounded-xl">
          <button
            onClick={() => setPrismType('triangular')}
            className={`flex-1 py-1.5 px-3 rounded-lg text-xs md:text-sm font-semibold transition-all cursor-pointer ${
              prismType === 'triangular'
                ? 'bg-white text-indigo-950 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            ▲ Lăng trụ đứng tam giác
          </button>
          <button
            onClick={() => setPrismType('quadrangular')}
            className={`flex-1 py-1.5 px-3 rounded-lg text-xs md:text-sm font-semibold transition-all cursor-pointer ${
              prismType === 'quadrangular'
                ? 'bg-white text-indigo-950 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            ■ Lăng trụ đứng tứ giác (Đáy chữ nhật)
          </button>
        </div>

        {/* Dynamic Parameter Forms */}
        {prismType === 'triangular' ? (
          <div className="grid grid-cols-2 gap-3" id="tri-calculator-values">
            {/* Triangular specific */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-700">Cạnh đáy a (cm)</label>
              <input
                type="number"
                min="0.1"
                step="0.1"
                value={triA}
                onChange={(e) => setTriA(Math.max(0.1, parseFloat(e.target.value) || 0))}
                className="p-3 bg-slate-50 border border-slate-200 rounded-xl font-mono text-sm focus:bg-white focus:outline-indigo-500"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-700">Cạnh đáy b (cm)</label>
              <input
                type="number"
                min="0.1"
                step="0.1"
                value={triB}
                onChange={(e) => setTriB(Math.max(0.1, parseFloat(e.target.value) || 0))}
                className="p-3 bg-slate-50 border border-slate-200 rounded-xl font-mono text-sm focus:bg-white focus:outline-indigo-500"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-700">Cạnh đáy c (cm)</label>
              <input
                type="number"
                min="0.1"
                step="0.1"
                value={triC}
                onChange={(e) => setTriC(Math.max(0.1, parseFloat(e.target.value) || 0))}
                className="p-3 bg-slate-50 border border-slate-200 rounded-xl font-mono text-sm focus:bg-white focus:outline-indigo-500"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-indigo-900 font-bold">Chiều cao h (cm)</label>
              <input
                type="number"
                min="0.1"
                step="0.1"
                value={triH}
                onChange={(e) => setTriH(Math.max(0.1, parseFloat(e.target.value) || 0))}
                className="p-3 bg-indigo-50/50 border border-indigo-200 rounded-xl font-mono text-sm font-bold focus:bg-white focus:outline-indigo-500"
              />
            </div>

            {/* Triangle inequality check */}
            {!isTriangleValid(triA, triB, triC) && (
              <div className="col-span-2 p-3 bg-amber-50 border border-amber-200 rounded-xl text-xs text-amber-800 leading-relaxed font-sans">
                ⚠️ <b>LỖI HÌNH HỌC:</b> Ba cạnh đáy <b>{triA} cm, {triB} cm, {triC} cm</b> không thỏa mãn bất đẳng thức tam giác! Hãy điều chỉnh để: a + b &gt; c, b + c &gt; a, và a + c &gt; b.
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-3" id="quad-calculator-values">
            {/* Quadrangular specific */}
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-700">Chiều rộng đáy (cm)</label>
              <input
                type="number"
                min="0.1"
                step="0.1"
                value={quadW}
                onChange={(e) => setQuadW(Math.max(0.1, parseFloat(e.target.value) || 0))}
                className="p-3 bg-slate-50 border border-slate-200 rounded-xl font-mono text-sm focus:bg-white focus:outline-indigo-500"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-slate-700">Chiều dài đáy (cm)</label>
              <input
                type="number"
                min="0.1"
                step="0.1"
                value={quadL}
                onChange={(e) => setQuadL(Math.max(0.1, parseFloat(e.target.value) || 0))}
                className="p-3 bg-slate-50 border border-slate-200 rounded-xl font-mono text-sm focus:bg-white focus:outline-indigo-500"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-semibold text-indigo-900 font-bold">Chiều cao h (cm)</label>
              <input
                type="number"
                min="0.1"
                step="0.1"
                value={quadH}
                onChange={(e) => setQuadH(Math.max(0.1, parseFloat(e.target.value) || 0))}
                className="p-3 bg-indigo-50/50 border border-indigo-200 rounded-xl font-mono text-sm font-bold focus:bg-white focus:outline-indigo-500"
              />
            </div>
          </div>
        )}

        <div className="p-3.5 bg-slate-50 border border-slate-150 rounded-2xl text-xs text-slate-600 leading-relaxed font-sans">
          📝 <b>Mẹo giải toán:</b> Bạn có thể tùy biến tự do các chỉ số độ dài bên trên để kiểm chứng tính năng tự tính toán theo đề bài lớp 8 của riêng mình!
        </div>
      </div>

      {/* Steps Resolution Panel */}
      <div className="flex-1 bg-slate-50/50 border border-slate-100 p-5 rounded-2xl flex flex-col gap-4">
        <h4 className="font-display font-extrabold text-indigo-950 text-sm flex items-center gap-1.5 border-b border-slate-200/60 pb-2">
          🎯 Kết Quả Giải Chi Tiết Từng Bước
        </h4>

        {prismType === 'triangular' ? (
          !isTriangleValid(triA, triB, triC) ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center p-4">
              <span className="text-3xl">🧩</span>
              <p className="text-xs text-slate-400 mt-2">Vui lòng nhập kích thước tam giác hợp lệ để xem lời giải toán tự động</p>
            </div>
          ) : (
            <div className="flex flex-col gap-4 text-xs font-sans text-slate-700" id="tri-res-box">
              {/* Step 1: Base perimeter */}
              <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-2xs">
                <p className="font-semibold text-slate-900 mb-1">Bước 1: Tính Chu vi đáy (C)</p>
                <div className="font-mono text-indigo-600 font-bold text-xs bg-slate-50 p-2 rounded-lg mb-1 leading-normal">
                  C = a + b + c = {triA} + {triB} + {triC} = {basePerimeterTri} cm
                </div>
                <p className="text-[11px] text-slate-500">Chu vi đáy là tổng độ dài ba cạnh của đa giác tam giác.</p>
              </div>

              {/* Step 2: Base Area */}
              <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-2xs">
                <p className="font-semibold text-slate-900 mb-1">Bước 2: Tính Diện tích đáy (S_đáy)</p>
                <p className="text-[11px] text-slate-500 mb-2">Sử dụng công thức Heron cho tam giác bất kỳ:</p>
                <div className="font-mono text-indigo-600 font-bold text-xs bg-slate-50 p-2 rounded-lg mb-1 leading-normal">
                  Nửa chu vi p = C / 2 = {basePerimeterTri} / 2 = {semip} cm<br />
                  S_đáy = √[p × (p - a) × (p - b) × (p - c)] = √[{semip} × ({semip} - {triA}) × ({semip} - {triB}) × ({semip} - {triC})] = {baseAreaTri.toFixed(2)} cm²
                </div>
              </div>

              {/* Step 3: Lateral Surface */}
              <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-2xs">
                <p className="font-semibold text-slate-900 mb-1">Bước 3: Chiều cao và Diện tích xung quanh (S_xq)</p>
                <div className="font-mono text-indigo-600 font-bold text-xs bg-slate-50 p-2 rounded-lg mb-1 leading-normal">
                  S_xq = C × h = {basePerimeterTri} × {triH} = {lateralAreaTri} cm²
                </div>
                <p className="text-[11px] text-slate-500">S_xq bằng chu vi đáy nhân với chiều cao h của lăng trụ.</p>
              </div>

              {/* Step 4: Total Surface & Volume */}
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-2xs">
                  <p className="font-semibold text-slate-900 mb-1 text-[11px]">B.4: Diện tích toàn phần (S_tp)</p>
                  <div className="font-mono text-indigo-600 font-bold text-xs bg-slate-50 p-2 rounded-lg leading-normal">
                    S_tp = S_xq + 2 × S_đáy<br />
                    = {lateralAreaTri} + 2 × {baseAreaTri.toFixed(1)}<br />
                    = {totalAreaTri.toFixed(2)} cm²
                  </div>
                </div>
                <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-2xs">
                  <p className="font-semibold text-slate-900 mb-1 text-[11px]">B.5: Thể tích lăng trụ (V)</p>
                  <div className="font-mono text-indigo-600 font-bold text-xs bg-indigo-50/50 p-2 rounded-lg leading-normal">
                    V = S_đáy × h<br />
                    = {baseAreaTri.toFixed(1)} × {triH}<br />
                    = {volumeTri.toFixed(2)} cm³
                  </div>
                </div>
              </div>
            </div>
          )
        ) : (
          <div className="flex flex-col gap-4 text-xs font-sans text-slate-700" id="quad-res-box">
            {/* Step 1: Base perimeter */}
            <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-2xs">
              <p className="font-semibold text-slate-900 mb-1">Bước 1: Tính Chu vi đáy chữ nhật (C)</p>
              <div className="font-mono text-indigo-600 font-bold text-xs bg-slate-50 p-2 rounded-lg mb-1 leading-normal">
                C = 2 × (dài + rộng) = 2 × ({quadL} + {quadW}) = {basePerimeterQuad} cm
              </div>
            </div>

            {/* Step 2: Base Area */}
            <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-2xs">
              <p className="font-semibold text-slate-900 mb-1">Bước 2: Tính Diện tích đáy (S_đáy)</p>
              <div className="font-mono text-indigo-600 font-bold text-xs bg-slate-50 p-2 rounded-lg mb-1 leading-normal">
                S_đáy = dài × rộng = {quadL} × {quadW} = {baseAreaQuad} cm²
              </div>
            </div>

            {/* Step 3: Lateral Surface */}
            <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-2xs">
              <p className="font-semibold text-slate-900 mb-1">Bước 3: Diện tích xung quanh (S_xq)</p>
              <div className="font-mono text-indigo-600 font-bold text-xs bg-slate-50 p-2 rounded-lg mb-1 leading-normal">
                S_xq = C × h = {basePerimeterQuad} × {quadH} = {lateralAreaQuad} cm²
              </div>
            </div>

            {/* Step 4: Total Surface & Volume */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-2xs">
                <p className="font-semibold text-slate-900 mb-1 text-[11px]">B.4: Diện tích toàn phần (S_tp)</p>
                <div className="font-mono text-indigo-600 font-bold text-xs bg-slate-50 p-2 rounded-lg leading-normal">
                  S_tp = S_xq + 2 × S_đáy<br />
                  = {lateralAreaQuad} + 2 × {baseAreaQuad}<br />
                  = {totalAreaQuad} cm²
                </div>
              </div>
              <div className="bg-white p-3 rounded-xl border border-slate-100 shadow-2xs">
                <p className="font-semibold text-slate-900 mb-1 text-[11px]">B.5: Thể tích lăng trụ (V)</p>
                <div className="font-mono text-indigo-600 font-bold text-xs bg-indigo-50/50 p-2 rounded-lg leading-normal">
                  V = S_đáy × h<br />
                  = {baseAreaQuad} × {quadH}<br />
                  = {volumeQuad} cm³
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
