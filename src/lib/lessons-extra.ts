// 课程扩展数据 - 为每个等级追加更多课程
import { CourseLesson } from './types';

// ==================== Lv.1 入门基础 扩展 ====================
export const lv1Extra: CourseLesson[] = [
  {
    id: 'lv1-6', number: 6, title: '真眼与假眼',
    description: '学习区分真眼和假眼',
    duration: '15分钟', difficulty: 1, level: 'lv1',
    objectives: ['理解真眼的定义', '学会辨别假眼', '知道真眼是活棋的基础'],
    keyPoints: ['真眼是被己方棋子完全包围的空点', '假眼是看起来像眼但对方可以破坏的空点', '一块棋至少需要两个真眼才能活'],
    content: [
      { type: 'theory', title: '什么是真眼', content: '真眼是指一个空点四周的相邻交叉点全部被己方棋子占据，对方无法在该点落子的眼位。真眼是判断活棋的根本依据。' },
      { type: 'theory', title: '什么是假眼', content: '假眼是看起来像眼，但对方可以通过提子等手段破坏的眼位。假眼不能算作活棋的眼位，一块棋只有假眼仍然会被吃。' },
      { type: 'theory', title: '判断方法', content: '判断真眼假眼的关键：看空点对角方向的控制。中间的眼四个方向都控制就是真眼；边上的眼两个对角控制就是真眼；角上的眼一个对角控制就是真眼。' },
      { type: 'summary', title: '小结', content: '真眼是活棋的根本，假眼不可靠。判断真眼要看空点周围所有对角是否被己方控制。' },
    ],
  },
  {
    id: 'lv1-7', number: 7, title: '棋子的效率',
    description: '学习如何提高每一手棋的效率',
    duration: '15分钟', difficulty: 1, level: 'lv1',
    objectives: ['理解棋子效率的概念', '学会避免重复下子', '知道每一手棋都有价值'],
    keyPoints: ['效率高的棋子影响范围大', '重复下子是低效率的表现', '好形效率高，愚形效率低'],
    content: [
      { type: 'theory', title: '什么是棋子效率', content: '棋子效率是指每一手棋所发挥的作用大小。同样一手棋，有的能影响全局，有的只作用于局部，效率差别很大。' },
      { type: 'theory', title: '避免重复', content: '重复下子是指在自己已经控制的区域再次落子，这样做效率很低。应该把棋子下到更需要的地方去。' },
      { type: 'theory', title: '好形与愚形', content: '好形如拆二、小飞等，棋子之间配合紧密又不过于密集。愚形如空三角等，棋子扎堆效率低下。' },
      { type: 'summary', title: '小结', content: '提高效率是围棋的核心思想之一。每一手都要思考：这手棋的价值在哪里？有没有更重要的地方？' },
    ],
  },
  {
    id: 'lv1-8', number: 8, title: '数气与对杀基础',
    description: '学习数气的方法和简单的对杀',
    duration: '20分钟', difficulty: 1, level: 'lv1',
    objectives: ['学会正确数气', '理解对杀的概念', '掌握简单对杀的判断'],
    keyPoints: ['气是棋子生存的根本', '对杀是双方比气的战斗', '气多的一方在对杀中获胜'],
    content: [
      { type: 'theory', title: '如何数气', content: '数气时要数整个连通块的气，而不是单个棋子的气。一组相连的棋子共享所有气，这是对杀判断的基础。' },
      { type: 'theory', title: '什么是对杀', content: '对杀是指双方棋子互相包围，谁先提掉对方谁就获胜的局面。对杀的结果取决于双方气数的多少。' },
      { type: 'theory', title: '对杀判断', content: '对杀的基本判断：气多的一方获胜。如果双方气数相同，先下的一方获胜。有公气时情况更复杂。' },
      { type: 'summary', title: '小结', content: '数气是对杀判断的基础。记住：气多胜、同气先手胜。公气会让对杀更复杂，需要具体分析。' },
    ],
  },
  {
    id: 'lv1-9', number: 9, title: '入门综合练习',
    description: '综合运用入门知识',
    duration: '20分钟', difficulty: 1, level: 'lv1',
    objectives: ['综合运用气、提子、连接等知识', '通过练习巩固入门概念', '为下一阶段学习做准备'],
    keyPoints: ['综合运用各种入门知识', '实战中要灵活运用规则', '基础扎实才能进阶'],
    content: [
      { type: 'theory', title: '知识回顾', content: '回顾本阶段学到的所有入门知识：规则、气与提子、禁入与打劫、连接与分断、真眼假眼、棋子效率、数气对杀。' },
      { type: 'theory', title: '综合练习要点', content: '在实际对局中，各种概念是交织在一起的。一手棋可能同时涉及连接、叫吃和效率。要学会综合考虑。' },
      { type: 'summary', title: '小结', content: '入门阶段是围棋学习的基础。掌握了这些基本概念，就可以开始学习具体的吃子技巧了。' },
    ],
  },
];

// ==================== Lv.2 吃子技巧·初级 扩展 ====================
export const lv2Extra: CourseLesson[] = [
  {
    id: 'lv2-6', number: 6, title: '双叫吃——一箭双雕',
    description: '学习同时叫吃两块棋的技巧',
    duration: '20分钟', difficulty: 1, level: 'lv2',
    objectives: ['理解双叫吃的概念', '学会制造双叫吃', '掌握双叫吃的应对方法'],
    keyPoints: ['双叫吃是同时叫吃对方两块棋', '对方只能救一块，另一块被提', '双叫吃的关键在于找到两块棋的共同要点'],
    content: [
      { type: 'theory', title: '什么是双叫吃', content: '双叫吃是指一手棋同时叫吃对方两块棋。由于对方只能选择救其中一块，另一块必然被提。双叫吃是非常高效的吃子手段。' },
      { type: 'theory', title: '如何制造双叫吃', content: '寻找对方两块棋之间的空点，在该点落子后同时叫吃两块。关键是要能识别两块棋共享的邻点。' },
      { type: 'theory', title: '避免被双叫吃', content: '在布局和战斗中要注意自己的棋不要形成被双叫吃的形状。连接自己的棋子是避免被双叫吃的有效方法。' },
      { type: 'summary', title: '小结', content: '双叫吃是高效的吃子技巧，一手棋就能吃掉一块。要多加练习识别和制造双叫吃的机会。' },
    ],
  },
  {
    id: 'lv2-7', number: 7, title: '边角吃子',
    description: '学习利用边角特殊性吃子',
    duration: '20分钟', difficulty: 1, level: 'lv2',
    objectives: ['理解边角棋子气少的特点', '学会利用边角优势吃子', '注意边角战斗的特殊性'],
    keyPoints: ['边上的棋子天然少气', '角上的棋子更少气', '利用边角优势可以轻松吃子'],
    content: [
      { type: 'theory', title: '边角的特殊性', content: '边上的棋子只有3口气（中间棋子有4口），角上的棋子只有2口气。利用这个特点，在边角附近更容易吃掉对方。' },
      { type: 'theory', title: '边上吃子技巧', content: '在边上，只要从两侧夹击，对方就很难逃跑。配合边线作为天然屏障，用更少的棋子就能吃掉对方。' },
      { type: 'summary', title: '小结', content: '边角是吃子的有利位置。记住边角棋子少气的特点，在边角战斗中争取主动。' },
    ],
  },
  {
    id: 'lv2-8', number: 8, title: '吃子技巧·初级综合二',
    description: '综合运用各种初级吃子技巧',
    duration: '25分钟', difficulty: 2, level: 'lv2',
    objectives: ['综合运用叫吃、抱吃、门吃、征子、枷吃等', '在实战中选择正确的吃子方法', '提高吃子的敏锐度'],
    keyPoints: ['吃子方法要灵活选择', '征子不利时要考虑枷吃', '双叫吃是最有效率的吃子方式'],
    content: [
      { type: 'theory', title: '吃子方法的选择', content: '面对不同的棋形，要选择最合适的吃子方法。叫吃最简单但对方可能逃跑；征子效率高但要注意征子路径；枷吃稳健但需要远距离配合。' },
      { type: 'theory', title: '实战要点', content: '吃子不是目的，而是手段。在吃子和全局发展之间要取得平衡。有时候放弃吃子去抢占大场是更好的选择。' },
      { type: 'summary', title: '小结', content: '初级吃子技巧是围棋战斗的基础。熟练掌握后，可以更自信地进行对局。' },
    ],
  },
];

