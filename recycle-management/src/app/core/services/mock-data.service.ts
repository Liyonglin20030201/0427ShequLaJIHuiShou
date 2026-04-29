import { Injectable } from '@angular/core';
import { User, UserRole } from '../models/user.model';
import { Order, OrderStatus, GarbageType } from '../models/order.model';
import { PointsTransaction, PointsTransactionType, Product } from '../models/points.model';
import { RecyclingStatistics, MonthlyTrend, GarbageTypeStat } from '../models/statistics.model';
import {
  KnowledgeArticle,
  KnowledgeCategory,
  KnowledgeContentType,
  QuizResult,
  UserAnswer,
  UserBrowseHistory,
  UserQuizStatus,
  UserInterestProfile
} from '../models/knowledge.model';
import {
  RecyclingPoint,
  RecyclingPointType,
  CrowdingLevel,
  GarbageTypeEnum,
  GarbageTypeInfo,
  RecyclingPointRanking
} from '../models/recycling-point.model';

@Injectable({
  providedIn: 'root'
})
export class MockDataService {
  private users: User[] = [
    {
      id: '1',
      username: 'resident1',
      email: 'resident1@example.com',
      password: '123456',
      role: UserRole.RESIDENT,
      name: '张三',
      phone: '13800138001',
      address: '阳光小区1号楼1单元101室',
      points: 520,
      createdAt: new Date('2024-01-15'),
      isActive: true
    },
    {
      id: '2',
      username: 'collector1',
      email: 'collector1@example.com',
      password: '123456',
      role: UserRole.COLLECTOR,
      name: '李四',
      phone: '13800138002',
      address: '阳光小区物业办公室',
      points: 0,
      createdAt: new Date('2024-01-10'),
      isActive: true
    },
    {
      id: '3',
      username: 'admin',
      email: 'admin@example.com',
      password: '123456',
      role: UserRole.ADMIN,
      name: '管理员',
      phone: '13800138000',
      address: '社区管理中心',
      points: 0,
      createdAt: new Date('2024-01-01'),
      isActive: true
    }
  ];

  private orders: Order[] = [
    {
      id: '1',
      orderNumber: 'ORD20240401001',
      userId: '1',
      userName: '张三',
      userPhone: '13800138001',
      userAddress: '阳光小区1号楼1单元101室',
      collectorId: '2',
      collectorName: '李四',
      garbageType: GarbageType.RECYCLABLE,
      estimatedWeight: 5,
      actualWeight: 4.8,
      scheduledDate: new Date('2024-04-02'),
      scheduledTime: '09:00-11:00',
      status: OrderStatus.COMPLETED,
      notes: '旧报纸和纸箱',
      pointsEarned: 48,
      createdAt: new Date('2024-04-01'),
      updatedAt: new Date('2024-04-02')
    },
    {
      id: '2',
      orderNumber: 'ORD20240415001',
      userId: '1',
      userName: '张三',
      userPhone: '13800138001',
      userAddress: '阳光小区1号楼1单元101室',
      collectorId: null,
      collectorName: null,
      garbageType: GarbageType.KITCHEN,
      estimatedWeight: 2,
      actualWeight: null,
      scheduledDate: new Date('2024-04-16'),
      scheduledTime: '14:00-16:00',
      status: OrderStatus.PENDING,
      notes: '厨余垃圾',
      pointsEarned: null,
      createdAt: new Date('2024-04-15'),
      updatedAt: new Date('2024-04-15')
    },
    {
      id: '3',
      orderNumber: 'ORD20240410001',
      userId: '1',
      userName: '张三',
      userPhone: '13800138001',
      userAddress: '阳光小区1号楼1单元101室',
      collectorId: '2',
      collectorName: '李四',
      garbageType: GarbageType.HAZARDOUS,
      estimatedWeight: 0.5,
      actualWeight: null,
      scheduledDate: new Date('2024-04-11'),
      scheduledTime: '10:00-12:00',
      status: OrderStatus.ACCEPTED,
      notes: '过期电池',
      pointsEarned: null,
      createdAt: new Date('2024-04-10'),
      updatedAt: new Date('2024-04-10')
    }
  ];

  private pointsTransactions: PointsTransaction[] = [
    {
      id: '1',
      userId: '1',
      orderId: '1',
      type: PointsTransactionType.EARNED,
      amount: 48,
      balance: 520,
      description: '回收可回收物 4.8kg，获得积分',
      createdAt: new Date('2024-04-02')
    },
    {
      id: '2',
      userId: '1',
      orderId: null,
      type: PointsTransactionType.EARNED,
      amount: 100,
      balance: 472,
      description: '新用户注册奖励',
      createdAt: new Date('2024-01-15')
    }
  ];

  private products: Product[] = [
    {
      id: '1',
      name: '洗洁精',
      description: '500ml瓶装洗洁精',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=500ml%20bottle%20dishwashing%20liquid%20product%20photo&image_size=square',
      pointsRequired: 100,
      stock: 50,
      category: '日用品',
      isActive: true
    },
    {
      id: '2',
      name: '卫生纸',
      description: '10卷装卫生纸',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=10%20rolls%20toilet%20paper%20package%20product%20photo&image_size=square',
      pointsRequired: 80,
      stock: 100,
      category: '日用品',
      isActive: true
    },
    {
      id: '3',
      name: '洗衣液',
      description: '2L瓶装洗衣液',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=2L%20bottle%20laundry%20detergent%20product%20photo&image_size=square',
      pointsRequired: 200,
      stock: 30,
      category: '日用品',
      isActive: true
    },
    {
      id: '4',
      name: '垃圾袋',
      description: '50只装加厚垃圾袋',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=50%20pieces%20thick%20garbage%20bags%20package%20product%20photo&image_size=square',
      pointsRequired: 50,
      stock: 200,
      category: '日用品',
      isActive: true
    }
  ];

