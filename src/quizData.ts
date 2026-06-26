import { QuizQuestion } from './types';

export const triangularQuizQuestions: QuizQuestion[] = [
  {
    id: 1,
    text: 'Câu 1: Hình lăng trụ đứng tam giác có tất cả bao nhiêu đỉnh, bao nhiêu cạnh và bao nhiêu mặt?',
    options: [
      'A. 6 đỉnh, 9 cạnh, 5 mặt',
      'B. 5 đỉnh, 8 cạnh, 5 mặt',
      'C. 6 đỉnh, 8 cạnh, 6 mặt',
      'D. 8 đỉnh, 12 cạnh, 6 mặt'
    ],
    correctAnswerIndex: 0, // A
    explanation: 'Hình lăng trụ đứng tam giác có 6 đỉnh (3 ở đáy trên, 3 ở đáy dưới), 9 cạnh (6 cạnh đáy, 3 cạnh bên) và 5 mặt (2 mặt đáy là tam giác, 3 mặt bên là hình chữ nhật).'
  },
  {
    id: 2,
    text: 'Câu 2: Các mặt bên của hình lăng trụ đứng tam giác có mối liên hệ như thế nào với hai mặt phẳng đáy?',
    options: [
      'A. Song song với hai mặt phẳng đáy',
      'B. Vuông góc với hai mặt phẳng đáy',
      'C. Trùng nhau tại các cạnh bên',
      'D. Cắt nhau tạo thành góc nhọn 45 độ'
    ],
    correctAnswerIndex: 1, // B
    explanation: 'Trong lăng trụ đứng tam giác, các cạnh bên song song và vuông góc với hai đáy, kéo theo các mặt bên (là các hình chữ nhật) vuông góc với hai mặt phẳng đáy.'
  },
  {
    id: 3,
    text: 'Câu 3: Trong hình lăng trụ đứng tam giác, chiều cao h của lăng trụ được xác định như thế nào?',
    options: [
      'A. Là độ dài của trung tuyến đáy tam giác',
      'B. Là khoảng cách từ trọng tâm đáy trên đến trọng tâm đáy dưới',
      'C. Là độ dài của một cạnh bên',
      'D. Là chu vi của một mặt bên hình chữ nhật'
    ],
    correctAnswerIndex: 2, // C
    explanation: 'Trong lăng trụ đứng, các cạnh bên song song và bằng nhau, đồng thời vuông góc với hai mặt đáy. Độ dài của một cạnh bên (ví dụ: AA\', BB\', CC\') chính là chiều cao h của lăng trụ.'
  },
  {
    id: 4,
    text: 'Câu 4 (Diện tích xung quanh): Một chiếc đèn kéo quân có dạng hình lăng trụ đứng tam giác đều với độ dài cạnh đáy bằng 8 cm, chiều cao của lăng trụ bằng 15 cm. Hãy tính diện tích xung quanh (S_xq) của chiếc đèn này.',
    options: [
      'A. 120 cm²',
      'B. 240 cm²',
      'C. 360 cm²',
      'D. 480 cm²'
    ],
    correctAnswerIndex: 2, // C
    explanation: 'Chu vi đáy của tam giác đều: C = 8 + 8 + 8 = 24 cm. Diện tích xung quanh: S_xq = C * h = 24 * 15 = 360 cm².',
    hintFormula: 'S_xq = C_đáy × h',
    hintSteps: [
      'Bước 1: Vì lều/đèn là hình lăng trụ đứng tam giác đều nên đáy là tam giác đều có cạnh 8 cm.',
      'Bước 2: Tính chu vi đáy: C_đáy = 3 × cạnh = 3 × 8 = 24 cm.',
      'Bước 3: Áp dụng công thức tính diện tích xung quanh: S_xq = C_đáy × h = 24 × 15 = 360 cm².'
    ]
  },
  {
    id: 5,
    text: 'Câu 5 (Thể tích đời sống): Một chiếc lều du lịch có dạng hình lăng trụ đứng tam giác. Hai mặt đầu hồi là hai tam giác vuông có hai cạnh góc vuông dài 1,2 m và 1,6 m; chiều sâu của lều (chiều dài cạnh bên lăng trụ) bằng 2,5 m. Tính thể tích không gian chứa khí bên trong chiếc lều.',
    options: [
      'A. 2,4 m³',
      'B. 4,8 m³',
      'C. 1,2 m³',
      'D. 3,6 m³'
    ],
    correctAnswerIndex: 0, // A
    explanation: 'Diện tích tam giác vuông đáy: S_đáy = (1,2 × 1,6) / 2 = 0,96 m². Thể tích chiếc lều lăng trụ đứng: V = S_đáy × h = 0,96 × 2,5 = 2,4 m³.',
    hintFormula: 'V = S_đáy × h  và  S_đáy = (a × b) / 2',
    hintSteps: [
      'Bước 1: Đáy lều là tam giác vuông có cạnh 1,2 m và 1,6 m. Tính diện tích đáy: S_đáy = (1,2 × 1,6) / 2 = 0,96 m².',
      'Bước 2: Chiều sâu lều chính là chiều cao lăng trụ: h = 2,5 m.',
      'Bước 3: Áp dụng công thức tính thể tích lăng trụ đứng: V = S_đáy × h = 0,96 × 2,5 = 2,4 m³.'
    ]
  }
];