// ==================== Lv.3 吃子技巧·中级 扩展 ====================
export const lv3Extra: CourseLesson[] = [
  {
    id: 'lv3-6', number: 6, title: '扑——舍小取大',
    description: '学习扑的技巧',
    duration: '20分钟', difficulty: 2, level: 'lv3',
    objectives: ['理解扑的概念', '学会运用扑的手筋', '知道扑和倒扑的区别'],
    keyPoints: ['扑是故意送子让对方提', '提后气反而更紧', '扑常用于破眼和制造叫吃'],
    content: [
      { type: 'theory', title: '什么是扑', content: '扑是故意在对方虎口送一子让对方提，提之后对方气更紧，从而达到叫吃或破眼的目的。扑是一种"将欲取之，必先予之"的高级技巧。' },
      { type: 'theory', title: '扑的应用', content: '扑主要用于：1) 破坏对方眼位；2) 制造接不归；3) 使对方气紧后叫吃。扑的关键是计算提子后的形状。' },
      { type: 'summary', title: '小结', content: '扑是围棋中重要的手筋之一。看似送子，实则是为了更大的收获。计算提子后的变化是运用扑的关键。' },
    ],
  },
  {
    id: 'lv3-7', number: 7, title: '挖——中间突破',
    description: '学习挖的技巧',
    duration: '20分钟', difficulty: 2, level: 'lv3',
    objectives: ['理解挖的概念', '学会在对方棋子间挖入', '掌握挖后的后续手段'],
    keyPoints: ['挖是插入对方两子之间', '挖常用于切断和制造弱点', '挖后要计算对方最强抵抗'],
    content: [
      { type: 'theory', title: '什么是挖', content: '挖是指在对方两子之间的空点落子，形成突破。挖入后可以切断对方联络，或者制造对方弱点。' },
      { type: 'theory', title: '挖的应用', content: '挖主要用于：1) 切断对方连接；2) 制造双叫吃；3) 使对方形成愚形。挖入后要注意对方的反击。' },
      { type: 'summary', title: '小结', content: '挖是突破对方防线的重要手段。在对方两子之间插入，往往能收到意想不到的效果。' },
    ],
  },
  {
    id: 'lv3-8', number: 8, title: '吃子技巧·中级综合二',
    description: '综合运用中级吃子技巧',
    duration: '25分钟', difficulty: 3, level: 'lv3',
    objectives: ['综合运用征子、枷吃、倒扑、接不归、扑、挖', '在实战中灵活选择吃子方法', '提高局部计算力'],
    keyPoints: ['各种技巧要融会贯通', '计算时考虑对方最强应手', '吃子要有全局观'],
    content: [
      { type: 'theory', title: '技巧综合', content: '征子、枷吃、倒扑、接不归、扑、挖等技巧在实际对局中经常交替使用。一个局部可能需要多种技巧配合才能完成。' },
      { type: 'theory', title: '选择策略', content: '面对不同局面：征子有利时优先征子；征子不利时考虑枷吃；对方气紧时考虑倒扑或扑；对方连接薄弱时考虑挖。' },
      { type: 'summary', title: '小结', content: '中级吃子技巧的关键是灵活运用。不是记住所有手法，而是在正确的时候选择正确的方法。' },
    ],
  },
];

// ==================== Lv.4 吃子技巧·高级 扩展 ====================
export const lv4Extra: CourseLesson[] = [
  {
    id: 'lv4-6', number: 6, title: '滚打包收',
    description: '学习滚打包收的连续攻击手法',
    duration: '25分钟', difficulty: 3, level: 'lv4',
    objectives: ['理解滚打包收的概念', '学会连续叫吃的攻击方法', '掌握收气的技巧'],
    keyPoints: ['滚打是连续叫吃迫使对方凝聚', '包收是将对方棋子紧紧包围', '滚打包收经常配合使用'],
    content: [
      { type: 'theory', title: '什么是滚打包收', content: '滚打是指通过连续叫吃，迫使对方棋子向一个方向凝聚，形成愚形。包收是指利用厚势将对方紧紧包围，使其无法逃脱。两者常配合使用。' },
      { type: 'theory', title: '滚打的步骤', content: '滚打通常从叫吃开始，对方长后再次叫吃，如此反复，对方棋子越来越笨重，最终被吃或成为废子。' },
      { type: 'summary', title: '小结', content: '滚打包收是高级吃子技巧，通过连续攻击让对方越来越弱。计算滚打时要注意每一步叫吃后对方的应手。' },
    ],
  },
  {
    id: 'lv4-7', number: 7, title: '乌龟不出头',
    description: '学习让对手无法突围的封锁技巧',
    duration: '25分钟', difficulty: 3, level: 'lv4',
    objectives: ['理解封锁的概念', '学会不让对方突围的技巧', '掌握利用厚势封锁的方法'],
    keyPoints: ['封锁是让对方的棋无法出头', '厚壁是封锁的有力武器', '封锁后要考虑如何攻击被围之棋'],
    content: [
      { type: 'theory', title: '什么是乌龟不出头', content: '乌龟不出头是一种形象的比喻，指通过巧妙的封锁手段，让对方的一块棋像乌龟一样缩在壳里无法出头。这种技巧常见于中盘战斗。' },
      { type: 'theory', title: '封锁的方法', content: '封锁的关键是在对方出头方向上设置障碍。可以用的手段包括：飞封、跳封、压封等。选择哪种方法取决于具体的棋形。' },
      { type: 'summary', title: '小结', content: '封锁是中盘战斗的重要手段。让对方无法出头，就掌握了攻击的主动权。但要注意封锁不能过于勉强。' },
    ],
  },
  {
    id: 'lv4-8', number: 8, title: '吃子技巧·高级综合二',
    description: '综合运用高级吃子技巧',
    duration: '30分钟', difficulty: 4, level: 'lv4',
    objectives: ['综合运用扑、挖、点、长立、滚打、封锁等', '在复杂局面中发现吃子手筋', '提高深度计算能力'],
    keyPoints: ['高级技巧需要深度计算', '一手手筋可能改变整个局面', '计算时不要忽略任何可能'],
    content: [
      { type: 'theory', title: '综合运用', content: '高级吃子技巧往往需要多种手筋配合。一个看似普通的局面，可能隐藏着精妙的吃子手段。关键在于仔细计算。' },
      { type: 'theory', title: '发现手筋的方法', content: '发现手筋的步骤：1) 找到对方气紧的棋；2) 检查是否有叫吃后接不归的走法；3) 尝试扑、挖等非常规手段；4) 计算所有变化确认成立。' },
      { type: 'summary', title: '小结', content: '高级吃子技巧是围棋战斗的精华。培养发现手筋的直觉需要大量的练习和实战。' },
    ],
  },
];