  private knowledgeArticles: KnowledgeArticle[] = [
    {
      id: '1',
      title: '可回收物分类指南：哪些物品可以回收？',
      summary: '了解什么是可回收物，正确的分类方法，以及回收对环境保护的重要意义。',
      content: `<h3>什么是可回收物？</h3>
<p>可回收物是指适宜回收和资源利用的废弃物，主要包括纸类、塑料、金属、玻璃和织物五大类。</p>

<h3>常见的可回收物品</h3>
<ul>
<li><strong>纸类：</strong>报纸、杂志、书本、纸箱、办公用纸等</li>
<li><strong>塑料：</strong>饮料瓶、洗发水瓶、塑料玩具、塑料文具等</li>
<li><strong>金属：</strong>易拉罐、铁皮罐头盒、牙膏皮、金属厨具等</li>
<li><strong>玻璃：</strong>玻璃瓶、碎玻璃、镜子、灯泡等</li>
<li><strong>织物：</strong>旧衣服、床单、毛巾、书包、布鞋等</li>
</ul>

<h3>回收的重要性</h3>
<p>回收一吨废纸可制造850公斤新纸，节约木材300公斤，比等量生产减少污染74%。</p>

<h3>注意事项</h3>
<p>投放前请保持物品清洁干燥，避免污染。尖锐物品请包裹后投放。</p>`,
      category: KnowledgeCategory.RECYCLING,
      contentType: KnowledgeContentType.ARTICLE,
      coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=recycling%20paper%20plastic%20glass%20metal%20eco%20friendly%20illustration&image_size=landscape_4_3',
      author: '环保知识中心',
      viewCount: 3256,
      likeCount: 428,
      isHot: true,
      isRecommended: true,
      tags: ['可回收物', '分类指南', '环境保护'],
      createdAt: new Date('2024-03-15'),
      updatedAt: new Date('2024-04-01')
    },
    {
      id: '2',
      title: '厨余垃圾处理全攻略：从分类到堆肥',
      summary: '学习如何正确处理厨余垃圾，了解家庭堆肥的简单方法，让变废为宝成为可能。',
      content: `<h3>什么是厨余垃圾？</h3>
<p>厨余垃圾是指居民日常生活及食品加工、饮食服务等活动中产生的垃圾，包括丢弃不用的菜叶、剩菜、剩饭、果皮、蛋壳、茶渣、骨头等。</p>

<h3>厨余垃圾的特点</h3>
<ul>
<li><strong>高水分含量：</strong>通常含有70%以上的水分</li>
<li><strong>易腐烂：</strong>常温下容易发酵变质</li>
<li><strong>高有机物含量：</strong>富含蛋白质、脂肪、碳水化合物等</li>
<li><strong>可生物降解：</strong>可以通过微生物分解转化</li>
</ul>

<h3>家庭堆肥方法</h3>
<p>家庭堆肥是处理厨余垃圾的好方法，步骤如下：</p>
<ol>
<li>准备一个带盖的堆肥桶</li>
<li>在桶底铺一层枯枝落叶或土壤</li>
<li>将厨余垃圾切碎后放入</li>
<li>每放一层厨余垃圾，加一层土壤或枯叶</li>
<li>保持湿润，定期翻动</li>
<li>2-3个月后即可得到腐熟的有机肥</li>
</ol>`,
      category: KnowledgeCategory.COMPOSTING,
      contentType: KnowledgeContentType.ARTICLE,
      coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=kitchen%20waste%20compost%20organic%20fertilizer%20eco%20garden&image_size=landscape_4_3',
      author: '社区环保专员',
      viewCount: 2189,
      likeCount: 312,
      isHot: true,
      isRecommended: true,
      tags: ['厨余垃圾', '堆肥', '家庭园艺'],
      createdAt: new Date('2024-03-10'),
      updatedAt: new Date('2024-03-25')
    },
    {
      id: '3',
      title: '有害垃圾识别与安全处置指南',
      summary: '识别家中的有害垃圾，了解正确的处置方法，保护自己和环境免受危害。',
      content: `<h3>什么是有害垃圾？</h3>
<p>有害垃圾是指对人体健康或者自然环境造成直接或潜在危害的废弃物，需要特殊安全处理。</p>

<h3>常见的有害垃圾</h3>
<ul>
<li><strong>废电池：</strong>充电电池、纽扣电池、蓄电池等</li>
<li><strong>废灯管：</strong>荧光灯管、节能灯等</li>
<li><strong>废药品：</strong>过期药品、药品包装等</li>
<li><strong>废油漆：</strong>油漆桶、指甲油、洗甲水等</li>
<li><strong>废温度计：</strong>水银温度计、血压计等</li>
<li><strong>废杀虫剂：</strong>杀虫喷雾、农药瓶等</li>
</ul>

<h3>有害垃圾的危害</h3>
<p>一粒纽扣电池可以污染60万升水，相当于一个人一生的饮水量。一节一号电池烂在地里，能使一平方米的土地失去利用价值。</p>

<h3>正确处置方法</h3>
<ol>
<li>单独收集，密封包装</li>
<li>投放至专门的有害垃圾收集点</li>
<li>不要与其他垃圾混合</li>
<li>破碎的灯管要小心包裹，避免割伤</li>
</ol>`,
      category: KnowledgeCategory.HAZARDOUS,
      contentType: KnowledgeContentType.ARTICLE,
      coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=hazardous%20waste%20battery%20chemical%20danger%20warning&image_size=landscape_4_3',
      author: '环保安全中心',
      viewCount: 4521,
      likeCount: 568,
      isHot: true,
      isRecommended: true,
      tags: ['有害垃圾', '安全处置', '环境保护'],
      createdAt: new Date('2024-03-05'),
      updatedAt: new Date('2024-03-20')
    },
    {
      id: '4',
      title: '垃圾分类知识测验',
      summary: '测试你的垃圾分类知识水平，完成测验可获得积分奖励！',
      content: `<h3>知识测验说明</h3>
<p>欢迎参加垃圾分类知识测验！本次测验共有5道题目，全部答对可获得20积分奖励。</p>

<h3>测验规则</h3>
<ul>
<li>共5道单选题，每题20分</li>
<li>每题只有一个正确答案</li>
<li>提交后即可查看结果</li>
<li>答对3题及以上可获得积分奖励</li>
</ul>

<h3>奖励规则</h3>
<ul>
<li>答对3题：奖励10积分</li>
<li>答对4题：奖励15积分</li>
<li>答对5题：奖励20积分</li>
</ul>

<p>准备好了吗？开始答题吧！</p>`,
      category: KnowledgeCategory.ENVIRONMENT,
      contentType: KnowledgeContentType.QUIZ,
      coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=quiz%20test%20knowledge%20education%20learning%20recycling&image_size=landscape_4_3',
      author: '环保知识中心',
      viewCount: 8956,
      likeCount: 1024,
      isHot: true,
      isRecommended: true,
      tags: ['知识测验', '垃圾分类', '积分奖励'],
      quizPoints: 20,
      questions: [
        {
          id: 'q1',
          question: '废旧电池属于什么垃圾？',
          options: [
            { id: 'q1a', text: '可回收物', isCorrect: false },
            { id: 'q1b', text: '厨余垃圾', isCorrect: false },
            { id: 'q1c', text: '有害垃圾', isCorrect: true },
            { id: 'q1d', text: '其他垃圾', isCorrect: false }
          ],
          explanation: '废旧电池含有重金属和化学物质，属于有害垃圾，需要单独收集处理。'
        },
        {
          id: 'q2',
          question: '过期药品应该如何处理？',
          options: [
            { id: 'q2a', text: '扔进普通垃圾桶', isCorrect: false },
            { id: 'q2b', text: '投入有害垃圾桶', isCorrect: true },
            { id: 'q2c', text: '冲入下水道', isCorrect: false },
            { id: 'q2d', text: '卖给废品回收站', isCorrect: false }
          ],
          explanation: '过期药品属于有害垃圾，可能对环境和人体健康造成危害，应投入专门的有害垃圾收集点。'
        },
        {
          id: 'q3',
          question: '喝完的塑料饮料瓶应该投入什么颜色的垃圾桶？',
          options: [
            { id: 'q3a', text: '蓝色（可回收物）', isCorrect: true },
            { id: 'q3b', text: '绿色（厨余垃圾）', isCorrect: false },
            { id: 'q3c', text: '红色（有害垃圾）', isCorrect: false },
            { id: 'q3d', text: '灰色（其他垃圾）', isCorrect: false }
          ],
          explanation: '塑料饮料瓶属于可回收物，应该投入蓝色的可回收物垃圾桶。投放前请保持清洁干燥。'
        },
        {
          id: 'q4',
          question: '剩菜剩饭属于什么垃圾？',
          options: [
            { id: 'q4a', text: '可回收物', isCorrect: false },
            { id: 'q4b', text: '厨余垃圾', isCorrect: true },
            { id: 'q4c', text: '有害垃圾', isCorrect: false },
            { id: 'q4d', text: '其他垃圾', isCorrect: false }
          ],
          explanation: '剩菜剩饭属于厨余垃圾，是易腐烂的生物质废弃物，可以通过堆肥等方式处理。'
        },
        {
          id: 'q5',
          question: '使用过的餐巾纸属于什么垃圾？',
          options: [
            { id: 'q5a', text: '可回收物', isCorrect: false },
            { id: 'q5b', text: '厨余垃圾', isCorrect: false },
            { id: 'q5c', text: '有害垃圾', isCorrect: false },
            { id: 'q5d', text: '其他垃圾', isCorrect: true }
          ],
          explanation: '使用过的餐巾纸、卫生纸等由于吸水性太强，已被污染，无法回收利用，属于其他垃圾。'
        }
      ],
      createdAt: new Date('2024-03-01'),
      updatedAt: new Date('2024-04-10')
    },
    {
      id: '5',
      title: '常见垃圾分类问题解答',
      summary: '精选居民最常问的垃圾分类问题，让专家为您一一解答。',
      content: `<h3>常见问题解答</h3>
<p>以下是居民在垃圾分类过程中经常遇到的问题，希望能帮助您更好地进行分类。</p>`,
      category: KnowledgeCategory.ENVIRONMENT,
      contentType: KnowledgeContentType.FAQ,
      coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=faq%20questions%20answers%20help%20information%20recycling&image_size=landscape_4_3',
      author: '社区环保专员',
      viewCount: 3421,
      likeCount: 256,
      isHot: false,
      isRecommended: true,
      tags: ['常见问题', '垃圾分类', '问答'],
      faqItems: [
        {
          id: 'faq1',
          question: '快递包装盒属于什么垃圾？',
          answer: '快递包装盒属于可回收物。请将包装盒拆开压扁后投放至蓝色可回收物垃圾桶。如果有胶带，建议去除后再投放。',
          isExpanded: false
        },
        {
          id: 'faq2',
          question: '奶茶杯应该如何分类？',
          answer: '奶茶杯的分类要看材质：如果是纸质奶茶杯，属于其他垃圾（因为内壁有塑料涂层，无法回收）；如果是塑料奶茶杯，清洗干净后属于可回收物。吸管属于其他垃圾。',
          isExpanded: false
        },
        {
          id: 'faq3',
          question: '大骨头属于什么垃圾？',
          answer: '大骨头（如猪大骨、牛骨）因为质地坚硬，难以粉碎处理，属于其他垃圾。而小骨头（如鸡骨、鱼骨）容易腐烂，属于厨余垃圾。',
          isExpanded: false
        },
        {
          id: 'faq4',
          question: '旧衣服可以直接扔吗？',
          answer: '旧衣服属于可回收物，但建议不要直接扔掉。可以通过以下方式处理：1. 捐赠给慈善机构；2. 放入小区的旧衣回收箱；3. 清洗干净后投放至可回收物垃圾桶。',
          isExpanded: false
        },
        {
          id: 'faq5',
          question: '碎玻璃怎么处理？',
          answer: '碎玻璃属于可回收物，但处理时要特别小心。建议用纸张或布包裹好，并用胶带固定，注明"小心玻璃"字样，然后投放至可回收物垃圾桶，避免划伤环卫工人。',
          isExpanded: false
        }
      ],
      createdAt: new Date('2024-03-20'),
      updatedAt: new Date('2024-04-05')
    },
    {
      id: '6',
      title: '减少生活垃圾的10个实用小技巧',
      summary: '从源头减少垃圾产生，是比分类更重要的环保行为。学习这10个简单技巧，让生活更绿色。',
      content: `<h3>为什么要减少垃圾？</h3>
<p>垃圾处理不仅消耗大量资源，还会对环境造成污染。从源头减少垃圾产生，是最有效的环保方式。</p>

<h3>10个减少垃圾的实用技巧</h3>

<h4>1. 自带购物袋</h4>
<p>外出购物时带上可重复使用的布袋或购物篮，拒绝塑料袋。一个塑料袋自然降解需要200年以上。</p>

<h4>2. 选择简装商品</h4>
<p>购买商品时选择包装简单的产品，避免过度包装。过度包装不仅浪费资源，还会产生大量垃圾。</p>

<h4>3. 自带水杯和餐具</h4>
<p>外出时自带水杯和餐具，减少一次性杯子、吸管、餐具的使用。</p>

<h4>4. 按需购买</h4>
<p>购物前列好清单，按需购买，避免因冲动消费造成浪费。尤其是食品，过期后只能丢弃。</p>

<h4>5. 理性看待促销</h4>
<p>不要因为"买一送一"、"打折"而购买不需要的商品，最后可能造成浪费。</p>

<h4>6. 旧物改造再利用</h4>
<p>发挥创意，将旧物改造成有用的物品。例如：旧T恤改成环保袋，玻璃瓶改成花瓶。</p>

<h4>7. 电子账单优先</h4>
<p>选择电子账单，减少纸质账单的使用。需要时再打印，既环保又方便管理。</p>

<h4>8. 捐赠闲置物品</h4>
<p>将不再使用但仍有价值的物品捐赠给需要的人，让物品发挥最大价值。</p>

<h4>9. 减少一次性用品</h4>
<p>尽量减少一次性用品的使用，如一次性剃须刀、一次性牙刷、一次性化妆品等。</p>

<h4>10. 养成节约习惯</h4>
<p>节约用水用电，打印时双面打印，纸张充分利用。小习惯累积起来就是大贡献。</p>`,
      category: KnowledgeCategory.REDUCTION,
      contentType: KnowledgeContentType.ARTICLE,
      coverImage: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=reduce%20waste%20eco%20friendly%20lifestyle%20sustainable%20living&image_size=landscape_4_3',
      author: '环保生活达人',
      viewCount: 2876,
      likeCount: 445,
      isHot: false,
      isRecommended: true,
      tags: ['减量化', '绿色生活', '环保技巧'],
      createdAt: new Date('2024-03-25'),
      updatedAt: new Date('2024-04-08')
    }
  ];