export const quadrangularQuizQuestions: QuizQuestion[] = [
  {
    id: 1,
    text: 'Câu 1: Hình lăng trụ đứng tứ giác có tất cả bao nhiêu đỉnh, bao nhiêu cạnh và bao nhiêu mặt?',
    options: [
      'A. 6 đỉnh, 9 cạnh, 5 mặt',
      'B. 8 đỉnh, 12 cạnh, 6 mặt',
      'C. 8 đỉnh, 10 cạnh, 6 mặt',
      'D. 10 đỉnh, 15 cạnh, 7 mặt'
    ],
    correctAnswerIndex: 1, // B
    explanation: 'Hình lăng trụ đứng tứ giác có 8 đỉnh (4 đỉnh đáy trên, 4 đỉnh đáy dưới), 12 cạnh (8 cạnh ở hai đáy, 4 cạnh bên) và có 6 mặt (2 mặt đáy tứ giác, 4 mặt bên là hình chữ nhật).'
  },
  {
    id: 2,
    text: 'Câu 2: Hai mặt đáy của một hình lăng trụ đứng tứ giác nằm ở hai mặt phẳng có vị trí tương đối như thế nào với nhau?',
    options: [
      'A. Song song với nhau',
      'B. Cắt nhau vuông góc',
      'C. Trùng khít lên nhau',
      'D. Chéo nhau chênh vênh'
    ],
    correctAnswerIndex: 0, // A
    explanation: 'Theo định nghĩa, hai mặt đáy của lăng trụ đứng luôn nằm ở hai mặt phẳng song song với nhau và là hai đa giác bằng nhau.'
  },
  {
    id: 3,
    text: 'Câu 3: Những hình khối quen thuộc nào sau đây thực chất chính là trường hợp đặc biệt của hình lăng trụ đứng tứ giác?',
    options: [
      'A. Hình nón và hình trụ tròn đại số',
      'B. Hình lập phương và hình hộp chữ nhật',
      'C. Hình chóp tam giác đều và hình chóp tứ giác',
      'D. Hình bát diện đều không gian 3D'
    ],
    correctAnswerIndex: 1, // B
    explanation: 'Hình hộp chữ nhật (đáy là hình chữ nhật) và hình lập phương (đáy là hình vuông, chiều cao bằng cạnh đáy) chính là hai lăng trụ đứng tứ giác đặc biệt.'
  },
  {
    id: 4,
    text: 'Câu 4 (Diện tích xung quanh): Một hộp bút sáp màu có dạng lăng trụ đứng tứ giác, đáy là hình thoi có chu vi bằng 20 cm, chiều cao của lăng trụ bằng 12 cm. Hãy tính diện tích xung quanh (S_xq) của hộp bút màu.',
    options: [
      'A. 120 cm²',
      'B. 240 cm²',
      'C. 60 cm²',
      'D. 300 cm²'
    ],
    correctAnswerIndex: 1, // B
    explanation: 'Vì chu vi đáy của hình thoi là C = 20 cm, chiều cao h = 12 cm. Diện tích xung quanh: S_xq = C * h = 20 * 12 = 240 cm².',
    hintFormula: 'S_xq = C_đáy × h',
    hintSteps: [
      'Bước 1: Chú ý đề bài đã cho trực tiếp chu vi đáy hình thoi là C_đáy = 20 cm.',
      'Bước 2: Xác định chiều cao của lăng trụ đứng: h = 12 cm.',
      'Bước 3: Sử dụng công thức tính diện tích xung quanh: S_xq = C_đáy × h = 20 × 12 = 240 cm².'
    ]
  },
  {
    id: 5,
    text: 'Câu 5 (Thể tích đời sống): Một bể cá có dạng hình lăng trụ đứng tứ giác, đáy là hình chữ nhật có chiều rộng 30 cm, chiều dài 50 cm, và chiều cao bể cá là 40 cm. Để đổ nước vào đầy bể cá này, ta cần dùng bao nhiêu lít nước? (Biết 1 lít = 1 dm³)',
    options: [
      'A. 60 lít',
      'B. 120 lít',
      'C. 60 000 lít',
      'D. 12 lít'
    ],
    correctAnswerIndex: 0, // A
    explanation: 'Diện tích đáy bể cá: S_đáy = 30 × 50 = 1 500 cm². Thể tích của bể cá: V = S_đáy × h = 1 500 × 40 = 60 000 cm³. Đổi đơn vị: V = 60 000 cm³ = 60 dm³ = 60 lít nước.',
    hintFormula: 'V = S_đáy × h = (Dài × Rộng) × Cao',
    hintSteps: [
      'Bước 1: Tính diện tích đáy của bể cá (hình chữ nhật): S_đáy = Dài × Rộng = 50 × 30 = 1 500 cm².',
      'Bước 2: Tính thể tích bể cá theo cm³: V = S_đáy × h = 1 500 × 40 = 60 000 cm³.',
      'Bước 3: Đổi từ cm³ sang dm³ (lít), biết rằng 1 lít = 1 dm³ = 1 000 cm³. Do đó: V = 60 000 / 1 000 = 60 lít.'
    ]
  }
];
