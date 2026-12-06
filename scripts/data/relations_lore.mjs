// 显式关系库、阵营定义与“经典看点”策划数据
// 关系类型:
//   'colleague' : 同僚旧部 (黄 #facc15)
//   'kinship'   : 宗族/姻亲 (蓝紫 #818cf8)
//   'dual'      : 双重羁绊 (金橙 #fbbf24)
//   'rival'     : 宿敌交锋 (红 #f43f5e)
//   'hometown'  : 同乡/故交 (绿 #22c55e)
//   'mentor'    : 君臣/师承 (橙红 #fb923c)

export const EXPLICIT_RELATIONS = [
  // --- 双重羁绊 (同僚+宗族/结义/知己) ---
  ['liubei', 'guanyu', 'dual', '桃园结义 · 生死同袍'],
  ['liubei', 'zhangfei', 'dual', '桃园结义 · 异姓兄弟'],
  ['guanyu', 'zhangfei', 'dual', '桃园结义 · 万军同心'],
  ['caocao', 'xiahoudun', 'dual', '从弟兼元勋 · 同乘卧舆'],
  ['caocao', 'xiahouyuan', 'dual', '宗室连襟 · 虎步关右'],
  ['caocao', 'caoren', 'dual', '从弟 · 曹魏军柱'],
  ['caocao', 'caohong', 'dual', '从弟 · 荥阳舍马救主'],
  ['sunce', 'zhouyu', 'dual', '总角之好 · 升堂拜母兼连襟'],
  ['zhugeliang', 'pangtong', 'dual', '卧龙凤雏 · 同窗同僚'],
  ['xiahoudun', 'xiahouyuan', 'dual', '同族兄弟 · 曹营元勋'],
  ['caoren', 'caochun', 'dual', '亲兄弟 · 统率虎豹骑'],
  ['simayi', 'simashi', 'dual', '父子同谋 · 高平陵政变'],
  ['simayi', 'simazhao', 'dual', '父子同朝 · 晋业奠基'],
  ['simashi', 'simazhao', 'dual', '一母同胞 · 执掌曹魏'],
  ['luxun', 'lukang', 'dual', '父子两代东吴大都督'],
  ['guanyu', 'guanping', 'dual', '父子同战襄樊麦城'],
  ['zhangfei', 'zhangbao_shu', 'dual', '父子猛将'],
  ['machao', 'madai', 'dual', '从兄弟 · 西凉转战归蜀'],
  ['zhugeliang', 'zhugezhan', 'dual', '父子两代忠烈'],
  ['xunyu', 'xunyou', 'dual', '叔侄同佐曹操'],
  ['sunjian', 'sunce', 'dual', '父子开创江东'],
  ['sunce', 'sunquan', 'dual', '兄终弟及 · 托付江东'],
  ['zhugejin', 'zhugeke', 'dual', '父子同为东吴重臣'],
  ['mateng', 'machao', 'dual', '父子西凉军团'],
  ['zhangjiao', 'zhangbao_hj', 'dual', '太平道起义兄弟'],
  ['zhangjiao', 'zhangliang_hj', 'dual', '太平道起义兄弟'],

  // --- 宗族/姻亲 (跨越阵营或家族核心纽带) ---
  ['zhugeliang', 'zhugejin', 'kinship', '亲兄弟分仕蜀吴'],
  ['zhugeliang', 'zhugedan', 'kinship', '从兄弟分仕蜀魏'],
  ['zhugejin', 'zhugedan', 'kinship', '同族兄弟分仕吴魏'],
  ['liubei', 'sunshangxiang', 'kinship', '甘露寺政治联姻'],
  ['sunquan', 'sunshangxiang', 'kinship', '兄妹政治联姻'],
  ['sunce', 'daqiao', 'kinship', '江东佳偶'],
  ['zhouyu', 'xiaoqiao', 'kinship', '郎才女貌'],
  ['daqiao', 'xiaoqiao', 'kinship', '庐江二乔姐妹'],
  ['zhugeliang', 'huangyueying', 'kinship', '隆中良缘'],
  ['zhugeliang', 'huangchengyan', 'kinship', '翁婿 · 荆襄名门'],
  ['caocao', 'caopi', 'kinship', '父子承继魏业'],
  ['caocao', 'caozhi', 'kinship', '父子建安文宗'],
  ['caopi', 'caozhi', 'kinship', '七步成诗夺嫡兄弟'],
  ['caopi', 'zhenji', 'kinship', '夫妻 · 洛神赋渊源'],
  ['caozhi', 'zhenji', 'kinship', '叔嫂传说 · 感甄赋'],
  ['caorui', 'zhenji', 'kinship', '魏明帝与生母'],
  ['yuanxi', 'zhenji', 'kinship', '甄宓前夫'],
  ['yuanshao', 'yuanshu', 'kinship', '四世三公从兄弟'],
  ['yuanshao', 'yuantan', 'kinship', '父子长幼之争'],
  ['yuanshao', 'yuanshang', 'kinship', '废长立幼导致河北分裂'],
  ['zhangfei', 'xiahouba', 'kinship', '姻亲表亲（张飞妻为夏侯渊侄女）'],
  ['liushan', 'zhangxingcai', 'kinship', '夫妻 · 蜀汉帝后'],
  ['caocao', 'caojie', 'kinship', '父女 · 汉献帝后'],
  ['liuxie', 'caojie', 'kinship', '汉献帝与曹皇后'],
  ['dongzhuo', 'lubu', 'kinship', '义父子反目成仇'],
  ['dingyuan', 'lubu', 'kinship', '首任义父 · 遇害'],
  ['caocao', 'bianfuren', 'kinship', '夫妻 · 曹魏太祖与卞后'],
  ['simayi', 'zhangchunhua', 'kinship', '夫妻 · 惧内又共谋'],
  ['simazhao', 'wangyuanji', 'kinship', '夫妻 · 王肃之女'],
  ['wangsu', 'wangyuanji', 'kinship', '父女'],
  ['wanglang', 'wangsu', 'kinship', '父子儒宗'],
  ['caiyong', 'caiwenji', 'kinship', '父女传承汉室文献'],
  ['xunyu', 'xuncan', 'kinship', '父子'],
  ['dengai', 'dengzhong', 'kinship', '父子偷渡阴平'],
  ['sunquan', 'bulianshi', 'kinship', '夫妻 · 盛宠追封'],
  ['sunjian', 'wuguotai', 'kinship', '夫妻 · 江东基业双亲'],
  ['sunquan', 'wuguotai', 'kinship', '母子'],
  ['zhaoyun', 'zhaotong', 'kinship', '父子'],
  ['zhaoyun', 'zhaoguang', 'kinship', '父子'],
  ['pangde', 'panghui', 'kinship', '父子'],
  ['maliang', 'masu', 'kinship', '襄阳马氏五常兄弟'],
  ['mizhu', 'mifang', 'kinship', '兄弟分忠叛'],
  ['mizhu', 'mifuren', 'kinship', '兄妹'],
  ['liubei', 'mifuren', 'kinship', '夫妻 · 长坂托孤'],
  ['liubei', 'liushan', 'kinship', '父子'],
  ['simashi', 'yanghuiyu', 'kinship', '夫妻 · 羊祜之姐'],
  ['yanghu', 'yanghuiyu', 'kinship', '姐弟'],
  ['lukang', 'luji_wen', 'kinship', '父子文武传家'],
  ['luxun', 'gushao', 'kinship', '连襟姻亲'],
  ['guyong', 'gushao', 'kinship', '父子'],
  ['zhangzhao', 'zhangcheng', 'kinship', '父子'],
  ['zhugejin', 'zhangcheng', 'kinship', '翁婿'],
  ['mahuang_menghuo', 'zhurong', 'kinship', '南中夫妇共抗蜀军'],

  // --- 君臣/师承 ---
  ['luzhi', 'liubei', 'mentor', '卢植门下授业师徒'],
  ['luzhi', 'gongsunzan', 'mentor', '卢植门下同窗'],
  ['liubei', 'gongsunzan', 'mentor', '卢植门下师兄弟'],
  ['simahui', 'zhugeliang', 'mentor', '水镜先生举荐卧龙'],
  ['simahui', 'pangtong', 'mentor', '水镜先生点拨凤雏'],
  ['simahui', 'xushu', 'mentor', '水镜门下同窗'],
  ['zhugeliang', 'xushu', 'mentor', '同门知交 · 走马相荐'],
  ['zhugeliang', 'jiangwei', 'mentor', '衣钵相传 · 传授兵法'],
  ['liubei', 'zhugeliang', 'mentor', '三顾茅庐 · 鱼水君臣'],
  ['zhugeliang', 'liushan', 'mentor', '相父托孤 · 鞠躬尽瘁'],
  ['caocao', 'xunyu', 'mentor', '吾之子房 · 二十年君臣终决裂'],
  ['caocao', 'guojia', 'mentor', '知己君臣 · 托以后事'],
  ['sunquan', 'zhouyu', 'mentor', '外事不决问周瑜'],
  ['sunquan', 'lumeng', 'mentor', '孙权劝学 · 士别三日'],
  ['sunquan', 'luxun', 'mentor', '夷陵授帅印 · 晚年猜忌'],
  ['caiyong', 'guyong', 'mentor', '蔡邕授琴书予顾雍'],
  ['caiyong', 'wangcan', 'mentor', '倒屣相迎 · 赠书万卷'],
  ['wangyun', 'diaochan', 'mentor', '司徒密谋连环计'],
  ['huatuo', 'guanyu', 'mentor', '刮骨疗毒医患奇缘'],
  ['huatuo', 'caocao', 'mentor', '头风之疾下狱悲剧'],
  ['xunyu', 'guojia', 'mentor', '荀彧举荐郭嘉入曹'],
  ['xunyu', 'xunyou', 'mentor', '举荐族侄'],
  ['xunyu', 'zhongyao', 'mentor', '颍川名士互荐'],
  ['zhugeliang', 'masu', 'mentor', '情同父子 · 挥泪斩马谡'],
  ['caocao', 'guanyu', 'mentor', '爱才惜羽 · 上马金下马银'],

  // --- 宿敌交锋 ---
  ['caocao', 'liubei', 'rival', '煮酒论英雄 · 一生劲敌'],
  ['caocao', 'yuanshao', 'rival', '发小决裂 · 官渡定生死'],
  ['caocao', 'lubu', 'rival', '濮阳火烧 · 白门楼缢杀'],
  ['caocao', 'machao', 'rival', '潼关割须弃袍 · 杀父之仇'],
  ['caocao', 'sunquan', 'rival', '赤壁濡须 · 生子当如孙仲谋'],
  ['caocao', 'zhouyu', 'rival', '赤壁八十万大军灰飞烟灭'],
  ['caocao', 'zhangxiu', 'rival', '宛城丧长子与典韦'],
  ['zhugeliang', 'simayi', 'rival', '六出祁山 · 五丈原棋逢对手'],
  ['zhugeliang', 'zhouyu', 'rival', '既生瑜何生亮（演义经典对峙）'],
  ['zhugeliang', 'wanglang', 'rival', '阵前骂死王朗'],
  ['zhugeliang', 'mahuang_menghuo', 'rival', '七擒七纵南中归心'],
  ['guanyu', 'lumeng', 'rival', '白衣渡江 · 麦城终局'],
  ['guanyu', 'xuhuang', 'rival', '昔日故交 · 樊城兵刃相见'],
  ['guanyu', 'pangde', 'rival', '襄樊抬棺死战'],
  ['guanyu', 'yanliang', 'rival', '白马坡万军取首'],
  ['liubei', 'luxun', 'rival', '夷陵火烧连营七百里'],
  ['sunquan', 'zhangliao', 'rival', '逍遥津八百破十万'],
  ['sunquan', 'guanyu', 'rival', '求婚遭拒 · 荆州血仇'],
  ['huangzhong', 'xiahouyuan', 'rival', '定军山一战定乾坤'],
  ['zhangfei', 'lubu', 'rival', '三姓家奴 · 夺徐州宿怨'],
  ['liubei', 'lubu', 'rival', '辕门射戟 · 徐州反目'],
  ['lubu', 'dongzhuo', 'rival', '凤仪亭反目 · 戟刺太师'],
  ['diaochan', 'dongzhuo', 'rival', '连环计除国贼'],
  ['machao', 'xuchu', 'rival', '渭南裸衣酣战百余合'],
  ['jiangwei', 'dengai', 'rival', '陇西剑阁十年争锋'],
  ['jiangwei', 'zhonghui', 'rival', '剑阁对峙复合作密谋'],
  ['dengai', 'zhonghui', 'rival', '灭蜀争功反目两败'],
  ['yanghu', 'lukang', 'rival', '各守荆州推心置腹（羊陆之交）'],
  ['yuanshao', 'gongsunzan', 'rival', '界桥易京争夺河北'],
  ['caopi', 'sunquan', 'rival', '广陵临江叹波涛'],
  ['zhanghe', 'zhugeliang', 'rival', '木门道中伏身死'],
  ['zhanghe', 'zhangfei', 'rival', '宕渠瓦口关对决'],
  ['pangtong', 'zhangren', 'rival', '落凤坡伏击陨落'],
  ['ganning', 'lingtong', 'rival', '杀父之仇终因大局释怀'],
  ['ganning', 'shamoke', 'rival', '夷陵乱箭陨落'],
  ['taishici', 'sunce', 'rival', '神亭岭单挑不打不相识'],
  ['guanyu', 'huaxiong', 'rival', '温酒斩华雄'],
  ['zhaoyun', 'caocao', 'rival', '长坂坡七进七出'],
  ['weiyan', 'yangyi', 'rival', '丞相身后水火不容'],
  ['simayi', 'caoshuang', 'rival', '高平陵政变灭曹爽三族'],
  ['caomao', 'simazhao', 'rival', '百官面前拔剑讨贼殉难'],
  ['sunjian', 'liubiao', 'rival', '岘山流矢之仇'],
  ['zhugeliang', 'haozhao', 'rival', '陈仓二十余日攻防僵持'],
  ['yuanshu', 'liubei', 'rival', '淮南争徐州'],
  ['guanyu', 'zhangliao', 'hometown', '曹营知己 · 挂印留书'],
  ['xuhuang', 'guanyu', 'hometown', '河东同乡故交 · 敬而重之'],
  ['zhangliao', 'xuhuang', 'colleague', '五子良将并肩镇边'],
  ['zhaoyun', 'gongsunzan', 'colleague', '白马义从旧日君臣'],
  ['zhaoyun', 'liubei', 'dual', '微末相识 · 常山忠魂']
];