// ==================== Lv.5 手筋入门 扩展 ====================
export const lv5Extra: CourseLesson[] = [
  {
    id: 'lv5-5', number: 5, title: '尖——坚实的一步',
    description: '学习尖的手筋',
    duration: '20分钟', difficulty: 2, level: 'lv5',
    objectives: ['理解尖的概念', '学会尖的应用', '知道尖和飞的区别'],
    keyPoints: ['尖是斜向相邻落子', '尖是最坚实的连接方式', '尖常用于出头和做活'],
    content: [
      { type: 'theory', title: '什么是尖', content: '尖是指在己方棋子的斜对角落子，形成对角相连。尖是最坚实的行棋方式之一，既保持联络又不会给对方留下弱点。' },
      { type: 'theory', title: '尖的应用', content: '尖主要用于：1) 向中央出头；2) 巩固根据地；3) 做活时确保眼位。尖虽然步幅不大，但非常稳健。' },
      { type: 'summary', title: '小结', content: '尖是稳健的行棋手法。在需要确保安全时，尖是最好的选择之一。' },
    ],
  },
  {
    id: 'lv5-6', number: 6, title: '跳——快速展开',
    description: '学习跳的手筋',
    duration: '20分钟', difficulty: 2, level: 'lv5',
    objectives: ['理解跳的概念', '学会跳的应用时机', '知道跳的风险和收益'],
    keyPoints: ['跳是隔一路落子', '跳速度快但有断点', '跳常用于布局展开'],
    content: [
      { type: 'theory', title: '什么是跳', content: '跳是指在己方棋子隔一路的位置落子，形成间隔连接。跳的速度比尖快，但可能被对方在中间刺断。' },
      { type: 'theory', title: '跳的时机', content: '跳适合在对方无法分断时使用。布局阶段，跳是快速展开的常用手段。战斗中，跳用于快速转移战场。' },
      { type: 'summary', title: '小结', content: '跳是速度与安全的平衡。在确保不会被分断的前提下，跳是高效的行棋方式。' },
    ],
  },
  {
    id: 'lv5-7', number: 7, title: '手筋入门综合二',
    description: '综合运用手筋入门技巧',
    duration: '25分钟', difficulty: 2, level: 'lv5',
    objectives: ['综合运用扳、虎、飞、尖、跳', '在实战中选择正确手筋', '培养棋形感觉'],
    keyPoints: ['手筋选择因局面而异', '好形是围棋的基本功', '手筋组合运用效果更佳'],
    content: [
      { type: 'theory', title: '手筋选择', content: '不同的局面需要不同的手筋：需要连接时用虎或尖；需要快速展开时用跳或飞；需要与对方接触时用扳。' },
      { type: 'theory', title: '实战要点', content: '手筋不是孤立的，常常需要组合使用。例如先扳再虎，先跳再飞等。组合手筋的效果往往大于单一手筋。' },
      { type: 'summary', title: '小结', content: '手筋入门阶段要掌握各种基本手筋的形状和应用时机。熟能生巧，多练习是关键。' },
    ],
  },
];

// ==================== Lv.6 手筋进阶·上 扩展 ====================
export const lv6Extra: CourseLesson[] = [
  {
    id: 'lv6-5', number: 5, title: '托——渗透之手',
    description: '学习托的手筋',
    duration: '20分钟', difficulty: 2, level: 'lv6',
    objectives: ['理解托的概念', '学会托的应用', '掌握托后的变化'],
    keyPoints: ['托是从下方渗透对方阵地', '托常用于侵消和试探', '托后要注意对方的反击'],
    content: [
      { type: 'theory', title: '什么是托', content: '托是指在对方棋子的下方落子，试图渗透或试探对方。托是一种轻灵的手法，常用于侵消对方厚势或试探对方应手。' },
      { type: 'theory', title: '托的应用', content: '托主要用于：1) 试探对方应手；2) 寻求腾挪；3) 侵消对方厚势。托后要准备好各种变化的应对。' },
      { type: 'summary', title: '小结', content: '托是轻灵的渗透手法。在对方阵地中寻找缝隙，用最小的代价获取最大的利益。' },
    ],
  },
  {
    id: 'lv6-6', number: 6, title: '碰——接触战法',
    description: '学习碰的手筋',
    duration: '20分钟', difficulty: 2, level: 'lv6',
    objectives: ['理解碰的概念', '学会碰的应用', '知道碰和靠的区别'],
    keyPoints: ['碰是紧贴对方落子', '碰用于试探和腾挪', '碰后要准备各种应对'],
    content: [
      { type: 'theory', title: '什么是碰', content: '碰是指紧贴对方棋子落子，与对方直接接触。碰是试探对方应手的常用手法，也是一种腾挪手段。' },
      { type: 'theory', title: '碰的应用', content: '碰常用于：1) 试探对方意图；2) 在对方阵型中制造混乱；3) 为后续攻击做准备。碰后根据对方的应对选择最佳下法。' },
      { type: 'summary', title: '小结', content: '碰是灵活的接触战法。通过直接接触对方，获取更多信息，从而决定后续策略。' },
    ],
  },
  {
    id: 'lv6-7', number: 7, title: '手筋进阶·上综合二',
    description: '综合运用手筋进阶技巧',
    duration: '25分钟', difficulty: 3, level: 'lv6',
    objectives: ['综合运用夹、靠、退、托、碰', '在实战中灵活运用手筋', '提高战斗计算力'],
    keyPoints: ['手筋要因时而用', '接触战中的手筋尤其重要', '计算力是手筋运用的基础'],
    content: [
      { type: 'theory', title: '技巧综合', content: '夹、靠、退、托、碰都是接触战中的手筋。在实际战斗中，这些手筋往往需要配合使用，形成一套完整的攻击或防守体系。' },
      { type: 'theory', title: '选择策略', content: '在接触战中：想切断对方用夹；想压缩对方用靠；想安全联络用退；想渗透用托；想试探用碰。' },
      { type: 'summary', title: '小结', content: '手筋进阶的关键是在实战中灵活运用。根据不同局面选择最合适的手筋，才能发挥最大效果。' },
    ],
  },
];

