import React, { useState } from 'react';
import { ActiveTab, HighlightMode } from './types';
import { triangularQuizQuestions, quadrangularQuizQuestions } from './quizData';
import {
  triangularPrismPoints,
  triangularPrismFaces,
  quadrangularPrismPoints,
  quadrangularPrismFaces,
} from './prismGeometry';

import PrismViewer from './components/PrismViewer';
import PrismNetViewer from './components/PrismNetViewer';
import PrismCalculator from './components/PrismCalculator';
import QuizIllustration from './components/QuizIllustration';

import {
  BookOpen,
  Layers,
  ChevronRight,
  Sparkles,
  HelpCircle,
  GraduationCap,
  Scale,
  Compass,
  ArrowRight,
  Award,
  RefreshCw,
  Cpu,
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>(ActiveTab.INTRO);

  // States for highlights in separate tabs
  const [triHighlight, setTriHighlight] = useState<HighlightMode>('none');
  const [quadHighlight, setQuadHighlight] = useState<HighlightMode>('none');
  const [compareHighlight, setCompareHighlight] = useState<HighlightMode>('none');

  // Folding Net - Active type selection
  const [netPrismType, setNetPrismType] = useState<'triangular' | 'quadrangular'>('triangular');

  // Quiz State
  const [quizIdx, setQuizIdx] = useState<number>(0);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: number }>({});
  const [quizFinished, setQuizFinished] = useState<boolean>(false);
  const [showHint, setShowHint] = useState<boolean>(false);

  // Restart quiz
  const handleRestartQuiz = () => {
    setSelectedAnswers({});
    setQuizIdx(0);
    setQuizFinished(false);
    setShowHint(false);
  };

  const activeQuizQuestions = activeTab === ActiveTab.CHALLENGE_QUAD ? quadrangularQuizQuestions : triangularQuizQuestions;
  const currentQuestion = activeQuizQuestions[quizIdx] || activeQuizQuestions[0];
  const isQuestionAnswered = currentQuestion ? selectedAnswers[currentQuestion.id] !== undefined : false;
  const hasIllustration = currentQuestion ? (currentQuestion.id === 4 || currentQuestion.id === 5) : false;

  // Compute final quiz statistics
  const score = activeQuizQuestions.reduce((acc, q) => {
    return acc + (selectedAnswers[q.id] === q.correctAnswerIndex ? 1 : 0);
  }, 0);

  // Encouraging notes for Quiz
  const getMotivationalFeedback = (pt: number) => {
    if (pt === 5) return '🏆 Xuất sắc và hoàn hảo! Bạn thực sự là một kỷ lục gia STEM môn Toán học 8.';
    if (pt >= 3) return '🌟 Rất tốt! Bạn đã nắm rõ các đặc điểm nền tảng của lăng trụ đứng.';
    return '📚 Hãy cố gắng thêm một chút nữa nhé! Hãy đọc lại phần "Ghi nhớ" và xoay thử mô hình 3D rồi giải lại nha.';
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans selection:bg-indigo-500 selection:text-white" id="main-root-container">
      {/* HEADER BANNER */}
      <header className="bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 border-b border-indigo-900/40 text-white shadow-md relative" id="main-header">
        {/* Glow accent */}
        <div className="absolute top-0 left-1/4 w-1/2 h-1 bg-gradient-to-r from-cyan-400 via-indigo-500 to-emerald-400 blur-xs"></div>
        
        <div className="max-w-7xl mx-auto px-4 py-5 md:py-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex gap-3 md:gap-4 items-center">
            {/* Visual app Logo/Icon */}
            <div className="p-3 bg-gradient-to-tr from-indigo-500 to-cyan-400 rounded-2xl shadow-lg border border-indigo-300/30 flex items-center justify-center animate-pulse-slow">
              <GraduationCap className="w-7 h-7 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] uppercase font-bold px-2 py-0.5 tracking-wider bg-indigo-500/30 text-indigo-200 rounded-full border border-indigo-400/20">
                  AI TOÁN PRO
                </span>
                <span className="text-[10px] uppercase font-bold px-2 py-0.5 tracking-wider bg-emerald-500/20 text-emerald-300 rounded-full border border-emerald-400/20">
                  Phù hợp Toán lớp 8
                </span>
              </div>
              <h1 className="text-xl md:text-2xl font-display font-extrabold tracking-tight mt-1 bg-clip-text bg-gradient-to-r from-white via-indigo-100 to-cyan-100">
                LĂNG TRỤ ĐỨNG TAM GIÁC &amp; LĂNG TRỤ ĐỨNG TỨ GIÁC
              </h1>
            </div>
          </div>

          {/* Teacher Credentials */}
          <div className="flex flex-row md:flex-col items-center md:items-end gap-3 text-xs border-t md:border-t-0 border-indigo-900/30 pt-3 md:pt-0 w-full md:w-auto justify-between md:justify-center">
            <div className="flex items-center gap-1.5 md:text-right">
              <div className="text-right">
                <p className="font-semibold text-indigo-200">GV: Trương Văn Có</p>
                <p className="text-slate-400 text-[10px]">Trường THCS Vĩnh An</p>
              </div>
              <span className="text-lg hidden md:inline">👨‍🏫</span>
            </div>
            <div className="bg-slate-950/40 border border-slate-800 text-[10px] text-slate-300 px-2.5 py-1 rounded-lg">
              Giáo Án Tương Tác STEM
            </div>
          </div>
        </div>
      </header>

      {/* NAVIGATION TABS MENU (Fully responsive with horizontal scroll) */}
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-xs" id="navigation-tabs">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex space-x-1 overflow-x-auto py-2 -mb-px scrollbar-none items-center">
            {[
              { id: ActiveTab.INTRO, label: 'Giới thiệu', icon: '🏠' },
              { id: ActiveTab.TRIANGLE, label: 'Lăng trụ tam giác', icon: '🔺' },
              { id: ActiveTab.QUAD, label: 'Lăng trụ tứ giác', icon: '🔷' },
              { id: ActiveTab.COMPARE, label: 'So sánh', icon: '⚖️' },
              { id: ActiveTab.DEVELOP, label: 'Khai triển phẳng', icon: '📦' },
              { id: ActiveTab.CHALLENGE_TRI, label: 'Trắc nghiệm Tam Giác', icon: '❓🔺' },
              { id: ActiveTab.CHALLENGE_QUAD, label: 'Trắc nghiệm Tứ Giác', icon: '❓🔷' },
              { id: ActiveTab.MEMORIZE, label: 'Ghi nhớ & Tính toán', icon: '💡' },
            ].map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`tab-${tab.id}`}
                  onClick={() => {
                    setActiveTab(tab.id as ActiveTab);
                    setShowHint(false);
                    if (tab.id === ActiveTab.CHALLENGE_TRI || tab.id === ActiveTab.CHALLENGE_QUAD) {
                      setSelectedAnswers({});
                      setQuizIdx(0);
                      setQuizFinished(false);
                    }
                  }}
                  className={`flex items-center gap-1.5 py-2.5 px-3.5 sm:px-4 text-xs sm:text-sm font-semibold rounded-xl border transition-all whitespace-nowrap cursor-pointer ${
                    isActive
                      ? 'bg-indigo-600 border-indigo-600 text-white shadow-xs'
                      : 'border-transparent text-slate-600 hover:text-indigo-600 hover:bg-slate-50'
                  }`}
                >
                  <span className="text-sm select-none">{tab.icon}</span>
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* PRIMARY VIEWS CONTAINER */}
      <main className="max-w-7xl mx-auto px-4 py-6 md:py-8 flex-1 w-full" id="main-view-body">
        
        {/* ==================== TAB 1: GIỚI THIỆU ==================== */}
        {activeTab === ActiveTab.INTRO && (
          <div className="flex flex-col gap-6" id="view-intro">
            {/* Huge Hero Section */}
            <div className="bg-gradient-to-br from-indigo-900 to-slate-900 text-white p-6 md:p-10 rounded-3xl relative overflow-hidden shadow-md">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_right,rgba(99,102,241,0.25)_0%,transparent_60%)]"></div>
              <div className="max-w-3xl relative z-10 flex flex-col gap-4">
                <div className="flex items-center gap-2">
                  <span className="px-3 py-1 bg-indigo-500/20 text-indigo-200 text-xs font-bold rounded-full uppercase border border-indigo-400/20">
                    Chào mừng học sinh lớp 8
                  </span>
                </div>
                <h2 className="text-2xl md:text-4xl font-display font-extrabold tracking-tight leading-tight">
                  Khám phá thế giới hình học 3D trực quan sinh động nhất!
                </h2>
                <p className="text-sm md:text-base text-indigo-100 leading-relaxed max-w-2xl">
                  Bài học <strong>Lăng trụ đứng tam giác</strong> và <strong>Lăng trụ đứng tứ giác</strong> giới thiệu cho các bạn những hình không gian phổ biến nhất trong sách giáo khoa Toán 8 Bộ GD&amp;ĐT Việt Nam. Hãy xoay thử mô hình 3D, mở nếp giấy gấp phẳng và thử sức với máy tính diện tích nhé!
                </p>
                <div className="flex flex-wrap gap-2.5 mt-2">
                  <button
                    onClick={() => setActiveTab(ActiveTab.TRIANGLE)}
                    className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 px-5 text-sm rounded-xl inline-flex items-center gap-1.5 shadow-md hover:scale-102 transition-all cursor-pointer"
                  >
                    Học Lăng Trụ Tam Giác <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setActiveTab(ActiveTab.DEVELOP)}
                    className="bg-slate-850 hover:bg-slate-800 border border-slate-700 text-slate-100 font-bold py-3 px-5 text-sm rounded-xl inline-flex items-center gap-1.5 shadow-sm hover:scale-102 transition-all cursor-pointer"
                  >
                    Xem Gấp Giấy 3D <Compass className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

            {/* Practical Real-life Applications Grid */}
            <h3 className="font-display font-black text-slate-900 text-xl md:text-2xl mb-1 mt-2">
              ✨ Ứng dụng thực tế đầy thú vị của hình lăng trụ đứng
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4" id="intro-apps-grid">
              {[
                { title: 'Lều cắm trại tam giác', desc: 'Sử dụng khung sườn hình lăng trụ đứng tam giác nằm ngang giúp chống chịu lực hướng gió đều đặn.', icon: '⛺' },
                { title: 'Tòa nhà lăng trụ đứng', desc: 'Rất nhiều cao ốc văn phòng áp dụng thiết kế lăng trụ đứng tứ giác nhằm gia tăng diện tích mặt sàn tối ưu.', icon: '🏢' },
                { title: 'Thanh kẹo Toblerone', desc: 'Sản phẩm sô-cô-la Thụy Sĩ nổi tiếng được đúc khuôn dạng lăng trụ đứng tam giác sành điệu, độc đáo.', icon: '🍫' },
                { title: 'Kính lăng kính quang học', desc: 'Các thí nghiệm khúc xạ ánh sáng học đường sử dụng thỏi pha lê dạng lăng trụ đứng tam giác quang học.', icon: '💎' },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="bg-white p-5 rounded-2xl border border-slate-100 shadow-xs flex flex-col gap-2 hover:shadow-xs transition-shadow"
                >
                  <span className="text-3xl select-none">{item.icon}</span>
                  <h4 className="font-display font-bold text-slate-950 text-sm sm:text-base leading-tight mt-1">{item.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-sans">{item.desc}</p>
                </div>
              ))}
            </div>

            {/* Quick Curriculum Goals Card */}
            <div className="p-5 bg-emerald-50 border border-emerald-100 rounded-3xl flex gap-4 items-start md:items-center mt-2 shadow-2xs">
              <span className="text-3xl select-none">🧩</span>
              <div>
                <h4 className="font-display font-extrabold text-emerald-950 text-base">Mục Tiêu Bài Học Giáo Án STEM Lớp 8</h4>
                <p className="text-xs sm:text-sm text-emerald-800 leading-relaxed mt-1">
                  Nhận biết chính xác Đỉnh, Cạnh, Mặt đáy, Mặt bên, Chiều cao • So sánh tương quan giữa 2 loại lăng trụ • Khai triển hình phẳng trên không gian 3 chiều • Tính toán thành thạo Diện tích xung quanh, Diện tích toàn phần và Thể tích lập thể.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB 2: LĂNG TRỤ TAM GIÁC ==================== */}
        {activeTab === ActiveTab.TRIANGLE && (
          <div className="flex flex-col gap-6" id="view-triangle">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Descriptions & stats */}
              <div className="lg:col-span-5 flex flex-col gap-4">
                <div className="bg-white p-5 sm:p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col gap-4">
                  <div className="flex items-center gap-2 text-indigo-600">
                    <Sparkles className="w-5 h-5" />
                    <h3 className="font-display font-bold text-slate-950 text-base sm:text-lg">
                      Lăng Trụ Đứng Tam Giác
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                    Là hình có hai mặt đáy là hai hình tam giác bằng nhau nằm song song với nhau. Các mặt xung quanh bao bọc là các hình chữ nhật vuông đứng, xếp chặt chẽ liên tiếp.
                  </p>

                  {/* Indices badges table */}
                  <div className="grid grid-cols-2 gap-3" id="triangle-stats-badges">
                    <div className="p-3 bg-red-50 text-red-950 rounded-2xl border border-red-100 flex flex-col gap-0.5">
                      <span className="text-lg font-bold font-mono">6 Đỉnh</span>
                      <span className="text-[10px] text-red-700">A, B, C, A', B', C'</span>
                    </div>
                    <div className="p-3 bg-indigo-50 text-indigo-950 rounded-2xl border border-indigo-100 flex flex-col gap-0.5">
                      <span className="text-lg font-bold font-mono">9 Cạnh</span>
                      <span className="text-[10px] text-indigo-700">6 cạnh đáy, 3 cạnh bên</span>
                    </div>
                    <div className="p-3 bg-emerald-50 text-emerald-950 rounded-2xl border border-emerald-100 flex flex-col gap-0.5">
                      <span className="text-lg font-bold font-mono">5 Mặt tổng</span>
                      <span className="text-[10px] text-emerald-700">2 đáy + 3 mặt bên</span>
                    </div>
                    <div className="p-3 bg-amber-50 text-amber-950 rounded-2xl border border-amber-100 flex flex-col gap-0.5">
                      <span className="text-lg font-bold font-mono">3 Mặt bên</span>
                      <span className="text-[10px] text-amber-700">Đều là hình chữ nhật</span>
                    </div>
                  </div>

                  {/* Important geometry notices list */}
                  <div className="border-t border-slate-100 pt-4 flex flex-col gap-2">
                    <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wide">💡 Điểm cốt lõi cần nhớ:</h4>
                    <ul className="text-xs text-slate-600 flex flex-col gap-1.5 leading-relaxed font-sans list-inside list-disc">
                      <li>Độ dài cạnh bên (AA', BB', CC') chính là <strong>chiều cao h</strong> của lăng trụ đứng.</li>
                      <li>Hai mặt đáy tam giác có chu vi và diện tích hoàn toàn giống hệt nhau.</li>
                      <li>Các cạnh bên song song và song phẳng khép vuông thành góc vững vàng với đáy.</li>
                    </ul>
                  </div>
                </div>

                {/* Prompt learning guide helper */}
                <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-3xl text-xs text-indigo-900 leading-relaxed font-sans">
                  ⭐ <b>Bài tập SGK:</b> Click nút <b>Khảo sát đỉnh/cạnh/mặt</b> bên khung 3D kế bên để xem vị trí sáng lên của lăng trụ tam giác. Từ đó bạn sẽ dễ hình dung hơn khi làm đề toán tự luận!
                </div>
              </div>

              {/* 3D Visualizer right side */}
              <div className="lg:col-span-7">
                <PrismViewer
                  type="triangular"
                  points={triangularPrismPoints}
                  faces={triangularPrismFaces}
                  highlightMode={triHighlight}
                  onHighlightChange={setTriHighlight}
                />
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB 3: LĂNG TRỤ TỨ GIÁC ==================== */}
        {activeTab === ActiveTab.QUAD && (
          <div className="flex flex-col gap-6" id="view-quadrangular">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Descriptions & stats */}
              <div className="lg:col-span-5 flex flex-col gap-4">
                <div className="bg-white p-5 sm:p-6 rounded-3xl border border-slate-100 shadow-sm flex flex-col gap-4">
                  <div className="flex items-center gap-2 text-indigo-600">
                    <Sparkles className="w-5 h-5 animate-pulse" />
                    <h3 className="font-display font-bold text-slate-950 text-base sm:text-lg">
                      Lăng Trụ Đứng Tứ Giác
                    </h3>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                    Là hình có hai mặt đáy là hai hình tứ giác bằng nhau nằm song song với nhau. Các mặt bên bao quanh gồm có 4 hình chữ nhật ghép sát nối khép chiều rộng.
                  </p>

                  {/* Indices badges table */}
                  <div className="grid grid-cols-2 gap-3" id="quad-stats-badges">
                    <div className="p-3 bg-red-50 text-red-950 rounded-2xl border border-red-100 flex flex-col gap-0.5">
                      <span className="text-lg font-bold font-mono">8 Đỉnh</span>
                      <span className="text-[10px] text-red-700">A, B, C, D, A', B', C', D'</span>
                    </div>
                    <div className="p-3 bg-indigo-50 text-indigo-950 rounded-2xl border border-indigo-100 flex flex-col gap-0.5">
                      <span className="text-lg font-bold font-mono">12 Cạnh</span>
                      <span className="text-[10px] text-indigo-700">8 cạnh đáy, 4 cạnh bên</span>
                    </div>
                    <div className="p-3 bg-emerald-50 text-emerald-950 rounded-2xl border border-emerald-100 flex flex-col gap-0.5">
                      <span className="text-lg font-bold font-mono">6 Mặt tổng</span>
                      <span className="text-[10px] text-emerald-700">2 đáy + 4 mặt bên</span>
                    </div>
                    <div className="p-3 bg-amber-50 text-amber-950 rounded-2xl border border-amber-100 flex flex-col gap-0.5">
                      <span className="text-lg font-bold font-mono">4 Mặt bên</span>
                      <span className="text-[10px] text-amber-700">Đều là hình chữ nhật</span>
                    </div>
                  </div>

                  {/* Important geometry notices list */}
                  <div className="border-t border-slate-100 pt-4 flex flex-col gap-2">
                    <h4 className="text-xs font-bold text-slate-800 uppercase tracking-wide">💡 Điểm đặc sắc cần nhớ:</h4>
                    <ul className="text-xs text-slate-600 flex flex-col gap-1.5 leading-relaxed font-sans list-inside list-disc">
                      <li>Đáy tứ giác có thể tự do là hình vuông, chữ nhật, hình bình hành, hoặc hình thang đứng đều được.</li>
                      <li>Các cạnh bên AA', BB', CC', DD' luôn có độ dài bằng nhau và bằng <strong>chiều cao h</strong>.</li>
                      <li>Hình hộp chữ nhật và hình lập phương thực chất chính là hai dạng lăng trụ đứng tứ giác đặc biệt!</li>
                    </ul>
                  </div>
                </div>

                <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-3xl text-xs text-indigo-900 leading-relaxed font-sans">
                  💬 <b>STEM thực nghiệm:</b> Đáy tứ giác cung cấp khả năng đa dạng trong đời sống khi thiết kế tủ kính học tập, hộp bút màu vì tạo không gian sắp xếp gọn gàng hơn lăng trụ tam giác.
                </div>
              </div>

              {/* 3D Visualizer right side */}
              <div className="lg:col-span-7">
                <PrismViewer
                  type="quadrangular"
                  points={quadrangularPrismPoints}
                  faces={quadrangularPrismFaces}
                  highlightMode={quadHighlight}
                  onHighlightChange={setQuadHighlight}
                />
              </div>
            </div>
          </div>
        )}

        {/* ==================== TAB 4: SO SÁNH ĐỒNG THỜI ==================== */}
        {activeTab === ActiveTab.COMPARE && (
          <div className="flex flex-col gap-6" id="view-comparison">
            {/* Split Screen Models */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <h4 className="font-display font-extrabold text-[#10b981] text-sm text-center">
                  ▲ LĂNG TRỤ ĐỨNG TAM GIÁC
                </h4>
                <PrismViewer
                  type="triangular"
                  points={triangularPrismPoints}
                  faces={triangularPrismFaces}
                  highlightMode={compareHighlight}
                  onHighlightChange={setCompareHighlight}
                />
              </div>
              <div className="flex flex-col gap-2">
                <h4 className="font-display font-extrabold text-[#3b82f6] text-sm text-center">
                  ■ LĂNG TRỤ ĐỨNG TỨ GIÁC
                </h4>
                <PrismViewer
                  type="quadrangular"
                  points={quadrangularPrismPoints}
                  faces={quadrangularPrismFaces}
                  highlightMode={compareHighlight}
                  onHighlightChange={setCompareHighlight}
                />
              </div>
            </div>

            {/* Comparison Interactive Table details */}
            <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm p-4 md:p-6" id="comparison-analysis-panel">
              <div className="flex items-center gap-2 border-b border-slate-100 pb-3 mb-4">
                <Scale className="w-5 h-5 text-indigo-600 animate-float" />
                <h3 className="font-display font-bold text-slate-950 text-base sm:text-lg">
                  Bảng So Sánh Đặc Điểm Hình Học Tương Quan
                </h3>
              </div>

              <p className="text-xs sm:text-sm text-slate-500 mb-4 leading-relaxed font-sans">
                💡 <b>Mẹo học tập:</b> Click chọn một dòng thuộc tính dưới đây để THẮP SÁNG các thành phần hình học đồng thời trên cả hai khối 3D phía trên để so sánh hiệu quả nhất!
              </p>

              <div className="overflow-x-auto rounded-2xl border border-slate-200">
                <table className="w-full text-center text-xs sm:text-sm border-collapse" id="compare-sheet">
                  <thead>
                    <tr className="bg-slate-50 text-slate-700 border-b border-slate-200 font-display font-bold">
                      <th className="py-3 px-4 text-left">Đặc tính so sánh</th>
                      <th className="py-3 px-4">Lăng trụ đứng Tam Giác</th>
                      <th className="py-3 px-4">Lăng trụ đứng Tứ Giác</th>
                      <th className="py-3 px-4 w-[140px]">Hành động sáng</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-200 text-slate-600">
                    {[
                      { title: 'Hình dạng mặt đáy', tri: 'Hình tam giác (3 cạnh)', quad: 'Hình tứ giác (4 cạnh)', target: 'bases' },
                      { title: 'Số lượng đỉnh', tri: '6 đỉnh', quad: '8 đỉnh', target: 'vertices' },
                      { title: 'Số lượng cạnh đáy', tri: '6 cạnh', quad: '8 cạnh', target: 'base_edges' },
                      { title: 'Số lượng cạnh bên', tri: '3 cạnh', quad: '4 cạnh', target: 'lateral_edges' },
                      { title: 'Số lượng mặt bên', tri: '3 mặt bên (Hình chữ nhật)', quad: '4 mặt bên (Hình chữ nhật)', target: 'lateral_faces' },
                      { title: 'Tổng số mặt', tri: '5 mặt (2 đáy và 3 mặt bên)', quad: '6 mặt (2 đáy và 4 mặt bên)', target: 'all' },
                      { title: 'Chiều cao (h)', tri: 'bằng độ dài của một cạnh bên', quad: 'bằng độ dài của một cạnh bên', target: 'height' },
                    ].map((row, index) => {
                      const isActive = compareHighlight === row.target;
                      return (
                        <tr
                          key={index}
                          onClick={() => setCompareHighlight(row.target as HighlightMode)}
                          className={`hover:bg-indigo-50/40 cursor-pointer transition-colors ${
                            isActive ? 'bg-indigo-50 font-semibold text-indigo-900' : ''
                          }`}
                        >
                          <td className="py-3.5 px-4 text-left font-medium text-slate-900">{row.title}</td>
                          <td className="py-3.5 px-4">{row.tri}</td>
                          <td className="py-3.5 px-4">{row.quad}</td>
                          <td className="py-1.5 px-2">
                            <span className={`inline-block py-1 px-3 rounded-full text-[10px] font-bold ${
                              isActive
                                ? 'bg-indigo-600 text-white shadow-xs'
                                : 'bg-slate-100 text-slate-700 hover:bg-indigo-100 hover:text-indigo-900'
                            }`}>
                              {isActive ? 'Đang sáng' : 'Tô sáng'}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Reset comparator trigger */}
              {compareHighlight !== 'none' && (
                <div className="flex md:justify-end mt-4">
                  <button
                    onClick={() => setCompareHighlight('none')}
                    className="w-full md:w-auto py-2 px-4 text-xs font-bold bg-slate-900 text-white rounded-xl hover:bg-slate-850 cursor-pointer transition"
                  >
                    Tắt sáng tất cả tiêu điểm
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ==================== TAB 5: KHAI TRIỂN PHẲNG ==================== */}
        {activeTab === ActiveTab.DEVELOP && (
          <div className="flex flex-col gap-6" id="view-development">
            {/* Header net selector */}
            <div className="bg-indigo-950 text-white p-5 rounded-3xl flex flex-col md:flex-row justify-between items-center gap-4">
              <div>
                <h3 className="font-display font-extrabold text-base md:text-lg flex items-center gap-1.5">
                  <Layers className="w-5 h-5 text-indigo-400" /> Bản Khai Triển &amp; Gấp Hình 3D Động
                </h3>
                <p className="text-xs text-indigo-200 mt-1">
                  Mô phỏng chân thực quá trình giấy xếp gập khép nếp từ một sơ đồ phẳng 2D thành một khối lăng trụ đứng 3D hoàn mỹ.
                </p>
              </div>

              {/* Selector button */}
              <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800">
                <button
                  onClick={() => setNetPrismType('triangular')}
                  className={`py-1.5 px-4 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    netPrismType === 'triangular'
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  ▲ Net Lăng trụ Tam Giác
                </button>
                <button
                  onClick={() => setNetPrismType('quadrangular')}
                  className={`py-1.5 px-4 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                    netPrismType === 'quadrangular'
                      ? 'bg-indigo-600 text-white shadow-md'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  ■ Net Lăng trụ Tứ Giác
                </button>
              </div>
            </div>

            {/* Rendering Net dynamic block */}
            <PrismNetViewer type={netPrismType} />
          </div>
        )}

        {/* ==================== TAB 6: THỬ THÁCH ==================== */}
        {(activeTab === ActiveTab.CHALLENGE_TRI || activeTab === ActiveTab.CHALLENGE_QUAD) && (
          <div className="flex flex-col gap-6" id="view-challenge">
            <div className={`mx-auto w-full transition-all duration-300 ${hasIllustration && !quizFinished ? 'max-w-4xl' : 'max-w-2xl'}`}>
              {!quizFinished ? (
                <div className="bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-sm flex flex-col" id="quiz-workspace-card">
                  {/* Top indicators */}
                  <div className="bg-gradient-to-r from-indigo-900 to-indigo-950 p-5 text-white flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className="p-2 bg-indigo-500/20 text-indigo-300 rounded-xl border border-indigo-400/20">
                        <HelpCircle className="w-4 h-4" />
                      </div>
                      <div>
                        <h3 className="font-display font-extrabold text-sm sm:text-base leading-none">
                          {activeTab === ActiveTab.CHALLENGE_TRI 
                            ? 'Trắc Nghiệm Lăng Trụ Tam Giác' 
                            : 'Trắc Nghiệm Lăng Trụ Tứ Giác'}
                        </h3>
                        <p className="text-[10px] sm:text-xs text-indigo-200 mt-1">Câu hỏi {quizIdx + 1} / {activeQuizQuestions.length}</p>
                      </div>
                    </div>
                    {/* Dots trackers */}
                    <div className="flex gap-1.5">
                      {activeQuizQuestions.map((_, i) => (
                        <div
                          key={i}
                          className={`w-2.5 h-2.5 rounded-full transition-all ${
                            quizIdx === i
                              ? 'bg-amber-400 scale-110'
                              : selectedAnswers[activeQuizQuestions[i].id] !== undefined
                              ? 'bg-emerald-400'
                              : 'bg-indigo-800'
                          }`}
                        ></div>
                      ))}
                    </div>
                  </div>

                  {/* Body question */}
                  <div className="p-5 sm:p-6 md:p-8 flex flex-col gap-5">
                    <div className={`grid grid-cols-1 ${hasIllustration ? 'md:grid-cols-12 gap-6' : ''}`}>
                      {/* Left: General quiz details */}
                      <div className={hasIllustration ? 'md:col-span-7 flex flex-col gap-4' : 'flex flex-col gap-4'}>
                        <h4 className="font-display font-black text-slate-900 text-base sm:text-lg md:text-xl leading-snug">
                          {currentQuestion.text}
                        </h4>

                        {/* On mobile devices, insert illustration right below the question details */}
                        {hasIllustration && (
                          <div className="md:hidden flex justify-center bg-slate-50 border border-slate-100 rounded-2xl p-4 w-full h-[180px] max-h-[220px] mb-2 shadow-2xs">
                            <QuizIllustration 
                              type={activeTab === ActiveTab.CHALLENGE_QUAD ? 'quadrangular' : 'triangular'} 
                              questionId={currentQuestion.id} 
                            />
                          </div>
                        )}

                        {/* Options list */}
                        <div className="flex flex-col gap-2.5 w-full" id={`question-${currentQuestion.id}-options`}>
                          {currentQuestion.options.map((option, idx) => {
                            const isSelected = selectedAnswers[currentQuestion.id] === idx;
                            const isCorrectAnswer = currentQuestion.correctAnswerIndex === idx;

                            let btnStyle = 'border-slate-200 bg-white hover:bg-slate-50 text-slate-800';
                            if (isQuestionAnswered) {
                              if (isCorrectAnswer) {
                                btnStyle = 'border-emerald-500 bg-emerald-50 text-emerald-900 font-semibold';
                              } else if (isSelected) {
                                btnStyle = 'border-rose-500 bg-rose-50 text-rose-900';
                              } else {
                                btnStyle = 'border-slate-100 bg-slate-50/50 text-slate-400 pointer-events-none';
                              }
                            }

                            return (
                              <button
                                key={idx}
                                id={`option-btn-${currentQuestion.id}-${idx}`}
                                disabled={isQuestionAnswered}
                                onClick={() => {
                                  setSelectedAnswers((prev) => ({
                                    ...prev,
                                    [currentQuestion.id]: idx,
                                  }));
                                }}
                                className={`w-full py-2.5 px-4 text-xs sm:text-sm font-semibold rounded-2xl border text-left cursor-pointer transition-all flex items-center justify-between ${btnStyle}`}
                              >
                                <span>{option}</span>
                                {isQuestionAnswered && isCorrectAnswer && (
                                  <span className="text-emerald-600 font-extrabold text-xs bg-emerald-100 py-0.5 px-2 rounded-full flex-shrink-0 ml-2">✓ Đúng</span>
                                )}
                                {isQuestionAnswered && isSelected && !isCorrectAnswer && (
                                  <span className="text-rose-600 font-extrabold text-xs bg-rose-100 py-0.5 px-2 rounded-full flex-shrink-0 ml-2">✗ Sai</span>
                                )}
                              </button>
                            );
                          })}
                        </div>

                        {/* Interactive Hint / Formula trigger accordion */}
                        {(currentQuestion.hintFormula || currentQuestion.hintSteps) && (
                          <div className="border border-indigo-100/60 rounded-2xl overflow-hidden mt-1 shadow-3xs">
                            <button
                              onClick={() => setShowHint(!showHint)}
                              className="w-full flex items-center justify-between p-3 bg-indigo-50/40 hover:bg-indigo-50/80 text-indigo-950 font-bold text-xs sm:text-sm cursor-pointer transition-all transition-colors"
                            >
                              <div className="flex items-center gap-2">
                                <span className="text-sm select-none">💡</span>
                                <span>Gợi ý giải bài &amp; Công thức</span>
                              </div>
                              <span className="text-[10px] uppercase font-bold bg-indigo-100 text-indigo-700 px-2.5 py-0.5 rounded-full block text-center min-w-[75px]">
                                {showHint ? 'Ẩn gợi ý' : 'Hiện gợi ý'}
                              </span>
                            </button>

                            {showHint && (
                              <div className="p-4 bg-white border-t border-indigo-50 text-xs sm:text-sm text-slate-700 leading-relaxed font-sans flex flex-col gap-3 animate-fade-in animate-duration-150">
                                {currentQuestion.hintFormula && (
                                  <div className="p-2.5 bg-amber-50/60 border border-amber-100/80 rounded-xl">
                                    <p className="text-[10px] text-amber-800 font-extrabold uppercase tracking-wider mb-0.5">Công thức chính:</p>
                                    <code className="text-amber-950 font-mono font-bold bg-white px-2 py-1 rounded border border-amber-100 inline-block text-xs sm:text-sm shadow-3xs">
                                      {currentQuestion.hintFormula}
                                    </code>
                                  </div>
                                )}
                                {currentQuestion.hintSteps && (
                                  <div className="flex flex-col gap-1.5">
                                    <p className="text-[10px] text-indigo-700 font-extrabold uppercase tracking-wider mb-0.5">Các bước làm bài:</p>
                                    <ul className="list-none flex flex-col gap-1.5 pl-0">
                                      {currentQuestion.hintSteps.map((step, sIdx) => (
                                        <li key={sIdx} className="flex gap-2 items-start text-xs text-slate-600">
                                          <span className="flex-shrink-0 w-4 h-4 bg-indigo-100 text-indigo-700 font-semibold rounded-full flex items-center justify-center text-[9px] mt-0.5">{sIdx + 1}</span>
                                          <span>{step.replace(/^Bước \d+:\s*/, '')}</span>
                                        </li>
                                      ))}
                                    </ul>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Right: Desktop illustration board - hidden on mobile */}
                      {hasIllustration && (
                        <div className="hidden md:flex md:col-span-5 justify-center items-center bg-slate-50 border border-slate-100 rounded-3xl p-5 shadow-inner h-full min-h-[250px] max-h-[310px]">
                          <QuizIllustration 
                            type={activeTab === ActiveTab.CHALLENGE_QUAD ? 'quadrangular' : 'triangular'} 
                            questionId={currentQuestion.id} 
                          />
                        </div>
                      )}
                    </div>

                    {/* Live Pedagogical Explanations block */}
                    {isQuestionAnswered && (
                      <div className="bg-emerald-50/80 p-4 rounded-2xl border border-emerald-100 animate-fade-in text-xs sm:text-sm text-emerald-900 mt-2">
                        <p className="font-bold flex items-center gap-1 text-emerald-950 mb-1">
                          💡 GIẢI ĐỀ CHI TIẾT:
                        </p>
                        <p className="leading-relaxed font-sans">{currentQuestion.explanation}</p>
                      </div>
                    )}
                  </div>

                  {/* Footers navigation */}
                  <div className="bg-slate-50 p-4 md:px-6 border-t border-slate-100 flex items-center justify-between">
                    <button
                      disabled={quizIdx === 0}
                      onClick={() => { setQuizIdx((v) => v - 1); setShowHint(false); }}
                      className="py-2 px-4 rounded-xl text-xs font-bold border border-slate-200 bg-white text-slate-700 hover:bg-slate-50 select-none disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
                    >
                      Câu Trước
                    </button>

                    {quizIdx < activeQuizQuestions.length - 1 ? (
                      <button
                        disabled={!isQuestionAnswered}
                        onClick={() => { setQuizIdx((v) => v + 1); setShowHint(false); }}
                        className="py-2 px-5 rounded-xl text-xs font-bold bg-indigo-600 text-white hover:bg-indigo-700 disabled:opacity-50 disabled:pointer-events-none cursor-pointer flex items-center gap-1 shadow-xs"
                      >
                        Câu Tiếp Theo <ChevronRight className="w-4 h-4" />
                      </button>
                    ) : (
                      <button
                        disabled={!isQuestionAnswered}
                        onClick={() => setQuizFinished(true)}
                        className="py-2 px-5 rounded-xl text-xs font-extrabold bg-emerald-600 text-white hover:bg-emerald-700 disabled:opacity-50 disabled:pointer-events-none cursor-pointer flex items-center gap-1 shadow-md"
                      >
                        Hoàn Thành Thử Thách 🏆
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                /* QUIZ SUMMARY RESULTS SCREEN */
                <div className="bg-white rounded-3xl border border-slate-100 p-6 md:p-8 text-center flex flex-col items-center gap-5 shadow-sm" id="quiz-summary-panel">
                  <div className="p-4 bg-amber-500 text-white rounded-full animate-float shadow-xl inline-flex items-center justify-center">
                    <Award className="w-12 h-12" />
                  </div>

                  <div>
                    <h3 className="font-display font-black text-slate-900 text-xl sm:text-2xl">
                      Hoàn Thành Khảo Sát Kiến Thức!
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">Chúc mừng bạn đã hoàn thành bài khảo sát từ giáo viên Trương Văn Có.</p>
                  </div>

                  <div className="my-2 p-5 bg-slate-50 border border-slate-150 rounded-2xl flex flex-col items-center min-w-[200px]" id="score-counter-widget">
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">ĐIỂM SỐ TRẢ LỜI</span>
                    <span className="text-4xl font-mono font-black text-indigo-600 mt-1">{score} / {activeQuizQuestions.length}</span>
                    <span className="text-[10px] text-slate-500 font-medium mt-1">Đúng {score * 20}% tổng số câu hỏi</span>
                  </div>

                  <p className="text-sm font-semibold text-slate-700 leading-relaxed font-sans max-w-md">
                    {getMotivationalFeedback(score)}
                  </p>

                  <button
                    onClick={handleRestartQuiz}
                    className="mt-2 py-3 px-6 bg-slate-900 text-white font-extrabold rounded-2xl hover:bg-indigo-950 cursor-pointer shadow-md inline-flex items-center gap-2 text-sm transition-all"
                  >
                    <RefreshCw className="w-4 h-4" /> Làm Lại Thử Thách Mới
                  </button>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ==================== TAB 7: GHI NHỚ & TÍNH TOÁN (FORMULAS) ==================== */}
        {activeTab === ActiveTab.MEMORIZE && (
          <div className="flex flex-col gap-6" id="view-memorization font-sans">
            {/* Split row: Memory notes on left, STEM Calculator on right */}
            <div className="flex flex-col gap-6">
              {/* Formula and indices notes card layout */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {/* Triangular cheatsheet */}
                <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-xs flex flex-col gap-3">
                  <h4 className="font-display font-bold text-slate-950 text-sm sm:text-base flex items-center gap-1.5 text-indigo-700 border-b border-rose-100 pb-2">
                    🔻 LĂNG TRỤ ĐỨNG TAM GIÁC (TOÁN 8)
                  </h4>
                  <ul className="text-xs sm:text-sm text-slate-600 flex flex-col gap-2 leading-relaxed">
                    <li>🔹 <b>Đỉnh:</b> 6 đỉnh gồm 2 nhóm kề đáy song song.</li>
                    <li>🔹 <b>Cạnh đáy:</b> 6 cạnh phân chia thành hai đáy đối xứng bằng phẳng.</li>
                    <li>🔹 <b>Cạnh bên:</b> 3 cạnh song song, bằng nhau và đóng vai trò vách ngăn đứng.</li>
                    <li>🔹 <b>Chiều cao h:</b> Bằng đúng độ dài cạnh bên bất kỳ của nó.</li>
                    <li>🔹 <b>Mặt bên:</b> 3 mặt bên xung quanh có cấu trúc HÌNH CHỮ NHẬT vuông đứng.</li>
                  </ul>
                </div>

                {/* Quadrangular cheatsheet */}
                <div className="bg-white p-5 rounded-3xl border border-slate-100 shadow-xs flex flex-col gap-3">
                  <h4 className="font-display font-bold text-slate-950 text-sm sm:text-base flex items-center gap-1.5 text-indigo-700 border-b border-rose-100 pb-2">
                    🟦 LĂNG TRỤ ĐỨNG TỨ GIÁC (TOÁN 8)
                  </h4>
                  <ul className="text-xs sm:text-sm text-slate-600 flex flex-col gap-2 leading-relaxed">
                    <li>🔹 <b>Đỉnh:</b> 8 đỉnh gồm 2 nhóm kề đáy song song.</li>
                    <li>🔹 <b>Cạnh đáy:</b> 8 cạnh đáy phân bổ đối sánh giữa hai đáy.</li>
                    <li>🔹 <b>Cạnh bên:</b> 4 cạnh phẳng song song thể hiện ranh giới trụ đứng.</li>
                    <li>🔹 <b>Chiều cao h:</b> Bằng đúng chiều cao góc phẳng vuông đứng.</li>
                    <li>🔹 <b>Mặt bên:</b> 4 mặt bên bọc kín tất cả đều có dạng HÌNH CHỮ NHẬT.</li>
                  </ul>
                </div>
              </div>

              {/* Formula Cards Block */}
              <div className="bg-gradient-to-r from-indigo-900 to-slate-900 text-white p-5 sm:p-6 md:p-8 rounded-3xl" id="formulas-notebook">
                <h4 className="font-display font-black text-base sm:text-lg mb-4 text-center text-amber-300">
                  📚 CÔNG THỨC QUY CHUẨN LĂNG TRỤ LỚP 8
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-slate-950/40 p-4 rounded-2xl border border-indigo-500/20 text-center">
                    <span className="text-xs text-indigo-200 tracking-wider">DIỆN TÍCH XUNG QUANH</span>
                    <p className="text-lg font-mono font-bold text-white mt-1.5">S_xq = C_đáy × h</p>
                    <p className="text-[10px] text-slate-300 mt-1 leading-normal font-sans">Chu vi đáy (tổng các cạnh đáy) nhân với chiều cao h của lăng trụ.</p>
                  </div>

                  <div className="bg-slate-950/40 p-4 rounded-2xl border border-indigo-500/20 text-center">
                    <span className="text-xs text-indigo-200 tracking-wider">DIỆN TÍCH TOÀN PHẦN</span>
                    <p className="text-lg font-mono font-bold text-white mt-1.5">S_tp = S_xq + 2 × S_đáy</p>
                    <p className="text-[10px] text-slate-300 mt-1 leading-normal font-sans">Tổng diện tích xung quanh cộng với tổng diện tích của hai mặt đáy.</p>
                  </div>

                  <div className="bg-slate-950/40 p-4 rounded-2xl border border-indigo-500/20 text-center">
                    <span className="text-xs text-indigo-200 tracking-wider">THỂ TÍCH KHỐI LĂNG TRỤ</span>
                    <p className="text-lg font-mono font-bold text-white mt-1.5">V = S_đáy × h</p>
                    <p className="text-[10px] text-slate-300 mt-1 leading-normal font-sans">Diện tích mặt phẳng đáy nhân với chiều cao h.</p>
                  </div>
                </div>
              </div>

              {/* STEM Interactive Calculator Solver */}
              <PrismCalculator />
            </div>
          </div>
        )}
      </main>

      {/* FOOTER AREA */}
      <footer className="mt-auto bg-slate-900 text-slate-400 border-t border-slate-800 text-center py-6 text-xs font-sans" id="main-footer">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p>© 2026 Học Liệu Số Toán Học Lớp 8 • Thiết kế tối ưu STEM Giáo Dục THCS.</p>
          <div className="flex gap-2">
            <span className="bg-slate-800 py-1 px-3 rounded-full text-slate-300 font-mono text-[10px]">HTML5 / CSS3 / ES6 / React v19</span>
            <span className="bg-indigo-950 py-1 px-3 rounded-full text-indigo-300 font-mono text-[10px]">Trực Quan 3D SVG</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