export const FACTIONS = [
  {
    id: '曹魏', name: '曹魏政权', en: 'Cao Wei', color: '#38bdf8',
    honors: '统一北方 · 官渡大捷 · 国力鼎盛四十六年',
    campaigns: ['官渡之战(200)', '白狼山征乌桓(207)', '合肥逍遥津(215)', '襄樊解围(219)', '灭蜀之战(263)'],
    coreIds: ['caocao', 'caopi', 'caorui', 'simayi', 'guojia', 'xunyu', 'xunyou', 'jiaxu', 'xiahoudun', 'xiahouyuan', 'caoren', 'zhangliao', 'zhanghe', 'xuhuang', 'dianwei', 'xuchu', 'dengai', 'caozhi']
  },
  {
    id: '蜀汉', name: '蜀汉政权', en: 'Shu Han', color: '#34d399',
    honors: '三顾茅庐 · 取益州汉中 · 兴复汉室四十二年',
    campaigns: ['博望坡/新野(207)', '长坂坡(208)', '定军山(219)', '水淹七军(219)', '南征七擒(225)', '六出祁山(228-234)'],
    coreIds: ['liubei', 'zhugeliang', 'guanyu', 'zhangfei', 'zhaoyun', 'machao', 'huangzhong', 'pangtong', 'fazheng', 'weiyan', 'jiangwei', 'xushu', 'liushan', 'jiangwan', 'feiyi']
  },
  {
    id: '东吴', name: '东吴政权', en: 'Eastern Wu', color: '#fb7185',
    honors: '赤壁大捷 · 坐断东南 · 三国国祚最长（五十一年）',
    campaigns: ['平定江东(195)', '赤壁之战(208)', '濡须口保卫战(213)', '白衣渡江(219)', '夷陵火攻(222)', '西陵保卫战(272)'],
    coreIds: ['sunquan', 'sunce', 'sunjian', 'zhouyu', 'lusu', 'lumeng', 'luxun', 'ganning', 'taishici', 'huanggai', 'zhoutai', 'lingtong', 'zhangzhao', 'lukang', 'xiaoqiao', 'sunshangxiang']
  },
  {
    id: '袁绍', name: '河北袁绍', en: 'Yuan Shao', color: '#fbbf24',
    honors: '十八路诸侯盟主 · 跨有冀青幽并四州',
    campaigns: ['界桥破公孙(192)', '易京灭公孙(199)', '官渡决战(200)'],
    coreIds: ['yuanshao', 'yanliang', 'wenchou', 'tianfeng', 'jushou', 'yuantan', 'yuanxi', 'yuanshang', 'shenpei', 'gaolan', 'chunyuqiong']
  },
  {
    id: '司马晋', name: '司马西晋', en: 'Sima Jin', color: '#818cf8',
    honors: '高平陵政变 · 灭蜀平吴 · 三分归晋一统天下',
    campaigns: ['高平陵之变(249)', '平定淮南三叛(251-258)', '灭蜀之战(263)', '灭吴之战(280)'],
    coreIds: ['simayi', 'simashi', 'simazhao', 'simayan', 'yanghu', 'duyu', 'zhonghui', 'dengai', 'wangjun', 'chenshou']
  },
  {
    id: '董卓', name: '西凉董卓', en: 'Dong Zhuo', color: '#c084fc',
    honors: '废立皇帝 · 挟迁长安 · 乱世之始',
    campaigns: ['洛阳专权(189)', '汜水/虎牢关(191)', '长安之乱(192)'],
    coreIds: ['dongzhuo', 'lubu', 'diaochan', 'lijue', 'guosi', 'huaxiong', 'liru', 'xurong', 'jiaxu']
  },
  {
    id: '吕布', name: '飞将吕布', en: 'Lu Bu', color: '#f472b6',
    honors: '虎牢战三英 · 辕门射戟 · 陷阵营精锐',
    campaigns: ['虎牢关(191)', '濮阳火战曹操(194)', '下邳白门楼(198)'],
    coreIds: ['lubu', 'chengong', 'lvmeng_gaoshun', 'zhangliao', 'diaochan', 'zhangmiao', 'caoxing']
  },
  {
    id: '刘表', name: '荆州刘表', en: 'Liu Biao', color: '#2dd4bf',
    honors: '单骑定荆襄 · 俊才云集水镜学宫',
    campaigns: ['岘山抗孙坚(191)', '博望新野屏障(201-208)'],
    coreIds: ['liubiao', 'caimao', 'kuaiyue', 'simahui', 'pangdegong', 'huangchengyan', 'liuqi', 'liucong']
  },
  {
    id: '汉室', name: '东汉朝廷', en: 'Han Court', color: '#94a3b8',
    honors: '四百年大汉正统 · 名儒忠臣义士集群',
    campaigns: ['平定黄巾(184)', '长安诛董(192)', '衣带诏密谋(200)'],
    coreIds: ['liuxie', 'wangyun', 'luzhi', 'huatuo', 'zhangzhongjing', 'kongrong', 'miheng', 'dongcheng', 'huangfusong', 'zhujun', 'caiyong']
  },
  {
    id: '刘璋', name: '益州刘璋', en: 'Liu Zhang', color: '#a3e635',
    honors: '天府之国 · 东州益州本土豪强交错',
    campaigns: ['绵竹抗张鲁(200)', '雒城死守一年(213)'],
    coreIds: ['liuzhang', 'liuyan', 'zhangren', 'zhangsong', 'wanglei', 'fazheng']
  },
  {
    id: '黄巾', name: '太平道黄巾', en: 'Yellow Turbans', color: '#eab308',
    honors: '苍天已死，黄天当立 · 席卷八州甲子起义',
    campaigns: ['甲子起义(184)', '长社之战(184)', '黑山百万众(185)'],
    coreIds: ['zhangjiao', 'zhangbao_hj', 'zhangliang_hj', 'zhangyan', 'bocai', 'guanhai']
  },
  {
    id: '马腾', name: '西凉马腾', en: 'Ma Teng / Xiliang', color: '#fb923c',
    honors: '西凉铁骑 · 潼关直逼曹操',
    campaigns: ['长平观勤王(194)', '潼关渭南决战(211)'],
    coreIds: ['mateng', 'machao', 'hansui', 'pangde', 'madai', 'yanxing']
  }
];