// ==================== Lv.7 手筋进阶·下 扩展 ====================
export const lv7Extra: CourseLesson[] = [
  {
    id: 'lv7-5', number: 5, title: '跨——越过障碍',
    description: '学习跨的手筋',
    duration: '20分钟', difficulty: 3, level: 'lv7',
    objectives: ['理解跨的概念', '学会跨的应用', '掌握跨和断的配合'],
    keyPoints: ['跨是越过对方棋子落子', '跨常用于切断对方联络', '跨后往往伴随断的手筋'],
    content: [
      { type: 'theory', title: '什么是跨', content: '跨是指在对方两子的对角位置落子，越过对方棋子形成切断之势。跨是切断对方联络的重要手筋。' },
      { type: 'theory', title: '跨的应用', content: '跨主要用于：1) 切断对方连接；2) 制造对方弱点；3) 配合其他手筋完成攻击。跨和断经常配合使用。' },
      { type: 'summary', title: '小结', content: '跨是切断对方的有力手段。在对方棋形有缺陷时，跨往往能给对方致命一击。' },
    ],
  },
  {
    id: 'lv7-6', number: 6, title: '镇——中腹之威',
    description: '学习镇的手筋',
    duration: '20分钟', difficulty: 3, level: 'lv7',
    objectives: ['理解镇的概念', '学会镇的应用', '掌握镇和攻逼的关系'],
    keyPoints: ['镇是从上方压制对方', '镇在中腹战斗中特别有效', '镇需要配合后续攻击'],
    content: [
      { type: 'theory', title: '什么是镇', content: '镇是指在对方棋子的正上方落子，形成从上方压制的态势。镇是中腹战斗中的重要手法，能有效限制对方的发展。' },
      { type: 'theory', title: '镇的应用', content: '镇主要用于：1) 限制对方出头；2) 攻逼对方弱棋；3) 控制中腹。镇后通常有后续的攻击手段。' },
      { type: 'summary', title: '小结', content: '镇是从上方施加压力的手筋。在中腹战斗中，镇是掌握主动权的重要手段。' },
    ],
  },
  {
    id: 'lv7-7', number: 7, title: '手筋进阶·下综合二',
    description: '综合运用所有手筋技巧',
    duration: '30分钟', difficulty: 3, level: 'lv7',
    objectives: ['综合运用渡、断、挤、跨、镇等', '在复杂战斗中选择最佳手筋', '培养发现手筋的直觉'],
    keyPoints: ['手筋是局部战斗的利器', '发现手筋需要敏锐的嗅觉', '计算是手筋运用的保证'],
    content: [
      { type: 'theory', title: '手筋大全', content: '到目前为止，我们学习了扳、虎、飞、尖、跳、夹、靠、退、托、碰、渡、断、挤、跨、镇等手筋。每种手筋都有其特定的应用场景。' },
      { type: 'theory', title: '培养手筋直觉', content: '发现手筋的能力需要通过大量练习来培养。在做死活题和对局中，要养成"先看有没有手筋"的习惯。' },
      { type: 'summary', title: '小结', content: '手筋是围棋的艺术。掌握各种手筋并灵活运用，是成为强者的必经之路。' },
    ],
  },
];

// ==================== Lv.8 死活基础 扩展 ====================
export const lv8Extra: CourseLesson[] = [
  {
    id: 'lv8-6', number: 6, title: '角上死活——基本型',
    description: '学习角上的基本死活型',
    duration: '25分钟', difficulty: 2, level: 'lv8',
    objectives: ['掌握角上基本死活型', '学会角上做活的方法', '理解角上空间的特殊性'],
    keyPoints: ['角上做活比边上和中腹容易', '角上7目空间可以做活', '常见角上死活型要记住'],
    content: [
      { type: 'theory', title: '角上的优势', content: '角上因为两面靠边，做活所需的空间最小。角上7目空间通常可以做出两只眼。角上是做活最有利的位置。' },
      { type: 'theory', title: '基本角上活形', content: '常见的角上活形包括：角上板六、角上猪嘴形等。这些基本型的死活结果是确定的，需要记住。' },
      { type: 'summary', title: '小结', content: '角上死活是死活题的基础。角上空间小、变化有限，是学习死活的最佳起点。' },
    ],
  },
  {
    id: 'lv8-7', number: 7, title: '边上死活——基本型',
    description: '学习边上的基本死活型',
    duration: '25分钟', difficulty: 2, level: 'lv8',
    objectives: ['掌握边上基本死活型', '学会边上做活的方法', '比较边上和角上的区别'],
    keyPoints: ['边上做活需要8目空间', '边上只有一面靠边', '边上死活比角上复杂'],
    content: [
      { type: 'theory', title: '边上的特点', content: '边上只有一面靠边，做活所需空间比角上大。边上8目空间通常可以做出两只眼。边上的死活变化比角上更多。' },
      { type: 'theory', title: '基本边上活形', content: '常见的边上活形包括：边上板六、边上板八等。要注意边上死活的关键要点往往在中间位置。' },
      { type: 'summary', title: '小结', content: '边上死活是角上死活的延伸。理解边上的特点，有助于处理更复杂的死活问题。' },
    ],
  },
  {
    id: 'lv8-8', number: 8, title: '死活基础综合二',
    description: '综合运用死活基础技巧',
    duration: '30分钟', difficulty: 3, level: 'lv8',
    objectives: ['综合运用做眼和破眼技巧', '处理各种基本死活型', '提高死活计算速度'],
    keyPoints: ['死活判断要考虑最强应手', '做活和杀棋是同一问题的两面', '基本型是死活计算的基础'],
    content: [
      { type: 'theory', title: '死活计算方法', content: '死活计算的基本方法：1) 先判断空间大小是否够做活；2) 找到做活或杀棋的要点；3) 验证对方最强抵抗。' },
      { type: 'theory', title: '常见错误', content: '死活计算中常见的错误：1) 只考虑一种变化；2) 忽略对方最强应手；3) 忘记考虑打劫的可能性。' },
      { type: 'summary', title: '小结', content: '死活基础需要大量练习。通过反复做题，可以建立起死活的直觉。' },
    ],
  },
];

// ==================== Lv.9 死活进阶·上 扩展 ====================
export const lv9Extra: CourseLesson[] = [
  {
    id: 'lv9-4', number: 4, title: '角上死活——手筋型',
    description: '学习需要手筋的角上死活',
    duration: '25分钟', difficulty: 3, level: 'lv9',
    objectives: ['学会在角上使用手筋做活', '掌握角上杀棋的手筋', '提高角上死活的计算深度'],
    keyPoints: ['手筋是解决复杂死活的关键', '角上常用的手筋包括扑、点、跳', '先找手筋再计算变化'],
    content: [
      { type: 'theory', title: '手筋在死活中的作用', content: '当基本型无法直接判断死活时，往往需要通过手筋来改变局面。在角上，扑、点、跳是最常用的死活手筋。' },
      { type: 'theory', title: '找手筋的方法', content: '在死活题中找手筋的步骤：1) 分析当前眼位状况；2) 找到缺少的那只眼；3) 思考如何创造那只眼；4) 尝试各种手筋。' },
      { type: 'summary', title: '小结', content: '手筋型死活是死活进阶的核心。学会发现和应用手筋，是解决复杂死活的关键。' },
    ],
  },
  {
    id: 'lv9-5', number: 5, title: '边上死活——手筋型',
    description: '学习需要手筋的边上死活',
    duration: '25分钟', difficulty: 3, level: 'lv9',
    objectives: ['学会在边上使用手筋做活', '掌握边上杀棋的手筋', '比较边上和角上手筋的差异'],
    keyPoints: ['边上手筋比角上更灵活', '边上空间大变化多', '边上常用扳、虎做活'],
    content: [
      { type: 'theory', title: '边上死活手筋', content: '边上因为空间比角上大，手筋的应用更加灵活。常用的边上死活手筋包括扳、虎、跳、尖等。' },
      { type: 'theory', title: '做活思路', content: '边上做活的关键思路：1) 确保有两个独立的空点；2) 防止对方点眼破眼；3) 利用扳虎等手筋扩大眼位。' },
      { type: 'summary', title: '小结', content: '边上手筋型死活考验的是综合能力。要在有限的空间内创造两只眼，需要灵活运用各种手筋。' },
    ],
  },
  {
    id: 'lv9-6', number: 6, title: '死活进阶·上综合二',
    description: '综合运用角上和边上死活技巧',
    duration: '30分钟', difficulty: 3, level: 'lv9',
    objectives: ['综合角上和边上死活技巧', '处理复杂的死活问题', '提高计算准确度'],
    keyPoints: ['角上和边上技巧要融会贯通', '死活计算要严谨', '注意打劫的可能性'],
    content: [
      { type: 'theory', title: '综合运用', content: '在实战中，死活问题往往不是孤立出现的。角上和边上的技巧需要结合起来，根据具体局面灵活运用。' },
      { type: 'theory', title: '计算要点', content: '死活计算的要点：1) 找到双方的关键点；2) 计算所有可能的变化；3) 选择最优解。计算时要特别注意打劫的变化。' },
      { type: 'summary', title: '小结', content: '死活进阶的核心是计算力。通过大量练习，可以逐渐提高死活计算的速度和准确度。' },
    ],
  },
];