  private quizResults: QuizResult[] = [];

  private userBrowseHistory: UserBrowseHistory[] = [];

  private userQuizStatusMap: Map<string, UserQuizStatus> = new Map();

  private userInterestProfiles: Map<string, UserInterestProfile> = new Map();

  private recyclingPoints: RecyclingPoint[] = [
    {
      id: '1',
      name: '阳光小区固定回收点',
      type: RecyclingPointType.FIXED,
      address: '阳光小区北门左侧',
      latitude: 39.9042,
      longitude: 116.4074,
      openingHours: '周一至周日 08:00-20:00',
      phone: '13800138001',
      description: '小区内最大的固定回收点，配备专职回收人员',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=recycling%20station%20community%20garbage%20collection%20point&image_size=square',
      distance: 0.3,
      acceptedTypes: [
        { type: GarbageTypeEnum.RECYCLABLE, name: '可回收物', icon: 'recycling', color: '#2196f3' },
        { type: GarbageTypeEnum.OTHER, name: '其他垃圾', icon: 'delete', color: '#9e9e9e' }
      ],
      crowdingLevel: CrowdingLevel.LOW,
      crowdingPercentage: 25,
      todayWeight: 156.8,
      todayCount: 42,
      isActive: true,
      lastUpdated: new Date()
    },
    {
      id: '2',
      name: '智能回收箱A1-1',
      type: RecyclingPointType.SMART,
      address: '阳光小区1号楼楼下',
      latitude: 39.9045,
      longitude: 116.4078,
      openingHours: '24小时开放',
      phone: '400-888-8888',
      description: '智能回收箱，支持扫码投放，自动称重积分',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=smart%20recycling%20bin%20automated%20waste%20machine&image_size=square',
      distance: 0.1,
      acceptedTypes: [
        { type: GarbageTypeEnum.RECYCLABLE, name: '可回收物', icon: 'recycling', color: '#2196f3' },
        { type: GarbageTypeEnum.HAZARDOUS, name: '有害垃圾', icon: 'warning', color: '#ff9800' }
      ],
      crowdingLevel: CrowdingLevel.MEDIUM,
      crowdingPercentage: 65,
      todayWeight: 89.5,
      todayCount: 68,
      isActive: true,
      lastUpdated: new Date()
    },
    {
      id: '3',
      name: '绿源社区回收中心',
      type: RecyclingPointType.COMMUNITY,
      address: '绿源社区服务中心东侧',
      latitude: 39.9050,
      longitude: 116.4060,
      openingHours: '周一至周五 09:00-18:00，周末休息',
      phone: '13800138002',
      description: '大型社区回收中心，提供上门回收预约服务',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=community%20recycling%20center%20environmental%20service&image_size=square',
      distance: 1.2,
      acceptedTypes: [
        { type: GarbageTypeEnum.RECYCLABLE, name: '可回收物', icon: 'recycling', color: '#2196f3' },
        { type: GarbageTypeEnum.KITCHEN, name: '厨余垃圾', icon: 'restaurant', color: '#4caf50' },
        { type: GarbageTypeEnum.HAZARDOUS, name: '有害垃圾', icon: 'warning', color: '#ff9800' },
        { type: GarbageTypeEnum.OTHER, name: '其他垃圾', icon: 'delete', color: '#9e9e9e' }
      ],
      crowdingLevel: CrowdingLevel.LOW,
      crowdingPercentage: 15,
      todayWeight: 234.2,
      todayCount: 35,
      isActive: true,
      lastUpdated: new Date()
    },
    {
      id: '4',
      name: '智能回收箱A3-2',
      type: RecyclingPointType.SMART,
      address: '阳光小区3号楼楼下',
      latitude: 39.9038,
      longitude: 116.4080,
      openingHours: '24小时开放',
      phone: '400-888-8888',
      description: '智能回收箱，支持扫码投放，自动称重积分',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=smart%20recycling%20bin%20automated%20waste%20machine&image_size=square',
      distance: 0.2,
      acceptedTypes: [
        { type: GarbageTypeEnum.RECYCLABLE, name: '可回收物', icon: 'recycling', color: '#2196f3' },
        { type: GarbageTypeEnum.HAZARDOUS, name: '有害垃圾', icon: 'warning', color: '#ff9800' }
      ],
      crowdingLevel: CrowdingLevel.HIGH,
      crowdingPercentage: 90,
      todayWeight: 112.3,
      todayCount: 85,
      isActive: true,
      lastUpdated: new Date()
    },
    {
      id: '5',
      name: '幸福里小区固定回收点',
      type: RecyclingPointType.FIXED,
      address: '幸福里小区南门右侧',
      latitude: 39.9060,
      longitude: 116.4055,
      openingHours: '周一至周日 07:00-21:00',
      phone: '13800138003',
      description: '幸福里小区主要回收点，服务周边三个小区',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=recycling%20station%20community%20garbage%20collection%20point&image_size=square',
      distance: 1.8,
      acceptedTypes: [
        { type: GarbageTypeEnum.RECYCLABLE, name: '可回收物', icon: 'recycling', color: '#2196f3' },
        { type: GarbageTypeEnum.KITCHEN, name: '厨余垃圾', icon: 'restaurant', color: '#4caf50' },
        { type: GarbageTypeEnum.OTHER, name: '其他垃圾', icon: 'delete', color: '#9e9e9e' }
      ],
      crowdingLevel: CrowdingLevel.MEDIUM,
      crowdingPercentage: 55,
      todayWeight: 178.6,
      todayCount: 52,
      isActive: true,
      lastUpdated: new Date()
    },
    {
      id: '6',
      name: '智能回收箱B1-1',
      type: RecyclingPointType.SMART,
      address: '幸福里小区1号楼楼下',
      latitude: 39.9058,
      longitude: 116.4050,
      openingHours: '24小时开放',
      phone: '400-888-8888',
      description: '智能回收箱，支持扫码投放，自动称重积分',
      image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=smart%20recycling%20bin%20automated%20waste%20machine&image_size=square',
      distance: 1.9,
      acceptedTypes: [
        { type: GarbageTypeEnum.RECYCLABLE, name: '可回收物', icon: 'recycling', color: '#2196f3' },
        { type: GarbageTypeEnum.HAZARDOUS, name: '有害垃圾', icon: 'warning', color: '#ff9800' }
      ],
      crowdingLevel: CrowdingLevel.LOW,
      crowdingPercentage: 30,
      todayWeight: 67.4,
      todayCount: 41,
      isActive: true,
      lastUpdated: new Date()
    }
  ];

