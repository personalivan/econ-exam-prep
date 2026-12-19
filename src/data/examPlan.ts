// Структура вступительного испытания — по программе РЭУ им. Г.В. Плеханова (Москва, 2026)
// «Экономика и управление» для 38.04.01 Экономика, 38.04.02 Менеджмент, 38.04.08 Финансы и кредит

export const EXAM = {
  form: 'Тестирование (один верный ответ в каждом задании)',
  totalQuestions: 29,
  totalMinutes: 135,
  maxScore: 100,
  groups: [
    {
      group: 'A' as const,
      count: 17,
      pointsEach: 2,
      pointsTotal: 34,
      numbers: 'задания 1–17',
      desc: 'Понятийно-категориальный аппарат, определения, классификации, принципы. Задания закрытого типа: выбрать один верный ответ.',
    },
    {
      group: 'B' as const,
      count: 6,
      pointsEach: 5,
      pointsTotal: 30,
      numbers: 'задания 18–23',
      desc: 'Расчётные задачи в 1–2 действия, применение стандартных формул и методик, анализ условия.',
    },
    {
      group: 'V' as const,
      count: 6,
      pointsEach: 6,
      pointsTotal: 36,
      numbers: 'задания 24–29',
      desc: 'Комплексные задачи: знания из разных разделов, нестандартные формулировки, избыточные данные, логические цепочки.',
    },
  ],
};

export const TOPIC_SECTIONS: { range: [number, number]; section: 'econ' | 'mgmt' | 'fin' }[] = [
  { range: [1, 15], section: 'econ' },
  { range: [16, 24], section: 'mgmt' },
  { range: [25, 29], section: 'fin' },
];