// ==================== Lv.10 死活进阶·下 扩展 ====================
export const lv10Extra: CourseLesson[] = [
  {
    id: 'lv10-4', number: 4, title: '中腹死活——手筋型',
    description: '学习需要手筋的中腹死活',
    duration: '25分钟', difficulty: 4, level: 'lv10',
    objectives: ['学会在中腹做活和杀棋', '掌握中腹死活的手筋', '理解中腹死活的特殊性'],
    keyPoints: ['中腹做活需要较大空间', '中腹死活变化复杂', '中腹常用飞、跳等手筋做活'],
    content: [
      { type: 'theory', title: '中腹死活的特点', content: '中腹没有边线的帮助，做活需要更大的空间和更多的棋子。但中腹也给了更多变化的可能性，手筋的运用更加灵活。' },
      { type: 'theory', title: '中腹做活技巧', content: '中腹做活的关键：1) 确保足够的眼位空间；2) 利用飞、跳等手筋高效围空；3) 防止对方点眼。' },
      { type: 'summary', title: '小结', content: '中腹死活是最复杂的死活类型。需要扎实的基本功和灵活的思维。' },
    ],
  },
  {
    id: 'lv10-5', number: 5, title: '对杀技巧——有公气',
    description: '学习有公气的对杀',
    duration: '25分钟', difficulty: 4, level: 'lv10',
    objectives: ['理解公气的概念', '学会有公气对杀的判断', '掌握双活的条件'],
    keyPoints: ['公气是双方共用的气', '有公气的对杀判断更复杂', '双活是公气对杀的特殊结果'],
    content: [
      { type: 'theory', title: '什么是公气', content: '公气是指双方棋子都能下的空点，即同时与双方棋子相邻的空点。公气在对杀中不能简单地算作某一方的气。' },
      { type: 'theory', title: '公气对杀判断', content: '有公气的对杀规则：外气多的一方有利。当外气相同时，公气多的一方有利。如果形成双活，双方都不能提子。' },
      { type: 'summary', title: '小结', content: '公气让对杀变得更加复杂。正确计算公气的影响，是对杀判断的关键。' },
    ],
  },
  {
    id: 'lv10-6', number: 6, title: '死活进阶·下综合二',
    description: '综合运用所有死活技巧',
    duration: '30分钟', difficulty: 4, level: 'lv10',
    objectives: ['综合运用所有死活和对杀技巧', '在复杂局面中判断死活', '提高综合计算能力'],
    keyPoints: ['死活是围棋的核心能力', '各种死活技巧要融会贯通', '实战中要冷静计算'],
    content: [
      { type: 'theory', title: '死活能力的重要性', content: '死活能力是围棋最核心的能力之一。无论是布局、中盘还是收官，死活判断都贯穿始终。' },
      { type: 'theory', title: '提高方法', content: '提高死活能力的方法：1) 每天做死活题；2) 认真复盘实战中的死活；3) 学习经典死活题；4) 养成计算双方最强应手的习惯。' },
      { type: 'summary', title: '小结', content: '死活能力的提高没有捷径，唯有坚持练习。日积月累，定能看到进步。' },
    ],
  },
];

// ==================== Lv.11 定式入门 扩展 ====================
export const lv11Extra: CourseLesson[] = [
  {
    id: 'lv11-4', number: 4, title: '星位·双挂角',
    description: '学习星位被双挂角的定式',
    duration: '20分钟', difficulty: 2, level: 'lv11',
    objectives: ['理解双挂角的概念', '学会双挂角的应对', '掌握不同方向挂角的选择'],
    keyPoints: ['双挂角是对方从两个方向挂角', '要根据全局配置选择脱先或应', '双挂角后要注意取势或取地'],
    content: [
      { type: 'theory', title: '什么是双挂角', content: '双挂角是指对方在你星位角的两边都挂角，形成两面夹击的局面。此时要决定是坚守一角还是转向取势。' },
      { type: 'theory', title: '应对策略', content: '双挂角的应对：1) 如果全局有厚势配合，可以选择取势；2) 如果需要实地，可以坚守一角；3) 也可以选择脱先抢占其他大场。' },
      { type: 'summary', title: '小结', content: '双挂角是布局中常见的局面。根据全局形势灵活应对，是掌握定式的关键。' },
    ],
  },
  {
    id: 'lv11-5', number: 5, title: '小目·托退定式',
    description: '学习小目的托退定式',
    duration: '20分钟', difficulty: 2, level: 'lv11',
    objectives: ['掌握托退定式的下法', '理解托退定式的意图', '学会判断使用托退的时机'],
    keyPoints: ['托退是先托再退的连招', '托退定式偏向取地', '对方可以选择外扳或内扳'],
    content: [
      { type: 'theory', title: '托退定式', content: '托退定式是先在对方小目方向托，对方扳后再退，形成取地的定式。这是小目定式中最基本的定式之一。' },
      { type: 'theory', title: '变化与选择', content: '对方可以选择外扳或内扳：外扳注重外势，内扳注重实地。根据全局配置选择合适的应手。' },
      { type: 'summary', title: '小结', content: '托退定式是小目的基础定式。掌握托退，就掌握了小目定式的核心思路。' },
    ],
  },
  {
    id: 'lv11-6', number: 6, title: '定式入门综合二',
    description: '综合运用定式入门知识',
    duration: '25分钟', difficulty: 2, level: 'lv11',
    objectives: ['综合运用星位和小目定式', '在实战中选择正确定式', '理解定式与全局的关系'],
    keyPoints: ['定式选择要看全局', '定式不是死板的公式', '理解定式背后的道理'],
    content: [
      { type: 'theory', title: '定式选择原则', content: '选择定式的原则：1) 看全局配置，选择配合全局的定式；2) 考虑对方的风格；3) 选择自己熟悉的定式。' },
      { type: 'theory', title: '避免教条', content: '定式不是一成不变的。在实际对局中，要根据具体局面灵活变通。死记硬背不如理解原理。' },
      { type: 'summary', title: '小结', content: '定式入门的关键是理解原理而非死记下法。理解了每个定式为什么这样下，才能灵活运用。' },
    ],
  },
];