// 跨阵营对决（对应视频“世界杯小组赛·俱乐部队友各为其主”）
export const CROSS_FACTION_MATCHUPS = [
  {
    id: 'match_guan_liao',
    title: '曹营旧识 · 各为其主（赤壁/荆襄对峙）',
    subtitle: '200–219 · 白马同袍终成东西两线擎天巨擘',
    factions: ['蜀汉', '曹魏'],
    pairs: [
      { a: 'guanyu', b: 'zhangliao', tag: '昔日曹营生死知己 · 劝降白马坡' },
      { a: 'guanyu', b: 'xuhuang', tag: '河东同乡故交 · 樊城阵前公私分明' },
      { a: 'xushu', b: 'zhugeliang', tag: '水镜门下同窗 · 走马荐诸葛后归曹' }
    ]
  },
  {
    id: 'match_zhuge_brothers',
    title: '诸葛三杰 · 一门分仕魏蜀吴',
    subtitle: '“蜀得其龙，吴得其虎，魏得其狗”——三国最奇特家族政治布局',
    factions: ['蜀汉', '东吴'],
    pairs: [
      { a: 'zhugeliang', b: 'zhugejin', tag: '同胞亲兄弟 · 赤壁成都外交对手' },
      { a: 'zhugeliang', b: 'zhugedan', tag: '族兄弟分仕蜀汉与曹魏' },
      { a: 'zhugejin', b: 'zhugeke', tag: '江东两代诸葛执政' }
    ]
  },
  {
    id: 'match_xiliang_divide',
    title: '西凉分裂 · 潼关旧部倒戈相向',
    subtitle: '211–219 · 昔日关陇同袍在汉中与樊城生死相搏',
    factions: ['蜀汉', '曹魏'],
    pairs: [
      { a: 'pangde', b: 'machao', tag: '庞德原为马超心腹 · 后归曹对抗旧主' },
      { a: 'pangde', b: 'guanyu', tag: '樊城抬棺誓死箭射关羽' },
      { a: 'machao', b: 'hansui', tag: '叔侄联军潼关中贾诩离间计' }
    ]
  },
  {
    id: 'match_late_three_kingdoms',
    title: '后三国奇缘 · 宗室叛魏与双雄惜别',
    subtitle: '249–278 · 政局剧变下跨越阵营的人性微光',
    factions: ['蜀汉', '司马晋'],
    pairs: [
      { a: 'xiahouba', b: 'jiangwei', tag: '高平陵政变后夏侯霸奔蜀助姜维' },
      { a: 'yanghu', b: 'lukang', tag: '羊陆之交 · 战场上互赠良药美酒' },
      { a: 'jiangwei', b: 'zhonghui', tag: '灭蜀后密谋复汉独立' }
    ]
  }
];