  constructor() { }

  getUsers(): User[] {
    return [...this.users];
  }

  getUserById(id: string): User | undefined {
    return this.users.find(u => u.id === id);
  }

  getUserByUsername(username: string): User | undefined {
    return this.users.find(u => u.username === username);
  }

  getUserByEmail(email: string): User | undefined {
    return this.users.find(u => u.email === email);
  }

  createUser(user: Omit<User, 'id' | 'createdAt' | 'isActive' | 'points'>): User {
    const newUser: User = {
      ...user,
      id: (this.users.length + 1).toString(),
      points: 100,
      createdAt: new Date(),
      isActive: true
    };
    this.users.push(newUser);
    return newUser;
  }

  updateUser(id: string, updates: Partial<User>): User | undefined {
    const index = this.users.findIndex(u => u.id === id);
    if (index !== -1) {
      this.users[index] = { ...this.users[index], ...updates };
      return this.users[index];
    }
    return undefined;
  }

  getOrders(): Order[] {
    return [...this.orders];
  }

  getOrderById(id: string): Order | undefined {
    return this.orders.find(o => o.id === id);
  }

  getOrdersByUserId(userId: string): Order[] {
    return this.orders.filter(o => o.userId === userId);
  }

  getOrdersByCollectorId(collectorId: string): Order[] {
    return this.orders.filter(o => o.collectorId === collectorId);
  }