// ==================== Lv.12 定式进阶·上 扩展 ====================
export const lv12Extra: CourseLesson[] = [
  {
    id: 'lv12-4', number: 4, title: '高目定式详解',
    description: '深入学习高目定式',
    duration: '25分钟', difficulty: 3, level: 'lv12',
    objectives: ['掌握高目定式的变化', '理解高目取势的特点', '学会高目定式的选择'],
    keyPoints: ['高目重视外势', '高目定式变化丰富', '高目适合配合宇宙流'],
    content: [
      { type: 'theory', title: '高目的特点', content: '高目位于四五路，比星位更重视外势。高目定式的特点是取势为主，实地为辅。适合配合厚势作战的风格。' },
      { type: 'theory', title: '基本变化', content: '高目定式的基本变化包括：内侧挂和外侧挂两种。不同挂法对应不同的应对方式，选择要看全局。' },
      { type: 'summary', title: '小结', content: '高目定式是取势型选手的利器。掌握高目定式，可以让你的布局更加灵活。' },
    ],
  },
  {
    id: 'lv12-5', number: 5, title: '目外定式详解',
    description: '深入学习目外定式',
    duration: '25分钟', difficulty: 3, level: 'lv12',
    objectives: ['掌握目外定式的变化', '理解目外独特的位置', '学会目外定式的选择'],
    keyPoints: ['目外位于三六路', '目外定式注重变化', '目外适合灵活作战'],
    content: [
      { type: 'theory', title: '目外的特点', content: '目外位于三六路，是一种灵活的开局位置。目外定式的特点是变化多端，既有取势也有取地的变化。' },
      { type: 'theory', title: '基本变化', content: '目外定式的基本变化包括：小目挂和星位挂两种应对。不同的挂法会引出完全不同的定式走向。' },
      { type: 'summary', title: '小结', content: '目外定式是灵活型选手的选择。掌握目外，可以让对手难以预测你的布局意图。' },
    ],
  },
  {
    id: 'lv12-6', number: 6, title: '定式进阶·上综合二',
    description: '综合运用定式进阶技巧',
    duration: '30分钟', difficulty: 3, level: 'lv12',
    objectives: ['综合运用高目、目外和手筋定式', '在实战中灵活选择定式', '理解定式的深层含义'],
    keyPoints: ['各种定式要融会贯通', '定式选择体现全局观', '理解定式背后的道理'],
    content: [
      { type: 'theory', title: '定式综合运用', content: '在一个完整的布局中，可能同时涉及星位、小目、高目、目外等多种定式。理解各种定式的特点，才能做出最佳选择。' },
      { type: 'theory', title: '全局观', content: '定式选择不是孤立的决定，要考虑全局的配合。同样的定式，在不同的全局配置下，好坏可能完全不同。' },
      { type: 'summary', title: '小结', content: '定式进阶的关键是培养全局观。不要只看局部，要看到定式与全局的关系。' },
    ],
  },
];

// ==================== Lv.13 定式进阶·下 扩展 ====================
export const lv13Extra: CourseLesson[] = [
  {
    id: 'lv13-4', number: 4, title: '三三定式详解',
    description: '深入学习三三定式',
    duration: '25分钟', difficulty: 3, level: 'lv13',
    objectives: ['掌握三三定式的变化', '理解三三取地的特点', '学会三三定式的选择'],
    keyPoints: ['三三重视实地', '三三容易被外势封锁', '三三适合实地型选手'],
    content: [
      { type: 'theory', title: '三三的特点', content: '三三位于第三线第三线，是最重视实地的开局位置。三三一手就能确保角地，但容易被对方取外势。' },
      { type: 'theory', title: '基本变化', content: '三三定式的基本变化包括：肩冲和尖冲两种主要挂法。肩冲是限制三三发展的最有效手段。' },
      { type: 'summary', title: '小结', content: '三三定式是实地与外势的典型对抗。理解这种对抗，有助于培养实地和外势的平衡感。' },
    ],
  },
  {
    id: 'lv13-5', number: 5, title: '定式后续——中盘衔接',
    description: '学习定式后续到中盘的衔接',
    duration: '25分钟', difficulty: 4, level: 'lv13',
    objectives: ['理解定式后续的重要性', '学会从定式过渡到中盘', '掌握定式后续的常见手法'],
    keyPoints: ['定式后续比定式本身更重要', '定式后的急所和大场', '中盘衔接的常见错误'],
    content: [
      { type: 'theory', title: '为什么定式后续重要', content: '很多初学者记住了定式的前几手，却不知道定式结束后该怎么下。定式后续的处理直接影响到布局的质量。' },
      { type: 'theory', title: '定式后续要点', content: '定式后续要注意：1) 抢占全局大场；2) 处理定式中留下的弱点；3) 利用定式取得的外势或厚味。' },
      { type: 'summary', title: '小结', content: '定式后续是布局到中盘的桥梁。学会处理定式后续，才能将定式的优势转化为胜势。' },
    ],
  },
  {
    id: 'lv13-6', number: 6, title: '定式进阶·下综合二',
    description: '综合运用所有定式知识',
    duration: '30分钟', difficulty: 4, level: 'lv13',
    objectives: ['综合运用所有定式知识', '在实战中灵活运用定式', '理解定式的本质'],
    keyPoints: ['定式是局部最优解', '全局观决定定式选择', '理解原理比记住下法重要'],
    content: [
      { type: 'theory', title: '定式的本质', content: '定式的本质是双方在局部达成的最佳妥协。理解了这个本质，就不会盲目追求"正解"，而是根据全局灵活选择。' },
      { type: 'theory', title: '实战建议', content: '在实战中：1) 不要在不合适的场合强行使用定式；2) 理解定式每一步的意图；3) 根据对手的偏离灵活应对。' },
      { type: 'summary', title: '小结', content: '定式的最高境界是忘掉定式。当理解了每步棋的道理，就能在任何局面下找到最佳下法。' },
    ],
  },
];

