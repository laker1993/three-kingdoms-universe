// 核心旗舰人物库（含详尽生平时间轴、荣誉勋章、中英文/拼音及籍贯）
export const CORE_CHARACTERS = [
  // ================= 曹魏 =================
  {
    id: 'caocao', name: '曹操', en: 'Cao Cao', pinyin: 'caocao', years: '155–220',
    fame: 220, merit: 185, faction: '曹魏', role: '君主', origin: '沛国谯县',
    tag: '★ 乱世奸雄', title: '魏武帝 · 丞相魏王',
    honors: ['迎献帝都许', '官渡大捷', '统一北方', '建安文学领袖'],
    bio: '挟天子以令诸侯，官渡以少胜多统一中原，唯才是举奠定曹魏基业。',
    stints: [
      { faction: '汉室', label: '洛阳起兵/讨董联军', start: 189, end: 192 },
      { faction: '曹魏', label: '据兖州/迎天子都许', start: 192, end: 207 },
      { faction: '曹魏', label: '丞相/魏王统北方', start: 208, end: 220 }
    ]
  },
  {
    id: 'caopi', name: '曹丕', en: 'Cao Pi', pinyin: 'caopi', years: '187–226',
    fame: 162, merit: 128, faction: '曹魏', role: '君主', origin: '沛国谯县',
    tag: '★ 开国皇帝', title: '魏文帝',
    honors: ['代汉称帝', '推行九品中正制', '典论论文'],
    bio: '曹操次子，延康元年受禅称帝建魏，开创文学批评先河。',
    stints: [{ faction: '曹魏', label: '五官中郎将/魏文帝', start: 211, end: 226 }]
  },
  {
    id: 'caorui', name: '曹叡', en: 'Cao Rui', pinyin: 'caorui', years: '204–239',
    fame: 118, merit: 105, faction: '曹魏', role: '君主', origin: '沛国谯县',
    tag: '魏明帝', title: '魏明帝',
    honors: ['稳固东西两线', '屡拒诸葛亮北伐'],
    bio: '曹丕长子，即位后委任司马懿、曹真抵御蜀吴，后期大兴土木。',
    stints: [{ faction: '曹魏', label: '魏明帝亲政', start: 226, end: 239 }]
  },
  {
    id: 'caozhi', name: '曹植', en: 'Cao Zhi', pinyin: 'caozhi', years: '192–232',
    fame: 158, merit: 64, faction: '曹魏', role: '名士', origin: '沛国谯县',
    tag: '★ 建安才子', title: '陈思王 · 才高八斗',
    honors: ['洛神赋', '七步成诗', '建安风骨代表'],
    bio: '才华横溢受曹操器重，夺嫡落败后屡遭贬抑，诗赋独步建安。',
    stints: [{ faction: '曹魏', label: '邺城文坛/诸侯王', start: 211, end: 232 }]
  },
  {
    id: 'simayi', name: '司马懿', en: 'Sima Yi', pinyin: 'simayi', years: '179–251',
    fame: 205, merit: 168, faction: '曹魏', role: '谋士', origin: '河内温县',
    tag: '★ 鹰视狼顾', title: '太傅 · 晋宣帝',
    honors: ['拒蜀北伐', '平定辽东', '高平陵之变'],
    bio: '隐忍半生辅佐曹魏四代，高平陵夺权为司马氏代魏铺平道路。',
    stints: [
      { faction: '曹魏', label: '丞相府佐/曹操幕僚', start: 208, end: 220 },
      { faction: '曹魏', label: '西线拒蜀/辽东平叛', start: 226, end: 239 },
      { faction: '司马晋', label: '高平陵执政', start: 249, end: 251 }
    ]
  },
  {
    id: 'guojia', name: '郭嘉', en: 'Guo Jia', pinyin: 'guojia', years: '170–207',
    fame: 184, merit: 132, faction: '曹魏', role: '谋士', origin: '颍川阳翟',
    tag: '★ 鬼才谋士', title: '军师祭酒 · 洧阳亭侯',
    honors: ['十胜十败论', '水淹下邳', '奇袭乌桓'],
    bio: '初投袁绍而不合，归曹后算无遗策，惜三十八岁病逝柳城归途。',
    stints: [
      { faction: '袁绍', label: '初见袁绍未仕', start: 191, end: 192 },
      { faction: '曹魏', label: '军师祭酒', start: 196, end: 207 }
    ]
  },
  {
    id: 'xunyu', name: '荀彧', en: 'Xun Yu', pinyin: 'xunyu', years: '163–212',
    fame: 176, merit: 148, faction: '曹魏', role: '谋士', origin: '颍川颍阴',
    tag: '★ 王佐之才', title: '尚书令 · 敬侯',
    honors: ['定都许昌', '留守兖州', '举荐群贤'],
    bio: '被曹操称为“吾之子房”，引荐郭嘉、荀攸等颍川名士，终因反对魏公封爵而饮恨。',
    stints: [
      { faction: '袁绍', label: '短暂入冀州', start: 191, end: 191 },
      { faction: '曹魏', label: '曹操核心大管家', start: 191, end: 212 }
    ]
  },
  {
    id: 'xunyou', name: '荀攸', en: 'Xun You', pinyin: 'xunyou', years: '157–214',
    fame: 138, merit: 126, faction: '曹魏', role: '谋士', origin: '颍川颍阴',
    tag: '谋主', title: '尚书令 · 谋主',
    honors: ['奇计十二策', '官渡破颜良', '襄助定河北'],
    bio: '荀彧之侄，深藏若虚，曹操称“公达外愚内智，人之师表”。',
    stints: [{ faction: '曹魏', label: '军师/尚书令', start: 196, end: 214 }]
  },
  {
    id: 'jiaxu', name: '贾诩', en: 'Jia Xu', pinyin: 'jiaxu', years: '147–223',
    fame: 172, merit: 130, faction: '曹魏', role: '谋士', origin: '武威姑臧',
    tag: '★ 毒士明哲', title: '太尉 · 肃侯',
    honors: ['劝李郭反攻长安', '宛城挫曹操', '官渡劝张绣降曹'],
    bio: '辗转董卓、张绣、曹操三主皆保善终，离间韩遂马超一战定关中。',
    stints: [
      { faction: '董卓', label: '董卓及李傕幕僚', start: 189, end: 195 },
      { faction: '刘表', label: '辅佐张绣屯宛城', start: 196, end: 199 },
      { faction: '曹魏', label: '随张绣归曹至太尉', start: 199, end: 223 }
    ]
  },
  {
    id: 'chengyu', name: '程昱', en: 'Cheng Yu', pinyin: 'chengyu', years: '141–220',
    fame: 130, merit: 112, faction: '曹魏', role: '谋士', origin: '东郡东阿',
    tag: '刚戾多谋', title: '卫尉 · 安乡侯',
    honors: ['死守三城保兖州', '十面埋伏破袁'],
    bio: '曹操失兖州时与荀彧死守三城，胆略过人，性刚直。',
    stints: [{ faction: '曹魏', label: '东阿起兵从曹', start: 192, end: 220 }]
  },
  {
    id: 'xiahoudun', name: '夏侯惇', en: 'Xiahou Dun', pinyin: 'xiahoudun', years: '157–220',
    fame: 168, merit: 134, faction: '曹魏', role: '名将', origin: '沛国谯县',
    tag: '★ 独眼将军', title: '大将军 · 忠侯',
    honors: ['拔矢啖睛', '独乘卧舆之宠', '元勋第一'],
    bio: '曹操最信赖的宗室宿将，自陈留起兵相随终生，地位崇高。',
    stints: [{ faction: '曹魏', label: '沛国起兵元从', start: 190, end: 220 }]
  },
  {
    id: 'xiahouyuan', name: '夏侯渊', en: 'Xiahou Yuan', pinyin: 'xiahouyuan', years: '160–219',
    fame: 152, merit: 122, faction: '曹魏', role: '名将', origin: '沛国谯县',
    tag: '虎步关右', title: '征西将军 · 愍侯',
    honors: ['三日五百里', '平定凉州宋建', '镇守汉中'],
    bio: '以神速奔袭著称，平关陇立赫赫战功，定军山战死于黄忠之手。',
    stints: [{ faction: '曹魏', label: '元从/征西镇汉中', start: 190, end: 219 }]
  },
  {
    id: 'caoren', name: '曹仁', en: 'Cao Ren', pinyin: 'caoren', years: '168–223',
    fame: 156, merit: 138, faction: '曹魏', role: '名将', origin: '沛国谯县',
    tag: '★ 天人将军', title: '大司马 · 忠侯',
    honors: ['南郡死守周瑜', '樊城抗关羽'],
    bio: '曹魏宗室军事支柱，屡挡东吴周瑜、蜀汉关羽于危城之中。',
    stints: [{ faction: '曹魏', label: '宗室大将/镇守荆襄', start: 190, end: 223 }]
  },
  {
    id: 'caohong', name: '曹洪', en: 'Cao Hong', pinyin: 'caohong', years: '169–232',
    fame: 122, merit: 108, faction: '曹魏', role: '名将', origin: '沛国谯县',
    tag: '舍马救主', title: '骠骑将军 · 乐城侯',
    honors: ['荥阳让马救曹操', '下辨拒刘备'],
    bio: '荥阳之败将战马让予曹操“天下可无洪，不可无公”。',
    stints: [{ faction: '曹魏', label: '元从宿将', start: 190, end: 232 }]
  },
  {
    id: 'caozhen', name: '曹真', en: 'Cao Zhen', pinyin: 'caozhen', years: '185–231',
    fame: 126, merit: 118, faction: '曹魏', role: '名将', origin: '沛国谯县',
    tag: '虎豹骑统领', title: '大司马 · 元侯',
    honors: ['街亭之战统帅', '稳守陈仓'],
    bio: '曹操族子，统率虎豹骑，前期在西线多次挫败诸葛亮北伐。',
    stints: [{ faction: '曹魏', label: '虎豹骑/西线大都督', start: 210, end: 231 }]
  },
  {
    id: 'zhangliao', name: '张辽', en: 'Zhang Liao', pinyin: 'zhangliao', years: '169–222',
    fame: 186, merit: 150, faction: '曹魏', role: '名将', origin: '雁门马邑',
    tag: '★ 威震逍遥津', title: '前将军 · 五子良将之首',
    honors: ['白狼山斩蹋顿', '八百破十万', '止啼名将'],
    bio: '初从丁原、董卓、吕布，归曹后与关羽相交甚笃，合肥一战八百铁骑破孙权十万大军。',
    stints: [
      { faction: '董卓', label: '并州丁原/董卓麾下', start: 188, end: 192 },
      { faction: '吕布', label: '随吕布转战徐州', start: 192, end: 198 },
      { faction: '曹魏', label: '白门楼降曹/镇合肥', start: 198, end: 222 }
    ]
  },
  {
    id: 'zhanghe', name: '张郃', en: 'Zhang He', pinyin: 'zhanghe', years: '167–231',
    fame: 154, merit: 136, faction: '曹魏', role: '名将', origin: '河间鄚县',
    tag: '★ 巧变善阵', title: '征西车骑将军 · 五子良将',
    honors: ['街亭破马谡', '从平汉中'],
    bio: '官渡之战自袁绍归曹，诸葛亮亦深惮其用兵巧变，最终木门道中伏身亡。',
    stints: [
      { faction: '袁绍', label: '河北大将', start: 191, end: 200 },
      { faction: '曹魏', label: '官渡降曹/西线主力', start: 200, end: 231 }
    ]
  },
  {
    id: 'xuhuang', name: '徐晃', en: 'Xu Huang', pinyin: 'xuhuang', years: '169–227',
    fame: 150, merit: 130, faction: '曹魏', role: '名将', origin: '河东杨县',
    tag: '★ 周亚夫之风', title: '右将军 · 五子良将',
    honors: ['长驱直入解樊城', '治军严整'],
    bio: '河东名将，曾与关羽故交，樊城外长驱直入破关羽围阵，得曹操极高赞誉。',
    stints: [
      { faction: '汉室', label: '杨奉麾下护献帝东归', start: 192, end: 196 },
      { faction: '曹魏', label: '归曹为五子良将', start: 196, end: 227 }
    ]
  },
  {
    id: 'yujin', name: '于禁', en: 'Yu Jin', pinyin: 'yujin', years: '165–221',
    fame: 136, merit: 110, faction: '曹魏', role: '名将', origin: '泰山钜平',
    tag: '毅重严整', title: '左将军 · 五子良将',
    honors: ['宛城整军', '官渡先登'],
    bio: '五子良将中最早获假节钺者，然襄樊水淹七军降于关羽，晚年返魏愧死。',
    stints: [{ faction: '曹魏', label: '鲍信旧部归曹', start: 192, end: 221 }]
  },
  {
    id: 'yuejin', name: '乐进', en: 'Yue Jin', pinyin: 'yuejin', years: '160–218',
    fame: 128, merit: 118, faction: '曹魏', role: '名将', origin: '阳平卫国',
    tag: '每战先登', title: '右将军 · 五子良将',
    honors: ['官渡斩淳于琼', '合肥协守'],
    bio: '容貌短小而胆烈过人，每战必率先登城，随张辽共守合肥。',
    stints: [{ faction: '曹魏', label: '陈留首从曹操', start: 190, end: 218 }]
  },
  {
    id: 'dianwei', name: '典韦', en: 'Dian Wei', pinyin: 'dianwei', years: '155–197',
    fame: 175, merit: 102, faction: '曹魏', role: '名将', origin: '陈留己吾',
    tag: '★ 古之恶来', title: '校尉 · 帐前第一猛士',
    honors: ['濮阳救主', '宛城死战'],
    bio: '使八十斤双铁戟，宛城张绣夜袭时独守营门力战至死，护曹操脱险。',
    stints: [{ faction: '曹魏', label: '张邈军转曹营亲卫', start: 193, end: 197 }]
  },
  {
    id: 'xuchu', name: '许褚', en: 'Xu Chu', pinyin: 'xuchu', years: '170–230',
    fame: 170, merit: 118, faction: '曹魏', role: '名将', origin: '沛国谯县',
    tag: '★ 虎痴护卫', title: '武卫将军 · 牟乡侯',
    honors: ['渭南裸衣战马超', '渡河护主'],
    bio: '力如虎而痴愚忠直，继典韦之后统率虎士卫队，渭水单枪挡马超。',
    stints: [{ faction: '曹魏', label: '淮汝归曹宿卫三代', start: 197, end: 230 }]
  },
  {
    id: 'pangde', name: '庞德', en: 'Pang De', pinyin: 'pangde', years: '170–219',
    fame: 146, merit: 108, faction: '曹魏', role: '名将', origin: '南安狟道',
    tag: '★ 抬棺决死', title: '立义将军 · 壮侯',
    honors: ['襄樊箭射关羽', '宁死不屈'],
    bio: '原马超西凉心腹悍将，后归曹操，樊城携棺誓死抗关羽，被擒不屈壮烈殉节。',
    stints: [
      { faction: '马腾', label: '随马腾马超征战关陇', start: 196, end: 211 },
      { faction: '曹魏', label: '随张鲁降曹', start: 215, end: 219 }
    ]
  },
  {
    id: 'dengai', name: '邓艾', en: 'Deng Ai', pinyin: 'dengai', years: '197–264',
    fame: 156, merit: 140, faction: '曹魏', role: '名将', origin: '义阳棘阳',
    tag: '★ 偷渡阴平', title: '太尉 · 灭蜀主将',
    honors: ['淮南屯田', '奇兵偷渡阴平灭蜀'],
    bio: '口吃而善屯田用兵，与姜维缠斗多年，率奇兵攀越阴平天险迫降刘禅。',
    stints: [
      { faction: '曹魏', label: '屯田/西线抗姜维', start: 238, end: 263 },
      { faction: '司马晋', label: '灭蜀后遭钟会诬陷', start: 263, end: 264 }
    ]
  },
  {
    id: 'zhonghui', name: '钟会', en: 'Zhong Hui', pinyin: 'zhonghui', years: '225–264',
    fame: 142, merit: 120, faction: '曹魏', role: '谋士', origin: '颍川长社',
    tag: '才智狂士', title: '司徒 · 镇西将军',
    honors: ['破剑阁牵制姜维', '辅司马昭平淮南'],
    bio: '钟繇幼子，才敏多计，灭蜀后与姜维密谋独立不成反被乱兵所杀。',
    stints: [{ faction: '司马晋', label: '司马昭心腹/灭蜀主帅', start: 255, end: 264 }]
  },
  {
    id: 'yangxiu', name: '杨修', en: 'Yang Xiu', pinyin: 'yangxiu', years: '175–219',
    fame: 148, merit: 60, faction: '曹魏', role: '名士', origin: '弘农华阴',
    tag: '★ 鸡肋之叹', title: '丞相主簿',
    honors: ['一合酥', '阔字门', '答教十余条'],
    bio: '四世三公杨彪之子，才思敏捷却卷入曹植夺嫡，因鸡肋事件被曹操所杀。',
    stints: [{ faction: '曹魏', label: '丞相仓曹属/主簿', start: 205, end: 219 }]
  },
  {
    id: 'zhenji', name: '甄宓', en: 'Lady Zhen', pinyin: 'zhenfu', years: '183–221',
    fame: 144, merit: 52, faction: '曹魏', role: '名士', origin: '中山无极',
    tag: '★ 洛神原型', title: '文昭甄皇后',
    honors: ['邺城奇缘', '塘上行'],
    bio: '原袁熙之妻，邺城破后归曹丕，生魏明帝曹叡，后因失宠被赐死。',
    stints: [
      { faction: '袁绍', label: '嫁袁熙居邺城', start: 199, end: 204 },
      { faction: '曹魏', label: '曹丕夫人/追封皇后', start: 204, end: 221 }
    ]
  },
  {
    id: 'caiwenji', name: '蔡琰', en: 'Cai Wenji', pinyin: 'caiwenji', years: '177–249',
    fame: 140, merit: 58, faction: '曹魏', role: '名士', origin: '陈留圉县',
    tag: '★ 悲愤才女', title: '蔡文姬',
    honors: ['胡笳十八拍', '悲愤诗', '默写藏书四百余篇'],
    bio: '蔡邕之女，乱世流落匈奴十二载，得曹操重金赎归续写《汉书》遗产。',
    stints: [{ faction: '曹魏', label: '曹操重金赎归许昌', start: 207, end: 249 }]
  },

  // ================= 蜀汉 =================
  {
    id: 'liubei', name: '刘备', en: 'Liu Bei', pinyin: 'liubei', years: '161–223',
    fame: 215, merit: 170, faction: '蜀汉', role: '君主', origin: '涿郡涿县',
    tag: '★ 汉昭烈帝', title: '蜀汉开国皇帝',
    honors: ['桃园结义', '三顾茅庐', '汉中称王', '白帝托孤'],
    bio: '百折不挠的乱世枭雄与仁德之主，半生漂泊终得荆益称帝蜀汉。',
    stints: [
      { faction: '汉室', label: '涿郡起兵/平原相', start: 184, end: 194 },
      { faction: '陶谦', label: '领徐州牧', start: 194, end: 198 },
      { faction: '曹魏', label: '依附曹操/衣带诏', start: 199, end: 200 },
      { faction: '袁绍', label: '短暂避居河北', start: 200, end: 201 },
      { faction: '刘表', label: '驻屯新野依刘表', start: 201, end: 208 },
      { faction: '蜀汉', label: '联吴破曹/取荆益称帝', start: 208, end: 223 }
    ]
  },
  {
    id: 'zhugeliang', name: '诸葛亮', en: 'Zhuge Liang', pinyin: 'zhugeliang', years: '181–234',
    fame: 219, merit: 178, faction: '蜀汉', role: '谋士', origin: '琅琊阳都',
    tag: '★ 卧龙丞相', title: '蜀汉丞相 · 武乡侯',
    honors: ['隆中对', '借东风联吴', '七擒孟获', '前后出师表'],
    bio: '鞠躬尽瘁死而后已的千古名相，内治巴蜀，外联东吴，六出祁山北伐曹魏。',
    stints: [
      { faction: '刘表', label: '躬耕南阳隆中', start: 197, end: 207 },
      { faction: '蜀汉', label: '三顾出山/丞相托孤', start: 207, end: 234 }
    ]
  },
  {
    id: 'guanyu', name: '关羽', en: 'Guan Yu', pinyin: 'guanyu', years: '160–220',
    fame: 218, merit: 162, faction: '蜀汉', role: '名将', origin: '河东解良',
    tag: '★ 武圣关公', title: '前将军 · 汉寿亭侯',
    honors: ['温酒斩华雄', '斩颜良解白马', '水淹七军威震华夏'],
    bio: '忠义化身，白马坡为报曹恩斩颜良后挂印封金归刘，后督荆州败走麦城。',
    stints: [
      { faction: '汉室', label: '桃园结义起兵', start: 184, end: 199 },
      { faction: '曹魏', label: '短暂归曹/斩颜良报恩', start: 200, end: 200 },
      { faction: '蜀汉', label: '古城相会/镇守荆州', start: 201, end: 220 }
    ]
  },
  {
    id: 'zhangfei', name: '张飞', en: 'Zhang Fei', pinyin: 'zhangfei', years: '167–221',
    fame: 198, merit: 146, faction: '蜀汉', role: '名将', origin: '涿郡涿县',
    tag: '★ 万人敌', title: '车骑将军 · 五虎上将',
    honors: ['当阳桥喝退曹军', '义释严颜', '宕渠破张郃'],
    bio: '勇猛粗中有细，长坂桥二十余骑断后令曹军不敢前，惜醉后鞭挞士卒遇害。',
    stints: [
      { faction: '汉室', label: '桃园起兵从兄', start: 184, end: 208 },
      { faction: '蜀汉', label: '入川克巴郡/阆中都督', start: 208, end: 221 }
    ]
  },
  {
    id: 'zhaoyun', name: '赵云', en: 'Zhao Yun', pinyin: 'zhaoyun', years: '168–229',
    fame: 206, merit: 144, faction: '蜀汉', role: '名将', origin: '常山真定',
    tag: '★ 常胜将军', title: '征南将军 · 五虎上将',
    honors: ['七进七出救阿斗', '汉水空营计', '箕谷殿后不失军资'],
    bio: '初从公孙瓒，识刘备于微末而追随终身，忠勇兼备、德行无瑕。',
    stints: [
      { faction: '公孙瓒', label: '白马义从旧将', start: 191, end: 199 },
      { faction: '蜀汉', label: '邺城归刘/护卫终身', start: 200, end: 229 }
    ]
  },
  {
    id: 'machao', name: '马超', en: 'Ma Chao', pinyin: 'machao', years: '176–222',
    fame: 185, merit: 126, faction: '蜀汉', role: '名将', origin: '扶风茂陵',
    tag: '★ 锦马超', title: '骠骑将军 · 五虎上将',
    honors: ['潼关杀得曹操割须弃袍', '威震羌胡'],
    bio: '西凉名门之后，起兵潼关令曹操惊呼“马儿不死，吾无葬地”，后降刘备入蜀。',
    stints: [
      { faction: '马腾', label: '西凉起兵/潼关战曹', start: 196, end: 213 },
      { faction: '张鲁', label: '短暂依附汉中张鲁', start: 213, end: 214 },
      { faction: '蜀汉', label: '成都归刘位列五虎', start: 214, end: 222 }
    ]
  },
  {
    id: 'huangzhong', name: '黄忠', en: 'Huang Zhong', pinyin: 'huangzhong', years: '148–220',
    fame: 174, merit: 128, faction: '蜀汉', role: '名将', origin: '南阳郡',
    tag: '★ 老当益壮', title: '后将军 · 五虎上将',
    honors: ['长沙战关羽', '定军山斩夏侯渊'],
    bio: '早年事刘表，六旬归刘备常为先锋，汉中定军山一战斩曹魏征西大将夏侯渊。',
    stints: [
      { faction: '刘表', label: '长沙守将', start: 192, end: 208 },
      { faction: '蜀汉', label: '归刘入川扬名定军山', start: 209, end: 220 }
    ]
  },
  {
    id: 'pangtong', name: '庞统', en: 'Pang Tong', pinyin: 'pangtong', years: '179–214',
    fame: 172, merit: 112, faction: '蜀汉', role: '谋士', origin: '荆州襄阳',
    tag: '★ 凤雏先生', title: '军师中郎将',
    honors: ['赤壁献连环计', '百里之才', '助定益州'],
    bio: '与诸葛亮齐名“卧龙凤雏”，劝刘备夺益州以成鼎足，惜殒命落凤坡年仅三十六。',
    stints: [
      { faction: '东吴', label: '周瑜功曹/献连环计', start: 208, end: 209 },
      { faction: '蜀汉', label: '归刘辅取益州', start: 209, end: 214 }
    ]
  },
  {
    id: 'fazheng', name: '法正', en: 'Fa Zheng', pinyin: 'fazheng', years: '176–220',
    fame: 148, merit: 132, faction: '蜀汉', role: '谋士', origin: '扶风郿县',
    tag: '★ 奇谋智囊', title: '尚书令 · 翼侯',
    honors: ['献计迎刘备入川', '定军山妙计斩夏侯渊'],
    bio: '诸葛亮最敬畏的谋略奇才，“法孝直若在，则能制主上，令不东行”。',
    stints: [
      { faction: '刘璋', label: '郁郁不得志之益州部属', start: 196, end: 211 },
      { faction: '蜀汉', label: '助取西川定汉中', start: 211, end: 220 }
    ]
  },
  {
    id: 'weiyan', name: '魏延', en: 'Wei Yan', pinyin: 'weiyan', years: '175–234',
    fame: 164, merit: 124, faction: '蜀汉', role: '名将', origin: '义阳郡',
    tag: '★ 镇守汉中', title: '征西大将军',
    honors: ['独镇汉中十余年', '阳溪大破郭淮', '提出子午谷奇谋'],
    bio: '勇略绝伦，刘备拔擢其越级镇汉中；诸葛亮逝后因与杨仪火并被马岱斩杀。',
    stints: [{ faction: '蜀汉', label: '随刘入蜀镇汉中', start: 209, end: 234 }]
  },
  {
    id: 'jiangwei', name: '姜维', en: 'Jiang Wei', pinyin: 'jiangwei', years: '202–264',
    fame: 178, merit: 134, faction: '蜀汉', role: '名将', origin: '天水冀县',
    tag: '★ 幼麒继志', title: '大将军 · 凉州才俊',
    honors: ['受诸葛亮衣钵', '九伐中原', '一计害三贤'],
    bio: '原魏国天水青年才俊，归蜀后承诸葛亮遗志苦撑北伐，蜀亡后仍策反钟会图复国。',
    stints: [
      { faction: '曹魏', label: '天水郡中郎将', start: 222, end: 228 },
      { faction: '蜀汉', label: '首次北伐降蜀承大统', start: 228, end: 264 }
    ]
  },
  {
    id: 'xushu', name: '徐庶', en: 'Xu Shu', pinyin: 'xushu', years: '168–232',
    fame: 158, merit: 96, faction: '蜀汉', role: '谋士', origin: '颍川长社',
    tag: '★ 荐诸葛于新野', title: '右中郎将 · 走马荐诸葛',
    honors: ['破曹仁八门金锁', '力荐卧龙出山'],
    bio: '水镜门下同窗，助刘备新野首战立功；老母被曹操所获乃北归，终生不为曹献一谋。',
    stints: [
      { faction: '刘表', label: '避乱荆州结交水镜', start: 196, end: 207 },
      { faction: '蜀汉', label: '新野军师/走马荐诸葛', start: 207, end: 208 },
      { faction: '曹魏', label: '为母入曹终身不献计', start: 208, end: 232 }
    ]
  },
  {
    id: 'liushan', name: '刘禅', en: 'Liu Shan', pinyin: 'liushan', years: '207–271',
    fame: 165, merit: 74, faction: '蜀汉', role: '君主', origin: '涿郡涿县',
    tag: '乐不思蜀', title: '蜀汉后主 · 安乐公',
    honors: ['信重诸葛亮十余年', '蜀汉在位最长君主'],
    bio: '长坂坡赵云怀中救出，称帝四十一年，早期委政诸葛亮使蜀境安定。',
    stints: [
      { faction: '蜀汉', label: '蜀汉后主在位四十一年', start: 223, end: 263 },
      { faction: '司马晋', label: '迁居洛阳封安乐公', start: 263, end: 271 }
    ]
  },
  {
    id: 'huangyueying', name: '黄月英', en: 'Huang Yueying', pinyin: 'huangyueying', years: '185–235',
    fame: 132, merit: 68, faction: '蜀汉', role: '名士', origin: '荆州襄阳',
    tag: '奇巧贤妻', title: '诸葛亮之妻',
    honors: ['木牛流马传说', '荆襄名门之女'],
    bio: '襄阳名士黄承彦之女，才智机巧，相传启发诸葛亮制木牛流马。',
    stints: [{ faction: '蜀汉', label: '辅佐孔明居隆中入蜀', start: 204, end: 235 }]
  },
  {
    id: 'mahuang_menghuo', name: '孟获', en: 'Meng Huo', pinyin: 'menghuo', years: '185–240',
    fame: 145, merit: 88, faction: '蜀汉', role: '群雄', origin: '南中建宁',
    tag: '七擒七纵', title: '南中首领 · 御史中丞',
    honors: ['南中豪强共主', '诚服归汉'],
    bio: '南中夷汉豪强，遭诸葛亮七擒七纵后真心归附，“南人不复反矣”。',
    stints: [{ faction: '蜀汉', label: '归附蜀汉任御史中丞', start: 225, end: 240 }]
  },

  // ================= 东吴 =================
  {
    id: 'sunquan', name: '孙权', en: 'Sun Quan', pinyin: 'sunquan', years: '182–252',
    fame: 204, merit: 164, faction: '东吴', role: '君主', origin: '吴郡富春',
    tag: '★ 碧眼紫髯', title: '吴大帝 · 生子当如孙仲谋',
    honors: ['联刘破曹赤壁', '据守江东半世纪', '武昌建业称帝'],
    bio: '十八岁继兄业坐断东南，内重张昭外任周瑜鲁肃陆逊，成就三分鼎足。',
    stints: [{ faction: '东吴', label: '接掌江东至称帝五十二年', start: 200, end: 252 }]
  },
  {
    id: 'sunce', name: '孙策', en: 'Sun Ce', pinyin: 'sunce', years: '175–200',
    fame: 180, merit: 145, faction: '东吴', role: '君主', origin: '吴郡富春',
    tag: '★ 江东小霸王', title: '长沙桓王',
    honors: ['挟玉玺借兵渡江', '数年平定江东六郡'],
    bio: '孙坚长子，与周瑜总角之好、共娶二乔，数年扫平江东却年仅二十六遇刺身亡。',
    stints: [
      { faction: '袁术', label: '淮南借兵袁术', start: 193, end: 195 },
      { faction: '东吴', label: '渡江创立江东基业', start: 195, end: 200 }
    ]
  },
  {
    id: 'zhouyu', name: '周瑜', en: 'Zhou Yu', pinyin: 'zhouyu', years: '175–210',
    fame: 200, merit: 158, faction: '东吴', role: '名将', origin: '庐江舒县',
    tag: '★ 曲有误周郎顾', title: '大都督 · 江东美周郎',
    honors: ['赤壁火攻大捷', '南郡破曹仁', '规划二分天下'],
    bio: '雄姿英发、雅量高致，三十四岁指挥赤壁之战大破曹操八十万大军。',
    stints: [{ faction: '东吴', label: '助孙策平江东/赤壁主帅', start: 195, end: 210 }]
  },
  {
    id: 'lusu', name: '鲁肃', en: 'Lu Su', pinyin: 'lusu', years: '172–217',
    fame: 162, merit: 138, faction: '东吴', role: '谋士', origin: '临淮东城',
    tag: '★ 榻上策大师', title: '大都督 · 忠厚长者',
    honors: ['榻上策定鼎足', '力主联刘抗曹', '单刀赴会'],
    bio: '江东罕有的战略大师，接任周瑜力维孙刘联盟，顾全抗曹大局。',
    stints: [{ faction: '东吴', label: '周瑜引荐入吴接大都督', start: 200, end: 217 }]
  },
  {
    id: 'lumeng', name: '吕蒙', en: 'Lu Meng', pinyin: 'lumeng', years: '178–220',
    fame: 168, merit: 142, faction: '东吴', role: '名将', origin: '汝南富陂',
    tag: '★ 刮目相看', title: '大都督 · 南郡太守',
    honors: ['士别三日刮目相看', '白衣渡江袭荆州'],
    bio: '行伍出身听孙权劝学而成通才名将，奇袭荆州擒杀关羽却旋即病故。',
    stints: [{ faction: '东吴', label: '随孙策征战/白衣渡江', start: 198, end: 220 }]
  },
  {
    id: 'luxun', name: '陆逊', en: 'Lu Xun', pinyin: 'luxun', years: '183–245',
    fame: 184, merit: 156, faction: '东吴', role: '名将', origin: '吴郡吴县',
    tag: '★ 火烧连营', title: '上大将军 · 丞相',
    honors: ['夷陵火烧连营七百里', '石亭破曹休', '出将入相'],
    bio: '江东四大望族陆氏栋梁，夷陵破刘备震慑蜀汉，晚年因二宫之争忧愤而终。',
    stints: [{ faction: '东吴', label: '孙权幕府至丞相大都督', start: 203, end: 245 }]
  },
  {
    id: 'ganning', name: '甘宁', en: 'Gan Ning', pinyin: 'ganning', years: '175–220',
    fame: 164, merit: 124, faction: '东吴', role: '名将', origin: '巴郡临江',
    tag: '★ 锦帆游侠', title: '折冲将军 · 江表虎臣',
    honors: ['百骑劫曹营', '献取荆州之策'],
    bio: '昔日锦帆贼魁，投黄祖未受重用后归孙权，濡须口百骑夜袭曹营令曹操叹服。',
    stints: [
      { faction: '刘表', label: '依附黄祖屯夏口', start: 204, end: 207 },
      { faction: '东吴', label: '归吴勇冠江表虎臣', start: 207, end: 220 }
    ]
  },
  {
    id: 'taishici', name: '太史慈', en: 'Taishi Ci', pinyin: 'taishici', years: '166–206',
    fame: 158, merit: 112, faction: '东吴', role: '名将', origin: '东莱黄县',
    tag: '★ 神亭酣战', title: '建昌都尉',
    honors: ['突围救孔融', '神亭岭大战孙策', '猿臂善射'],
    bio: '重信义擅射术，与孙策神亭搏斗成知己，归顺后镇海昏令刘磐不敢南窥。',
    stints: [
      { faction: '汉室', label: '北海救孔融/转投刘繇', start: 193, end: 196 },
      { faction: '东吴', label: '神亭后归顺孙策', start: 196, end: 206 }
    ]
  },
  {
    id: 'huanggai', name: '黄盖', en: 'Huang Gai', pinyin: 'huanggai', years: '154–215',
    fame: 154, merit: 120, faction: '东吴', role: '名将', origin: '零陵泉陵',
    tag: '★ 苦肉诈降', title: '偏将军 · 江表虎臣',
    honors: ['三代元勋', '赤壁火船破曹'],
    bio: '自孙坚起兵相随三代，赤壁亲率蒙冲斗舰诈降放火烧尽曹军水寨。',
    stints: [{ faction: '东吴', label: '历仕孙坚孙策孙权三世', start: 187, end: 215 }]
  },
  {
    id: 'zhoutai', name: '周泰', en: 'Zhou Tai', pinyin: 'zhoutai', years: '163–225',
    fame: 146, merit: 118, faction: '东吴', role: '名将', origin: '九江下蔡',
    tag: '★ 十二道伤疤', title: '汉中太守 · 江表虎臣',
    honors: ['宣城血战护孙权', '濡须酒宴指疤'],
    bio: '为救幼主孙权身被十二创几乎死去，孙权赐以青罗伞盖示荣宠。',
    stints: [{ faction: '东吴', label: '随孙策平江东贴身卫士', start: 195, end: 225 }]
  },
  {
    id: 'lingtong', name: '凌统', en: 'Ling Tong', pinyin: 'lingtong', years: '189–217',
    fame: 138, merit: 110, faction: '东吴', role: '名将', origin: '吴郡馀杭',
    tag: '义释甘宁', title: '偏将军 · 江表虎臣',
    honors: ['逍遥津死战护主', '以大局释杀父之仇'],
    bio: '父凌操战死甘宁箭下，逍遥津孤身血战护孙权脱险，终与甘宁释嫌共御外敌。',
    stints: [{ faction: '东吴', label: '江表虎臣主力', start: 204, end: 217 }]
  },
  {
    id: 'zhangzhao', name: '张昭', en: 'Zhang Zhao', pinyin: 'zhangzhao', years: '156–236',
    fame: 150, merit: 128, faction: '东吴', role: '谋士', origin: '彭城郡',
    tag: '内事不决问张昭', title: '辅吴将军',
    honors: ['孙策托孤重臣', '稳固江东内政'],
    bio: '江东文臣之首，重内政守成而赤壁主降，孙权称帝仍感其刚正。',
    stints: [{ faction: '东吴', label: '江东文臣领袖四十年', start: 195, end: 236 }]
  },
  {
    id: 'xiaoqiao', name: '小乔', en: 'Xiao Qiao', pinyin: 'xiaoqiao', years: '179–223',
    fame: 152, merit: 45, faction: '东吴', role: '名士', origin: '庐江皖县',
    tag: '★ 江东绝色', title: '周瑜夫人',
    honors: ['铜雀春深锁二乔'],
    bio: '庐江乔公次女，嫁周瑜成“郎才女貌”千古佳话。',
    stints: [{ faction: '东吴', label: '嫁周瑜居柴桑建业', start: 199, end: 223 }]
  },
  {
    id: 'daqiao', name: '大乔', en: 'Da Qiao', pinyin: 'daqiao', years: '177–220',
    fame: 148, merit: 45, faction: '东吴', role: '名士', origin: '庐江皖县',
    tag: '江东国色', title: '孙策夫人',
    honors: ['与妹小乔齐名江南'],
    bio: '孙策平定皖城后纳为夫人，孙策早逝后守寡抚孤。',
    stints: [{ faction: '东吴', label: '嫁孙策居吴郡', start: 199, end: 220 }]
  },
  {
    id: 'sunshangxiang', name: '孙尚香', en: 'Sun Shangxiang', pinyin: 'sunshangxiang', years: '190–221',
    fame: 162, merit: 54, faction: '东吴', role: '名士', origin: '吴郡富春',
    tag: '★ 弓腰姬', title: '孙夫人',
    honors: ['甘露寺政治联姻', '侍婢百余执刀侍立'],
    bio: '孙权之妹，才捷刚猛有诸兄之风，联姻刘备成三国最著名的政治婚姻。',
    stints: [
      { faction: '蜀汉', label: '嫁刘备居荆州公安', start: 209, end: 211 },
      { faction: '东吴', label: '归吴居建业', start: 211, end: 221 }
    ]
  },

  // ================= 群雄与其他势力 =================
  {
    id: 'lubu', name: '吕布', en: 'Lu Bu', pinyin: 'lubu', years: '160–199',
    fame: 210, merit: 130, faction: '吕布', role: '群雄', origin: '五原九原',
    tag: '★ 飞将无双', title: '温侯 · 三姓家奴',
    honors: ['虎牢关战三英', '诛杀董卓', '辕门射戟'],
    bio: '武艺天下第一，骑赤兔马持方天画戟，却反复无常先后背刺丁原董卓刘备，殒命白门楼。',
    stints: [
      { faction: '董卓', label: '杀丁原投董卓再诛董', start: 189, end: 192 },
      { faction: '袁绍', label: '北奔袁绍破黑山军', start: 193, end: 194 },
      { faction: '吕布', label: '袭兖州/夺徐州称霸', start: 194, end: 198 }
    ]
  },
  {
    id: 'diaochan', name: '貂蝉', en: 'Diaochan', pinyin: 'diaochan', years: '175–199',
    fame: 190, merit: 78, faction: '董卓', role: '名士', origin: '并州忻州',
    tag: '★ 闭月连环', title: '四大美女之一',
    honors: ['凤仪亭连环计', '离间董卓吕布'],
    bio: '受司徒王允所托施连环计，以弱女子之身离间董卓吕布父子除国贼。',
    stints: [
      { faction: '董卓', label: '王允府/长安连环计', start: 191, end: 192 },
      { faction: '吕布', label: '随吕布流转徐州', start: 192, end: 198 }
    ]
  },
  {
    id: 'dongzhuo', name: '董卓', en: 'Dong Zhuo', pinyin: 'dongzhuo', years: '132–192',
    fame: 182, merit: 118, faction: '董卓', role: '群雄', origin: '陇西临洮',
    tag: '★ 乱世国贼', title: '太师 · 相国',
    honors: ['率西凉铁骑入洛阳', '火烧洛阳迁长安'],
    bio: '借何进召兵入京废立皇帝、专断朝政，引发十八路诸侯讨董拉开三国乱世序幕。',
    stints: [{ faction: '董卓', label: '霸京师迁长安被诛', start: 189, end: 192 }]
  },
  {
    id: 'yuanshao', name: '袁绍', en: 'Yuan Shao', pinyin: 'yuanshao', years: '154–202',
    fame: 178, merit: 138, faction: '袁绍', role: '群雄', origin: '汝南汝阳',
    tag: '★ 四世三公', title: '讨董盟主 · 河北霸主',
    honors: ['十八路诸侯盟主', '统有冀青幽并四州'],
    bio: '汉末势力最盛之诸侯，尽有河北四州却外宽内忌、多谋少决，官渡一战败于曹操。',
    stints: [
      { faction: '汉室', label: '讨董联军盟主', start: 189, end: 191 },
      { faction: '袁绍', label: '跨有四州争衡中原', start: 191, end: 202 }
    ]
  },
  {
    id: 'yuanshu', name: '袁术', en: 'Yuan Shu', pinyin: 'yuanshu', years: '155–199',
    fame: 146, merit: 88, faction: '袁术', role: '群雄', origin: '汝南汝阳',
    tag: '仲氏伪帝', title: '仲氏皇帝',
    honors: ['凭传国玉玺僭号称帝', '淮南霸主'],
    bio: '袁绍从弟，得传国玉玺后于寿春悍然称帝，众叛亲离吐血而亡。',
    stints: [{ faction: '袁术', label: '据南阳寿春称帝覆灭', start: 190, end: 199 }]
  },
  {
    id: 'chengong', name: '陈宫', en: 'Chen Gong', pinyin: 'chengong', years: '155–199',
    fame: 148, merit: 96, faction: '吕布', role: '谋士', origin: '东郡东武阳',
    tag: '捉放曹义士', title: '吕布第一谋主',
    honors: ['反曹迎吕布据兖州', '白门楼慷慨赴死'],
    bio: '曾弃官随曹复因猜忌决裂，转辅吕布终未见用，白门楼拒降引颈就戮。',
    stints: [
      { faction: '曹魏', label: '早年从曹后叛离', start: 190, end: 194 },
      { faction: '吕布', label: '辅佐吕布至白门楼', start: 194, end: 198 }
    ]
  },
  {
    id: 'liubiao', name: '刘表', en: 'Liu Biao', pinyin: 'liubiao', years: '142–208',
    fame: 142, merit: 102, faction: '刘表', role: '群雄', origin: '山阳高平',
    tag: '八俊刺史', title: '荆州牧 · 镇南将军',
    honors: ['单骑定荆襄', '兴办学校聚文士'],
    bio: '汉室宗亲、名士八俊，跨踏荆楚十余年却守成无进取之心，逝后其子降曹。',
    stints: [{ faction: '刘表', label: '单骑入荆州牧守十八年', start: 190, end: 208 }]
  },
  {
    id: 'gongsunzan', name: '公孙瓒', en: 'Gongsun Zan', pinyin: 'gongsunzan', years: '152–199',
    fame: 138, merit: 100, faction: '公孙瓒', role: '群雄', origin: '辽西令支',
    tag: '★ 白马将军', title: '前将军 · 易京楼',
    honors: ['白马义从威震边塞', '刘备同门师兄'],
    bio: '与刘备同师事卢植，率白马义从横扫胡虏，终在易京之战败于袁绍自焚。',
    stints: [{ faction: '公孙瓒', label: '幽州白马将军', start: 188, end: 199 }]
  },
  {
    id: 'zhangjiao', name: '张角', en: 'Zhang Jiao', pinyin: 'zhangjiao', years: '140–184',
    fame: 162, merit: 110, faction: '黄巾', role: '群雄', origin: '巨鹿郡',
    tag: '★ 天公将军', title: '太平道教主',
    honors: ['苍天已死，黄天当立', '甲子起义震动天下'],
    bio: '创太平道聚众数十万，于公元184年发动黄巾起义，揭开东汉瓦解序幕。',
    stints: [{ faction: '黄巾', label: '太平道传教与黄巾起义', start: 180, end: 184 }]
  },
  {
    id: 'mateng', name: '马腾', en: 'Ma Teng', pinyin: 'mateng', years: '156–212',
    fame: 134, merit: 94, faction: '马腾', role: '群雄', origin: '扶风茂陵',
    tag: '西凉枭雄', title: '卫尉 · 伏波将军后裔',
    honors: ['起兵勤王讨李傕', '威镇陇右'],
    bio: '马超之父，入朝为卫尉后因长子起兵潼关被曹操诛杀于邺城。',
    stints: [{ faction: '马腾', label: '割据凉州入朝遇害', start: 189, end: 212 }]
  },
  {
    id: 'huatuo', name: '华佗', en: 'Hua Tuo', pinyin: 'huatuo', years: '145–208',
    fame: 170, merit: 95, faction: '汉室', role: '名士', origin: '沛国谯县',
    tag: '★ 外科神医', title: '神医 · 麻沸散五禽戏',
    honors: ['发明麻沸散', '关羽刮骨疗毒', '创五禽戏'],
    bio: '沛国神医，擅外科开腹与针灸，为关羽刮骨疗毒，后因欲开颅治曹操头风下狱死。',
    stints: [{ faction: '汉室', label: '行医江淮许昌', start: 190, end: 208 }]
  },
  {
    id: 'simahui', name: '司马徽', en: 'Sima Hui', pinyin: 'simahui', years: '150–208',
    fame: 136, merit: 72, faction: '刘表', role: '名士', origin: '颍川阳翟',
    tag: '★ 水镜先生', title: '水镜先生',
    honors: ['卧龙凤雏得一可安天下', '培育荆襄英才'],
    bio: '隐居襄阳授徒，诸葛亮、庞统、徐庶皆受其赏识与点拨。',
    stints: [{ faction: '刘表', label: '荆襄水镜学宫', start: 195, end: 208 }]
  },
  {
    id: 'luzhi', name: '卢植', en: 'Lu Zhi', pinyin: 'luzhi', years: '139–192',
    fame: 134, merit: 108, faction: '汉室', role: '谋士', origin: '涿郡涿县',
    tag: '汉末名儒', title: '北中郎将 · 尚书',
    honors: ['授业刘备公孙瓒', '直言斥董卓废立'],
    bio: '海内大儒，曾任北中郎将平黄巾，刘备与公孙瓒皆出其门下。',
    stints: [{ faction: '汉室', label: '洛阳讲学与平黄巾', start: 175, end: 192 }]
  },
  {
    id: 'sunjian', name: '孙坚', en: 'Sun Jian', pinyin: 'sunjian', years: '155–191',
    fame: 166, merit: 122, faction: '东吴', role: '名将', origin: '吴郡富春',
    tag: '★ 江东猛虎', title: '破虏将军 · 武烈帝',
    honors: ['斩华雄破吕布', '唯一攻入洛阳诸侯', '得传国玉玺'],
    bio: '东吴奠基之祖，勇猛破董卓率先入洛阳，征荆州刘表时中流矢卒于岘山。',
    stints: [
      { faction: '汉室', label: '平黄巾/讨董先锋', start: 184, end: 191 },
      { faction: '东吴', label: '长沙太守起兵江东祖', start: 187, end: 191 }
    ]
  },
  {
    id: 'yanliang', name: '颜良', en: 'Yan Liang', pinyin: 'yanliang', years: '165–200',
    fame: 138, merit: 90, faction: '袁绍', role: '名将', origin: '河北郡',
    tag: '河北勇冠三军', title: '河北四庭柱之首',
    honors: ['白马连挫曹军诸将'],
    bio: '袁绍帐下第一猛将，白马之战二十合败徐晃，被关羽万军之中刺死于麾盖下。',
    stints: [{ faction: '袁绍', label: '河北大将', start: 191, end: 200 }]
  },
  {
    id: 'wenchou', name: '文丑', en: 'Wen Chou', pinyin: 'wenchou', years: '166–200',
    fame: 134, merit: 88, faction: '袁绍', role: '名将', origin: '河北郡',
    tag: '河北名将', title: '河北四庭柱',
    honors: ['磐河战赵云', '延津挫张辽徐晃'],
    bio: '与颜良齐名之河北悍将，官渡序战延津中伏死于乱军。',
    stints: [{ faction: '袁绍', label: '河北大将', start: 191, end: 200 }]
  },
  {
    id: 'tianfeng', name: '田丰', en: 'Tian Feng', pinyin: 'tianfeng', years: '152–200',
    fame: 132, merit: 98, faction: '袁绍', role: '谋士', origin: '巨鹿郡',
    tag: '刚而犯上', title: '别驾 · 河北首谋',
    honors: ['预言官渡持久必胜', '劝袭许昌'],
    bio: '智谋不在荀彧之下，因直谏阻官渡决战下狱，袁绍战败反因羞愧杀之。',
    stints: [{ faction: '袁绍', label: '河北冀州别驾', start: 191, end: 200 }]
  },
  {
    id: 'jushou', name: '沮授', en: 'Ju Shou', pinyin: 'jushou', years: '153–200',
    fame: 130, merit: 98, faction: '袁绍', role: '谋士', origin: '广平郡',
    tag: '河北智囊', title: '监军 · 奋威将军',
    honors: ['献迎奉天子策', '力劝官渡缓战'],
    bio: '极早提出奉迎天子之策，官渡之战被俘宁死不降，曹操叹“孤早相得，天下不足虑”。',
    stints: [{ faction: '袁绍', label: '韩馥旧部归袁监军', start: 191, end: 200 }]
  },
  {
    id: 'lvmeng_gaoshun', name: '高顺', en: 'Gao Shun', pinyin: 'gaoshun', years: '162–199',
    fame: 142, merit: 104, faction: '吕布', role: '名将', origin: '并州郡',
    tag: '★ 陷阵营统帅', title: '陷阵营都尉',
    honors: ['所将七百余人号陷阵营', '攻克小沛败夏侯惇'],
    bio: '清白有威严、不饮酒不受馈遗，率领三国最精锐的陷阵营，白门楼沉默赴死。',
    stints: [{ faction: '吕布', label: '吕布最忠勇精锐之将', start: 192, end: 198 }]
  },
  {
    id: 'xiahouba', name: '夏侯霸', en: 'Xiahou Ba', pinyin: 'xiahouba', years: '192–259',
    fame: 124, merit: 98, faction: '蜀汉', role: '名将', origin: '沛国谯县',
    tag: '★ 宗室投蜀', title: '车骑将军',
    honors: ['曹魏宗室入蜀', '助姜维北伐'],
    bio: '夏侯渊次子，因高平陵之变惧司马懿诛杀而南奔蜀汉，与表妹张飞妻氏有亲。',
    stints: [
      { faction: '曹魏', label: '右将军/征蜀护军', start: 228, end: 249 },
      { faction: '蜀汉', label: '高平陵后南奔蜀汉', start: 249, end: 259 }
    ]
  },
  {
    id: 'mengda', name: '孟达', en: 'Meng Da', pinyin: 'mengda', years: '175–228',
    fame: 122, merit: 90, faction: '曹魏', role: '名将', origin: '扶风郿县',
    tag: '★ 反复降将', title: '新城太守',
    honors: ['献图入川助刘备', '降魏后复通诸葛'],
    bio: '初同法正迎刘备入川，后因坐视关羽不救惧罪降魏，复欲反魏归蜀被司马懿八日急行诛杀。',
    stints: [
      { faction: '刘璋', label: '益州部将', start: 205, end: 211 },
      { faction: '蜀汉', label: '守上庸房陵', start: 211, end: 220 },
      { faction: '曹魏', label: '降魏封新城太守', start: 220, end: 228 }
    ]
  },
  {
    id: 'zhugejin', name: '诸葛瑾', en: 'Zhuge Jin', pinyin: 'zhugejin', years: '174–241',
    fame: 136, merit: 114, faction: '东吴', role: '谋士', origin: '琅琊阳都',
    tag: '★ 诸葛长兄', title: '大将军 · 左都护',
    honors: ['奉使蜀汉秉公无私', '兄弟分仕蜀吴'],
    bio: '诸葛亮亲兄、诸葛恪之父，深得孙权信重，多次出使成都公私分明。',
    stints: [{ faction: '东吴', label: '东吴重臣四十年', start: 200, end: 241 }]
  },
  {
    id: 'zhugeke', name: '诸葛恪', en: 'Zhuge Ke', pinyin: 'zhugeke', years: '203–253',
    fame: 128, merit: 106, faction: '东吴', role: '谋士', origin: '琅琊阳都',
    tag: '蓝田玉才', title: '太傅 · 东兴大捷',
    honors: ['东兴大破魏军', '抚定山越'],
    bio: '诸葛瑾长子，少有才名，孙权托孤掌权后东兴大捷，然轻敌合肥新城后遭孙峻政变族灭。',
    stints: [{ faction: '东吴', label: '东吴太傅辅政', start: 226, end: 253 }]
  },
  {
    id: 'jiangwan', name: '蒋琬', en: 'Jiang Wan', pinyin: 'jiangwan', years: '185–246',
    fame: 126, merit: 124, faction: '蜀汉', role: '谋士', origin: '零陵湘乡',
    tag: '社稷之器', title: '大司马 · 尚书令',
    honors: ['诸葛亮指定接班人', '镇静保蜀'],
    bio: '继诸葛亮之后执掌蜀汉军政十二年，以方正雅量维系蜀中稳定。',
    stints: [{ faction: '蜀汉', label: '入蜀佐政/大司马', start: 214, end: 246 }]
  },
  {
    id: 'feiyi', name: '费祎', en: 'Fei Yi', pinyin: 'feiyi', years: '198–253',
    fame: 124, merit: 122, faction: '蜀汉', role: '谋士', origin: '江夏鄳县',
    tag: '蜀汉四相', title: '大将军 · 录尚书事',
    honors: ['兴势大破曹爽十万', '息兵养民'],
    bio: '蜀汉四相之一，在汉中围棋退敌大破曹爽，遗憾遭降人郭脩刺杀于宴席。',
    stints: [{ faction: '蜀汉', label: '蜀汉大将军执政', start: 223, end: 253 }]
  },
  {
    id: 'dongyun', name: '董允', en: 'Dong Yun', pinyin: 'dongyun', years: '190–246',
    fame: 112, merit: 108, faction: '蜀汉', role: '谋士', origin: '南郡枝江',
    tag: '正色立朝', title: '侍中 · 蜀汉四相',
    honors: ['出师表点名托付', '抑制黄皓'],
    bio: '董和之子，严正辅佐后主刘禅，其在世时宦官黄皓始终不敢妄为。',
    stints: [{ faction: '蜀汉', label: '掌宫中侍中事', start: 223, end: 246 }]
  },
  {
    id: 'simazhao', name: '司马昭', en: 'Sima Zhao', pinyin: 'simazhao', years: '211–265',
    fame: 170, merit: 148, faction: '司马晋', role: '君主', origin: '河内温县',
    tag: '★ 路人皆知', title: '晋文帝 · 大将军',
    honors: ['平定诸葛诞', '派遣钟会邓艾灭蜀'],
    bio: '司马懿次子，继兄司马师执掌魏政，灭亡蜀汉奠定西晋统一基础。',
    stints: [
      { faction: '曹魏', label: '征蜀副帅/魏将', start: 238, end: 251 },
      { faction: '司马晋', label: '大将军专政灭蜀', start: 251, end: 265 }
    ]
  },
  {
    id: 'simashi', name: '司马师', en: 'Sima Shi', pinyin: 'simashi', years: '208–255',
    fame: 146, merit: 136, faction: '司马晋', role: '君主', origin: '河内温县',
    tag: '阴养死士', title: '晋景帝 · 大将军',
    honors: ['策划高平陵政变', '废曹芳平淮南'],
    bio: '司马懿长子，沉鸷果断远胜其弟，平定毋丘俭叛乱后病逝许昌。',
    stints: [
      { faction: '曹魏', label: '中护军', start: 236, end: 249 },
      { faction: '司马晋', label: '掌大权废立皇帝', start: 249, end: 255 }
    ]
  },
  {
    id: 'simayan', name: '司马炎', en: 'Sima Yan', pinyin: 'simayan', years: '236–290',
    fame: 155, merit: 152, faction: '司马晋', role: '君主', origin: '河内温县',
    tag: '★ 三分归晋', title: '晋武帝',
    honors: ['代魏建晋', '灭吴一统天下'],
    bio: '司马昭长子，公元265年称帝建西晋，公元280年平定东吴结束三国鼎立。',
    stints: [{ faction: '司马晋', label: '晋武帝一统三国', start: 265, end: 290 }]
  },
  {
    id: 'yanghu', name: '羊祜', en: 'Yang Hu', pinyin: 'yanghu', years: '221–278',
    fame: 136, merit: 134, faction: '司马晋', role: '名将', origin: '泰山南城',
    tag: '★ 轻裘缓带', title: '征南大将军 · 钜平侯',
    honors: ['与陆抗棋逢对手', '策划平吴方略'],
    bio: '风度儒雅仁德服众，镇荆州与东吴名将陆抗推心置腹，遗表荐杜预灭吴。',
    stints: [{ faction: '司马晋', label: '镇襄阳谋平吴', start: 265, end: 278 }]
  },
  {
    id: 'lukang', name: '陆抗', en: 'Lu Kang', pinyin: 'lukang', years: '226–274',
    fame: 140, merit: 132, faction: '东吴', role: '名将', origin: '吴郡吴县',
    tag: '★ 东吴最后柱石', title: '大司马 · 荆州牧',
    honors: ['西陵大破晋军', '与羊祜羊陆之交'],
    bio: '陆逊次子，三国末期绝代名将，西陵击破羊祜晋军，与羊祜互赠酒药传为美谈。',
    stints: [{ faction: '东吴', label: '镇西陵最后名将', start: 246, end: 274 }]
  },
  {
    id: 'duyu', name: '杜预', en: 'Du Yu', pinyin: 'duyu', years: '222–285',
    fame: 134, merit: 136, faction: '司马晋', role: '名将', origin: '京兆杜陵',
    tag: '★ 势如破竹', title: '镇南大将军 · 当阳侯',
    honors: ['灭吴统帅之一', '著春秋左氏经传集解'],
    bio: '博学号“杜武库”，接替羊祜领兵灭吴，创“势如破竹”典故。',
    stints: [{ faction: '司马晋', label: '伐吴总帅/当阳侯', start: 266, end: 285 }]
  }
];