  createOrder(order: Omit<Order, 'id' | 'orderNumber' | 'collectorId' | 'collectorName' | 'actualWeight' | 'status' | 'pointsEarned' | 'createdAt' | 'updatedAt'>, user: User): Order {
    const orderCount = this.orders.filter(o => 
      o.createdAt.toDateString() === new Date().toDateString()
    ).length + 1;
    
    const newOrder: Order = {
      ...order,
      id: (this.orders.length + 1).toString(),
      orderNumber: `ORD${new Date().toISOString().slice(0, 10).replace(/-/g, '')}${orderCount.toString().padStart(3, '0')}`,
      collectorId: null,
      collectorName: null,
      actualWeight: null,
      status: OrderStatus.PENDING,
      pointsEarned: null,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.orders.push(newOrder);
    return newOrder;
  }

  updateOrder(id: string, updates: Partial<Order>): Order | undefined {
    const index = this.orders.findIndex(o => o.id === id);
    if (index !== -1) {
      this.orders[index] = { 
        ...this.orders[index], 
        ...updates,
        updatedAt: new Date()
      };
      return this.orders[index];
    }
    return undefined;
  }

  getPointsTransactions(): PointsTransaction[] {
    return [...this.pointsTransactions];
  }

  getPointsTransactionsByUserId(userId: string): PointsTransaction[] {
    return this.pointsTransactions.filter(t => t.userId === userId);
  }

  createPointsTransaction(transaction: Omit<PointsTransaction, 'id'>): PointsTransaction {
    const newTransaction: PointsTransaction = {
      ...transaction,
      id: (this.pointsTransactions.length + 1).toString()
    };
    this.pointsTransactions.push(newTransaction);
    return newTransaction;
  }

  getProducts(): Product[] {
    return [...this.products];
  }

  getProductById(id: string): Product | undefined {
    return this.products.find(p => p.id === id);
  }

  updateProductStock(id: string, quantity: number): Product | undefined {
    const index = this.products.findIndex(p => p.id === id);
    if (index !== -1) {
      this.products[index].stock -= quantity;
      return this.products[index];
    }
    return undefined;
  }

  getStatistics(): RecyclingStatistics {
    const totalWeight = this.orders
      .filter(o => o.status === OrderStatus.COMPLETED && o.actualWeight)
      .reduce((sum, o) => sum + (o.actualWeight || 0), 0);
    
    const totalOrders = this.orders.length;
    const totalPointsEarned = this.pointsTransactions
      .filter(t => t.type === PointsTransactionType.EARNED)
      .reduce((sum, t) => sum + t.amount, 0);
    
    const activeUsers = this.users.filter(u => u.isActive).length;

    const garbageTypeStats: GarbageTypeStat[] = [];
    const typeMap = new Map<string, { weight: number; orders: number }>();
    
    this.orders
      .filter(o => o.status === OrderStatus.COMPLETED)
      .forEach(o => {
        const type = o.garbageType;
        if (!typeMap.has(type)) {
          typeMap.set(type, { weight: 0, orders: 0 });
        }
        const stats = typeMap.get(type)!;
        stats.weight += o.actualWeight || 0;
        stats.orders += 1;
      });

    typeMap.forEach((value, key) => {
      garbageTypeStats.push({
        type: key,
        weight: value.weight,
        orders: value.orders,
        percentage: totalWeight > 0 ? (value.weight / totalWeight) * 100 : 0
      });
    });

    const monthlyTrend: MonthlyTrend[] = [];
    const monthMap = new Map<string, { weight: number; orders: number; points: number }>();
    
    this.orders
      .filter(o => o.status === OrderStatus.COMPLETED)
      .forEach(o => {
        const monthKey = o.createdAt.toISOString().slice(0, 7);
        if (!monthMap.has(monthKey)) {
          monthMap.set(monthKey, { weight: 0, orders: 0, points: 0 });
        }
        const stats = monthMap.get(monthKey)!;
        stats.weight += o.actualWeight || 0;
        stats.orders += 1;
        stats.points += o.pointsEarned || 0;
      });

    monthMap.forEach((value, key) => {
      const [year, month] = key.split('-').map(Number);
      monthlyTrend.push({
        month: key,
        year,
        weight: value.weight,
        orders: value.orders,
        points: value.points
      });
    });

    return {
      totalWeight,
      totalOrders,
      totalPointsEarned,
      activeUsers,
      garbageTypeBreakdown: garbageTypeStats,
      monthlyTrend: monthlyTrend.sort((a, b) => a.month.localeCompare(b.month)),
      dailyTrend: []
    };
  }

  getKnowledgeArticles(): KnowledgeArticle[] {
    return [...this.knowledgeArticles];
  }

  getKnowledgeArticleById(id: string): KnowledgeArticle | undefined {
    return this.knowledgeArticles.find(a => a.id === id);
  }

  getHotArticles(): KnowledgeArticle[] {
    return this.knowledgeArticles
      .filter(a => a.isHot)
      .sort((a, b) => b.viewCount - a.viewCount)
      .slice(0, 5);
  }

  getRecommendedArticles(userId?: string): KnowledgeArticle[] {
    if (!userId) {
      return this.getDefaultRecommendations();
    }

    const userHistory = this.userBrowseHistory.filter(h => h.userId === userId);
    const userQuizResults = this.quizResults.filter(r => r.userId === userId);

    if (userHistory.length === 0 && userQuizResults.length === 0) {
      return this.getDefaultRecommendations();
    }

    const categoryScores = this.calculateCategoryScores(userId, userHistory, userQuizResults);
    const viewedArticleIds = new Set(userHistory.map(h => h.articleId));

    const scoredArticles = this.knowledgeArticles
      .filter(a => !viewedArticleIds.has(a.id))
      .map(article => ({
        article,
        score: this.calculateArticleScore(article, categoryScores)
      }))
      .sort((a, b) => b.score - a.score);

    if (scoredArticles.length === 0) {
      return this.getDefaultRecommendations();
    }

    return scoredArticles
      .slice(0, Math.min(6, scoredArticles.length))
      .map(sa => sa.article);
  }

  private getDefaultRecommendations(): KnowledgeArticle[] {
    return this.knowledgeArticles
      .filter(a => a.isRecommended)
      .sort((a, b) => b.likeCount + b.viewCount - (a.likeCount + a.viewCount))
      .slice(0, 6);
  }

  private calculateCategoryScores(
    userId: string,
    history: UserBrowseHistory[],
    quizResults: QuizResult[]
  ): Map<KnowledgeCategory, number> {
    const scores = new Map<KnowledgeCategory, number>();

    Object.values(KnowledgeCategory).forEach(cat => {
      scores.set(cat, 1);
    });

    const recentHistory = history
      .filter(h => {
        const daysSinceView = (new Date().getTime() - new Date(h.viewedAt).getTime()) / (1000 * 60 * 60 * 24);
        return daysSinceView < 30;
      });

    recentHistory.forEach(h => {
      const currentScore = scores.get(h.category) || 1;
      const daysSinceView = (new Date().getTime() - new Date(h.viewedAt).getTime()) / (1000 * 60 * 60 * 24);
      const recencyFactor = Math.max(0.5, 1 - (daysSinceView / 30));
      scores.set(h.category, currentScore + 0.5 * recencyFactor);
    });

    quizResults.forEach(result => {
      const article = this.knowledgeArticles.find(a => a.id === result.articleId);
      if (article) {
        const currentScore = scores.get(article.category) || 1;
        const performanceBonus = (result.correctCount / result.totalCount) * 0.8;
        scores.set(article.category, currentScore + performanceBonus);
      }
    });

    return scores;
  }

  private calculateArticleScore(
    article: KnowledgeArticle,
    categoryScores: Map<KnowledgeCategory, number>
  ): number {
    let score = 0;

    const categoryScore = categoryScores.get(article.category) || 1;
    score += categoryScore * 10;

    score += article.likeCount * 0.1;
    score += article.viewCount * 0.05;

    if (article.isHot) score += 5;
    if (article.isRecommended) score += 3;

    const daysOld = (new Date().getTime() - new Date(article.createdAt).getTime()) / (1000 * 60 * 60 * 24);
    if (daysOld < 7) score += 2;

    return score;
  }

  searchArticles(keyword: string): KnowledgeArticle[] {
    if (!keyword.trim()) {
      return this.getKnowledgeArticles();
    }
    const lowerKeyword = keyword.toLowerCase();
    return this.knowledgeArticles.filter(a =>
      a.title.toLowerCase().includes(lowerKeyword) ||
      a.summary.toLowerCase().includes(lowerKeyword) ||
      a.content.toLowerCase().includes(lowerKeyword) ||
      a.tags.some(t => t.toLowerCase().includes(lowerKeyword))
    );
  }

  getArticlesByCategory(category: KnowledgeCategory): KnowledgeArticle[] {
    return this.knowledgeArticles.filter(a => a.category === category);
  }

  incrementViewCount(articleId: string, userId?: string): void {
    const article = this.knowledgeArticles.find(a => a.id === articleId);
    if (article) {
      article.viewCount++;
    }

    if (userId && article) {
      const browseHistory: UserBrowseHistory = {
        id: (this.userBrowseHistory.length + 1).toString(),
        userId,
        articleId,
        category: article.category,
        viewedAt: new Date(),
        durationSeconds: 30
      };
      this.userBrowseHistory.push(browseHistory);
    }
  }

  incrementLikeCount(articleId: string): void {
    const article = this.knowledgeArticles.find(a => a.id === articleId);
    if (article) {
      article.likeCount++;
    }
  }

  getUserQuizStatus(userId: string, articleId: string): UserQuizStatus | undefined {
    const key = `${userId}-${articleId}`;
    return this.userQuizStatusMap.get(key);
  }

  hasUserCompletedQuiz(userId: string, articleId: string): boolean {
    const status = this.getUserQuizStatus(userId, articleId);
    return status?.hasCompleted || false;
  }

  hasUserEarnedPoints(userId: string, articleId: string): boolean {
    const status = this.getUserQuizStatus(userId, articleId);
    return status?.hasEarnedPoints || false;
  }

  createQuizResult(result: Omit<QuizResult, 'id' | 'createdAt'>): QuizResult {
    const key = `${result.userId}-${result.articleId}`;
    let existingStatus = this.userQuizStatusMap.get(key);

    const isFirstAttempt = !existingStatus;
    const hasPreviouslyEarnedPoints = existingStatus?.hasEarnedPoints || false;

    const willEarnPointsNow = result.pointsEarned > 0 && !hasPreviouslyEarnedPoints;

    const finalPointsEarned = willEarnPointsNow ? result.pointsEarned : 0;

    const newResult: QuizResult = {
      ...result,
      pointsEarned: finalPointsEarned,
      id: (this.quizResults.length + 1).toString(),
      createdAt: new Date()
    };
    this.quizResults.push(newResult);

    if (existingStatus) {
      existingStatus.attemptCount++;
      existingStatus.lastAttemptAt = new Date();
      existingStatus.hasCompleted = true;
      existingStatus.bestScore = Math.max(
        existingStatus.bestScore || 0,
        Math.round((result.correctCount / result.totalCount) * 100)
      );
      if (willEarnPointsNow) {
        existingStatus.hasEarnedPoints = true;
      }
    } else {
      const newStatus: UserQuizStatus = {
        userId: result.userId,
        articleId: result.articleId,
        hasCompleted: true,
        hasEarnedPoints: willEarnPointsNow,
        lastAttemptAt: new Date(),
        bestScore: Math.round((result.correctCount / result.totalCount) * 100),
        attemptCount: 1
      };
      this.userQuizStatusMap.set(key, newStatus);
    }

    return newResult;
  }

  getQuizResultsByUserId(userId: string): QuizResult[] {
    return this.quizResults.filter(r => r.userId === userId);
  }

  getRecyclingPoints(): RecyclingPoint[] {
    return [...this.recyclingPoints];
  }

  getRecyclingPointById(id: string): RecyclingPoint | undefined {
    return this.recyclingPoints.find(p => p.id === id);
  }

  getRecyclingPointsByType(type: RecyclingPointType): RecyclingPoint[] {
    return this.recyclingPoints.filter(p => p.type === type);
  }

  getRecyclingPointRankings(): RecyclingPointRanking[] {
    const sortedPoints = [...this.recyclingPoints]
      .sort((a, b) => b.todayWeight - a.todayWeight);

    return sortedPoints.map((point, index) => ({
      id: point.id,
      name: point.name,
      type: point.type,
      todayWeight: point.todayWeight,
      todayCount: point.todayCount,
      rank: index + 1,
      trend: index < 2 ? 'up' : (index > 4 ? 'down' : 'same')
    }));
  }

  updateCrowdingLevel(pointId: string, percentage: number): RecyclingPoint | undefined {
    const point = this.recyclingPoints.find(p => p.id === pointId);
    if (point) {
      point.crowdingPercentage = percentage;
      if (percentage < 40) {
        point.crowdingLevel = CrowdingLevel.LOW;
      } else if (percentage < 75) {
        point.crowdingLevel = CrowdingLevel.MEDIUM;
      } else {
        point.crowdingLevel = CrowdingLevel.HIGH;
      }
      point.lastUpdated = new Date();
      return point;
    }
    return undefined;
  }

  getNearbyPoints(lat: number, lng: number, radius: number): RecyclingPoint[] {
    return this.recyclingPoints
      .filter(p => p.isActive)
      .map(p => ({
        ...p,
        distance: this.calculateDistance(lat, lng, p.latitude, p.longitude)
      }))
      .filter(p => (p.distance || 0) <= radius)
      .sort((a, b) => (a.distance || 0) - (b.distance || 0));
  }

  private calculateDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLng = (lng2 - lng1) * Math.PI / 180;
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
      Math.sin(dLng / 2) * Math.sin(dLng / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  }
}