// ==================== Lv.14 布局基础 扩展 ====================
export const lv14Extra: CourseLesson[] = [
  {
    id: 'lv14-4', number: 4, title: '拆边——扩展领地',
    description: '学习拆边的方法和原则',
    duration: '20分钟', difficulty: 3, level: 'lv14',
    objectives: ['理解拆边的概念', '学会拆边的大小判断', '掌握拆边和夹击的关系'],
    keyPoints: ['拆边是扩展领地的重要手段', '拆二最坚实，拆三需要根据', '拆边和夹击是一体两面'],
    content: [
      { type: 'theory', title: '什么是拆边', content: '拆边是指在边上从己方棋子向两侧展开，扩大领地。拆边是布局中最重要的手段之一，直接决定领地的大小。' },
      { type: 'theory', title: '拆边原则', content: '拆边的基本原则：拆二最坚实，不需要担心被夹击；拆三需要根据（即在对方附近有棋子配合）；大拆风险大收益也大。' },
      { type: 'summary', title: '小结', content: '拆边是布局的基本功。正确选择拆边的大小，是布局水平的重要体现。' },
    ],
  },
  {
    id: 'lv14-5', number: 5, title: '厚势的运用',
    description: '学习如何利用厚势',
    duration: '20分钟', difficulty: 3, level: 'lv14',
    objectives: ['理解厚势的概念', '学会利用厚势攻击和围地', '避免厚势的浪费'],
    keyPoints: ['厚势不是实地，要善于利用', '厚势可以用来攻击和围地', '不要在厚势附近再围地'],
    content: [
      { type: 'theory', title: '什么是厚势', content: '厚势是指己方棋子形成的坚固外势，没有断点和弱点。厚势本身不是实地，但可以转化为实地或攻击力。' },
      { type: 'theory', title: '厚势的利用', content: '利用厚势的方法：1) 以厚势为背景攻击对方弱棋；2) 利用厚势围地；3) 利用厚势打入对方阵地。切记不要在厚势内部再围地。' },
      { type: 'summary', title: '小结', content: '厚势是布局中的重要资源。善于利用厚势，可以将潜在的力量转化为实际的利益。' },
    ],
  },
  {
    id: 'lv14-6', number: 6, title: '布局基础综合二',
    description: '综合运用布局基础知识',
    duration: '25分钟', difficulty: 3, level: 'lv14',
    objectives: ['综合运用布局原则和技巧', '在实战中制定正确的布局策略', '培养布局的全局观'],
    keyPoints: ['布局要兼顾全局平衡', '大场和急场的判断', '布局是全局的基础'],
    content: [
      { type: 'theory', title: '布局的全局观', content: '布局不是简单的抢占角地，而是要在全局找到平衡。实地和外势、攻击和防守、角和边，都需要综合考虑。' },
      { type: 'theory', title: '实战布局策略', content: '制定布局策略：1) 选择适合自己风格的开局；2) 根据对手的布局灵活调整；3) 始终关注全局平衡。' },
      { type: 'summary', title: '小结', content: '布局基础的核心是全局观。不要只看一角一地，要看到整盘棋的大局。' },
    ],
  },
];

// ==================== Lv.15 中盘战术·初级 扩展 ====================
export const lv15Extra: CourseLesson[] = [
  {
    id: 'lv15-4', number: 4, title: '打入基础',
    description: '学习打入的基本方法',
    duration: '25分钟', difficulty: 3, level: 'lv15',
    objectives: ['理解打入的概念', '学会选择打入点', '掌握打入后的处理方法'],
    keyPoints: ['打入是进入对方势力范围', '打入点要选择对方薄弱处', '打入后要准备好逃跑和腾挪'],
    content: [
      { type: 'theory', title: '什么是打入', content: '打入是指在对方的势力范围内落子，破坏对方的领地。打入是中盘战斗中获取利益的重要手段。' },
      { type: 'theory', title: '打入的选择', content: '选择打入点的原则：1) 选择对方阵型的薄弱处；2) 选择有逃跑路线的位置；3) 考虑打入后的腾挪手段。' },
      { type: 'summary', title: '小结', content: '打入是中盘的进攻手段。成功的打入可以大幅缩小对方的领地，但也要注意自身的安全。' },
    ],
  },
  {
    id: 'lv15-5', number: 5, title: '侵消基础',
    description: '学习侵消的基本方法',
    duration: '25分钟', difficulty: 3, level: 'lv15',
    objectives: ['理解侵消的概念', '学会侵消的方法', '区别打入和侵消'],
    keyPoints: ['侵消是消减对方厚势', '侵消比打入更安全', '肩冲是最常用的侵消手段'],
    content: [
      { type: 'theory', title: '什么是侵消', content: '侵消是指用轻灵的手法消减对方的厚势或大模样，与打入不同，侵消不深入对方阵地，而是在浅处消减。' },
      { type: 'theory', title: '侵消的方法', content: '侵消的常用方法：1) 肩冲——从侧面消减对方；2) 镇——从上方压制对方；3) 浅消——在边缘轻消。选择方法要看对方的阵型。' },
      { type: 'summary', title: '小结', content: '侵消是中盘的重要技术。与打入相比，侵消更安全但也获取的利益较小。根据局面选择合适的手段。' },
    ],
  },
  {
    id: 'lv15-6', number: 6, title: '中盘战术·初级综合二',
    description: '综合运用中盘战术',
    duration: '30分钟', difficulty: 3, level: 'lv15',
    objectives: ['综合运用打入、侵消和攻防技巧', '在实战中制定中盘策略', '提高中盘判断力'],
    keyPoints: ['中盘战术要灵活运用', '攻防转换是中盘的关键', '全局观决定中盘选择'],
    content: [
      { type: 'theory', title: '中盘策略制定', content: '制定中盘策略：1) 评估双方厚薄；2) 找到对方的弱点；3) 选择攻击或防守；4) 决定打入还是侵消。' },
      { type: 'theory', title: '实战要点', content: '中盘战斗要注意：1) 不要盲目攻击；2) 攻击要有明确目标；3) 防守要抓住要点；4) 攻守转换要及时。' },
      { type: 'summary', title: '小结', content: '中盘是围棋最精彩的阶段。灵活运用各种战术，才能在中盘战斗中占据优势。' },
    ],
  },
];

// ==================== Lv.16 中盘战术·中级 扩展 ====================
export const lv16Extra: CourseLesson[] = [
  {
    id: 'lv16-4', number: 4, title: '弃子战术详解',
    description: '深入学习弃子战术',
    duration: '25分钟', difficulty: 4, level: 'lv16',
    objectives: ['掌握弃子的时机和方法', '理解弃子换取利益的原则', '学会判断弃子是否值得'],
    keyPoints: ['弃子是高级战术', '弃子要换取更大的利益', '弃子前要计算清楚'],
    content: [
      { type: 'theory', title: '弃子的原则', content: '弃子的核心原则是"以小换大"。放弃一部分棋子，换取更大的利益——外势、先手或攻击的机会。' },
      { type: 'theory', title: '弃子的应用', content: '弃子的常见应用：1) 弃子取势；2) 弃子争先手；3) 弃子做活；4) 弃子转换战场。每种应用都需要精确计算。' },
      { type: 'summary', title: '小结', content: '弃子是围棋的高级艺术。学会弃子，就学会了以退为进的智慧。' },
    ],
  },
  {
    id: 'lv16-5', number: 5, title: '腾挪技巧',
    description: '学习腾挪的技巧',
    duration: '25分钟', difficulty: 4, level: 'lv16',
    objectives: ['理解腾挪的概念', '学会在对方阵地中腾挪', '掌握腾挪的基本手法'],
    keyPoints: ['腾挪是在对方势力中轻灵作战', '腾挪要避免被吃', '腾挪常用碰、靠、飞等手筋'],
    content: [
      { type: 'theory', title: '什么是腾挪', content: '腾挪是指在对方的势力范围内，用轻灵的手法寻找落脚点和活路。腾挪的关键是不让对方轻易吃掉自己的棋子。' },
      { type: 'theory', title: '腾挪的方法', content: '腾挪的常用手法：1) 碰——试探对方应手；2) 靠——制造头绪；3) 飞——轻灵转移；4) 托——渗透对方。' },
      { type: 'summary', title: '小结', content: '腾挪是中盘战斗的精华。在对方领地中轻盈地周旋，既不被吃又能获取利益。' },
    ],
  },
  {
    id: 'lv16-6', number: 6, title: '中盘战术·中级综合二',
    description: '综合运用中盘高级战术',
    duration: '30分钟', difficulty: 4, level: 'lv16',
    objectives: ['综合运用厚势、弃子和腾挪', '在复杂中盘战斗中做出正确选择', '培养全局判断力'],
    keyPoints: ['中盘战术综合运用', '全局判断优于局部计算', '攻防转换要及时'],
    content: [
      { type: 'theory', title: '综合战术运用', content: '在中盘战斗中，厚势、弃子和腾挪经常配合使用。利用厚势攻击，需要时弃子转换，在对方阵地中腾挪。' },
      { type: 'theory', title: '中盘判断', content: '中盘判断的核心：1) 谁更厚谁更薄；2) 哪里是急所；3) 攻击还是防守；4) 投入还是撤退。正确的判断来源于全局观和计算力。' },
      { type: 'summary', title: '小结', content: '中盘战术的最高境界是"无招胜有招"。灵活运用各种战术，根据局面做出最佳选择。' },
    ],
  },
];