// 经典名场面（对应视频“经典名场面”）
export const CLASSIC_SCENES = [
  {
    id: 'scene_taoyuan',
    title: '桃园三结义',
    year: '184 · 东汉末年涿郡',
    poemTitle: '不求同年同月同日生',
    poemLines: ['桃花灼灼，义结金兰', '三十六年，生死相随'],
    desc: '刘备、关羽、张飞于涿郡张飞庄后桃园焚香祭告天地结为异姓兄弟，缔造汉末最具号召力的忠义核心。',
    focusIds: ['liubei', 'guanyu', 'zhangfei']
  },
  {
    id: 'scene_sanying',
    title: '三英战吕布',
    year: '191 · 虎牢关之战',
    poemTitle: '人中吕布，马中赤兔',
    poemLines: ['画戟横空，关下无敌', '三雄合围，撼动诸侯'],
    desc: '十八路诸侯讨伐董卓受阻虎牢关，吕布连败联军数将；张飞挺矛先出，关羽刘备相继夹攻，大战八十余合。',
    focusIds: ['lubu', 'liubei', 'guanyu', 'zhangfei']
  },
  {
    id: 'scene_baimenlou',
    title: '白门楼殒命',
    year: '198 · 下邳之战',
    poemTitle: '大耳儿最叵信者',
    poemLines: ['赤兔失蹄，画戟坠地', '一语既落，飞将魂断'],
    desc: '曹操决沂泗之水淹下邳，部将侯成宋宪魏续缚吕布陈宫出降；吕布求免而刘备一言提醒曹操“公不见丁建阳董太师乎”，吕布与陈宫高顺皆殁。',
    focusIds: ['lubu', 'caocao', 'liubei', 'chengong', 'lvmeng_gaoshun', 'zhangliao']
  },
  {
    id: 'scene_guandu',
    title: '官渡焚乌巢',
    year: '200 · 官渡决战',
    poemTitle: '以弱胜强定中原',
    poemLines: ['许攸夜奔，火照乌巢', '河北四州，一朝倾颓'],
    desc: '袁绍十万大军南下官渡，曹操采许攸之谋亲率五千精骑奇袭乌巢焚粮，张郃高览倒戈归曹，一战奠定统一北方胜局。',
    focusIds: ['caocao', 'yuanshao', 'xuyou', 'zhanghe', 'guojia', 'chunyuqiong']
  },
  {
    id: 'scene_maolu',
    title: '三顾茅庐 · 隆中对',
    year: '207 · 南阳隆中',
    poemTitle: '草堂一策三分天下',
    poemLines: ['孤之有孔明，犹鱼之有水', '跨有荆益，天下有变'],
    desc: '徐庶走马荐诸葛，刘备三顾草庐请出二十七岁的诸葛亮；一篇《隆中对》先定跨荆益、联东吴、待天时的三国终局蓝图。',
    focusIds: ['liubei', 'zhugeliang', 'xushu', 'simahui', 'guanyu', 'zhangfei']
  },
  {
    id: 'scene_chibi',
    title: '赤壁之战 · 联吴火攻',
    year: '208 · 乌林赤壁',
    poemTitle: '谈笑间樯橹灰飞烟灭',
    poemLines: ['东南风起，火船蔽江', '孙刘并力，鼎足乃成'],
    desc: '曹操南下荆州号称八十万，周瑜、鲁肃、黄盖与诸葛亮联手抗曹，巧借东南风与苦肉诈降焚毁曹军连环战船。',
    focusIds: ['zhouyu', 'zhugeliang', 'caocao', 'sunquan', 'huanggai', 'lusu', 'pangtong']
  },
  {
    id: 'scene_changban',
    title: '长坂坡 · 七进七出',
    year: '208 · 当阳长坂',
    poemTitle: '常山赵子龙在此',
    poemLines: ['怀抱幼主，血战重围', '喝断长坂，曹兵胆寒'],
    desc: '刘备弃樊城南撤遭虎豹骑追及，赵云单骑杀入曹营七进七出救出阿斗，张飞二十余骑横矛喝断当阳桥。',
    focusIds: ['zhaoyun', 'zhangfei', 'liubei', 'liushan', 'caocao', 'caochun']
  },
  {
    id: 'scene_xiangfan',
    title: '襄樊水淹七军',
    year: '219 · 襄阳樊城',
    poemTitle: '威震华夏终走麦城',
    poemLines: ['汉水暴溢，于禁束手', '白衣渡江，星陨临沮'],
    desc: '关羽北攻襄樊借汉水淹没于禁七军，庞德抬棺死战不屈；东吴吕蒙趁虚白衣渡江袭取荆州，徐晃解围樊城，一代武圣败走麦城。',
    focusIds: ['guanyu', 'lumeng', 'xuhuang', 'pangde', 'yujin', 'caoren']
  },
  {
    id: 'scene_yiling',
    title: '夷陵火烧连营',
    year: '222 · 夷陵猇亭',
    poemTitle: '书生拜将退蜀七百里',
    poemLines: ['树林连营，犯兵大忌', '火光冲天，白帝托孤'],
    desc: '刘备为报关羽之仇倾全国东征，东吴三十九岁儒将陆逊坚守半年，待蜀军暑疲移营密林后一把火烧毁连营七百里。',
    focusIds: ['liubei', 'luxun', 'sunquan', 'zhaoyun', 'huangquan']
  },
  {
    id: 'scene_wuzhangyuan',
    title: '五丈原星陨',
    year: '234 · 渭南五丈原',
    poemTitle: '死诸葛走生仲达',
    poemLines: ['木牛流马，秋风五丈', '将星虽坠，余威犹存'],
    desc: '诸葛亮最后一次北伐与司马懿相持百余日，积劳成疾病逝军中；临终遗计杨仪姜维反旗鸣鼓吓退司马懿追兵。',
    focusIds: ['zhugeliang', 'simayi', 'jiangwei', 'weiyan', 'yangyi']
  }
];
