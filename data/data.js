/* 梁杰财案动员汇总 · 页面数据
   所有内容都在这里改；index.html 只负责显示。
   规则：每条都要有来源 s:[[名称, URL]]；状态 st 用 ok（已证实）/ part（部分公开）/ unv（未证实）/ none（未发现活动）。
   新活动要写 cid（城市代号，见下方 CITIES）；美国以外或线上活动 cid 写 ''。 */
(function(){
const UPDATED='2026-12-08';
const GT='https://www.globaltimes.cn/page/202612/1375887.shtml',AP='https://www.click2houston.com/entertainment/2026/12/08/correction-china-new-york-subway-attack-story/',YH='https://www.yahoo.com/news/us/article/jacky-liang-jie-cai-was-an-immigrant-father-and-chef-remembered-as-cheerful-and-outgoing-after-his-death-following-a-nyc-subway-attack-000826197.html',WR='https://www.thewrap.com/media-platforms/politics/daniel-dae-kim-zohran-mamdani-hakeem-jeffries-jacky-liang-death-reactions/',SN='https://www.sina.cn/news/detail/5373859596600484.html';
const CASE=[
 {d:'2026-11-25',iso:'2026-11-25',k:'下班乘地铁 D 线回家途中遇袭',ks:'地铁遇袭',t:'42 岁厨师梁杰财（Jie Cai "Jacky" Liang，广东恩平人，2022 年移民）下班后乘 D 线回家，在布鲁克林日落公园一带的车厢内被几名少年挑衅、殴打，随后被追打到站台。据报道，监控显示其中最小的嫌疑人在他倒地后踩踏头部。',s:[['Fox News','https://www.foxnews.com/us/brooklyn-chef-jacky-liang-subway-beating-suspect-faces-upgraded-murder-charge'],['凤凰网','https://original.ifeng.com/c/8yedq5g6IHC'],['网易','https://www.163.com/dy/article/LDL0N04U0514R9KQ.html']]},
 {d:'11 月下旬',t:'警方先后逮捕三名嫌疑人（报道中为 12/13 岁、15 岁、17 岁）。17 岁嫌犯以二级谋杀未遂被起诉，法官 Craig Walker 庭上对他说“这些只是指控”等话，引发强烈不满，也成了要求换法官请愿的起因。法官下令继续羁押，未设保释。',s:[['Gothamist','https://gothamist.com/news/teen-arraigned-for-brooklyn-subway-attack-as-documents-reveal-victim-unlikely-to-live'],['Yahoo / NY Post','https://www.yahoo.com/news/us/articles/nyc-judge-reassures-teen-charged-205811390.html'],['中华网','https://military.china.com/news/13004177/20261208/50017372.html']]},
 {d:'2026-12-04',iso:'2026-12-04',k:'在 Maimonides 医院离世',ks:'离世',t:'梁杰财在布鲁克林 Maimonides Medical Center 去世。此前他已因伤瘫痪。',s:[['Just the News','https://justthenews.com/government/local/thousands-march-across-brooklyn-bridge-slain-nyc-chef-question-mamdanis-response'],['腾讯新闻','https://news.qq.com/rain/a/20261207A0A3MQ00']]},
 {d:'2026-12-05',iso:'2026-12-05',k:'约 1 万人走过布鲁克林大桥',ks:'万人游行',t:'市议员 Susan Zhuang（庄雪芳）组织的游行从 Cadman Plaza 出发，过布鲁克林大桥到市政厅公园，家属同行。NYPD 估计约 1 万人。人群高喊“Mamdani 在哪里？”，要求市长到场。',s:[['Fox News','https://www.foxnews.com/us/thousands-march-brooklyn-bridge-chant-where-mamdani-after-chefs-brutal-death.amp'],['Yahoo','https://yahoo.com/news/us/articles/thousands-march-across-brooklyn-bridge-031754208.html']]},
 {d:'2026-12-06',t:'纽约市法医认定死因为头部钝器伤并发症，死亡性质为他杀。',s:[['Washington Post','https://www.washingtonpost.com/nation/2026/12/07/17-year-old-indicted-murder-charge-new-york-beating-death-chinese-chef/'],['文学城','https://www.wenxuecity.com/news/2026/12/07/126859019.html']]},
 {d:'2026-12-07',iso:'2026-12-07',k:'17 岁嫌犯被控谋杀',ks:'谋杀起诉',t:'布鲁克林地区检察官 Eric Gonzalez 宣布大陪审团以谋杀、过失杀人、伤害等罪名起诉 17 岁嫌犯（成人法院，报道称最高可判终身监禁）。13 岁嫌犯在家庭法院被控谋杀，若定罪最多 18 个月少年羁押；15 岁女孩被控企图伤害和恐吓。警方称目前不按仇恨犯罪处理，检方表示没有排除。',s:[['Washington Post','https://www.washingtonpost.com/nation/2026/12/07/17-year-old-indicted-murder-charge-new-york-beating-death-chinese-chef/'],['ABC7','https://abc7ny.com/post/youngest-suspect-jacky-liang-killing-appear-family-court-outrage-grows/20127441/'],['PIX11','https://pix11.com/news/crime/teen-charged-with-murder-in-connection-with-jacky-liangs-death/'],['SCMP','https://www.scmp.com/news/us/article/3377198/teen-indicted-murder-new-york-subway-killing-chinese-chef-jacky-liang']]},
 {d:'2026-12-12',iso:'2026-12-12',k:'全美“Jacky Liang 日”集会',ks:'全美集会',t:'美国华人联合会（UCA）等团体发起“全国 Jacky Liang 日”，多城同步集会。这是社区团体起的名字，不是官方节日。各城详情见下方“集会活动”。',s:[['GSM Global News','https://gsmglobalnews.com/article/d20261207-liangrally1212.html']]},
 {d:'2026-12-14',iso:'2026-12-14',k:'17 岁嫌犯再出庭',ks:'再出庭',t:'多家报道称 17 岁嫌犯将回到布鲁克林最高法院青少年庭（Part YP1），就升级后的谋杀罪名提审。也有早先报道写“周五”出庭，日期以法院和最新报道为准。',s:[['Particle','https://particle.news/story/17-year-old-indicted-as-13-year-old-stays-in-family-court-in-jacky-liang-subway-killing'],['Gothamist','https://gothamist.com/news/teen-arraigned-for-brooklyn-subway-attack-as-documents-reveal-victim-unlikely-to-live']]}
];
const ST_SING='https://www.singtaousa.com/2026/12/08/news/usa/nationwide-gatherings-jacky-liang/',WJ='https://www.worldjournal.com/wj/story/121469/9928229',GSM='https://gsmglobalnews.com/article/d20261207-liangrally1212.html',CRS='https://chineseradioseattle.com/2026/12/07/jacky-liang-jiecai-subway-attack-protest/';
const EVENTS=[
 {cid:'brooklyn',iso:'2026-12-05',date:'12/05（六）',time:'13:00 集合 · 13:30 过桥',city:'纽约 布鲁克林',venue:'Cadman Plaza → 布鲁克林大桥 → 市政厅公园',org:'市议员庄雪芳 Susan Zhuang',what:'游行，家属同行。诉求：按仇恨犯罪调查、追究全部责任、加强地铁和社区巡逻、为家属提供语言服务。孟昭文、刘醇逸、Julie Menin、Letitia James 等到场。约 1 万人（NYPD 估计）。',issue:'市府为游行封闭大桥车道；无反示威报道。市长未到场，人群高喊“Mamdani 在哪里”。',st:'ok',s:[['Fox News','https://www.foxnews.com/us/thousands-march-brooklyn-bridge-chant-where-mamdani-after-chefs-brutal-death.amp'],['世界日报','https://www.worldjournal.com/wj/story/121172/9923124'],['GSM','https://gsmglobalnews.com/article/d20261205-liangsilence1.html']]},
 {cid:'',iso:'2026-12-05',date:'12/05（六）',time:'13:00 ET / 10:00 PT',city:'全美（线上）',venue:'各自所在地',org:'美国华人联合会 UCA',what:'“No More Silence”全国同步默哀。',st:'ok',s:[['GSM','https://gsmglobalnews.com/article/d20261205-liangsilence1.html']]},
 {cid:'sf',iso:'2026-12-05',date:'12/05（六）',time:'傍晚',city:'旧金山',venue:'市政厅台阶',org:'社区团体',what:'烛光悼念，几十人到场（约 50 人以上）。市参事 Bilal Mahmood、陈诗敏，州参议员 Scott Wiener 发言。',st:'ok',s:[['KRON4','https://www.kron4.com/news/bay-area/san-francisco-vigil-honors-nyc-chef-after-fatal-subway-assault/'],['SF Chronicle','https://www.sfchronicle.com/sf/article/san-francisco-mourns-nyc-subway-attack-victim-22566564.php']]},
 {cid:'chicago',iso:'2026-12-05',date:'12/05 或 06',time:'',city:'芝加哥',venue:'华埠',org:'社区团体',what:'集会，梁杰财的表亲发言，呼吁 FBI 按仇恨犯罪调查。人数未报道。',issue:'各家报道日期不一致',st:'ok',s:[['CBS Chicago','https://www.cbsnews.com/chicago/news/rally-chicago-chinatown-immigrant-chef-dies-nyc-subway-beating/']]},
 {cid:'seattle',iso:'2026-12-06',date:'12/06（日）',time:'下午',city:'华盛顿州 伦顿 Renton',venue:'Renton 市政厅',org:'AAPI Against Hate 及多名市议员',what:'烛光悼念和“社区疗愈”，参加者带标语、蜡烛和鲜花。',st:'ok',s:[['西雅图华人电台',CRS]]},
 {cid:'brooklyn',iso:'2026-12-07',date:'12/07（一）',time:'约 11:00',city:'纽约 布鲁克林',venue:'布鲁克林家庭法院，330 Jay St',org:'民主党区域领袖王镝（临时召集）',what:'13 岁、15 岁嫌疑人出庭时在庭外聚集，数十人举“还梁杰财公道”“安全社区”标语，要求以成人身份审判。',st:'ok',s:[['星岛','https://www.singtaousa.com/2026/12/08/news/usa/court-justice-call/']]},
 {cid:'nj',iso:'2026-12-07',date:'12/07（一）',time:'',city:'新泽西 李堡 Fort Lee',venue:'未公布',org:'华人社区',what:'烛光悼念，只见标题，没有细节。',st:'unv',s:[['GSM','https://gsmglobalnews.com/']]},
 {cid:'sv',iso:'2026-12-07',date:'12/07 前后',time:'',city:'加州 山景城 Mountain View',venue:'街头',org:'居民自发',what:'居民自发布置的街头纪念点。',st:'ok',s:[['ABC7 News','https://abc7news.com/post/bay-area-memorial-mountain-view-honors-chef-jacky-liang-killed-brooklyn-new-york-city-subway-attack/20128665']]},
 {cid:'brooklyn',iso:'2026-12-07',date:'某个周一晚',time:'',city:'纽约 布鲁克林',venue:'Fort Hamilton Pkwy 地铁站',org:'未知',what:'据一条搜索摘要，有烛光悼念和献花，找不到原始来源。',st:'unv',s:[]},
 {cid:'brooklyn',iso:'2026-12-09',date:'12/09（三）',time:'未公布',city:'纽约 日落公园',venue:'未公布',org:'市议员庄雪芳',what:'社区会议，庄雪芳公开邀请市长 Mamdani 出席。',issue:'市长是否出席未确认',st:'part',s:[['Fox News','https://www.foxnews.com/us/thousands-march-brooklyn-bridge-chant-where-mamdani-after-chefs-brutal-death.amp']]},
 {cid:'brooklyn',iso:'2026-12-12',date:'12/12（六）',time:'16:00–17:00 ET',city:'纽约 布鲁克林',venue:'Fort Hamilton Pkwy 与 44th St 路口（遇袭地附近）',org:'星岛称为州参议员陈学理；另一家媒体称海报未写主办方',what:'烛光追悼会。可以带花、点蜡烛。',st:'ok',s:[['星岛',ST_SING]]},
 {cid:'nj',iso:'2026-12-12',date:'12/12（六）',time:'16:00 ET',city:'新泽西 米尔本 Millburn',venue:'Taylor Park',org:'Millburn Short Hills Chinese Association',what:'集会和悼念，带上“正义”“社区安全”标语，欢迎带家人邻居。',st:'ok',s:[['Patch','https://patch.com/new-jersey/millburn/millburn-community-honor-jacky-liang-memorial-rally']]},
 {cid:'boston',iso:'2026-12-12',date:'12/12（六）',time:'16:00 ET',city:'波士顿',venue:'华埠牌楼前（Beach St 与 Hudson St 路口）',org:'当地华人团体（未具名）',what:'悼念活动。',st:'ok',s:[['世界日报',WJ]]},
 {cid:'chicago',iso:'2026-12-12',date:'12/12（六）',time:'13:00 CT',city:'芝加哥',venue:'南华埠游客中心',org:'大芝加哥华侨华人联合会（响应 UCA），欢迎其他团体联署',what:'和平、理性、庄严、有序：默哀、献花、演讲、发表声明。诉求：全面公正透明调查、依法追责、改善公共安全。',st:'ok',s:[['美中新闻','https://usachinanews.com/archives/70049'],['世界日报',WJ]]},
 {cid:'atlanta',iso:'2026-12-12',date:'12/12（六）',time:'14:00–16:00 ET',city:'亚特兰大（Doraville）',venue:'Asian Square，5150 Buford Hwy, Doraville, GA 30340',org:'亚特兰大华人社团联合',what:'烛光悼念，“不要仇恨、不要暴力”，要求依法严惩、保障公共安全。',st:'ok',s:[['亚特兰大华人生活','https://atlanta.americachineselife.com/']]},
 {cid:'seattle',iso:'2026-12-12',date:'12/12（六）',time:'11:00–12:00 PT',city:'西雅图地区 贝尔维尤 Bellevue',venue:'Bellevue Downtown Park',org:'友和 United Hub、UCA 华盛顿州分会及大西雅图华人团体',what:'和平悼念集会，对公众开放。',st:'ok',s:[['西雅图华人电台',CRS]]},
 {cid:'sf',iso:'2026-12-12',date:'12/12（六）',time:'未公布',city:'旧金山',venue:'中华总会馆，843 Stockton St（华埠）',org:'中华总会馆 CCBA，退休法官 Julie Tang 主持',what:'集会，会馆呼吁大家踊跃参加。',st:'part',s:[['GSM','https://gsmglobalnews.com/article/d20261207-sfliangrally1.html']]},
 {cid:'pittsburgh',iso:'2026-12-12',date:'12/12（六）',time:'未公布',city:'匹兹堡',venue:'未公布',org:'未公布',what:'只出现在世界日报的响应城市名单里。英文和中文本地媒体都没找到时间地点。',st:'part',s:[['世界日报',WJ]]},
 ...[['brooklyn','纽约市（UCA 场次，可能就是上面布鲁克林那场）'],['nj','新泽西（州级）'],['philly','费城'],['dc','华盛顿特区'],['nc','北卡罗来纳'],['miami','迈阿密'],['houston','休斯顿','德州民主党也计划在休斯顿、达拉斯、奥斯汀办声援游行','https://www.chron.com/news/article/nyc-subway-attack-jacky-liang-texas-22570864.php'],['dallas','达拉斯','当地只见“12/12 点一支蜡烛”的呼吁','https://dallas.americachineselife.com/'],['austin','奥斯汀'],['slc','盐湖城'],['portland','俄勒冈 波特兰'],['la','洛杉矶'],['sd','圣地亚哥'],['sv','硅谷'],['iowa','爱荷华城']].map(([k,c,w,u])=>({iso:'2026-12-12',date:'12/12（六）',cid:k,time:'未公布',city:c,venue:'',org:'UCA 号召的响应城市',what:w||'只公布了城市。',st:'part',s:[['GSM',GSM],['世界日报',WJ]].concat(u?[['补充',u]]:[])})),
 {cid:'brooklyn',iso:'2026-12-14',date:'12/14（一）',time:'未公布',city:'纽约 布鲁克林',venue:'Kings County 最高法院（青少年庭 Part YP1）',org:'—',what:'17 岁嫌犯就谋杀罪名提审。这不是集会，但 12/07 家庭法院开庭时有人自发到庭外聚集，这天可能也会。',issue:'出庭日期各报道不一',st:'part',s:[['Particle','https://particle.news/story/17-year-old-indicted-as-13-year-old-stays-in-family-court-in-jacky-liang-subway-killing']]}
];
const WORLD=[
 {date:'12/06–08',pid:'enping',place:'中国 广东恩平（家乡）',what:'没有悼念活动。村里人暂时瞒着他年迈的母亲，村干部陪着老人；家属请求外界不要上门探望。',org:'—',st:'ok',s:[['南方+','https://news.southcn.com/node_de9aedeec1/5405791830.shtml'],['新浪','https://www.sina.cn/news/detail/5373826998472999.html']]},
 {date:'12 月上旬',pid:'enping',place:'中国（网上）',what:'微博等平台大量悲痛和愤怒的讨论，“下一个会是谁”。NBC 报道家乡村里也很愤怒，但没有线下聚集。所谓“中国抗议”其实是领馆向美方的外交交涉。',org:'—',st:'ok',s:[['SCMP','https://www.scmp.com/news/china/diplomacy/article/3376979/chefs-new-york-subway-murder-sparks-widespread-grief-and-anger-chinese-social-media'],['NBC','https://www.nbcnews.com/world/asia/liang-jie-cai-china-immigrant-killing-new-york-subway-anger-protests-rcna613232']]},
 {date:'12/06',pid:'enping',place:'中国 江门',what:'江门市世青发展中心发声明，谴责暴力，呼吁保护海外华人。',org:'江门市世青发展中心',st:'ok',s:[['新浪','https://www.sina.cn/news/detail/5373826998472999.html']]},
 {date:'12 月上旬',pid:'enping',place:'中国 江门、恩平侨界',what:'侨界代表称江门侨界捐款超 200 万美元、恩平乡亲超 80 万美元（自报数字）；南方+另报在美恩平侨团筹得“30 余万”（未写币种）。',org:'江门、恩平侨界',st:'part',s:[['新浪','https://www.sina.cn/news/detail/5373826998472999.html'],['搜狐','https://www.sohu.com/a/1111925629_121106991']]},
 {date:'12 月上旬',pid:'ve',place:'委内瑞拉、波多黎各',what:'委内瑞拉工商联合总会副会长岑路涛表示侨界悲痛；当地华人在微信群里呼吁捐款。没有正式活动。',org:'委内瑞拉华人侨界',st:'part',s:[['搜狐','https://www.sohu.com/a/1111925629_121106991']]},
 {date:'12 月上旬',pid:'hk',place:'香港、台湾',what:'只有明星发帖和捐款（如周杰伦转发筹款页、王嘉尔发文），没找到线下活动或当地政府表态。',org:'—',st:'ok',s:[['HK01','https://www.hk01.com/%E5%8D%B3%E6%99%82%E4%B8%AD%E5%9C%8B/60419643/'],['自由时报','https://ent.ltn.com.tw/article/breakingnews/5666679']]},
 {date:'12 月上旬',pid:'canada',place:'加拿大',what:'星岛加拿大、温哥华港湾、CP24 有报道，没找到集会。',org:'—',st:'none',s:[['温哥华港湾','https://www.bcbay.com/news/2026/12/06/1047441.html']]},
 {date:'—',pid:'',place:'英国、澳大利亚、新西兰、欧洲、新加坡、马来西亚、拉美其他国家',what:'暂未找到任何活动或侨团声明。',org:'—',st:'none',s:[]},
 {date:'12/06',cid:'la',place:'美国 南加州（全美恩平同乡会）',what:'南加州广东恩平同乡会联合全美恩平社团发声明、开记者会，提出五项诉求，包括全面调查、查明是否有种族偏见或仇恨犯罪、反对拿未成年当暴力犯罪的挡箭牌。',org:'美国南加州广东恩平同乡会',st:'ok',s:[['搜狐','https://www.sohu.com/a/1111925629_121106991']]},
 {date:'12 月上旬',cid:'brooklyn',place:'美国 纽约',what:'纽约恩平社团为家属筹款，由纽约恩平商会副会长岑源彬牵头。',org:'纽约恩平商会',st:'ok',s:[['搜狐','https://www.sohu.com/a/1111878229_161795']]},
 {date:'12 月上旬',cid:'chicago',place:'美国 芝加哥',what:'大芝加哥华侨华人联合会发正式声明。',org:'大芝加哥华侨华人联合会',st:'ok',s:[['芝加哥华人网','http://www.chineseofchicago.com/Content.aspx?nid=32602']]},
 {date:'12 月上旬',cid:'la',place:'美国 南加州',what:'南加州台山联谊会发表声明（新闻视频）。',org:'南加州台山联谊会',st:'ok',s:[['YouTube','https://www.youtube.com/watch?v=ZK1ETmA8Rv8']]},
 {date:'12 月上旬',cid:'',place:'美国（全国）',what:'UCA 号召全国行动：把微信和社交头像换成悼念图，12/12 全国集会。',org:'美国华人联合会 UCA',st:'ok',s:[['华人头条','https://www.52hrtt.com/wnb/n/w/info/F1796116353581'],['星岛',ST_SING]]}
];
const OFFICIAL=[
 {date:'12/02',who:'纽约市长 Zohran Mamdani',what:'称袭击“可怕、卑劣”。',s:[['Wikipedia','https://en.wikipedia.org/wiki/Killing_of_Jacky_Jie_Cai_Liang']]},
 {date:'12/04',who:'纽约市长 Zohran Mamdani',what:'探望家属，用中英文发帖。未出席 12/05 游行，被批评回应太慢。',s:[['NBC','https://www.nbcnews.com/news/us-news/outrage-chef-liang-jie-cai-subway-beating-rcna613093'],['Newsweek','https://www.newsweek.com/wheres-mamdani-chants-at-ny-subway-attack-protests-asian-lives-matter-12798085']]},
 {date:'12/04',who:'布鲁克林地检 Eric Gonzalez',what:'发表声明，称这是“可怕而毫无意义的行为”，将寻求谋杀罪名；目前偏见证据不足以按仇恨犯罪起诉。另有说法称声明提到梁杰财是在自卫，主流媒体未见转述，请看原文。',s:[['地检声明','https://www.brooklynda.org/2026/12/04/statement-by-brooklyn-da-eric-gonzalez-following-todays-death-of-jacky-jie-cai-liang/'],['Newsweek','https://www.newsweek.com/teens-accused-in-subway-attack-should-face-hate-crime-probe-councilwoman-12791603']]},
 {date:'12/04',who:'纽约市公共利益维护人 Jumaane Williams',what:'发表悼念声明。',s:[['官方声明','https://advocate.nyc.gov/press/nyc-public-advocates-statement-on-the-death-of-jie-cai-liang']]},
 {date:'12/05',who:'纽约州长 Kathy Hochul',what:'在 X 上说梁杰财和家人应得到公道，称这是“残忍冷血的谋杀”。12/08 把国民警卫队地铁巡逻再扩大 35 个站。',s:[['Yahoo / AP',YH],['NewsNation','https://www.newsnationnow.com/crime/new-yorkers-demand-accountability-death-jacky-jie-cai-liang/']]},
 {date:'12/06',who:'美国总统特朗普',what:'在 Truth Social 上表示可向纽约提供联邦援助和国民警卫队，称最小的嫌疑人是“动物”；应市长请求批准了家属赴美签证。',s:[['The Hill','https://thehill.com/homenews/administration/6264907-trump-calls-subway-attacker-animal/'],['NBC','https://www.nbcnews.com/news/us-news/outrage-chef-liang-jie-cai-subway-beating-rcna613093']]},
 {date:'12 月上旬',who:'参议员 Chuck Schumer',what:'表示震惊和悲痛，办公室协助办理家属签证。',s:[['Newsweek','https://www.newsweek.com/nyc-subway-attack-victim-dies-before-family-secures-us-visas-12796061']]},
 {date:'12/08',who:'众议员 Alexandria Ocasio-Cortez',what:'公开表态。',s:[['The Hill','https://thehill.com/homenews/state-watch/6265132-alexandria-ocasio-cortez-jacky-liang-chef-murder-brooklyn/']]},
 {date:'12 月上旬',who:'德州众议院民主党党团主席 Gene Wu',what:'主持约 100 名官员参加的全国线上市政厅会议，哈里斯县地检 Sean Teare 等参加。',s:[['Houston Chronicle','https://www.chron.com/news/article/nyc-subway-attack-jacky-liang-texas-22570864.php']]},
 {date:'12/06',who:'中国驻纽约总领馆',what:'回应新华社：强烈谴责暴力，哀悼并慰问家属，敦促严惩凶手，应家属申请提供协助；随后向美方提出交涉。',s:[['海峡时报','https://www.straitstimes.com/world/chinese-consulate-urges-us-to-strictly-punish-killers-of-immigrant-chef'],['文汇报','https://www.wenweipo.com/a/202612/08/AP6b176a99e4b028ec0197391f.html']]},
 {date:'12/07',who:'中国外交部发言人毛宁（例行记者会）',what:'表示哀悼，希望案件依法公正处理、严惩凶手，敦促美方防止歧视性暴力；总领馆已交涉并协助家属。',s:[['新华网','https://www.news.cn/world/20261207/ccac473595334421b63f9a1c922438e5/c.html']]},
 {date:'12/07',who:'自由亚洲电台（评论）',what:'指出北京在袭击发生约 12 天后才首次公开表态。',s:[['RFA','https://rfa.org/mandarin/xinwenkuaixun/2026/12/07/us-protests-chinese-american-chef-attack-beijing-response']]},
 {date:'12/08',who:'中国外交部发言人毛宁（X）',what:'发帖希望案件得到公正处理、伸张正义。',s:[['X','https://x.com/SpoxCHN_MaoNing/status/2129907453177594242']]},
 {date:'12/08',who:'中国侨联',what:'发表声明强烈谴责暴力、要求惩处凶手，并致电家属慰问。',s:[['澎湃','https://www.thepaper.cn/newsDetail_forward_34655877']]},
 {date:'12/08',who:'江门有关部门',what:'协助梁杰财的妻子和儿子办理签证（南方+报道，未见恩平或广东政府正式公告）。',s:[['南方+','https://news.southcn.com/node_de9aedeec1/5405791830.shtml']]},
 {date:'12 月上旬',who:'环球时报（官媒评论）',what:'批评 Mamdani 按肤色“分配同情”。',s:[['环球时报','https://www.globaltimes.cn/page/202612/1375710.shtml']]}
];
const GFM='https://www.gofundme.com/f/help-liang-jiecais-family-after-the-brutal-brooklyn-subway';
const FUND={series:[
 {d:'12/04 晚',v:1000000},{d:'12/05',v:2000000},{d:'12/06 13:00',v:3700000},{d:'12/06 晚',v:4000000},{d:'12/07',v:4700000},{d:'12/07 下午',v:5350000},{d:'12/08 早',v:7190000},{d:'12/08 抓取',v:7870422}],
 note:`官方页面：<a href="${GFM}" target="_blank" rel="noopener">Help LIANG jiecai's Family After the Brutal Brooklyn Subway</a>（短链 gofund.me/f9479ed99）。12/08 页面显示已筹 <b>$7,870,422</b>，<b>109,459</b> 人捐款，目标 $9.5M（目标被多次上调）。发起人 Jiming (Jimmy) Wu 自称梁杰财的表亲、陆军退伍军人，款项先进他名下再转家属；受益人是在中国的 75 岁母亲和 11 岁儿子等直系亲属。前 7 个点是不同媒体在不同时间的报道，最后一个是页面实数。`,
 other:[
  {t:'人人律师网（Everyone Lawyer）在请愿页面旁也收捐款，钱进 501(c)(3) 机构 CV Educations，写明用于“支持梁杰财行动和网站使命”，不是直接给家属。想直接帮家属，请认准上面的 GoFundMe。',s:[['人人律师网','https://everyonelawyer.com/topic?slug=chinese-lives-matter']]},
  {t:'凤凰网报道：江门侨界捐款超 200 万美元、恩平侨界乡亲超 80 万美元，但没说明是不是通过 GoFundMe（媒体报道，未核实渠道）。',s:[['凤凰网','https://feng.ifeng.com/c/8ygZ081zadp']]},
  {t:'中国驻纽约总领馆表示会应家属申请提供必要协助，目前没有政府捐款或悬赏的报道。',s:[['搜狐','https://www.sohu.com/a/1111380426_338398']]},
  {t:'暂未发现法律援助基金、悬赏、单独的微信 / 支付宝募捐，也没有官方发布的“假筹款页面”警告。转账前请认准官方页面，别点陌生链接。',s:[]},
  {t:'网传马斯克给梁杰财儿子提供奖学金和 SpaceX 工作：这是假消息。马斯克只在 X 上回复说会捐，没有捐款证据。',s:[['IBTimes','https://www.ibtimes.co.uk/elon-musk-jacky-liang-scholarship-claim-false-1837480'],['ChainCatcher','https://www.chaincatcher.com/en/article/2311172']]}
 ]};
const DONORS=[
 {who:'孙宇晨 Justin Sun',amt:'$150,000',via:'GoFundMe（署名 YUCHEN SUN）',how:'本人 12/08 在 X 发帖确认，目前单笔最高',st:'ok',s:[['本人 X 帖','https://x.com/justinsuntron/status/2130312571580489901']]},
 {who:'王嘉尔 Jackson Wang',amt:'$100,000',via:'GoFundMe 同名记录',how:'本人发了悼念文，但没确认捐款；媒体写明“王嘉尔方暂未确认”',st:'unv',s:[['澎湃','https://www.thepaper.cn/newsDetail_forward_34654906'],['环球时报','https://www.globaltimes.cn/page/202612/1375887.shtml']]},
 {who:'谷爱凌 Eileen Gu',amt:'约 $111,000',via:'据称 GoFundMe',how:'只有 TMZ 报这个数；其他媒体只提她发声，没提捐款',st:'unv',s:[['TMZ','https://www.tmz.com/2026/12/08/michelle-yeoh-donates-jacky-liang-gofundme/']]},
 {who:'刘亦菲（Yifei Liu）',amt:'$60,000',via:'GoFundMe 同名记录',how:'本人发了悼念帖，但没说自己捐款',st:'unv',s:[['环球时报','https://www.globaltimes.cn/page/202612/1375887.shtml']]},
 {who:'殷若宁 Ruoning Yin（高尔夫）',amt:'$50,000',via:'GoFundMe',how:'只有 TMZ 一家报道',st:'unv',s:[['TMZ','https://www.tmz.com/2026/12/08/michelle-yeoh-donates-jacky-liang-gofundme/']]},
 {who:'杨紫琼 Michelle Yeoh',amt:'$25,000',via:'GoFundMe',how:'媒体报道，没找到本人确认捐款的帖子',st:'part',s:[['TMZ','https://www.tmz.com/2026/12/08/michelle-yeoh-donates-jacky-liang-gofundme/']]},
 {who:'赵长鹏 CZ',amt:'$20,000',via:'据称通过律师捐出',how:'媒体称他在 X 上说过，原帖未找到',st:'part',s:[['Binance Square','https://www.binance.com/en/square/post/396714373590855']]},
 {who:'Yishan Wong（前 Reddit CEO）',amt:'$20,000',via:'GoFundMe',how:'媒体报道',st:'part',s:[['IBTimes','https://www.ibtimes.co.uk/elon-musk-jacky-liang-scholarship-claim-false-1837480']]},
 {who:'Ken Jeong 郑肯',amt:'$15,000',via:'GoFundMe',how:'媒体报道，其代表未确认',st:'part',s:[['IBTimes','https://www.ibtimes.co.uk/elon-musk-jacky-liang-scholarship-claim-false-1837480']]},
 {who:'Stephanie Soo（YouTuber）',amt:'$12,000',via:'GoFundMe',how:'媒体报道',st:'part',s:[['IBTimes','https://www.ibtimes.co.uk/elon-musk-jacky-liang-scholarship-claim-false-1837480']]},
 {who:'袁征 Eric Yuan（Zoom）',amt:'$10,000',via:'GoFundMe',how:'媒体报道',st:'part',s:[['IBTimes','https://www.ibtimes.co.uk/elon-musk-jacky-liang-scholarship-claim-false-1837480']]},
 {who:'苏姿丰 Lisa Su（AMD）',amt:'$10,000',via:'GoFundMe',how:'IBTimes 写明身份未经独立确认',st:'unv',s:[['IBTimes','https://www.ibtimes.co.uk/elon-musk-jacky-liang-scholarship-claim-false-1837480']]},
 {who:'Sarah Guo（投资人）',amt:'$10,000',via:'GoFundMe',how:'媒体报道',st:'part',s:[['IBTimes','https://www.ibtimes.co.uk/elon-musk-jacky-liang-scholarship-claim-false-1837480']]},
 {who:'Bill Ackman',amt:'$10,000',via:'GoFundMe',how:'媒体报道（12/05），没找到本人帖子',st:'part',s:[['Post Millennial','https://thepostmillennial.com/news/nearly-usd2-million-raised-for-family-of-chinese-chef-killed-in-brutal-nyc-subway-attack']]},
 {who:'LTE Care Plus（机构）',amt:'$10,000',via:'GoFundMe',how:'媒体报道',st:'part',s:[['Post Millennial','https://thepostmillennial.com/news/nearly-usd2-million-raised-for-family-of-chinese-chef-killed-in-brutal-nyc-subway-attack']]},
 {who:'Rendr Medical Group（机构）',amt:'$10,000',via:'GoFundMe',how:'媒体报道',st:'part',s:[['Post Millennial','https://thepostmillennial.com/news/nearly-usd2-million-raised-for-family-of-chinese-chef-killed-in-brutal-nyc-subway-attack']]},
 {who:'1 Thing Against Racism（机构）',amt:'$4,350 或 >$12,000',via:'GoFundMe',how:'两家报道金额不一致',st:'part',s:[['Post Millennial','https://thepostmillennial.com/news/nearly-usd2-million-raised-for-family-of-chinese-chef-killed-in-brutal-nyc-subway-attack'],['搜狐','https://www.sohu.com/a/1112046232_121255964']]}
];
const PETITIONS=[
 {pf:'Change.org',t:'ENOUGH IS ENOUGH: Justice for Jie Cai Liang，要求按仇恨犯罪调查、改革少年司法、召开公开听证会（12/04 发起）',to:'市长 Mamdani、州长 Hochul、布鲁克林地检 Gonzalez',n:'127,557',at:'12/08',s:[['请愿页','https://www.change.org/p/enough-is-enough-justice-for-jie-cai-liang-stop-the-violence-against-asian-americans']]},
 {pf:'Change.org',t:'Justice for Jie Cai Liang: Request a Different Presiding Judge，要求更换法官 Craig Walker（12/06 发起）',to:'Kings County 最高法院刑事庭行政法官、纽约州法院管理办公室',n:'91,860',at:'12/08',s:[['请愿页','https://www.change.org/p/justice-for-jie-cai-liang-request-a-different-presiding-judge']]},
 {pf:'人人律师网',t:'“华人的命也是命”：要求以成人身份审判嫌疑人、公开监控视频',to:'检方等',n:'>45,000（媒体数）',at:'12/07',s:[['页面','https://everyonelawyer.com/topic?slug=chinese-lives-matter'],['星岛','https://www.singtaousa.com/2026/12/08/news/usa/nationwide-gatherings-jacky-liang/']]},
 {pf:'Change.org',t:'JUSTICE FOR LIANG',to:'布鲁克林地检',n:'5,539',at:'12/08',s:[['请愿页','https://www.change.org/p/justice-for-liang']]},
 {pf:'Change.org',t:'Remove Justice Craig Walker for insensitive comments',to:'纽约州司法行为委员会',n:'2,048',at:'12/08',s:[['请愿页','https://www.change.org/p/remove-justice-craig-walker-for-insensitive-comments-in-the-murder-of-chinese-chef-jacky']]},
 {pf:'“白宫请愿网站”',t:'中文媒体称超 4 万人联名要求换法官，但找不到任何 whitehouse.gov 页面，可能是上面某个请愿被误传',to:'—',n:'未证实',at:'—',s:[['网易','https://www.163.com/dy/article/LDL0N04U0514R9KQ.html']]}
];
const PEOPLE=[
 {who:'杨紫琼 Michelle Yeoh',g:'娱乐',pf:'Instagram',date:'12/07–08',what:'发黑白照片，对家属和社区说“你们并不孤单”；环球时报称她在官方账号宣布捐款 2.5 万美元。',st:'ok',s:[['AP','https://www.click2houston.com/entertainment/2026/12/08/correction-china-new-york-subway-attack-story/'],['环球时报',GT]]},
 {who:'王嘉尔 Jackson Wang',g:'娱乐',pf:'社交媒体',date:'12/08',what:'发文悼念，说没有人应当承受这样的暴力。悼念帖属实；GoFundMe 上 10 万美元同名捐款未确认是本人。',st:'ok',s:[['The Standard','https://www.thestandard.com.hk/entertainment/article/350802/Asian-stars-show-support-for-family-of-Chinese-chef-killed-in-New-York-Jackson-Wang-donates-100000']]},
 {who:'刘亦菲',g:'娱乐',pf:'Instagram、微博',date:'12/08',what:'中英文发帖，说很愤怒也很心痛。6 万美元同名捐款未确认；有自媒体把它夸大成“600 万美元”，是错的。',st:'ok',s:[['搜狐','https://www.sohu.com/a/1112025063_120098969']]},
 {who:'吴彦祖 Daniel Wu',g:'娱乐',pf:'Instagram',date:'12/07',what:'说又难过又愤怒，支持布鲁克林游行，呼吁华裔站出来而不是沉默。',st:'ok',s:[['环球时报',GT]]},
 {who:'张艺兴',g:'娱乐',pf:'海外账号',date:'12 月上旬',what:'发梁杰财黑白照片悼念，中文媒体称他是第一位发声的内地明星。',st:'part',s:[['新浪','https://k.sina.cn/article_5044281310_12ca99fde02002malf.html']]},
 {who:'欧阳娜娜、奚梦瑶、雎晓雯、邹市明',g:'娱乐',pf:'社交媒体',date:'12 月上旬',what:'自媒体列为“已发声”，没给出具体内容。',st:'unv',s:[['新浪','https://k.sina.cn/article_5953466437_v162dab0450670bjimk.html']]},
 {who:'王力宏',g:'娱乐',pf:'微博',date:'12/08–09',what:'据称发文哀悼，并承诺把布鲁克林演唱会收入捐给家属。只有一家中文聚合站报道。',st:'unv',s:[['新浪',SN]]},
 {who:'Daniel Dae Kim 金大贤',g:'娱乐',pf:'X、Instagram',date:'12/05',what:'称这是谋杀，联系到针对亚裔暴力的历史，要求市长 Mamdani 拿出改变。',st:'ok',s:[['TheWrap',WR]]},
 {who:'刘思慕 Simu Liu',g:'娱乐',pf:'Instagram',date:'12 月上旬',what:'写道梁杰财本该平安回到家。',st:'ok',s:[['文学城','https://www.wenxuecity.com/news/2026/12/06/126857811.html']]},
 {who:'关继威 Ke Huy Quan',g:'娱乐',pf:'Instagram',date:'12 月上旬',what:'说任何言语都不够，也承认自己发得“有点晚”。',st:'ok',s:[['AP',AP]]},
 {who:'Lisa Ling 凌志慧',g:'娱乐',pf:'Instagram',date:'12/04',what:'悼念梁杰财，批评 Mamdani 隔了约一周才回应。',st:'ok',s:[['Yahoo / AP',YH]]},
 {who:'Ken Jeong 郑肯',g:'娱乐',pf:'Instagram',date:'12 月上旬',what:'发帖悼念。1.5 万美元同名捐款其代表未确认。',st:'ok',s:[['Yahoo / AP',YH]]},
 {who:'欧阳靖 MC Jin',g:'娱乐',pf:'现场、Instagram',date:'12/05',what:'参加布鲁克林大桥游行并协助维持秩序，发悼念照，还为梁杰财发了一首歌。',st:'ok',s:[['HK01','https://global.hk01.com/即时中国/60418780/纽约华人厨师遭围殴亡-民众跨桥游行示威讨公道-欧阳靖现身声援']]},
 {who:'Crystal Minkoff',g:'娱乐',pf:'Instagram',date:'12/05',what:'以华人移民女儿的身份写下对这件事的感受。',st:'ok',s:[['Yahoo / AP',YH]]},
 {who:'Bowen Yang、Awkwafina、温明娜',g:'娱乐',pf:'社交媒体',date:'12 月上旬',what:'转发相关新闻。',st:'part',s:[['中华网','https://news.china.com/socialgd/10000169/20261208/50016133_all.html']]},
 {who:'谷爱凌',g:'体育',pf:'国内外社媒',date:'12/08',what:'发长文说心与家属同在。微博上有“回应太晚”的话题和掉粉争议（只见自媒体）。约 11.1 万美元捐款只有 TMZ 报道。',st:'ok',s:[['TMZ','https://www.tmz.com/2026/12/08/michelle-yeoh-donates-jacky-liang-gofundme/'],['网易','https://www.163.com/dy/article/LDLLNUEV0552APUX.html']]},
 {who:'林书豪',g:'体育',pf:'微博',date:'12/08',what:'表达哀痛，呼吁大家互相保护。此前曾被网友指“沉默”。',st:'ok',s:[['环球时报',GT]]},
 {who:'殷若宁',g:'体育',pf:'—',date:'12/08',what:'媒体称捐 5 万美元，未见本人确认。',st:'unv',s:[['TMZ','https://www.tmz.com/2026/12/08/michelle-yeoh-donates-jacky-liang-gofundme/']]},
 {who:'孙宇晨 Justin Sun',g:'商界',pf:'X',date:'12/08',what:'发帖确认以 YUCHEN SUN 名义捐 15 万美元。',st:'ok',s:[['本人 X 帖','https://x.com/justinsuntron/status/2130312571580489901']]},
 {who:'赵长鹏 CZ',g:'商界',pf:'X',date:'12 月上旬',what:'称通过律师捐 2 万美元，呼吁追究全部责任。',st:'ok',s:[['环球时报',GT]]},
 {who:'马斯克 Elon Musk',g:'商界',pf:'X',date:'~12/05',what:'对“Chinese lives matter”帖子回复“Yes”（环球时报说只是点赞，说法不一），又回复 CZ 说自己也会捐。“给梁杰财儿子奖学金和 SpaceX 工作”是假消息。',st:'part',s:[['HK01','https://global.hk01.com/国际分析/60418661/纽约华人厨师遭童党殴毙惹公愤-马斯克-华人的命也是命'],['IBTimes 辟谣','https://www.ibtimes.co.uk/elon-musk-jacky-liang-scholarship-claim-false-1837480']]},
 {who:'Stephanie Soo',g:'网红',pf:'YouTube',date:'12 月上旬',what:'媒体称捐 1 万或 1.2 万美元，两家数字不一。',st:'part',s:[['环球时报',GT]]},
 {who:'Tony Moon',g:'网红',pf:'X',date:'12 月上旬',what:'发文声援家属。',st:'part',s:[['环球时报',GT]]},
 {who:'Megyn Kelly',g:'网红',pf:'节目',date:'12 月上旬',what:'在节目中抨击嫌疑人的父母。',st:'ok',s:[['Gateway Pundit','https://www.thegatewaypundit.com/2026/12/megyn-kelly-unloads-parents-teen-thugs-charged-brutal/']]},
 {who:'Spencer Pratt',g:'网红',pf:'社交媒体',date:'12 月上旬',what:'批评 Mamdani 在“设法关掉监狱”。',st:'ok',s:[['Yahoo','https://www.yahoo.com/news/us/articles/mamdani-slammed-soft-crime-response-181045579.html']]},
 {who:'孟昭文 Grace Meng（众议员）',g:'政界',pf:'现场',date:'12/05',what:'在布鲁克林大桥集会上发言。',st:'ok',s:[['Newsweek','https://www.newsweek.com/teens-accused-in-subway-attack-should-face-hate-crime-probe-councilwoman-12791603']]},
 {who:'Letitia James（纽约州总检察长）',g:'政界',pf:'现场、X',date:'12/05',what:'在集会上发言并发帖。',st:'ok',s:[['NBC','https://www.nbcnews.com/news/us-news/outrage-chef-liang-jie-cai-subway-beating-rcna613093']]},
 {who:'庄雪芳 Susan Zhuang（市议员）',g:'政界',pf:'现场',date:'12/05',what:'组织大桥游行，要求按仇恨犯罪调查，邀市长到日落公园社区会议。',st:'ok',s:[['NBC','https://www.nbcnews.com/news/us-news/outrage-chef-liang-jie-cai-subway-beating-rcna613093']]},
 {who:'Hakeem Jeffries（众院民主党领袖）',g:'政界',pf:'X',date:'12/05',what:'表示协助家属签证，希望调查是否属仇恨犯罪。',st:'ok',s:[['TheWrap',WR]]},
 {who:'Andy Kim（参议员）、Ritchie Torres（众议员）',g:'政界',pf:'X',date:'12/04–05',what:'发帖悼念并表态。',st:'ok',s:[['TheWrap',WR]]},
 {who:'Vickie Paladino、Phil Wong（市议员）',g:'政界',pf:'公开发言',date:'12/06',what:'批评民主党和 Mamdani 的回应。',st:'ok',s:[['Political.org','https://political.org/2026/12/06/nyc-councilwoman-vickie-paladino-calls-democrats-response-to-chef-jacky-jie-cai-liangs-death-carefully-choreographed/']]}
];
PEOPLE.splice(8,0,{who:'周杰伦',g:'娱乐',pf:'社交媒体',date:'12 月上旬',what:'转发 GoFundMe 筹款页。',st:'ok',s:[['自由时报','https://ent.ltn.com.tw/article/breakingnews/5666679']]});
const GAPS=[
 'UCA 没有公布官方城市清单：ucausa.org 的活动页还写着“正在建设”。各家媒体说 17 城或约 20 城，名单也不完全一样。',
 '匹兹堡：只出现在世界日报的名单里，没有时间地点和主办方。可以发邮件问 UCA（info@ucausa.org）。网上查到的电话有两个说法（304-216-3261 来自 2022 年资料；上一版汇总写的是 304-362-9935），打之前先在官网核对。',
 '多伦多：上一版汇总提到有一场活动，这次在中英文搜索里都没找到来源，暂不列入。',
 '美国以外：截至 12/08 没找到任何线下集会，包括加拿大、英国、澳洲和中国。12/12 前后可能会有新消息。',
 'Facebook、Instagram、微信公众号、小红书的原帖这次没能直接打开，各地场次很可能先发在这些地方。现有条目都靠新闻报道佐证。',
 '17 岁嫌犯下次出庭日期：多数报道写 12/14，也有报道写“周五”。',
 '布鲁克林地检 12/04 声明里是否提到“自卫”：只有一处转述，主流媒体没提。',
 '梁杰财的去世日期：多数报道为 12/04，少数写 12/05。',
 '名人捐款：除孙宇晨本人确认外，王嘉尔、谷爱凌、刘亦菲、殷若宁等都只是 GoFundMe 同名记录或单家报道。',
 '“白宫请愿超 4 万人”：找不到对应的 whitehouse.gov 页面。',
 '布鲁克林 12/12 烛光会的主办人：星岛写“州参议员陈学理”，另一家媒体说海报没写主办方。'
];
const JOIN=[
 {t:'就近参加 12/12 的集会或悼念。出发前点开来源再确认时间地点；各场都强调和平、有序，可以带花、蜡烛和标语。',s:[]},
 {t:'捐款只认官方 GoFundMe 页面（发起人 Jiming Wu，短链 gofund.me/f9479ed99）。别通过私信、陌生链接或二维码转账。',s:[['官方页面',GFM]]},
 {t:'签请愿：主请愿要求仇恨犯罪调查和少年司法改革，另一个要求更换法官。',s:[['主请愿','https://www.change.org/p/enough-is-enough-justice-for-jie-cai-liang-stop-the-violence-against-asian-americans'],['换法官','https://www.change.org/p/justice-for-jie-cai-liang-request-a-different-presiding-judge']]},
 {t:'响应 UCA 号召，把头像换成悼念图。',s:[['星岛',ST_SING]]},
 {t:'转发前先核实。已被证伪的例子：“马斯克给梁杰财儿子奖学金和 SpaceX 工作”“刘亦菲捐 600 万美元”。',s:[['IBTimes','https://www.ibtimes.co.uk/elon-musk-jacky-liang-scholarship-claim-false-1837480']]},
 {t:'尊重家属：恩平的家人请求外界不要上门，老母亲暂未被告知。',s:[['南方+','https://news.southcn.com/node_de9aedeec1/5405791830.shtml']]}
];
const n12=EVENTS.filter(e=>e.iso==='2026-12-12'),n12ok=n12.filter(e=>e.st==='ok').length;
const LEDE=`42 岁厨师梁杰财 11 月 25 日在纽约地铁遇袭，12 月 4 日离世。三名未成年嫌疑人已被起诉，其中两人在家庭法院受审，引发全美华人大规模动员。12 月 12 日全美约 20 个城市响应集会，目前只有 ${n12ok} 场公布了具体时间和地点；美国以外暂未发现线下集会。`;
const FIGS=[['$7.87M','GoFundMe 已筹，10.9 万人次（12/08）'],['127,557','主请愿签名（12/08）'],['约 1 万人','12/05 大桥游行（NYPD 估计）'],['约 20 城','12/12 响应城市（媒体统计）'],[`${n12ok} 场`,'12/12 已公布时间地点']];

/* 城市：id 用于地球地图和网址（#c-城市id），ll 是 [经度, 纬度]，off 是 12 月的 UTC 时差 */
const CITIES=[
 {id:'brooklyn',name:'纽约 · 布鲁克林',en:'New York (Brooklyn)',ll:[-74.0,40.645],off:-5},
 {id:'nj',name:'新泽西',en:'New Jersey',ll:[-74.32,40.72],off:-5},
 {id:'boston',name:'波士顿',en:'Boston',ll:[-71.06,42.35],off:-5},
 {id:'philly',name:'费城',en:'Philadelphia',ll:[-75.16,39.95],off:-5},
 {id:'pittsburgh',name:'匹兹堡',en:'Pittsburgh',ll:[-80.0,40.44],off:-5},
 {id:'dc',name:'华盛顿特区',en:'Washington, DC',ll:[-77.04,38.9],off:-5},
 {id:'nc',name:'北卡罗来纳',en:'North Carolina',ll:[-78.64,35.78],off:-5},
 {id:'atlanta',name:'亚特兰大',en:'Atlanta (Doraville)',ll:[-84.28,33.9],off:-5},
 {id:'miami',name:'迈阿密',en:'Miami',ll:[-80.19,25.76],off:-5},
 {id:'chicago',name:'芝加哥',en:'Chicago',ll:[-87.63,41.85],off:-6},
 {id:'iowa',name:'爱荷华城',en:'Iowa City',ll:[-91.53,41.66],off:-6},
 {id:'houston',name:'休斯顿',en:'Houston',ll:[-95.37,29.76],off:-6},
 {id:'dallas',name:'达拉斯',en:'Dallas',ll:[-96.8,32.78],off:-6},
 {id:'austin',name:'奥斯汀',en:'Austin',ll:[-97.74,30.27],off:-6},
 {id:'slc',name:'盐湖城',en:'Salt Lake City',ll:[-111.89,40.76],off:-7},
 {id:'seattle',name:'西雅图地区',en:'Seattle area (Bellevue)',ll:[-122.2,47.61],off:-8},
 {id:'portland',name:'波特兰',en:'Portland, OR',ll:[-122.68,45.52],off:-8},
 {id:'sf',name:'旧金山',en:'San Francisco',ll:[-122.41,37.79],off:-8},
 {id:'sv',name:'硅谷',en:'Silicon Valley',ll:[-121.9,37.35],off:-8},
 {id:'la',name:'洛杉矶',en:'Los Angeles',ll:[-118.24,34.05],off:-8},
 {id:'sd',name:'圣地亚哥',en:'San Diego',ll:[-117.16,32.72],off:-8}
];
/* GitHub 仓库（“提交群聊”“更正信息”按钮用），格式 用户名/仓库名 */
const REPO='OWNER/justice-for-jacky';
/* 美国以外的地点（没有线下活动，只有声援、网上反应或筹款）。WORLD 里的条目用 pid 指向这里；在美国的侨团条目用 cid 指向 CITIES */
const PLACES=[
 {id:'enping',name:'广东江门 · 恩平（家乡）',en:'Enping, Guangdong, China',ll:[112.31,22.18]},
 {id:'hk',name:'香港',en:'Hong Kong',ll:[114.17,22.3]},
 {id:'tw',name:'台湾',en:'Taiwan',ll:[121.56,25.04]},
 {id:'canada',name:'加拿大',en:'Canada',ll:[-79.38,43.65]},
 {id:'ve',name:'委内瑞拉',en:'Venezuela',ll:[-66.9,10.49]},
 {id:'pr',name:'波多黎各',en:'Puerto Rico',ll:[-66.1,18.47]}
];
window.SITE={PLACES,UPDATED,CASE,EVENTS,WORLD,OFFICIAL,FUND,DONORS,PETITIONS,PEOPLE,GAPS,JOIN,LEDE,FIGS,CITIES,REPO,GFM};
})();