// ==================== Lv.17 收官基础 扩展 ====================
export const lv17Extra: CourseLesson[] = [
  {
    id: 'lv17-4', number: 4, title: '官子大小计算',
    description: '学习精确计算官子大小',
    duration: '25分钟', difficulty: 3, level: 'lv17',
    objectives: ['学会计算官子的目数', '理解逆收官子的价值', '掌握官子大小的比较'],
    keyPoints: ['官子大小用目数衡量', '先手官子价值翻倍', '逆收官子的价值要双倍计算'],
    content: [
      { type: 'theory', title: '官子计算方法', content: '官子大小 = 双方目数差。计算时：1) 看这手棋自己增加了几目；2) 看这手棋减少了对方几目；3) 两者相加就是官子的价值。' },
      { type: 'theory', title: '先手与后手', content: '先手官子因为可以继续下别处，价值约为后手官子的两倍。逆收官子（夺走对方先手）的价值也要双倍计算。' },
      { type: 'summary', title: '小结', content: '官子计算是收官的基本功。精确计算每个官子的大小，才能在收官阶段做出最佳选择。' },
    ],
  },
  {
    id: 'lv17-5', number: 5, title: '常见官子型',
    description: '学习常见的官子形状',
    duration: '25分钟', difficulty: 3, level: 'lv17',
    objectives: ['掌握常见官子型的下法', '记住常见官子的目数', '学会识别官子机会'],
    keyPoints: ['常见官子型要熟练', '边上的官子型最多', '角上官子型价值最大'],
    content: [
      { type: 'theory', title: '边上官子型', content: '边上常见的官子型包括：扳粘、跳入、尖等。这些官子型在实战中出现频率最高，要熟练掌握。' },
      { type: 'theory', title: '角上官子型', content: '角上的官子往往价值最大。常见的有：角上扳粘、二路扳、点三三等。角上官子一步可能价值十目以上。' },
      { type: 'summary', title: '小结', content: '熟练掌握常见官子型，可以在收官时快速判断大小，避免遗漏大官子。' },
    ],
  },
  {
    id: 'lv17-6', number: 6, title: '收官综合二',
    description: '综合运用收官技巧',
    duration: '30分钟', difficulty: 3, level: 'lv17',
    objectives: ['综合运用收官技巧', '精确判断官子大小', '学会收官顺序'],
    keyPoints: ['收官要按大小顺序', '先手官子优先', '不要遗漏小官子'],
    content: [
      { type: 'theory', title: '收官顺序', content: '收官的正确顺序：1) 先下先手官子；2) 再下最大的后手官子；3) 最后下小官子。按大小顺序收官是最基本的原则。' },
      { type: 'theory', title: '收官常见错误', content: '收官中的常见错误：1) 遗漏大官子；2) 下错先后手；3) 计算错误导致亏损。收官阶段每一目都很重要。' },
      { type: 'summary', title: '小结', content: '收官是围棋的最后一战。精确的计算和正确的顺序，是收官获胜的关键。' },
    ],
  },
];

// ==================== Lv.18 综合实战 扩展 ====================
export const lv18Extra: CourseLesson[] = [
  {
    id: 'lv18-4', number: 4, title: '形势判断',
    description: '学习形势判断的方法',
    duration: '25分钟', difficulty: 4, level: 'lv18',
    objectives: ['学会判断形势的好坏', '掌握数目的基本方法', '理解厚薄与实地的换算'],
    keyPoints: ['形势判断是实战的核心', '数目要精确不要估计', '厚薄和潜力也要算入形势'],
    content: [
      { type: 'theory', title: '如何判断形势', content: '形势判断的方法：1) 数双方的确定地盘；2) 评估双方的厚薄；3) 计算双方的潜力。三者综合考虑才能准确判断形势。' },
      { type: 'theory', title: '数目的技巧', content: '数目时要注意：1) 只数确定的地盘，不数不确定的；2) 考虑对方可能打入减少的目数；3) 厚势可以适当折算为目数。' },
      { type: 'summary', title: '小结', content: '形势判断贯穿整盘棋。准确的形势判断是制定正确策略的基础。' },
    ],
  },
  {
    id: 'lv18-5', number: 5, title: '实战心理',
    description: '学习围棋对局的心理技巧',
    duration: '20分钟', difficulty: 4, level: 'lv18',
    objectives: ['理解心理因素对对局的影响', '学会调节对局心态', '掌握逆转的方法'],
    keyPoints: ['心态影响棋力发挥', '优势时要稳健', '劣势时要寻找翻盘机会'],
    content: [
      { type: 'theory', title: '心态的重要性', content: '围棋对局中，心态对棋力发挥有很大影响。紧张、急躁、松懈等情绪都会导致失误。保持平常心是最重要的。' },
      { type: 'theory', title: '不同形势下的心态', content: '优势时：不要松懈，稳健地保持优势。劣势时：不要放弃，寻找对方的弱点。焦灼时：保持冷静，精确计算。' },
      { type: 'summary', title: '小结', content: '围棋是心智的较量。良好的心态是发挥棋力的保证。' },
    ],
  },
  {
    id: 'lv18-6', number: 6, title: '终身学习之路',
    description: '确立持续学习的方向',
    duration: '20分钟', difficulty: 4, level: 'lv18',
    objectives: ['了解围棋学习的进阶方向', '制定个人学习计划', '理解围棋的无限深度'],
    keyPoints: ['围棋学习永无止境', '多种学习途径相结合', '享受围棋的过程'],
    content: [
      { type: 'theory', title: '进阶方向', content: '围棋进阶的方向：1) 加强死活和手筋训练；2) 学习更多定式和布局；3) 复盘提高中盘判断；4) 学习官子计算。每个方向都有无限深度。' },
      { type: 'theory', title: '学习方法', content: '有效的学习方法：1) 每天坚持做死活题；2) 认真复盘每一盘棋；3) 学习职业棋手的对局；4) 参加比赛积累经验。' },
      { type: 'summary', title: '小结', content: '围棋是一生的修行。从入门到精通，每一步都有新的风景。愿你在围棋的世界中，不断成长，不断发现新的乐趣。' },
    ],
  },
];
