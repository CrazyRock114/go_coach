// 围棋课程数据 - 基于500课程序化生成系统
import { LearningLevel, CourseLesson } from './types';
import { generateAllLessons } from './lessons-generator';

// ==================== 学习阶段定义 ====================

const LEVEL_DEFS = [
  { id: 'lv1-basics', name: '围棋入门', shortName: 'Lv.1', description: '从零开始认识围棋', icon: '🎯', color: '#4CAF50' },
  { id: 'lv2-capture-basic', name: '吃子技巧·初级', shortName: 'Lv.2', description: '学习基本吃子手法', icon: '⚔️', color: '#2196F3' },
  { id: 'lv3-capture-mid', name: '吃子技巧·中级', shortName: 'Lv.3', description: '进阶吃子技巧与战术', icon: '🗡️', color: '#3F51B5' },
  { id: 'lv4-capture-adv', name: '吃子技巧·高级', shortName: 'Lv.4', description: '高级吃子与弃子战术', icon: '🛡️', color: '#673AB7' },
  { id: 'lv5-tesuji-intro', name: '手筋入门', shortName: 'Lv.5', description: '围棋中的巧妙手法', icon: '✨', color: '#E91E63' },
  { id: 'lv6-tesuji-mid1', name: '手筋进阶·上', shortName: 'Lv.6', description: '进阶手筋技巧', icon: '💫', color: '#F44336' },
  { id: 'lv7-tesuji-mid2', name: '手筋进阶·下', shortName: 'Lv.7', description: '手筋综合实战', icon: '🔥', color: '#FF5722' },
  { id: 'lv8-life-death-basic', name: '死活基础', shortName: 'Lv.8', description: '棋子的死活判定', icon: '💀', color: '#795548' },
  { id: 'lv9-life-death-mid1', name: '死活进阶·上', shortName: 'Lv.9', description: '角部与边部死活', icon: '⚔️', color: '#607D8B' },
  { id: 'lv10-life-death-mid2', name: '死活进阶·下', shortName: 'Lv.10', description: '中腹死活与对杀', icon: '🎯', color: '#009688' },
  { id: 'lv11-joseki-intro', name: '定式入门', shortName: 'Lv.11', description: '角部的基本定式', icon: '📖', color: '#00BCD4' },
  { id: 'lv12-joseki-mid1', name: '定式进阶·上', shortName: 'Lv.12', description: '定式变化与选择', icon: '📚', color: '#03A9F4' },
  { id: 'lv13-joseki-mid2', name: '定式进阶·下', shortName: 'Lv.13', description: '定式后续与高级定式', icon: '📜', color: '#2196F3' },
  { id: 'lv14-opening', name: '布局基础', shortName: 'Lv.14', description: '布局的原理与常见型', icon: '🏗️', color: '#8BC34A' },
  { id: 'lv15-midgame-basic', name: '中盘战术·初级', shortName: 'Lv.15', description: '中盘攻防基础', icon: '🏰', color: '#CDDC39' },
  { id: 'lv16-midgame-mid', name: '中盘战术·中级', shortName: 'Lv.16', description: '中盘高级战术', icon: '👑', color: '#FFC107' },
  { id: 'lv17-endgame', name: '收官基础', shortName: 'Lv.17', description: '收官的技巧与计算', icon: '🏆', color: '#FF9800' },
  { id: 'lv18-comprehensive', name: '综合实战', shortName: 'Lv.18', description: '综合实战与提高', icon: '🎓', color: '#FF5722' },
];

// ==================== 生成所有课程数据 ====================

const generatedLessons = generateAllLessons();

const levelIdMap: Record<string, string> = {
  lv1: 'lv1-basics',
  lv2: 'lv2-capture-basic',
  lv3: 'lv3-capture-mid',
  lv4: 'lv4-capture-adv',
  lv5: 'lv5-tesuji-intro',
  lv6: 'lv6-tesuji-mid1',
  lv7: 'lv7-tesuji-mid2',
  lv8: 'lv8-life-death-basic',
  lv9: 'lv9-life-death-mid1',
  lv10: 'lv10-life-death-mid2',
  lv11: 'lv11-joseki-intro',
  lv12: 'lv12-joseki-mid1',
  lv13: 'lv13-joseki-mid2',
  lv14: 'lv14-opening',
  lv15: 'lv15-midgame-basic',
  lv16: 'lv16-midgame-mid',
  lv17: 'lv17-endgame',
  lv18: 'lv18-comprehensive',
};

// 将生成课程的 level 字段从 'lv1' 映射为实际的 levelId
function mapLevelId(lessons: CourseLesson[], targetLevelId: string): CourseLesson[] {
  return lessons.map(l => ({ ...l, level: targetLevelId }));
}

// ==================== 构建课程等级 ====================

export const COURSE_LEVELS: LearningLevel[] = LEVEL_DEFS.map((def, index) => {
  const lvKey = `lv${index + 1}`;
  const lessons = generatedLessons[lvKey] || [];
  return {
    ...def,
    lessons: mapLevelId(lessons, def.id),
  };
});

// ==================== 导出 ====================

export const ALL_COURSE_LESSONS: CourseLesson[] = COURSE_LEVELS.flatMap(l => l.lessons);

// 根据阶段ID获取课程
export function getLessonsByLevel(levelId: string): CourseLesson[] {
  const level = COURSE_LEVELS.find(l => l.id === levelId);
  return level?.lessons || [];
}

// 获取所有已完成的课程ID列表
export const COMPLETED_LESSONS: string[] = [];

// 获取下一个未完成的课程
export function getNextLesson(currentLessonId?: string): CourseLesson | null {
  const allLessons = COURSE_LEVELS.flatMap(l => l.lessons);
  if (!currentLessonId) {
    return allLessons[0] || null;
  }

  const currentIndex = allLessons.findIndex(l => l.id === currentLessonId);
  if (currentIndex === -1 || currentIndex === allLessons.length - 1) {
    return null;
  }

  return allLessons[currentIndex + 1];
}

// 获取上一个课程
export function getPreviousLesson(currentLessonId: string): CourseLesson | null {
  const allLessons = COURSE_LEVELS.flatMap(l => l.lessons);
  const currentIndex = allLessons.findIndex(l => l.id === currentLessonId);
  if (currentIndex <= 0) {
    return null;
  }

  return allLessons[currentIndex - 1];
}
