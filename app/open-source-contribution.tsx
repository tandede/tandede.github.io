import type { OpenSourceProject, OpenSourceRelease, OpenSourceVisualization } from './open-source-data';
import OpenSourceVisual from './open-source-visual';
import { PiArrowUpRightBold, PiConfettiBold } from 'react-icons/pi';

type StoryHeading = { label: string; title: string };
type Presentation = { eyebrow: string; title: string; lead: string; story: [StoryHeading, StoryHeading, StoryHeading, StoryHeading] };

function technicalCase(eyebrow: string, title: string, lead: string, headings: [string, string, string, string]): Presentation {
  return {
    eyebrow, title, lead,
    story: [
      { label: '问题表现', title: headings[0] },
      { label: '原因分析', title: headings[1] },
      { label: '调整方法', title: headings[2] },
      { label: '验证结果', title: headings[3] },
    ],
  };
}

const presentation: Record<OpenSourceProject['visualization'], Presentation> = {
  'terminal-board-masks': technicalCase(
    'CONNECT FOUR · TIC-TAC-TOE', '棋局结束时清空双方的动作掩码',
    '四子棋只要七步就能分出胜负，此时七列都没填满。策略如果只看空位，就会在对局结束后继续落子。',
    ['照着掩码选出的动作却被拒绝', '棋盘空位和行动资格要分开判断', '先把掩码清零，再为活跃玩家填入动作', '从胜负判定一直检查到双方退出'],
  ),
  'grayscale-clip-after-weighting': technicalCase(
    'COLOR REDUCTION · UINT8', '先计算灰度，再把像素与观测边界限制在同一区间',
    '一个 RGB 值为 (300, 0, 0) 的像素，灰度只有 89。过早截断通道会改掉这个本来就在有效范围内的结果。',
    ['合法像素落到空间之外', '越界转型不能代替范围检查', '像素和边界共用一次转换', '分别检查灰度加权和单通道提取'],
  ),
  'rps-reset-seed': technicalCase(
    'AEC · PARALLEL API', '让石头剪刀布示例在重置时同步动作空间的随机种子',
    '训练脚本可以一直持有同一个动作空间。再次传入相同的种子时，这个对象也应当从头生成相同的出招序列。',
    ['第一次不传种子就无法采样', '缓存对象只在首次访问时构造', '对原有空间逐个设置种子', '检查对象身份和十次连续采样'],
  ),
  'aec-last-fields': technicalCase(
    'AEC · BASIC USAGE', '在 AEC 入门示例中分清终止和截断',
    '一局比赛因获胜而结束，与时间用完后停止，控制循环看到的是两个不同的信号。',
    ['四个变量无法接住五项返回值', '单个玩家结束不等于全局结束', '分别读取两种状态并在重置时设种', '用限时对局和自然获胜逐项核对'],
  ),
  'wrapper-exception-list': technicalCase(
    'SPHINX · AUTODOC', '补齐调用顺序检查器文档中的首条异常说明',
    '包装器列出了三种错误用法，生成的 API 页面却只把后两条识别为列表项。',
    ['首项并入上一段', '列表开头缺少空行', '只改文档字符串的段落边界', '核对最终 HTML 中的列表项'],
  ),
  'gnc-optimizer-guard': technicalCase(
    'GTSAM · PYTHON OPTIMIZERS', '在迭代日志入口识别不兼容的 GNC 优化器',
    '同样使用高斯牛顿法或 LM，鲁棒优化器的参数和误差接口却不同。日志工具要在组装参数前分清这两条调用路径。',
    ['传入正确参数仍然构造失败', '参数类型和日志回调都有差异', '在改动调用参数前给出明确提示', '交叉检查两种优化器和两种传参方式'],
  ),
  'bert-clipping-config': technicalCase(
    'BERT · GRADIENT CLIPPING', '把 BERT 教程的梯度裁剪阈值交给训练引擎',
    '同样是把梯度范数限制在 1.0，写在 Adam 参数里会阻止初始化，交给训练引擎才能在权重更新前生效。',
    ['示例配置在第一步训练前就失败', '按更新顺序确定谁负责裁剪', '把阈值移到 JSON 顶层', '在优化器更新前实测梯度范数'],
  ),
  'time-limit-bootstrap': technicalCase(
    'TIME LIMITS · VALUE TARGETS', '按截断标志的值判断是否保留下一状态价值',
    '旧版 Gym 用 done 表示回合结束。要计算价值目标，还得区分任务自然结束和外部时间用尽。',
    ['自然终止后仍计入未来回报', '标志存在也可能取值为假', '读取布尔值并为缺失字段设默认值', '用三条轨迹和六组标志验证分支'],
  ),
  'vector-buffer-neighbors': technicalCase(
    'REPLAY BUFFER · VECTOR ENVIRONMENTS', '用真实写入的转移展示向量回放缓冲区边界',
    '即使两个相邻槽位都没有结束回合，下一步也未必能从一个槽位走到另一个。',
    ['未写入的槽位也能返回索引', '相邻位置分属不同环境', '只遍历已经写入的六条转移', '把采样结果追溯到写入记录'],
  ),
  'rl-unplugged-shard-publish': technicalCase(
    'OFFLINE RL · ATOMIC CACHE', '防止并发转换把下载中的数据分片当作完整缓存',
    '两个离线训练任务同时准备 Breakout 数据时，后启动的任务只能读到已经下载完成的分片。',
    ['没有读到记录却写出两行', '文件存在不代表下载完成', '校验成功才公开缓存文件', '重叠运行并核对动作和奖励'],
  ),
  'sphinx-api-source': technicalCase(
    'SPHINX · API GENERATION', '让 API 文档修改在重新构建后仍然保留',
    'API 参考页从 Python 接口的说明生成，找准编辑位置才能让改动跨越多次文档构建。',
    ['手写页面在构建后消失', '区分来源与生成目录', '把编辑入口指向接口源码', '重新生成并检查 Batch 页面'],
  ),
  'atari-command-defaults': technicalCase(
    'ATARI · CLI ARGUMENTS', '让 Atari 基准命令按声明的类型解析参数',
    '运行基准前，命令行解析器需要先把任务名称、学习率和训练开关准确交给环境工厂。',
    ['六条示例的选项拼写不匹配', '默认参数也要通过类型检查', '保留开关含义并改用整数', '逐条解析 56 条基准命令'],
  ),
  'napi-rs-guide-redirect': technicalCase(
    'TYPESCRIPT · NATIVE BINDINGS', '修正 TypeScript 指南中循环跳转的 napi-rs 链接',
    '从 TypeScript 接口追踪到 Rust 实现时，开发者可以通过 napi-rs 的项目仓库查看绑定机制和示例。',
    ['请求总是回到原地址', '从响应头定位循环', '同步修改指南与文档副本', '检查响应状态和两份文件'],
  ),
  'scalar-index-prefilter-chain': technicalCase(
    'PYTHON · VECTOR PREFILTER', '让 Python 向量预过滤示例保持为一条表达式',
    '给向量检索加上标量过滤条件时，筛选和结果转换都要接在同一个查询对象上。',
    ['过滤语句触发缩进错误', '续行提示符不改变 Python 语法', '让括号跨越整条调用链', '连同跳过的示例一起编译'],
  ),
  'embedding-registry-snippets': technicalCase(
    'TEXT EMBEDDINGS · PYTHON SDK', '修正 OCI 与 VoyageAI 向量化示例的缩进和注册表调用',
    '读者从参考页复制的代码需要在空白 Python 文件中独立解析，页面排版不应改变代码层级。',
    ['复制代码后首行无法解析', '外层缩进和断开的方法链', '统一入口并补齐独立导入', '对照源码与渲染后的代码'],
  ),
  'envpool-sweep-matrix': technicalCase(
    'ENVPOOL · LAUNCHER', '让 EnvPool 并行示例生成可执行的实验组合',
    '并行启动器先载入实验定义，再为环境和种子的每个组合安排进程。示例需要在第一步就指向实际存在的模块。',
    ['实验定义在派发前就导入失败', '同名任务可能使用不同训练后端', '切换到已有的并行实验定义', '检查生成的全部实验组合'],
  ),
  'actor-critic-constructor': technicalCase(
    'MODEL FACTORY · ACTOR–CRITIC', '让自定义策略模型按工厂约定完成构造',
    '自定义模型示例既要能直接运行，也要允许读者随后替换编码器、核心网络和解码器。',
    ['语法修复后仍缺一个参数', '工厂调用约定只有三项', '复用默认组件并按需注册', '从模型构建验证到前向推理'],
  ),
  'per-policy-worker-count': technicalCase(
    'BATCHED SAMPLING · WORKERS', '按策略指定批量采样的推理进程数',
    '环境负责并行仿真，策略负责推理。两类进程的数量由不同选项控制。',
    ['旧进程选项无法解析', '按策略分别创建推理进程', '分开写两类进程的参数', '核对一条和两条策略的配置'],
  ),
  'pointcloud-output-status': technicalCase(
    'OCTOMAP · PCD EXPORT', '让点云导出失败反映在退出状态中',
    '转换脚本只看退出码时，它必须能区分完整点云、未创建文件和只写出一部分数据的文件。',
    ['缺失或残缺的点云被当作成功', '打开、写入和关闭都可能失败', '检查输出流并报告目标路径', '同时核对失败状态和有效点云'],
  ),
  'color-octree-copy': technicalCase(
    'OCTOMAP · DEEP COPY', '复制彩色八叉树时保留每一层的 RGB',
    '一次完整的深复制需要让根节点和每个已分配的子节点都保留各自的占用值与颜色。',
    ['根节点颜色正常，后代颜色丢失', '基类复制递归创建了通用节点', '沿八个分支复制非空彩色子树', '逐节点比较后再改动副本'],
  ),
  'octovis-qt-dependencies': technicalCase(
    'OCTOVIS · QT BUILD', '按查看器的实际构建要求更新 Qt 依赖',
    '只构建地图工具和同时构建三维查看器，需要准备的开发包不同。',
    ['旧命令只提供 Qt 4 包', '查看器独立查找图形依赖', '用 Ubuntu 构建配置校准安装步骤', '比对命令语法和实际构建记录'],
  ),
  'octovis-license-paths': technicalCase(
    'OCTOVIS · MARKDOWN LINKS', '修复 Octovis 内置查看器的两个相对链接',
    '仓库中实际存在的文件，必须同时满足 Markdown 链接语法和当前目录的相对寻址规则才能打开。',
    ['一个链接失效，另一个未生成', '区分文件拼写和路径解析错误', '按实际文件名与所在目录定位', '用两种渲染器复核目标'],
  ),
  'octomap-clean-build': technicalCase(
    'CMAKE · BUILD TREE', '让全新检出的源码可以直接按指南构建',
    '区分两个构建入口之前，先看命令执行时所在的目录。相同的 build 名称可以代表两棵不同的构建树。',
    ['第一次进入构建目录就失败', '单库与整仓使用不同起点', '先创建目录再配置工程', '执行示例并检查生成文件'],
  ),
  'octomap-example-source': technicalCase(
    'OCTOMAP · FIRST EXAMPLE', '修正入门指南里的八叉树示例源码路径',
    '从入门文档跳到可执行示例，最直接的核对依据是构建目标真正编译了哪个文件。',
    ['两份指南指向缺失目录', '从目标定义反查源文件', '去掉重复的目录层级', '构建并运行入门示例'],
  ),
  'batch-view-online-default': technicalCase(
    'PYTHON SDK · BATCH FEATURE VIEW', '对齐批量特征视图的在线检索默认值',
    '批量特征视图能否用于在线查询，取决于创建视图时写入定义的开关。',
    ['省略参数后无法按预期在线检索', '参考签名和 SDK 默认值不一致', '说明开启方式并补齐七个参数', '比较对象与序列化结果'],
  ),
  'label-view-dual-store': technicalCase(
    'LABEL VIEW · DUAL WRITE', '让新标签同时出现在在线查询和历史训练数据中',
    '模型反馈既可以用来查询最近一次标签，也可以累积为后续训练需要的历史记录。',
    ['线上有新标签，历史查询却读不到', '两个查询读取不同存储', '明确选择双写和文件要求', '比对三行记录的六个字段'],
  ),
  'on-demand-request-fields': technicalCase(
    'ON-DEMAND FEATURES · REQUEST SCHEMA', '补齐按需特征计算的两个整数输入',
    '同一条司机转化率记录可以结合两个请求值生成两列实时特征，前提是示例能解析字段类型并找到输入列。',
    ['修正标点后还会遇到名称错误', '请求字段和基础特征来源不同', '显式导入类型并说明前置视图', '两种输入列名得到相同结果'],
  ),
  'custom-file-source-roundtrip': technicalCase(
    'OFFLINE STORE · PROTOBUF', '让自定义文件源在反序列化后仍能定位原始数据',
    '将特征视图保存到注册表后，另一个进程需要从记录中找到正确的类型并恢复它的配置。',
    ['两个示例都无法编译', '恢复对象需要类型和路径', '复用构造逻辑并保存自定义配置', '用多种路径和字段映射检查还原'],
  ),
  'stream-feature-view-team-tag': technicalCase(
    'STREAM FEATURES · TAGS', '让流式特征视图沿用司机实体和团队标签',
    '批量和流式特征可以属于同一个团队。标签示例需要让两种视图引用相同的业务实体，才能直接比较。',
    ['顶部缩进掩盖了未闭合的调用', '实体和输入源需要明确来源', '复用司机实体和转化率字段', '核对标签的序列化结果'],
  ),
  'kinesis-source-view-contract': technicalCase(
    'KINESIS · FEATURE VIEW', '将 Kinesis 数据源接到 SDK 支持的特征视图',
    '流数据如何写入、历史记录从哪里读取，以及特征视图提供哪些字段，是接入 Kinesis 时需要分别确定的三件事。',
    ['构造数据源和创建视图分别失败', '原始比率由摄取任务提供', '按支持的接口建立普通视图', '检查源与视图的序列化结果'],
  ),
  'dbt-cli-manifest-filter': technicalCase(
    'DBT · COMMAND LINE', '让 dbt 示例正确读取清单并按标签筛选模型',
    '在导入特征定义之前，可以先列出目标标签对应的模型和列，核对清单中哪些内容会进入后续步骤。',
    ['一组命令报错，另一组筛选失效', '短选项对应了不同的参数', '明确指定清单与标签', '加入其他标签的对照模型'],
  ),
  'gitbook-monitoring-targets': technicalCase(
    'GITBOOK · FEATURE MONITORING', '修复数据集指南和 GitBook 菜单中的失效入口',
    '从已保存的数据集查看特征分布和空值率时，正文链接与站点菜单都应指向当前可用的监控说明。',
    ['旧教程和用量页已无法访问', '三处配置分别决定跳转目标', '更新监控链接并清理旧入口', '同时检查相对链接和重定向'],
  ),
  'rps-action-sprites': technicalCase(
    'ROCK PAPER SCISSORS · SPRITE MAPPING', '让当前出招和回合历史使用同一套手势图',
    '石头剪刀布既有三动作模式，也可以加入 Spock 和蜥蜴。更新手势图时，要同时检查双方当前出招和下方的历史记录。',
    ['默认预览没有覆盖扩展手势', '五张图同时用于两位玩家和历史区', '保留映射并更新完整对局', '枚举双方动作检查 102 帧'],
  ),
  'go-board-intersections': technicalCase(
    'GO · INTERSECTION ALIGNMENT', '让不同路数的围棋棋子都落在交叉点中心',
    '围棋的落点位于网格线交叉处。棋子图片包含透明边缘，贴图宽度和相邻落点的距离并不相同。',
    ['图块间距与棋子宽度相差一像素', '依据交叉点定位图像中心', '分别处理标准底图和可变路数', '在两个对角验证落点与重置'],
  ),
  'connect-four-canvas': technicalCase(
    'CONNECT FOUR · SPRITE COMPOSITION', '先在原始网格落子，再整体缩放四子棋棋盘',
    '四子棋的逻辑位置是行列编号，画面里的落点则由底图的起点和相邻孔位的距离共同决定。',
    ['单独缩放可能改变落点', '孔位间距固定为 16 像素', '在同一画布完成合成', '逐格检查两色棋子和空位'],
  ),
  'chess-sprite-grid': technicalCase(
    'CHESS · PIXEL GRID', '让棋盘的 64 个方格与棋子贴图对齐',
    '国际象棋环境按固定网格放置棋子。替换棋盘素材时，底图与棋子必须使用同一个起点和格距。',
    ['外边框改变棋格位置', '由格距确定有效区域', '分别映射棋盘与十二张棋子图', '用十五组画面对照棋局'],
  ),
  'seed-test-instances': technicalCase(
    'REPRODUCIBILITY · SEEDED RESET', '说明种子测试如何比较两个独立环境',
    '判断环境能否重复生成相同轨迹，需要明确测试创建了几个实例、如何重置以及比较多长的动作序列。',
    ['照指南传参会报类型错误', '两个实例共用种子和动作', '写清可选周期数及默认值', '检查两种入口的重置行为'],
  ),
  'transformed-observation-space': technicalCase(
    'OBSERVATION WRAPPERS · BOX BOUNDS', '让观测空间准确描述变换后的 CartPole 数据',
    '观测包装器对外声明的空间需要覆盖它实际返回的数据。即使数值看起来合理，类型和边界中的任意一项不匹配都会让包含检查失败。',
    ['重置得到的数据超出声明空间', '类型提升和区间变换分别处理', '先算单环境边界，再组成批次', '同时验证整个批次与每一行'],
  ),
  'vector-autoreset-skip': technicalCase(
    'VECTOR ENVIRONMENTS · AUTORESET', '向量环境采样时保留终止步，跳过重置步',
    '同一次向量调用中，有的环境正在执行动作，有的正在开始新回合。写回放缓冲区时，必须逐个判断。',
    ['过滤错一步会留下无效样本', '结束和重置分在两次调用', '逐环境使用上一批的结束标志', '覆盖终止与时间上限截断'],
  ),
  'frozen-lake-hole-state': technicalCase(
    'FROZENLAKE · TERMINAL FRAME', '只在角色落入的冰洞显示碎冰',
    '回合以落水结束时，最后一帧应能让人分辨角色掉进了哪一个冰洞。',
    ['落水后各个冰洞看起来相同', '用角色位置区分相同地形', '仅切换命中格的贴图', '逐像素对照两处冰洞'],
  ),
  'fedavg-example-weights': technicalCase(
    'FEDAVG · CLIENT WEIGHTS', '按样本数聚合模型更新和测试损失',
    '两台客户端都跑了两个批次，其中一台却比另一台多看了 30 条样本。用批次数衡量它们的贡献，会改变全局模型和评估结果。',
    ['相同批次数掩盖了样本量差异', '末批的大小决定它应占的权重', '先还原批损失总和，再求全局均值', '用合并后的 96 条样本作对照'],
  ),
  'tensor-loss-axes': technicalCase(
    'CP · PARAFAC2', '让分解示例的坐标轴和误差公式对应实际计算',
    '比较张量分解算法时，曲线的一个点同时回答了两个问题。计算用了多久，当前解距离参考结果还有多远。',
    ['按原标签读图会颠倒快慢与精度', '从绘图参数找到坐标的来源', '只校准轴标题和损失公式', '用最终拟合结果独立重算误差'],
  ),
  'sentence-column-concat': technicalCase(
    'DATASETS · COLUMN ACCESS', '先读出句子列，再按列顺序拼接文本',
    '降维、量化和均方误差评估都要准备句子集合。五个示例在进入模型计算之前就执行了同一种列拼接。',
    ['五个示例止步于数据准备', '需要按列拼接而非按行交错', '每列取完整切片再相加', '用同一模型对照两种 MSE'],
  ),
  'bert-device-property': technicalCase(
    'PYTORCH · DEVICE PROPERTY', '用参数实际所在的设备校验模型属性',
    '检测模型的设备属性是否正确，可以直接读取模型参数所在的位置。',
    ['设备正确却被断言拒绝', '单设备参数可提供参照', '比较完整设备对象', '复测 CPU 和 MPS'],
  ),
  'splade-quora-weights': technicalCase(
    'SPARSE ENCODER · SPLADE', '补齐 SPLADE 查询与文档的正则权重',
    'SPLADE 在查询端和文档端分别控制稀疏性。示例要为两端提供各自的权重，才能构造损失函数。',
    ['构造损失时两次找不到变量', '查询与文档使用不同权重', '按配套脚本补上两个参数', '同时检查损失与梯度'],
  ),
  'tts-provider-ready': technicalCase(
    'TTS · PROVIDER LIFECYCLE', '明确语音提供方如何中止初始化',
    '语音列表能否加载取决于就绪检查的控制流程。把错误对象当成普通返回值，调用方仍会走成功路径。',
    ['返回错误后仍显示已加载', '调用方只等待完成信号', '明确异常路径和语音 ID', '用模拟提供方检查实际调用顺序'],
  ),
  'continue-edit-race': technicalCase(
    'CHAT · CONCURRENT EDITS', '防止续写结果覆盖刚确认的编辑',
    '当用户和模型同时修改最后一条回复时，较晚到达的生成结果有可能把刚保存的文字覆盖掉。',
    ['两个入口都能引发覆盖', '写入冲突只发生在同一条消息', '让点击、菜单和命令共享约束', '延迟回复并改变操作顺序'],
  ),
  'device-sampling-keywords': technicalCase(
    'PYTHON · DEVICE SAMPLING', '让五个设备方法接受文档中的采样周期参数',
    '相同的周期按位置传入能生效，写出参数名却会失败。沿着 Python 调用路径可以把问题定位到五个独立的方法签名。',
    ['五个方法拒绝手册中的参数名', '通用传感器的修正未覆盖独立方法', '统一形参，保持原生调用不变', '从相机读回识别采样周期'],
  ),
  'sensor-enable-period': technicalCase(
    'PYTHON · SENSOR API', '对齐传感器和输入设备的 enable 参数名',
    'GPS 的一次调用错误暴露了共享传感器基类与三种独立输入设备之间相同的接口偏差。',
    ['写出周期名就触发异常', '十五类传感器共享一个实现', '在绑定层统一四处形参', '逐项验证十八种设备'],
  ),
  'gps-fractional-degrees': technicalCase(
    'GPS · ANGLE CONVERSION', '按度、分、秒逐级转换 GPS 坐标',
    '把一度拆成六十分时，取整的位置决定余量能不能继续传到下一步。',
    ['半度被写成一千八百秒', '乘法与截断的顺序颠倒', '保留小数分再计算秒', '逐项对照 C 控制器输出'],
  ),
  'supervisor-proto-signatures': technicalCase(
    'SUPERVISOR · PROTO API', '对齐三种语言的 Supervisor 原型查询接口',
    '沿继承链向上查询时，下一步能调用什么方法，取决于当前接口交还的是节点、原型还是字段。',
    ['查询参数和对象类型均有偏差', '逐层对照头文件与包装类', '订正参数、指针和常量限定', '分别检查三种语言的声明'],
  ),
  'joystick-button-iteration': technicalCase(
    'JOYSTICK · BUTTON INPUT', '修正同时读取多个手柄按键的 C 函数名',
    '一次轮询中可能有多个按键同时按下。先读到一个编号，随后还要查询是否存在第二个编号。',
    ['正文引用未声明的函数', '用头文件确认连续读取方式', '统一首次与后续调用名称', '将两处调用交给编译器检查'],
  ),
  'associated-device-getters': technicalCase(
    'JOINT · DEVICE LOOKUP', '按手里的设备标签选择关联设备查询接口',
    '确定函数名之前，先区分手里的设备标签和要查询的目标设备。',
    ['制动器函数被用于其他设备', '前缀由传入的设备标签决定', '修正示例并补齐关节类型', '双向核对六组设备关系'],
  ),
  'camera-segmentation-bool': technicalCase(
    'CAMERA · SEGMENTATION', '修正相机分割状态查询的 C 返回类型',
    '查询相机是否启用分割，需要能直接用于条件判断的返回值。',
    ['示例和公开头文件声明冲突', '对照查询用途与实际返回值', '修改一处 C 函数声明', '同时检查代码块与函数类型'],
  ),
  'receiver-queue-capacity': technicalCase(
    'RECEIVER · PACKET QUEUE', '明确接收队列满载时丢弃哪个数据包',
    '用四字节队列逐步计数，可以看清读取、接收和出队对可用空间的不同影响。',
    ['误把拒收新包理解成覆盖旧包', '检查剩余空间与整包长度', '说明推进队列的作用', '用有限和无限容量做对照'],
  ),
  'rtb-example-directories': technicalCase(
    'ROBOTICS TOOLBOX · EXAMPLES', '修正机械臂教程和脚本示例的两个入口',
    '同一个示例章节服务两种阅读方式。交互式教程可以逐步浏览，独立脚本则适合直接在本地运行。',
    ['教程和脚本入口同时失效', '两类示例位于不同目录层级', '分别更新两个目标地址', '检查渲染结果与实际文件数'],
  ),
  'ets-fallback-test-patches': technicalCase(
    'PYTHON · TEST DOUBLES', '简化 Python 3.11 下的运动学回退测试',
    '模拟扩展不可用时，既要替换到求解器实际读取的函数，也要保证退出测试后能恢复原对象。',
    ['同名类遮住模块名', '新解释器可以解析完整路径', '直接在调用点替换函数', '分别验证有无原生扩展'],
  ),
  'kinematics-options-isolation': technicalCase(
    'KINEMATICS · INSTANCE STATE', '隔离正逆运动学模块的默认求解选项',
    '同一模型中的两个运动学模块可以有不同的求解选项，是否共享配置应由创建模块的调用方决定。',
    ['一个模块的改动影响另一个', '默认字典在定义时只创建一次', '仅在缺省时新建配置对象', '同时检查独立性和对象身份'],
  ),
  'simbody-package-discovery': technicalCase(
    'CMAKE · PACKAGE DISCOVERY', '让已安装的示例找到 Simbody 配置文件',
    '使用自定义安装位置时，示例能否开始构建，首先取决于 CMake 能否找到 Simbody 的包配置。',
    ['装好了库，配置却找不到包', '两类变量指向不同层级', '按平台列出常见配置目录', '两版 CMake 交叉检查目录布局'],
  ),
  'fixed-lag-example-index': technicalCase(
    'GTSAM · POSE SLAM', '让稳定版示例目录直接指向固定时窗平滑器',
    '对比批量和增量固定时窗平滑器时，可以使用同一个示例观察它们如何融合两路里程计数据。',
    ['示例移走后索引仍留在原处', '按源码位置和任务类别定位', '让稳定版条目直接链接 C++ 文件', '两种渲染器核对唯一入口'],
  ),
  'sincos-angle-reduction': technicalCase(
    'TRIGONOMETRY · ARGUMENT REDUCTION', '给持续累加的旋转角度划定计算范围',
    '物体每转一圈都回到同一朝向，记录旋转的浮点数却会继续增大。快速三角函数能否算准，取决于还能保留多少圈内的角度信息。',
    ['旋转累加后正弦值越界', '大数相减损失象限内的余量', '在向量和标量入口注明范围', '用大角度复现数值偏差'],
  ),
  'soft-body-query-scope': technicalCase(
    'SOFT BODY · COLLISION QUERIES', '区分软体碰撞查询与仿真中的接触响应',
    '用射线检测一张布的位置，与让两张布在运动中彼此碰撞，分别依赖引擎的查询接口和仿真逻辑。',
    ['功能列表容易让读者误判', '仿真与查询走不同路径', '分别说明碰撞对象和投射方式', '核对对象筛选与查询实现'],
  ),
  'performance-scene-switches': technicalCase(
    'BENCHMARKS · SCENE SELECTION', '让性能测试列出的场景与构建选项一致',
    '运行物理性能测试时，显式选择的场景必须和实际执行的工作负载一致，才能比较不同构建的结果。',
    ['可选场景与帮助列表不一致', '默认回退误用于显式参数', '按同一个编译条件筛选名称', '核对两种构建的参数分支'],
  ),
  'debug-library-postfix': technicalCase(
    'CMAKE · DEBUG POSTFIX', '说明安装选项怎样改变 Debug 静态库名称',
    '构建成功后，如果打包脚本仍然在找旧文件名，它会把已经生成的调试库误判为缺失。',
    ['打包脚本找不到调试库', '配置和安装开关共同决定后缀', '补充默认行为和库名示例', '核对三种组合的实际产物'],
  ),
  'release-note-build-links': technicalCase(
    'MARKDOWN · RELATIVE LINKS', '修正版本说明中的三处构建指南链接',
    '同一个相对地址在不同目录中可能指向不同文件。版本说明里的构建指南需要在仓库和生成的文档站上都能打开。',
    ['三类构建说明都无法跳转', '相对路径从 Docs 目录出发', '只调整链接目标', '同时检查仓库与生成页面'],
  ),
  'ninja-debug-executable': technicalCase(
    'CMAKE · NINJA MULTI-CONFIG', '修正 Linux 多配置构建的测试程序路径',
    '用 Ninja Multi-Config 生成工程后，构建目录可以同时容纳多个配置。运行单元测试时需要明确选择刚刚生成的那一份。',
    ['启动脚本与测试先后失败', '权限和产物目录分别出错', '两处命令指向相同的调试版本', '用生成目标和预演核对路径'],
  ),
  'sa-vectorized-rerun': technicalCase(
    'NUMPYRO · VECTORIZED SA', '为 SA 采样保留链维度，支持重复运行',
    '两条链分别抽取十个二维向量时，输出要同时保留链、采样次数和事件三个方向。只看前两维，容易漏掉一次静默的数据丢失。',
    ['二维样本悄悄少了一维', '初始化与重复运行分别影响链轴', '保留逐链随机键并按状态分派', '更改预热步数后对照新内核'],
  ),
  'deepnvme-block-alignment': technicalCase(
    'CHECKPOINT · DEEPNVME', '在转换检查点前校验 DeepNVMe 块大小',
    '通用检查点转换器可以选择不同的读写后端。相同的显式配置应在选择后端之前得到一致的校验结果。',
    ['仅为正数仍可能落在块的中间', '多条转换路径共用配置入口', '在更新进程设置前检查整除关系', '同时核对拒绝路径与转换结果'],
  ),
  'pose-empty-keypoints': technicalCase(
    'YOLO POSE · ONNX / OPENCV', '没有检测到人时也保留姿态关键点的三个维度',
    '图像里没有人，或置信度门槛滤掉了所有候选，都是正常的推理结果。后处理仍要向下游提供形状明确的数组。',
    ['无目标时丢失了输出形状', '零个元素不能唯一确定关节数', '用关键点列宽恢复中间维度', '两种后端和两种模型导出交叉复测'],
  ),
  'cli-path-preflight': technicalCase(
    'FUNASR · CLI INPUTS', '说明整批音频在加载模型之前如何检查路径',
    '批量转写时，即使第一段音频存在，后面的一条错误路径也可能使整批任务没有任何输出。',
    ['第二条路径有误，第一条也没输出', '路径验证和音频解码分属两个阶段', '写清预检时机与整批退出行为', '用缺失的第二个文件复现'],
  ),
  'http-client-audio-args': technicalCase(
    'HTTP · MULTIPART UPLOAD', '让音频上传示例调用正确的 HTTP 客户端',
    '示例里指定的主机和端口决定上传目标，音频参数则由客户端读取并包装为文件请求。',
    ['上传命令被服务端解析器拒绝', '参数归属取决于程序角色', '改用客户端并引用完整路径', '离线核对请求地址和文件名'],
  ),
  'lancedb-jest-upsert-filter': {
    eyebrow: 'JEST · TEST SELECTION',
    title: '让 Jest 只运行指定的 upsert 用例',
    lead: '一条 Jest 命令需要依次回答两个问题。先确定运行哪个文件，再确定这个文件里的哪个测试符合要求。',
    story: [
      { label: '问题表现', title: '单条测试命令选中了整个文件' },
      { label: '原因分析', title: '分隔符改变了名称参数的含义' },
      { label: '调整方法', title: '先指定文件再匹配完整测试名' },
      { label: '验证结果', title: '用九个真实用例名验证筛选范围' },
    ],
  },
  'lancedb-quickstart-dependencies': {
    eyebrow: 'PYTHON QUICKSTART · OPTIONAL DEPENDENCIES',
    title: '补齐向量检索和训练示例的可选依赖',
    lead: '同一份快速入门既演示向量检索，也演示训练数据加载。读者走到哪一步，就需要能找到那一步对应的可选依赖。',
    story: [
      { label: '问题表现', title: '跳过训练仍会在检索时中断' },
      { label: '原因分析', title: '转表与流式加载分别依赖两个包' },
      { label: '调整方法', title: '在示例入口列出各自所需的安装包' },
      { label: '验证结果', title: '从检索图片一直验证到首批样本' },
    ],
  },
  'sample-factory-upstream-ref': {
    eyebrow: 'GIT · UPSTREAM BRANCH',
    title: '让两份贡献指南都使用实际存在的上游分支',
    lead: '从个人分支同步上游时，示例中的目标必须能在获取远程分支后直接解析。',
    story: [
      { label: '问题表现', title: '获取上游后仍找不到 main' },
      { label: '原因分析', title: '从远端 HEAD 确认默认分支' },
      { label: '调整方法', title: '同步仓库和文档站的示例' },
      { label: '验证结果', title: '对照本地与远程的提交哈希' },
    ],
  },
  'sample-factory-doc-links': {
    eyebrow: 'SAMPLE FACTORY · DOCUMENTATION',
    title: '区分群体训练、多策略训练与贡献指南的入口',
    lead: '两个入口都能打开，却可能讲的是同一种训练方法。检查文档链接时，还需要核对目标页面的标题。',
    story: [
      { label: '问题表现', title: '一个入口重复，一个无法访问' },
      { label: '原因分析', title: '状态码不足以辨认页面内容' },
      { label: '调整方法', title: '按章节定位两篇文档' },
      { label: '验证结果', title: '核对 21 条链接与目标标题' },
    ],
  },
  'cmake-devel-badge': {
    eyebrow: 'BUILD STATUS · GITHUB ACTIONS',
    title: '让构建徽章显示 devel 分支的 CMake 状态',
    lead: '读者从构建徽章判断当前状态，点开徽章后还要能找到执行这次构建的工作流。',
    story: [
      { label: '问题表现', title: '徽章请求返回 404' },
      { label: '原因分析', title: '区分显示状态和排查入口' },
      { label: '调整方法', title: '为状态图指定开发分支' },
      { label: '验证结果', title: '比对实际构建记录' },
    ],
  },
  'feast-log-service-scope': {
    eyebrow: 'FEATURE MONITORING · CLI FILTERS',
    title: '让日志监控命令只选中指定的特征服务',
    lead: '要查看司机特征服务的日志，先得让示例正确保存请求，再把服务名传给监控命令使用的筛选参数。',
    story: [
      { label: '问题表现', title: '日志示例导入失败又查错范围' },
      { label: '原因分析', title: '两类指标使用不同的筛选条件' },
      { label: '调整方法', title: '用文件记录日志并显式指定服务' },
      { label: '验证结果', title: '核对配置还原和命令查询范围' },
    ],
  },
  'feast-rbac-guide-targets': {
    eyebrow: 'RBAC · TOKEN PROVISIONING',
    title: '接通令牌配置指南与本地权限演示的入口',
    lead: '从获取令牌到设置用户组和运行本地演示，每一步都要能找到对应的配置说明。',
    story: [
      { label: '问题表现', title: '配置和演示在不同入口中断' },
      { label: '原因分析', title: '文件存在还要匹配目标章节' },
      { label: '调整方法', title: '对齐章节目录和笔记本文件名' },
      { label: '验证结果', title: '逐一核对页面锚点与演示文件' },
    ],
  },
  'feast-component-index': {
    eyebrow: 'DOCUMENTATION · COMPONENT INDEX',
    title: '让文档首页指向现有的三份组件指南',
    lead: '计算引擎、授权管理和可观测性文档各有自己的文件命名规则。入口名称相近，目标路径却不能依靠猜测。',
    story: [
      { label: '问题表现', title: '首页有三处组件链接失效' },
      { label: '原因分析', title: '计算引擎的名称和职责已有变化' },
      { label: '调整方法', title: '按当前文档目录重写组件入口' },
      { label: '验证结果', title: '复核首页全部链接和图片' },
    ],
  },
  'rps-history-columns': {
    eyebrow: 'MULTI-AGENT RENDERING · RPS',
    title: '让五动作对局的历史记录按玩家分列',
    lead: '回合历史的每一列都属于固定玩家。增加两种可选动作后，玩家与列的对应关系仍应保持不变。',
    story: [
      { label: '问题表现', title: '两个动作叠在同一侧' },
      { label: '原因分析', title: '扩展动作将列索引翻转' },
      { label: '调整方法', title: '五种出招沿用同一奇偶规则' },
      { label: '验证结果', title: '逐列比对四组回放的像素' },
    ],
  },
  'adam-multiple-outputs': {
    eyebrow: 'REFERENCE BACKEND · ADAM',
    title: '恢复双参数 Adam 的六项输出检查',
    lead: '一次优化不只更新参数本身，还要保存下一步需要的一阶和二阶矩。双参数测试能同时核对六个输出的位置和数值。',
    story: [
      { label: '问题表现', title: '单参数用例覆盖不到第二组状态' },
      { label: '原因分析', title: '误差来源已消除，跳过规则仍在' },
      { label: '调整方法', title: '恢复原有测试及数值容差' },
      { label: '验证结果', title: '一次核对两组三类输出' },
    ],
  },
  'crossencoder-metric-key': {
    eyebrow: 'CROSS-ENCODER · CHECKPOINTS',
    title: '在评估结束后读取 CrossEncoder 的主指标',
    lead: '决定保存哪个检查点之前，需要先知道训练器实际记录了哪个分数。评估器的名字和任务类型都会影响这个键。',
    story: [
      { label: '问题表现', title: '有分数却找不到最佳模型' },
      { label: '原因分析', title: '评估时才确定完整指标名' },
      { label: '调整方法', title: '让训练器处理前缀' },
      { label: '验证结果', title: '对照五组实际评估结果' },
    ],
  },
  'zip-entry-segments': {
    eyebrow: 'CHARX IMPORT · ZIP PATHS',
    title: '区分以双点开头的文件名与上级目录',
    lead: '角色卡里的图标可以叫 ..icon.png。读取压缩包时，只有完整的路径段才能确定文件是否在允许的目录内。',
    story: [
      { label: '问题表现', title: '角色卡导入成功，图标却丢失' },
      { label: '原因分析', title: '双点只有单独成段才表示上级目录' },
      { label: '调整方法', title: '在路径规范化后检查首段' },
      { label: '验证结果', title: '用三个压缩包核对原始图标字节' },
    ],
  },
  'system-message-extra': {
    eyebrow: 'SYSTEM MESSAGES · OBJECT IDENTITY',
    title: '让每条系统消息独立保存附加信息',
    lead: '系统消息可以共用模板，但随后添加的备注应该只出现在被编辑的那条消息上。',
    story: [
      { label: '问题表现', title: '一条消息的备注出现在另一条消息里' },
      { label: '原因分析', title: '浅拷贝保留了嵌套对象的引用' },
      { label: '调整方法', title: '先复制附加信息，再写入覆盖项' },
      { label: '验证结果', title: '核对两条消息与原模板的字段' },
    ],
  },
  'lorebook-scan-order': {
    eyebrow: 'WORLD INFO · STABLE SORT',
    title: '让向量检索命中的词条遵循世界书优先级',
    lead: '当上下文只能容纳一条词条时，检索来源不应改变世界书原有的优先顺序。',
    story: [
      { label: '问题表现', title: '低优先级的向量命中抢占预算' },
      { label: '原因分析', title: '按引用查找无法匹配词条副本' },
      { label: '调整方法', title: '稳定排序保留组内的扫描次序' },
      { label: '验证结果', title: '用同编号词条核对两种预算' },
    ],
  },
  'continue-hidden-reply': {
    eyebrow: 'CHAT CONTINUATION · WRITE TARGET',
    title: '续写前确认提示词与聊天记录指向同一条消息',
    lead: '续写请求使用的是模型可见的最后一条消息。写回聊天记录时，需要确认目标仍然是这条消息。',
    story: [
      { label: '问题表现', title: '上一条提问覆盖了隐藏回复' },
      { label: '原因分析', title: '过滤后的末条消息发生变化' },
      { label: '调整方法', title: '在修改计时器前校验写回目标' },
      { label: '验证结果', title: '隐藏时拦截，恢复可见后正常追加' },
    ],
  },
  'quick-reply-disposal': {
    eyebrow: 'QUICK REPLY · EDITOR LIFECYCLE',
    title: '在快捷回复编辑器关闭后释放监听器和测量节点',
    lead: '弹窗从屏幕消失后，浏览器仍可能持有它的回调和测量节点。反复开关编辑器能暴露这类累积。',
    story: [
      { label: '问题表现', title: '每次开关都会积累监听器' },
      { label: '原因分析', title: '请求关闭与实际销毁时机不同' },
      { label: '调整方法', title: '统一释放资源，拦住迟到的渲染' },
      { label: '验证结果', title: '连开三次后核对监听器和节点' },
    ],
  },
  'provider-status-switch': {
    eyebrow: 'CHAT COMPLETION · REQUEST LIFECYCLE',
    title: '切换模型服务时只取消上一轮连接检查',
    lead: '从一个模型服务切到另一个服务时，前一次检查应当停止，新服务的检查则需要持续到返回模型列表。',
    story: [
      { label: '问题表现', title: '切换服务后连接按钮持续禁用' },
      { label: '原因分析', title: '后续通知误取消了刚发出的请求' },
      { label: '调整方法', title: '先使旧请求失效，再检查新服务' },
      { label: '验证结果', title: '核对按钮、状态灯与模型列表' },
    ],
  },
  'comment-only-yaml': {
    eyebrow: 'CUSTOM PROVIDERS · YAML VALIDATION',
    title: '允许自定义连接保留整段注释的 YAML 参数',
    lead: '把参数逐行注释掉，是临时停用自定义配置的一种常见做法。请求仍然应该可以发送。',
    story: [
      { label: '问题表现', title: '停用额外参数后请求反而被拦截' },
      { label: '原因分析', title: '解析器把纯注释文档读成空值' },
      { label: '调整方法', title: '先处理空值，再检查有效参数' },
      { label: '验证结果', title: '三个字段分别验证请求能否送达' },
    ],
  },
  'fresh-profile-model': {
    eyebrow: 'OPENAI SETTINGS · DEFAULT MODEL',
    title: '让新配置使用客户端当前的默认模型',
    lead: '创建新配置时使用客户端当前的默认值，重新打开旧配置时则要保留用户选过的模型。',
    story: [
      { label: '问题表现', title: '新配置选中了已弃用的模型' },
      { label: '原因分析', title: '模板里的固定值覆盖客户端默认值' },
      { label: '调整方法', title: '让默认模型只在客户端定义' },
      { label: '验证结果', title: '分别核对新配置和已保存的选择' },
    ],
  },
  'vivit-example-class': {
    eyebrow: 'VIDEO TRANSFORMER · VIVIT',
    title: '让视频分类示例导入并构造 ViViT',
    lead: '同一批视频可以交给两种注意力结构。先让示例成功创建模型，才能比较它们的分类输出。',
    story: [
      { label: '问题表现', title: '视频模块中没有 ViT' },
      { label: '原因分析', title: '导入与构造共用一个类名' },
      { label: '调整方法', title: '换成模块导出的 ViViT' },
      { label: '验证结果', title: '两种配置返回相同形状' },
    ],
  },
  'webots-templated-links': {
    eyebrow: 'DOCUMENTATION · OFFLINE LINK VALIDATION',
    title: '让 Webots 文档测试识别模板里的 GitHub 路径',
    lead: '文档里的链接可以写在模板中，也可以嵌入在线演示地址。要在本地发现失效链接，得先还原它们实际指向的文件。',
    story: [
      { label: '问题表现', title: '云端演示链接绕过了路径检查' },
      { label: '原因分析', title: '代码边界和网址参数影响提取' },
      { label: '调整方法', title: '识别模板后对照本地源码树' },
      { label: '验证结果', title: '重放旧链接并修复两处指南' },
    ],
  },
  'webots-vehicle-proto-paths': {
    eyebrow: 'WEBOTS CLOUD · VEHICLE MODELS',
    title: '修正车辆模型链接里重复的目录层级',
    lead: '指南与更新日志都使用相同的车辆模型目录。拼接时多出一层路径，会让演示地址指向不存在的模型。',
    story: [
      { label: '问题表现', title: '车辆示例指向不存在的文件' },
      { label: '原因分析', title: '车型目录后重复拼接了一层路径' },
      { label: '调整方法', title: '统一修正指南与更新日志的入口' },
      { label: '验证结果', title: '逐项核对文件路径和模型名称' },
    ],
  },
  'fkine-path-poses': {
    eyebrow: 'FORWARD KINEMATICS · SE3',
    title: '将机械臂当前位姿与整条运动学路径分开',
    lead: '正运动学沿机械臂逐节累乘变换。当前位姿在每一步都会改变，初始基座与已经保存的路径帧则应保持不变。',
    story: [
      { label: '问题表现', title: '一帧基座被扩成了七帧' },
      { label: '原因分析', title: '路径容器与起点共用对象' },
      { label: '调整方法', title: '逐节计算，末帧叠加工具变换' },
      { label: '验证结果', title: '验证基座长度和 135 个矩阵' },
    ],
  },
  'armplot-headless': {
    eyebrow: 'NOTEBOOK · ARMPLOT',
    title: '关闭绘图后仍更新机械臂的关节位置',
    lead: 'Notebook 可以关闭绘图以加快仿真。即使没有窗口，每一步输入仍要改变机械臂的姿态。',
    story: [
      { label: '问题表现', title: '没有窗口也会收到姿态更新' },
      { label: '原因分析', title: '仿真状态独立于绘图环境' },
      { label: '调整方法', title: '只跳过依赖窗口的操作' },
      { label: '验证结果', title: '无窗口轨迹也能到达终点' },
    ],
  },
  'state-geometry-fit': {
    eyebrow: 'MULTIBODY DYNAMICS · INITIAL FIT',
    title: '让观测点的初始拟合使用当前几何参数',
    lead: '多体系统会复制一部分关节来估计初始姿态。复制后的几何参数决定同一个局部观测点在空间里的落点。',
    story: [
      { label: '问题表现', title: '初始估计可能落入错误的极小值' },
      { label: '原因分析', title: '相同坐标在不同几何下位置不同' },
      { label: '调整方法', title: '复制尺寸与关节两端的坐标系' },
      { label: '验证结果', title: '分别检验两个连接坐标系' },
    ],
  },
  'wrapper-python-constraints': {
    eyebrow: 'GTSAM · PYTHON WRAPPERS',
    title: '校准 Python 包装器的开发环境要求',
    lead: '准备 Python 包装器的开发环境时，选择解释器要同时考虑构建工具、语法解析器和测试框架。',
    story: [
      { label: '问题表现', title: '照着说明安装仍有冲突' },
      { label: '原因分析', title: '测试工具限定了解释器版本' },
      { label: '调整方法', title: '对齐 README 与构建示例' },
      { label: '验证结果', title: '在四个 Python 版本上预演安装' },
    ],
  },
  'lm-eval-dev-install-arguments': {
    eyebrow: 'DEVELOPER SETUP · SHELL ARGUMENTS',
    title: '让 zsh 与 Bash 都能正确传递开发依赖参数',
    lead: '一条安装命令要经过两层解析。先让命令行解释器保留包名，再让 pip 展开开发依赖并安装钩子工具。',
    story: [
      { label: '问题表现', title: '开发环境在安装前后都可能卡住' },
      { label: '原因分析', title: '方括号先由命令行解释器处理' },
      { label: '调整方法', title: '两种安装方式都要声明钩子工具' },
      { label: '验证结果', title: '逐项检查 pip 收到的参数' },
    ],
  },
  'lm-eval-mixed-task-loading': {
    eyebrow: 'PYTHON API · TASK LOADING',
    title: '让 evaluate 示例能编译并加载三种来源的任务',
    lead: '一次评测可以组合内置任务、外部配置和内联数据。示例需要先通过 Python 语法检查，才能验证三种任务的加载路径。',
    story: [
      { label: '问题表现', title: '两处示例在解析阶段就报错' },
      { label: '原因分析', title: '三种任务来源需要不同的配置' },
      { label: '调整方法', title: '用本地问答数据补全内联任务' },
      { label: '验证结果', title: '从代码编译验证到问题与答案' },
    ],
  },
  'jax-mass-matrix-order': {
    eyebrow: 'HMC · NUTS',
    title: '用当前 JAX 接口确认逆质量矩阵的参数顺序',
    lead: '同一组模型参数可以嵌套在字典和元组中。逆质量矩阵的每个位置都要对应展开后的一个坐标。',
    story: [
      { label: '问题表现', title: '旧函数无法再调用' },
      { label: '原因分析', title: '矩阵坐标跟随参数树' },
      { label: '调整方法', title: '更新三处展开顺序说明' },
      { label: '验证结果', title: '对照采样器实际使用的叶序' },
    ],
  },
  'editable-install-groups': {
    eyebrow: 'PACKAGING · PIP',
    title: '区分可编辑安装和开发依赖组',
    lead: '以可编辑模式安装源码后，pip 可以立即读取本地修改。运行项目的开发工具还需要另一组依赖。',
    story: [
      { label: '问题表现', title: '安装成功仍有警告' },
      { label: '原因分析', title: '依赖组和可选扩展分开声明' },
      { label: '调整方法', title: '分开说明安装与开发步骤' },
      { label: '验证结果', title: '离线对比两次安装预演' },
    ],
  },
  'zero-inflated-poisson-example': {
    eyebrow: 'COUNT DATA · POISSON REGRESSION',
    title: '恢复零膨胀泊松回归示例的三种推断结果',
    lead: '捕鱼数据中有大量零计数。这个例子在同一份数据上比较三种推断方法，并用后验分布展示回归系数的不确定性。',
    story: [
      { label: '问题表现', title: '下载失败掩盖了后续报错' },
      { label: '原因分析', title: '逐个核对三个外部接口' },
      { label: '调整方法', title: '保留误差定义与样本方向' },
      { label: '验证结果', title: '核对三组误差和两张分布图' },
    ],
  },
  'keypoint-scalar-array': {
    eyebrow: 'NUMPY · KEYPOINT INDEXING',
    title: '用零维整数数组选中单个关键点',
    lead: '取同一个关节时，索引 1 和零维数组 np.array(1) 应返回相同的坐标，并保留调用方指定的姿态顺序。',
    story: [
      { label: '问题表现', title: '相同关节编号触发两种行为' },
      { label: '原因分析', title: '零维数组被当成索引序列' },
      { label: '调整方法', title: '单关节直接选取，序列交叉选取' },
      { label: '验证结果', title: '倒序取行后检查坐标与协方差' },
    ],
  },
  'automodel-registration-syntax': {
    eyebrow: 'FUNASR · MODEL REGISTRATION',
    title: '修正英文注册教程里的 AutoModel 调用',
    lead: '在验证模型注册逻辑前，Python 必须能正确解析构造参数，加载器也需要收到准确的模型标识。',
    story: [
      { label: '问题表现', title: '代码还没加载就报错' },
      { label: '原因分析', title: '对照两种语言的参数列表' },
      { label: '调整方法', title: '修正分隔符与字符串' },
      { label: '验证结果', title: '编译代码并比较语法树' },
    ],
  },
  'bge-batched-top-k': {
    eyebrow: 'BGE · CROSS-ENCODER',
    title: '跨批次找出得分最高的文档',
    lead: '将候选拆成小批次可以控制每次推理的内存开销。最终排名仍要比较所有候选的得分。',
    story: [
      { label: '返回数量', title: '指定前 5 篇却拿到全部 10 篇' },
      { label: '排序范围', title: '最后一批也可能有最高分' },
      { label: '分批推理', title: '先对齐文档与分数，再截取前 k 名' },
      { label: '离线回归', title: '用固定分数验证跨批排名' },
    ],
  },
  'compose-output-batch': {
    eyebrow: 'ONNX · MODEL COMPOSITION',
    title: '给单张图像补上批次维度',
    lead: '把图像处理模型与批量推理模型串联起来，需要对齐端口方向、张量形状和扩维函数的调用方式。',
    story: [
      { label: '调用失败', title: '示例里的函数名多了一个 s' },
      { label: '端口方向', title: '从上游的 out0 连接到下游的 in0' },
      { label: '示例修正', title: '同一个接口支持复制和原地修改' },
      { label: '形状核对', title: '新增一个轴，保留名称和元素类型' },
    ],
  },
  'tangent-ray-root': {
    eyebrow: 'JOLT · RAY CAST',
    title: '射线与球面相切，只应命中一次',
    lead: '碰撞查询根据根的数量区分相切和穿过。即使两个输出值都正确，多报一个根也会产生重复的碰撞记录。',
    story: [
      { label: '重复命中', title: '同一个切点被当作入口和出口' },
      { label: '数学判据', title: '判别式为零时两根重合' },
      { label: '求根返回值', title: '保留两个输出位置，根数返回 1' },
      { label: '双层回归', title: '从非零重根验证到射线命中位置' },
    ],
  },
  'feature-service-request': {
    eyebrow: 'FEAST · ONLINE FEATURE RETRIEVAL', title: '每行请求怎样算出两个实时特征',
    lead: '同一司机有两种数据来源。在线存储提供基础转化率，当次请求给出两项加数。',
    story: [{ label: '缺失字段', title: '只提交司机 ID 时无法完成计算' }, { label: '服务定义', title: '两项按需特征各自依赖一个输入' }, { label: '请求示例', title: '把加数和对应司机放在同一行' }, { label: '验证结果', title: '分别核对两个司机的计算结果' }],
  },
  'artist-style-aliases': {
    eyebrow: 'MATPLOTLIB · ARTIST STYLES', title: '让样式简写正确覆盖图元的默认值',
    lead: '规划器默认使用 markersize，调用方习惯写 ms。两种写法描述的是同一个标记尺寸。',
    story: [{ label: '绘图报错', title: '两个拼写同时到达 Matplotlib' }, { label: '别名规则', title: '用目标图元的属性表解释每个键' }, { label: '覆盖次序', title: '先规范两份样式，再合并' }, { label: '图元回读', title: '在图中核对尺寸、线宽和文字' }],
  },
  'notebook-bootstrap-header': {
    eyebrow: 'JUPYTERLITE · NOTEBOOK STARTUP', title: '让安装提示早于内核输出出现',
    lead: '折叠代码后，读者仍能看到单元格第一行。这是启动过程里最早可以交代等待条件的位置。',
    story: [{ label: '启动空窗', title: '还没有输出时，读者该等什么' }, { label: '显示时机', title: '内核就绪之前无法执行打印' }, { label: '首行注释', title: '在折叠单元格上写明等待信号' }, { label: '生成检查', title: '模板与 11 份笔记本同步' }],
  },
  'episode-hook-overlap': {
    eyebrow: 'REINFORCEMENT LEARNING · EPISODE COLLECTION',
    title: '两个回合钩子何时会覆盖同一字段？',
    lead: '收集器依次运行各个钩子，把它们返回的数组写进同一份字典。是否允许下一次写入取决于两组键的交集。',
    story: [
      { label: '故障现象', title: '空字典也报键重复' },
      { label: '判断依据', title: '找出会被覆盖的旧值' },
      { label: '合并规则', title: '先求交集，再写入数组' },
      { label: '回归验证', title: '用不同键和同名键分别运行两个钩子' },
    ],
  },
  'camera-recognition-colors': {
    eyebrow: 'CAMERA · OBJECT RECOGNITION',
    title: '识别对象的颜色从哪里来？',
    lead: '同一台摄像机给出对象识别结果，也提供渲染图像。控制器要读取哪一种颜色，取决于它想识别物体的标记，还是测量画面。',
    story: [
      { label: '使用疑问', title: '外观变了，识别色为什么没变？' },
      { label: '数据来源', title: '场景配置与图像像素走不同接口' },
      { label: '接口说明', title: '按配置顺序读取 RGB 三元组' },
      { label: '读取结果', title: '两种识别色对应六个浮点分量' },
    ],
  },
  'markdown-fenced-examples': {
    eyebrow: 'DOCUMENTATION · MARKDOWN LINK VALIDATION',
    title: '把代码围栏内的样例与正文链接分开校验',
    lead: '手册里的位姿矩阵用了和 Markdown 链接相似的括号。校验器需要跳过示例，又要能在示例结束后立即恢复扫描正文。',
    story: [
      { label: '误报来源', title: '矩阵索引变成链接，示例标题变成锚点' },
      { label: '围栏边界', title: '只在匹配的独立结束行恢复扫描' },
      { label: '校验实现', title: '共享过滤逻辑，恢复设备链接覆盖' },
      { label: '回归验证', title: '紧跟围栏的正文链接仍然受检' },
    ],
  },
  'setup-cmake-selection': {
    eyebrow: 'LINUX SETUP · CMAKE RESOLUTION',
    title: '装好了新版 CMake，配置时为何仍调用旧版？',
    lead: '安装和配置发生在两个 Shell 进程中。决定配置能否继续的是父进程在 PATH 中最先找到的可执行文件。',
    story: [
      { label: '配置失败', title: '安装日志和实际调用的版本不一致' },
      { label: '进程边界', title: '子进程的 PATH 无法传回父脚本' },
      { label: '选择条件', title: '先确认版本，再检查安装目录' },
      { label: '回归验证', title: '覆盖最低版本与缺失文件两条边界' },
    ],
  },
  'remote-checkpoint-retention': {
    eyebrow: 'TRAINING · CHECKPOINT RETENTION',
    title: '继续训练时，哪些远程检查点可以清理？',
    lead: '续训时的输入文件和下一次保存的输出可能位于不同目录。轮换旧结果前，训练器需要先识别本次恢复使用的文件。',
    story: [
      { label: '故障现象', title: '保存新结果后丢失续训起点' },
      { label: '判定依据', title: '比较协议、恢复路径与目录归属' },
      { label: '路径处理', title: '在 fsspec 的路径表示下做包含判断' },
      { label: '回归验证', title: '同目录和换目录续训都能保留输入' },
    ],
  },
  'classwise-label-mapping': {
    eyebrow: 'PYTORCH METRICS · CLASSWISE OUTPUT',
    title: '为每个类别分数保留一个唯一标签',
    lead: '分类指标返回一行一个分数。包装器要给每行结果命名，既要确认名称唯一，也要等到计算结束才能核对行数。',
    story: [
      { label: '故障现象', title: '截断配对和同名覆盖都会丢失信息' },
      { label: '校验时机', title: '标签先可见，分数后可见' },
      { label: '输出转换', title: '核对实际长度后再生成字典' },
      { label: '回归验证', title: '三组标签覆盖缺项、多项与重名' },
    ],
  },
  'protobuf-large-initializer': { eyebrow: 'MODEL FORMAT · PROTOBUF MESSAGE COPYING', title: '超大权重不该在建图复制时被迫序列化', lead: 'external data 可以承载超过 2 GiB 的张量，但前提是 GraphProto 先构造成功；逐项消息复制避开了 repeated field 批量扩展产生的中间序列化边界。', story: [{ label: '提前失败', title: 'Extend 在 External Data 之前触发 2 GiB 上限' }, { label: '根因定位', title: '张量受支持，批量复制语义才是瓶颈' }, { label: '复制修复', title: '每个 Initializer 通过 Add 与 CopyFrom 写入' }, { label: '规模结果', title: '2 GiB + 2 Byte 权重可继续进入保存流程' }] },
  'video-frame-export': {
    eyebrow: 'VIDEO INFERENCE', title: '让模型逐帧推理，再把结果写入对应记录',
    lead: '一个两帧视频就能检查整条路径。模型应先看到第一帧，再看到第二帧，导出的帧号也应保持这个顺序。',
    story: [{ label: '示例故障', title: '第一帧就找不到 image' }, { label: '数据对应', title: '图像、检测框和帧号属于同一次迭代' }, { label: '调用修正', title: '四段示例统一传入当前帧' }, { label: '验证', title: '两帧输入对应两条导出记录' }],
  },
  'polars-stream-backpressure': {
    eyebrow: 'POLARS · ARROW RECORD BATCH', title: '让写入端决定下一批 Arrow 数据何时转换',
    lead: '大表写入的第一批数据可以先交付。后续批次的转换速度由写入端消费数据的速度决定。',
    story: [{ label: '首批延迟', title: '首批交付前，整张表已经转换完成' }, { label: '内存来源', title: '提前收集的批次随分块数增长' }, { label: '流式读取', title: '两种运行环境各自按需读取' }, { label: '回归与测量', title: '暂停后重扫，核对批次顺序与峰值内存' }],
  },
  'largest-approx-mismatch': {
    eyebrow: 'TENSOR COMPARISON · DIAGNOSTICS', title: '找出超出容差的最大绝对差',
    lead: '只列出前五处差异可以控制日志长度。再补一行最大绝对差和展平索引，就能直接找到列表之外最值得排查的元素。',
    story: [{ label: '诊断盲区', title: '前五条明细可能遗漏最大偏差' }, { label: '筛选条件', title: '先按容差判断，再比较绝对差' }, { label: '单次扫描', title: '保留首个最大值，区分溢出与无穷大' }, { label: '精度回归', title: '并列时指向索引 6，明细保留比较精度' }],
  },
  'enum-checkpoint-paths': {
    eyebrow: 'BURN BOOK · CHECKPOINTS', title: '从参数路径判断检查点应加载到哪一层模块',
    lead: '同一份权重可以有不同的名字。保存枚举外层时，变体名也会写入参数路径，加载时需要匹配这段前缀。',
    story: [{ label: '加载错误', title: '文件中有权重，却找不到 weight' }, { label: '路径来源', title: '模块层级决定参数名前缀' }, { label: '手册示例', title: '区分文件回退规则与模块选择' }, { label: '本地验证', title: '交叉检查两种文件名和两层模块' }],
  },
  'mask-broadcast-check': {
    eyebrow: 'TENSOR SHAPES · MASKING', title: '在后端分派前检查掩码和替换值的共同形状',
    lead: '当输入只有一列时，三列的掩码和两列的替换值都能分别与它广播。放在同一次 mask_where 调用里，三者却找不到共同列数。',
    story: [{ label: '后端差异', title: '不兼容的形状也可能返回数值' }, { label: '广播规则', title: '所有非 1 的长度必须一致' }, { label: '接口检查', title: '逐个冲突轴列出操作数长度' }, { label: '共享回归', title: '覆盖填充和条件替换中的三类冲突' }],
  },
  'rank-one-transpose': {
    eyebrow: 'TENSOR AXES · TRANSPOSE', title: '让一维张量转置保留原形状和数值',
    lead: '转置通常会交换最后两个轴。向量只有一个轴，直接返回原向量就能使各后端得到一致结果。',
    story: [{ label: '边界故障', title: '同一向量在两个后端表现不同' }, { label: '张量阶数', title: '一个轴无法构成交换对' }, { label: '入口处理', title: '只将有轴可交换的张量交给后端' }, { label: '跨后端回归', title: '对照 CubeCL CPU 与 Flex 的转置结果' }],
  },
  'flex32-sort-dispatch': {
    eyebrow: 'TENSOR DTYPE · HOST SORT', title: '让 Flex32 张量在主机排序时保留元素类型',
    lead: '读取张量切片时，排序内核的元素类型必须和输入匹配。带索引的排序还需要返回每个数值在原行的位置。',
    story: [{ label: '故障表现', title: '读取 Flex32 切片时触发类型错误' }, { label: '类型约束', title: '浮点值与整数索引分别分派' }, { label: '分派修正', title: '为 Flex32 选择对应元素类型' }, { label: '回归验证', title: '分别核对一维数值与二维索引' }],
  },
  'cubecl-cargo-features': {
    eyebrow: 'BURN BOOK · CARGO FEATURES', title: '为 CUDA 缓存示例补上产生调优结果的开关',
    lead: 'Cargo 可以成功编译只有持久化能力的示例。要复用内核选择结果，还需要在编译时启用自动调优。',
    story: [{ label: '示例故障', title: '缓存已开启，测速结果从哪里来？' }, { label: '特性分工', title: '内核选择、结果持久化和算子融合各有开关' }, { label: '文档修正', title: '在依赖配置与入门命令处写明选择' }, { label: '验证', title: '沿 Cargo 依赖图核对后端特性' }],
  },
  'scalar-morphology-tail': {
    eyebrow: 'CPU MORPHOLOGY', title: '在标量后端把滤波结果写进行宽以内',
    lead: '行尾有两类数据。有效像素需要更新，填充区需要保留原值。回归测试同时检查这两项。',
    story: [{ label: '缓冲区边界', title: '标量分派时，半向量宽度为零' }, { label: '分支条件', title: 'SIMD lane 数大于 1 才处理半向量' }, { label: '滤波路径', title: '同时覆盖行、列和二维滤波' }, { label: '回归增强', title: '在正常输出后检查行末哨兵' }],
  },
  'zero-blend-trajectory': { eyebrow: 'ROBOT TRAJECTORY · DEGENERATE TRAPEZOID', title: '混合时间为零，轨迹就退化为匀速直线', lead: '速度边界恰好消除加减速段时，数学上仍是一条完全有效的轨迹；实现需要把退化情况写成明确分支，而不是把不存在的区间交给除法。', story: [{ label: '边界除零', title: 'V / tb 把合法速度边界变成 NaN' }, { label: '物理语义', title: '零混合意味着全程恒速而非参数非法' }, { label: '分段修复', title: '位置线性、速度恒定、加速度为零' }, { label: '双向验证', title: '正向与反向都精确经过起中终点' }] },
  'onehot-depth-scalar': { eyebrow: 'MODEL COMPILER · ONNX ONEHOT IMPORT', title: '零维常量也要落到算子真正需要的类型', lead: 'ONNX 允许浮点 depth，并要求在使用前转成整数；Importer 需要把零维张量、NumPy 标量和 Python 参数之间的边界处理完整。', story: [{ label: '类型泄漏', title: 'Float Depth 以 10.0 进入整数算子参数' }, { label: '规范判断', title: 'ONNX 明确要求 Depth 转换为 Int64' }, { label: '标量收敛', title: 'Item 提取唯一值，再显式构造 Python Int' }, { label: '前端结果', title: '整数与浮点 Depth 生成相同 OneHot 形状' }] },
  'dataset-license-scope': { eyebrow: 'MODEL DOCUMENTATION · LICENSE PROVENANCE', title: '数据条款和模型权重许可，必须分层说明', lead: '用户真正需要的是一条可追溯的判断链：训练数据从哪里来、第三方条款约束什么、项目方如何解释模型权重，以及哪里可以核对原始条款。', story: [{ label: '信息断层', title: '模型推荐旁缺少数据许可上下文' }, { label: '边界拆分', title: '源图像、标注与模型权重分层呈现' }, { label: '双页对齐', title: '任务页和数据集页共享同一说明' }, { label: '决策结果', title: '项目解释与原始条款同时可追溯' }] },
  'tensor-t-import': { eyebrow: 'MODEL COMPILER · PYTORCH FX IMPORT', title: '一个简写方法，也必须完整保留 Rank 语义', lead: '`Tensor.t()` 不是普通的任意维转置；FX importer 需要按 rank 分流，并只在二维路径生成 Relax 的轴交换 IR。', story: [{ label: '导入断点', title: 'FX 识别出 t()，Convert Map 却没有入口' }, { label: '语义契约', title: '低维原样、二维转置、高维拒绝' }, { label: 'IR 映射', title: '二维统一生成 Permute Dims [1, 0]' }, { label: '形状验证', title: '2×3 输入稳定导入为 3×2 输出' }] },
  'vector-query-containers': { eyebrow: 'VECTOR DATABASE · QUERY NORMALIZATION', title: '容器可以不同，向量查询语义必须一致', lead: 'tuple、NumPy 和 Arrow 只是同一向量的不同载体；同步查询入口必须先识别语义，再统一表示与维度，否则合法输入会被错送到文本路径，目标向量列也可能随之选错。', story: [{ label: '契约断层', title: '声明支持的容器被同步入口拒绝' }, { label: '语义统一', title: '五类容器共享 Vector Query 判定' }, { label: '边界规范化', title: '统一转换为 Float32 NumPy 表示' }, { label: '列选择恢复', title: '查询维度准确匹配多向量列' }] },
  'make-clean-dispatch': { eyebrow: 'BUILD SYSTEM · CLEAN DEPENDENCY GRAPH', title: '构建走过的目录，清理也必须完整走过', lead: 'clean 不是一组孤立的删除命令，而是与 build 对称的依赖图遍历；漏掉一条父级边，就会让旧编译器和旧构建模式的二进制悄悄进入下一轮测试。', story: [{ label: '遗留产物', title: 'Build 进入子目录，Clean 却提前停止' }, { label: '依赖判断', title: '子项目已有 Clean，父级只缺分发边' }, { label: '图的修复', title: '把 Clean 接入与构建相同的 Prerequisites' }, { label: '执行结果', title: '递归清理覆盖控制器、库与平台依赖' }] },
  'tensor-rank-downcast': { eyebrow: 'RUST TENSOR CORE · TYPE DIAGNOSTICS', title: '类型契约失败，也应该告诉你错在什么地方', lead: '动态容器把不同 rank 的 Tensor 藏在 `Any` 后面；panic 可以保留严格契约，但错误信息必须把容器 ID、请求类型和 rank 线索重新带回调用现场。', story: [{ label: '诊断盲区', title: '错误 Rank 最终只剩一次 Unwrap Panic' }, { label: '契约选择', title: '类型错配要失败，ID 缺失才返回 None' }, { label: '统一出口', title: '三条 Downcast 路径共享请求类型诊断' }, { label: '开发结果', title: '梯度工具可直接定位 ID 与 Tensor Rank' }] },
  'empty-axis-variance': { eyebrow: 'RUST TENSOR CORE · EMPTY REDUCTION SEMANTICS', title: '没有样本的方差，应该是 NaN，不该随构建模式改变', lead: '空轴把样本数降为零；真正的问题不在浮点除零，而在进入浮点域之前执行了无符号整数 `0 - 1`，让 Debug 与 Release 走向不同结果。', story: [{ label: '构建分叉', title: 'Debug 下溢 Panic，Release 回绕为有限零' }, { label: '统计语义', title: '空样本的 Biased 与 Unbiased 方差都未定义' }, { label: '边界修复', title: '饱和减法把空轴分母稳定为零' }, { label: '后端结果', title: '输出形状保持，所有元素一致返回 NaN' }] },
  'classifier-eval-labels': { eyebrow: 'GRADIENT BOOSTING · LABEL SPACE CONSISTENCY', title: '训练和验证，必须使用同一套类别坐标', lead: '模型在连续整数标签上学习，验证指标也必须在同一个内部空间计算；否则字符串会显式失败，非标准整数则会更危险地静默改变 early stopping。', story: [{ label: '双重故障', title: '字符串报错，整数标签悄悄算错指标' }, { label: '一致性边界', title: '训练与验证共享已拟合的 LabelEncoder' }, { label: '接口修复', title: '单输入与 Tuple 逐组进入相同转换路径' }, { label: '行为结果', title: '指标、Early Stopping 与最佳迭代重新可信' }] },
  'float8e8m0-rounding': { eyebrow: 'NUMERICAL CONVERSION · FLOAT8 ROUNDING', title: '量化之前，不能先替输入损失一次精度', lead: 'E8M0 只保存指数，但舍入判断仍依赖源值的完整有效数。一次提前的 float32 转换，足以把有限 float64 变成 Infinity，也足以让最终编码跨过相邻指数边界。', story: [{ label: '双重误差', title: '次正规位错位，float64 又被提前舍入' }, { label: '统一表示', title: '指数格式不同，有效数阈值可以相同' }, { label: '数值改写', title: '在源精度上 frexp，再执行唯一一次舍入' }, { label: '边界结果', title: '最小 code 与最大有限 code 都回到正确语义' }] },
  'check-range-depths': { eyebrow: 'COMPUTER VISION · MATRIX DEPTH DISPATCH', title: '范围检查之前，先用正确宽度读取矩阵', lead: 'OpenCV 5.x 扩展了矩阵深度，旧兜底路径却仍在猜测元素布局；一旦 depth 与 C++ 类型不一致，范围结果、像素坐标乃至内存访问都会同时失真。', story: [{ label: '错误读取', title: '16 位浮点落入 64 位扫描并可能越界' }, { label: '契约拆分', title: '读取类型随 Depth，范围语义保持共享' }, { label: '显式分发', title: '六种扩展深度各自绑定真实元素类型' }, { label: '回归结果', title: '有限、越界与非有限值都准确定位' }] },
  'armv7-fp64-gemm': { eyebrow: 'COMPUTER VISION · SIMD TYPE DISPATCH', title: '支持 SIMD，不代表支持双精度 SIMD', lead: 'ARMv7 NEON 的能力组合暴露了一条危险捷径：预处理器移除了 FP64 分支，却留下 float fallback，让双精度矩阵在没有报错的情况下被按 32 位缓冲区解释。', story: [{ label: '静默破坏', title: 'CV_64F 被 Float 内核读写成 NaN 与巨值' }, { label: '能力边界', title: 'CV_SIMD 与 CV_SIMD_64F 是两个不同契约' }, { label: '分发修复', title: '三条双精度入口统一受 FP64 守卫' }, { label: '平台结果', title: '有 FP64 继续向量化，无 FP64 正确回退标量' }] },
  'missing-terminal-frame': { eyebrow: 'REINFORCEMENT LEARNING · EPISODE RECORDING', title: '终止帧可以缺失，环境步骤不能跟着丢失', lead: '录制器面对的是两条不同的数据流：图像可以在终止边界为空，动作与奖励仍然必须完成记账并让异步 Worker 正常结束这一步。', story: [{ label: '录制崩溃', title: '空 Observation 进入 OpenCV 并中断 STEP' }, { label: '边界判断', title: '有没有帧要看编码输入，而不是终止标记' }, { label: '最小跳过', title: '只跳过空图像，不改 Observation 与帧序列' }, { label: '回合完整性', title: '两次动作、完整奖励与下一张帧同时保留' }] },
  'gp-zero-sum-roulette': { eyebrow: 'BAYESIAN OPTIMIZATION · NUMERICAL CONVERGENCE', title: '没有剩余概率时，就停止追加搜索起点', lead: 'LogEI 的数学权重仍为正，浮点表示却可能把极小值压成精确零；数值退化应转化为收敛信号，而不是继续执行一次无意义的归一化。', story: [{ label: '下溢故障', title: '非最佳指数权重全部变成零' }, { label: '概率语义', title: '零和表示没有可抽取的改进候选' }, { label: '条件归一化', title: '只在总权重大于零时生成分布' }, { label: '默认路径回归', title: '真实 LogEI 的 91 个试验完整结束' }] },
  'cmake-build-type-scope': { eyebrow: 'CMAKE PACKAGING · CONFIGURATION OWNERSHIP', title: '构建与安装必须谈论同一个配置', lead: '默认 Release 不是某个子目录的私有选择；完整发行包需要在创建目标前统一配置，而嵌入式子项目必须把决定权留给宿主。', story: [{ label: '导出断层', title: '构建生成 Release，安装却按空配置查找' }, { label: '作用域判断', title: '顶层、独立与嵌入式项目拥有不同配置权' }, { label: '默认值前移', title: '完整发行包在进入子目录前确定 Release' }, { label: '消费验证', title: '四种模式均能找到、链接并运行目标' }] },
  'registry-backend-selection': { eyebrow: 'FEATURE STORE · REGISTRY BACKEND DISPATCH', title: '配置选择了什么 Registry，CLI 就应该读取什么 Registry', lead: '`registry-dump` 是读取元数据的观察工具，不能绕过统一后端分派，再把 SQL 连接串误解成文件 URI。', story: [{ label: '错误分派', title: 'SQL URL 被文件型 Registry 当成对象存储路径' }, { label: '职责归位', title: 'FeatureStore 统一解释 Registry 配置' }, { label: '读取修复', title: 'CLI 直接使用已经选择好的 Backend' }, { label: '真实回归', title: 'SQLite 写入实体后可完整导出 JSON' }] },
  'tictactoe-state-copy': { eyebrow: 'MULTI-AGENT ENVIRONMENTS · STATE SERIALIZATION', title: '复制对局，必须能从同一个回合继续', lead: '构造参数只能重建空环境；完整的复制需要带走 AEC 棋局状态，同时把 pygame 渲染资源留在进程本地。', story: [{ label: '状态丢失', title: '复制后棋盘和当前回合回到起点' }, { label: '边界划分', title: '棋局字段可保存，屏幕与时钟需重建' }, { label: '序列化修复', title: '保留运行字典，渲染资源按需初始化' }, { label: '行为验证', title: '中局、终局与复制后独立落子均保持正确' }] },
  'multi-hop-storage-options': { eyebrow: 'DATA ACCESS · CHAINED FSSPEC URLS', title: '路径经过几跳，配置就必须保留几跳', lead: '`zip::https` 不只是一个字符串：每一段协议都有自己的读取参数。返回完整路径时，也必须返回与它一一对应的累计配置。', story: [{ label: '配置丢失', title: '双跳路径最终只剩最后一跳参数' }, { label: '返回契约', title: '每个 Hop 都需要自己的协议配置' }, { label: '出口修复', title: '返回循环中已经累计的映射' }, { label: '链路验证', title: 'Zip 与 HTTPS 参数同时保留下来' }] },
  'cli-path-lookup': { eyebrow: 'CLI DIAGNOSTICS · PATH DISCOVERY', title: '找不到可执行文件，也应该把诊断报告完', lead: '`accelerate env` 的职责是描述当前环境；PATH 缺失属于报告内容，不能让用于诊断问题的命令先于报告本身崩溃。', story: [{ label: '诊断中断', title: '外部查询返回非零并抛出异常' }, { label: '状态语义', title: 'PATH Miss 是可呈现结果，不是流程失败' }, { label: '跨平台收敛', title: 'Shutil.which 统一替代 Which 与 Where' }, { label: '回退验证', title: 'Not found 输出后其余环境信息继续返回' }] },
  'porter-duff-alpha': { eyebrow: 'IMAGE COMPOSITING · PREMULTIPLIED ALPHA', title: '透明不等于不存在，非重叠区域也必须进入合成', lead: 'Porter–Duff source-over 由仅前景、重叠混合和仅背景三部分组成；Blend mode 只改变中间项，不能把其余像素贡献一起丢掉。', story: [{ label: '透明失真', title: '不透明前景会在透明背景上消失' }, { label: '合成骨架', title: 'Source-over 必须保留三个像素区域' }, { label: '公式修复', title: '四种 Blend 回到预乘 Alpha 表示域' }, { label: '组合验证', title: '16 组 Alpha 场景同时锁定 RGB 与 Mask' }] },
  'wrapper-entry-metadata': { eyebrow: 'RL ENVIRONMENT REGISTRY · PYTHON DESCRIPTORS', title: '类上看见 metadata，不代表现在就拿到了字典', lead: 'Wrapper 通过实例 property 委托底层环境元数据；注册器必须区分描述符与具体值，同时继续拒绝真正非法的类级 metadata。', story: [{ label: '构造前失败', title: '合法 Wrapper 被当成非法环境拒绝' }, { label: '描述符语义', title: 'Property 只有绑定实例后才返回元数据' }, { label: '校验分流', title: '只跳过 Property，具体值继续验证' }, { label: '契约保持', title: '向量化可创建，非法列表仍准确报错' }] },
  'compile-config-immutability': { eyebrow: 'MODEL SERIALIZATION · STATE OWNERSHIP', title: '保存模型，不应该改变正在保存的模型', lead: 'Legacy HDF5 可以拥有自己的元数据投影，但活跃模型的 compile config 必须在保存前后保持完全一致。', story: [{ label: '隐式消耗', title: '一次 HDF5 保存移除了 Optimizer' }, { label: '所有权边界', title: '格式投影只能修改序列化副本' }, { label: '最小隔离', title: '浅拷贝后再移除 Legacy 重复字段' }, { label: '持久化语义', title: '后续 Keras 恢复仍使用原优化器' }] },
  'trimmed-mean-boundary': { eyebrow: 'FEDERATED AGGREGATION · PARAMETER DOMAIN', title: '两端都要裁剪，也必须留下中间样本', lead: 'FedTrimmedAvg 的 beta 同时作用于上下尾部；边界达到 0.5 时，偶数客户端集合会被完整裁空，并让聚合结果变成 NaN。', story: [{ label: '空切片', title: 'beta=0.5 让两个切分边界重合' }, { label: '参数契约', title: '双尾裁剪要求 0 ≤ beta < 0.5' }, { label: '多入口一致', title: '策略与底层 Helper 同步前置校验' }, { label: '失败语义', title: '非法配置在分区和均值之前结束' }] },
  'sparse-svd-backend': { eyebrow: 'SPARSE LINEAR ALGEBRA · BACKEND CONTRACT', title: '让稀疏 Robust PCA 真正走通 SVD', lead: '接口兼容只是入口；reduced 分解还必须守住稀疏边界，并在秩亏矩阵上得到有限、可重构且正交的奇异向量。', story: [{ label: '接口断层', title: 'full_matrices 暴露稀疏后端缺失 SVD' }, { label: '稀疏边界', title: 'Reduced 走 Gram，Full 才显式稠密化' }, { label: '数值稳定', title: '零奇异值不再参与倒数' }, { label: '正交完成', title: 'QR 补齐退化方向并保持可重构' }] },
  'memory-config-immutability': { eyebrow: 'AGENT MEMORY · VALIDATION OWNERSHIP', title: '配置可以重复使用，校验不该消耗它', lead: 'Memory scope 的构造过程可以抽取依赖并规范化路径，但每次校验都必须从同一份完整、未被修改的调用者配置出发。', story: [{ label: '隐蔽失联', title: '第一次 Pop 掉 Memory，第二次 Scope 不再绑定' }, { label: '所有权契约', title: '模型规范化不应写回调用者配置' }, { label: '隔离修复', title: '三条突变路径都先创建浅拷贝' }, { label: '复用结果', title: '外部配置稳定，内部模型保持规范化' }] },
  'encoded-drive-uri': { eyebrow: 'FILE URI · WINDOWS PATH NORMALIZATION', title: '先解码盘符，再决定它是不是绝对路径', lead: '百分号编码改变了盘符被看见的时机；路径转换必须在解码之后识别 Windows drive，并在绝对化之前移除多余的前导分隔符。', story: [{ label: '重复盘符', title: '编码冒号绕过早期 DOS Drive 检查' }, { label: '修复边界', title: '只匹配 Windows 的 /C:/ 路径形态' }, { label: '转换顺序', title: 'Decode、Normalize、Abspath 各司其职' }, { label: '路径兼容', title: '编码 URI 恢复，POSIX 与 UNC 保持不变' }] },
  'lrn-channel-axis': { eyebrow: 'ONNX REFERENCE EVALUATOR · TENSOR AXES', title: 'Batch 负责分组，Channel 才负责归一化', lead: 'LRN 的邻域窗口只能沿通道轴移动；batch 数与空间维数量都不应该改变要归一化哪些通道。', story: [{ label: '维度错位', title: '用 N 遍历 C，产生漏算或越界' }, { label: '算子语义', title: '每个 Batch 与空间位置独立归一化' }, { label: '实现修复', title: '通道计数与省略号统一维度处理' }, { label: '规范覆盖', title: '任意空间秩与四种 Dtype 均通过回归' }] },
  'binary-rescoring': { eyebrow: 'VECTOR SEARCH · BINARY QUANTIZATION', title: '候选越多，排序不该越差', lead: '量化重排只有在字节域和向量维度都被准确还原时才有意义；一个最高位翻转或几位 padding，就足以让更多候选带来更差的召回。', story: [{ label: '排序反转', title: 'Signed Byte 被当成原始位串解包' }, { label: '表示边界', title: '存储偏移与填充位必须分别还原' }, { label: '重排修复', title: '恢复字节域，再裁回查询维度' }, { label: '检索结果', title: '高倍重排 Recall@5 恢复到 1.00' }] },
  'nullish-zero': { eyebrow: 'JAVASCRIPT SETTINGS · VALUE SEMANTICS', title: '零是参数值，不是配置缺失', lead: '加载生成参数时，默认值只应该填补不存在的字段；合法的数值零必须穿过预设与持久化设置两条路径而不被改写。', story: [{ label: '隐式覆盖', title: '逻辑或把合法零温度替换成 1' }, { label: '语义边界', title: 'Falsy 不等于 Missing' }, { label: '运算修复', title: '用空值合并只处理 Nullish 输入' }, { label: '双路回归', title: '预设与保存设置都精确保留零值' }] },
  'local-aba-gravity': {
    eyebrow: 'ARTICULATED BODY ALGORITHM · LOCAL FRAMES',
    title: '在当前关节坐标系中补回重力',
    lead: '机器人换了姿态，同一方向的重力在各关节上的投影也随之改变。沿关节链传递这个方向，便可直接得到这次运动所需的局部加速度。',
    story: [
      { label: '故障表现', title: 'ddq 正确，关节线加速度仍会出错' },
      { label: '坐标来源', title: 'LOCAL 更新了相对位姿，却读回旧世界位姿' },
      { label: '重力递推', title: '从根节点开始，逐级转入子关节坐标系' },
      { label: '回归验证', title: '对新建和复用的 Data 逐关节校验' },
    ],
  },
  'aligned-map-base': { eyebrow: 'C++ TEMPLATE DEDUCTION · EIGEN EXPRESSIONS', title: '比较矩阵，不必绑定 Map 的继承细节', lead: '对齐方式属于存储映射实现；相等比较真正需要的契约只有矩阵尺寸与元素访问，应在无歧义的表达式基类上完成推导。', story: [{ label: '编译失败', title: 'Aligned Map 存在歧义的 MapBase 路径' }, { label: '接口审计', title: '函数体从未使用 Map 专属能力' }, { label: '契约收敛', title: '改由 MatrixBase 接收两侧表达式' }, { label: '兼容验证', title: 'GCC 10 与两代 Eigen 均通过测试' }] },
  'path-rpe-pairs': { eyebrow: 'ODOMETRY EVALUATION · RPE PAIRING', title: '轨迹第一段，也属于误差统计', lead: '距离型连续 RPE 应从 pose 0 开始覆盖整条轨迹；阈值命中的 pose 是区间终点，不能同时取代最初的起点。', story: [{ label: '起点缺失', title: '首个阈值命中之前没有区间起点' }, { label: '统计后果', title: '少一个 Pair，也漏掉开头累计误差' }, { label: '边界修复', title: '固定 Pose 0，再从第二帧累计距离' }, { label: '回归验证', title: '0–4 m 路径恢复两个连续区间' }] },
  'token-axis-sampling': { eyebrow: 'VISION TRANSFORMER · TENSOR AXIS SEMANTICS', title: '采样 Token，不能改写 Batch', lead: '`sample_frac` 应缩短每个样本的序列维；层和批次只负责定位独立样本，必须在采样前后保持原位。', story: [{ label: '轴向错位', title: '序列没有缩短，Batch 却被重排' }, { label: '张量契约', title: '前导维保持，只有 Token 轴收缩' }, { label: '索引修复', title: '逐组生成索引并沿 −2 维 Gather' }, { label: '行为验证', title: '随机采样与显式 Token 子集一致' }] },
  'content-immutability': { eyebrow: 'MESSAGE TRANSLATION · OBSERVATIONAL PURITY', title: '读取派生属性，不应该改写原始消息', lead: '`content_blocks` 可以规范化 provider 内容，但每次读取都必须从同一个未被污染的源消息出发。', story: [{ label: '隐式写入', title: '字符串与 index 在读取中被改写' }, { label: '接口契约', title: '派生视图必须保持源消息只读' }, { label: '局部隔离', title: '本地列表与 copy-before-pop 切断写回' }, { label: '行为结果', title: '重复读取一致，原始内容保持完整' }] },
  'caller-immutability': { eyebrow: 'GEMINI REQUEST PIPELINE · INPUT OWNERSHIP', title: '补全请求参数，不代表可以改写调用者的配置', lead: '外层字典被复制后，嵌套映射仍可能指向同一个对象；真正的输入隔离必须切断这条别名关系。', story: [{ label: '隐蔽副作用', title: '默认阈值写回了调用方字典' }, { label: '对象边界', title: '浅拷贝没有隔离嵌套映射' }, { label: '安全合并', title: '先复制 safety settings，再应用默认值' }, { label: '请求隔离', title: '多次调用不再共享可变状态' }] },
  reflection: { eyebrow: 'INTEGER SAFETY · CORE ALGORITHM', title: '把十亿次折返压成一次映射', lead: '极端坐标不是普通边界值，而是同时触发整数安全和算法复杂度的压力测试。', story: [{ label: '极端输入', title: '坐标越远，旧算法越慢' }, { label: '关键判断', title: '反射本质上是周期函数' }, { label: '算法改写', title: '在 int64 域内直接求模' }, { label: '复杂度', title: '从 O(N) 收敛到 O(1)' }] },
  routing: { eyebrow: 'SPEAKER DIARIZATION · SCALING', title: '让已知 K 真正成为有用的信息', lead: '样本规模决定能不能算，K 是否已知决定应该怎么算；两个维度共同决定聚类路径。', story: [{ label: '内存瓶颈', title: '大样本不该生成稠密矩阵' }, { label: '可用先验', title: '已知 K 已经改变了问题' }, { label: '三路分流', title: '按规模与先验选择算法' }, { label: '运行结果', title: '长音频走上线性内存路径' }] },
  identity: { eyebrow: 'AGENT GRAPH · IDENTITY MODEL', title: '同名，不应该意味着同一个实体', lead: '显示名称用于阅读，稳定身份用于建图。把两者拆开，图才能忠实表达真实工作流。', story: [{ label: '错误现象', title: '节点被合并，边变成自环' }, { label: '建模判断', title: 'Label 只能负责可读性' }, { label: '身份重构', title: '实体 ID 贯穿遍历与建边' }, { label: '图的语义', title: '可视化重新对应真实工作流' }] },
  adapter: { eyebrow: 'MODEL STATE · ATOMICITY', title: '在修改权重之前拒绝非法状态', lead: '重复名称不是一个普通输入错误，它可能静默覆盖已经训练的 Adapter。', story: [{ label: '危险边界', title: '重复名称会触碰已有权重' }, { label: '原子性', title: '失败必须发生在修改之前' }, { label: '前置闸门', title: '先校验唯一性，再注入层' }, { label: '模型状态', title: '错误请求不再留下半成品' }] },
  axis: { eyebrow: 'VISION PIPELINE · COORDINATE SYSTEM', title: '两个轴，必须分别回到原图', lead: '非等比例预处理打破了单一缩放系数假设，逆变换必须沿完整数据链逐轴还原。', story: [{ label: '漂移来源', title: '一个 gain 无法描述两个轴' }, { label: '数据链', title: '缩放与留白必须一起追踪' }, { label: '逆变换', title: 'x / y 分别恢复比例与偏移' }, { label: '几何一致性', title: '预测框重新贴合原始图像' }] },
  boundary: { eyebrow: 'DATA AUGMENTATION · DISTRIBUTION', title: '补回训练中永远缺席的边界位置', lead: '两行 off-by-one 不会让程序崩溃，却会长期改变 CutMix 的空间采样分布。', story: [{ label: '隐形偏差', title: '右边和下边从未被采到' }, { label: '区间语义', title: '离散坐标上界需要包含端点' }, { label: '边界修正', title: '让全部合法起点进入采样' }, { label: '训练分布', title: '空间覆盖重新保持完整' }] },
  coordinate: { eyebrow: 'NUMERICAL GEOMETRY · STABILITY', title: '先回到局部坐标，再计算几何量', lead: '平移不改变多边形质心，却能同时避开整数溢出和大数相减造成的精度损失。', story: [{ label: '大数问题', title: '坐标乘积放大溢出与消减' }, { label: '不变量', title: '质心对平移保持等价' }, { label: '局部计算', title: 'float64 坐标先减去原点' }, { label: '适用范围', title: '万亿级偏移仍保持稳定' }] },
  config: { eyebrow: 'EVALUATION INFRA · CONFIGURATION', title: '让两种配置入口走同一条路', lead: 'CLI 和 YAML 表达方式不同，但进入评测系统前应该被规范化成完全相同的数据结构。', story: [{ label: '入口分裂', title: '同一字段得到两种运行时类型' }, { label: '根因定位', title: '延迟注解破坏了身份判断' }, { label: '统一边界', title: 'DICT_KEYS 成为单一事实来源' }, { label: '配置语义', title: 'CLI 与 YAML 得到同样结果' }] },
  jaxpr: { eyebrow: 'PROBABILISTIC PROGRAMMING · JAXPR', title: '从私有追踪假设回到公共接口', lead: '闭包常量参与计算，却不应占据显式参数的 provenance 位置。', story: [{ label: '版本变化', title: '闭包常量进入了输入序列' }, { label: '错位本质', title: '私有 API 隐藏了布局假设' }, { label: '公共接口', title: 'ClosedJaxpr 显式拆分常量' }, { label: '长期兼容', title: 'Provenance 再次准确对齐' }] },
  numeric: { eyebrow: 'RUST TENSOR KERNEL · IEEE 754', title: '保住快速路径，也保住浮点语义', lead: '常见有限权重继续走向量化热路径，只有非有限值和 padding 同时出现时才精确修正。', story: [{ label: '路径差异', title: '快速卷积改变了 Inf / NaN 行为' }, { label: '性能边界', title: '异常值不能拖慢普通输入' }, { label: '条件分发', title: '只让罕见组合走修正路径' }, { label: '语义一致', title: '速度与 IEEE 754 同时保留' }] },
  'shared-state': { eyebrow: 'PYTHON OBJECT MODEL · STATE ISOLATION', title: '看似独立的对象，不该共享同一份状态', lead: '可变默认参数只创建一次。两个 Concept 实例如果拿到同一个容器，一次局部修改就会变成跨对象污染。', story: [{ label: '状态泄漏', title: '三个默认容器跨实例复用' }, { label: '语言语义', title: '默认参数在定义时创建一次' }, { label: '初始化边界', title: 'None 哨兵按实例分配容器' }, { label: '兼容结果', title: '隔离默认状态，保留显式输入' }] },
  'reshape-semantics': { eyebrow: 'ML COMPILER · ONNX SEMANTICS', title: '同一个 0，在不同模式下代表不同形状', lead: '编译器不能只看到一个整数零；它还必须知道 ONNX 的 allowzero 规则，并且不能破坏 `-1` 原有的维度推断。', story: [{ label: '语义冲突', title: 'ONNX 与 Relax 对 0 的解释不同' }, { label: '边界识别', title: 'allowzero 只改变字面零语义' }, { label: '三路分发', title: '复制、保留与推断各走其路' }, { label: '回归结果', title: '零维输出与 −1 推断同时成立' }] },
  quaternion: { eyebrow: 'ROBOTICS SIMULATION · ROTATION MATH', title: '让两种恒等四元数落到同一个有限结果', lead: 'q 与 −q 表示同一个旋转；数值转换不能因为标量符号不同，就把合法恒等姿态变成 NaN。', story: [{ label: '崩溃入口', title: '零向量归一化产生 NaN 旋转轴' }, { label: '旋转语义', title: 'q 与 −q 在 SO(3) 中完全等价' }, { label: '退化分支', title: '近零向量直接返回规范恒等旋转' }, { label: '数值结果', title: '恒等姿态保持有限，普通旋转保持原义' }] },
  'tensor-layout': { eyebrow: 'PYTORCH VISION · TENSOR LAYOUT', title: '让 JPEG 变换理解非连续批次', lead: '转置改变的是 Tensor 的 stride，不是它作为图像批次的合法性；变换内核应该处理这种布局差异，而不是把约束转嫁给调用方。', story: [{ label: '合法输入', title: '任意前导维不等于连续内存' }, { label: '算子语义', title: 'view 要求连续，reshape 保持逻辑顺序' }, { label: '内核修复', title: '仅在必要时物化连续布局' }, { label: '接口结果', title: 'JPEG 直接接受转置后的批次' }] },
  'parallel-inputs': { eyebrow: 'ROBOT DATA · AGGREGATION INTEGRITY', title: '聚合不能以静默丢失数据为代价', lead: '机器人数据集的来源与本地根目录必须逐项对应；如果输入结构已经不完整，系统应该在读取第一份数据之前明确拒绝。', story: [{ label: '静默缺失', title: '普通 zip 截掉最后的数据集' }, { label: '数据契约', title: '两组并行参数必须等长' }, { label: '入口闸门', title: '加载元信息前先验证完整性' }, { label: '聚合结果', title: '每个来源都有唯一对应根目录' }] },
  zenflow: { eyebrow: 'DISTRIBUTED TRAINING · ZENFLOW', title: '把除零、空选择和错配挡在训练之前', lead: '两个除数、两条更新路径和一组分区缓冲区必须共享同一套配置与尺寸边界。', story: [{ label: '迟发故障', title: '非法值在训练启动后才爆炸' }, { label: '路径审计', title: '自动与显式更新各有一个除数' }, { label: '分区不变量', title: '选择数与缓冲区必须同源' }, { label: '训练边界', title: '错误配置早失败，小比例仍可运行' }] },
  'operational-acceleration': { eyebrow: 'ROBOT DYNAMICS · OPERATIONAL SPACE', title: '让关节动力学正确落到末端六维加速度', lead: '这里不是把一个 NameError 换成能运行的表达式，而是重新接通从操作空间速度、解析雅可比到末端加速度的完整动力学关系。', story: [{ label: '运行故障', title: '公开方法引用了从未定义的矩阵' }, { label: '动力学关系', title: '加速度需要雅可比及其时间导数' }, { label: '维度修复', title: '末端输出始终属于六维操作空间' }, { label: '机器人覆盖', title: '6 轴与冗余 7 轴模型都能正确执行' }] },
  'obj-whitespace': { eyebrow: 'C++ STREAM PARSING · OBJ FORMAT', title: '让每个面片顶点都停在正确的 token 边界', lead: '格式化提取已经理解全部空白符；再去寻找一个字面空格，只会把合法输入继续向后吞。', story: [{ label: '解析故障', title: '非空格分隔符后仍继续扫描' }, { label: '根因判断', title: '两套分隔逻辑争夺同一输入流' }, { label: '最小修复', title: '让 operator>> 成为唯一提取路径' }, { label: '格式覆盖', title: '面片、续行与 v/vt/vn 全部保留' }] },
  'empty-index': { eyebrow: 'VECTOR SEARCH · RESULT CONTRACT', title: '零个数据库向量，也必须返回完整结果', lead: '空索引不是“什么都不用做”；对每个查询来说，它仍然必须写出距离哨兵值和明确的无结果标签。', story: [{ label: '规模分叉', title: '大批次进入 BLAS 后输出反而失效' }, { label: '根因定位', title: '提前返回绕过了结果处理器生命周期' }, { label: '路径修复', title: '空索引统一进入可完成初始化的路径' }, { label: '契约覆盖', title: '两种度量与三类处理器全部锁定' }] },
  'fixed-lag-pending': { eyebrow: 'FACTOR GRAPH · FIXED-LAG LIFECYCLE', title: '值可以先到，因子可以晚到', lead: '等待连接的 value 既不能提前删除，也不能在过期后被送进一个要求 Bayes-tree clique 的边缘化路径。', story: [{ label: '异步输入', title: 'Value 已存在，Factor 仍在路上' }, { label: '状态区分', title: 'Pending 与 Connected 必须分流' }, { label: '时窗语义', title: '时窗内保留，过期后完整回收' }, { label: '图结构安全', title: '无 Clique 的变量不再进入边缘化' }] },
  'gjk-simplex': { eyebrow: 'COLLISION DETECTION · GJK SIMPLEX', title: '被拒绝的支撑点，不能参与接触重建', lead: '一次没有带来更近解的试探点，如果继续留在单纯形里，就会把微小接触放大成数米级穿透。', story: [{ label: '异常结果', title: '不到一厘米的投射得到 7.25 米穿透' }, { label: '几何根因', title: '无效点构成近退化三角形' }, { label: '状态回退', title: '失败返回前恢复上一个有效单纯形' }, { label: '跨平台验证', title: '接触深度与确定性同时锁定' }] },
  'frustum-culling': { eyebrow: 'DIFFERENTIABLE RENDERING · FRUSTUM CULLING', title: '判断面片出界，要看三个顶点的同一坐标', lead: '一次维度索引错位同时混淆了 vertex 与 xyz；真正启用剔除后，还必须守住透视相机平面的几何边界。', story: [{ label: '张量语义', title: '[F, vertex, xyz] 的两个轴不能互换' }, { label: '剔除条件', title: '三个顶点必须越过同一个平面' }, { label: '透视边界', title: '跨越相机平面的面片交给 Z clipping' }, { label: '验证规模', title: '六平面、三顺序与 4,096 个随机三角形' }] },
  'ui-lifecycle': { eyebrow: 'DESKTOP SLAM · GUI RESOURCE LIFECYCLE', title: '没有任务，就不应该留下进度窗口', lead: '一个对话框何时创建，决定错误返回之后是否还会残留孤立的 UI 资源。', story: [{ label: '无效请求', title: '三个检测入口同时不可用' }, { label: '顺序错误', title: '先显示窗口，再发现任务不能开始' }, { label: '前置闸门', title: '校验支配资源创建与生命周期' }, { label: '行为边界', title: '错误路径归零，正常路径完全不变' }] },
  'kalman-state-indexing': { eyebrow: 'VISUAL ODOMETRY · KALMAN STATE LAYOUT', title: '状态维度改变了，速度索引也必须跟着改变', lead: '3DoF 与 6DoF Kalman 共用预测和校正接口，却使用不同状态布局；一次索引复用会把速度读成另一维速度与加速度，再把错误 guess 带进下一帧 ICP。', story: [{ label: '布局错配', title: '3DoF 速度被按 6DoF 索引读取' }, { label: '故障传播', title: '错误 Guess 放大 ICP 修正并触发拒绝' }, { label: '双路修复', title: '预测与校正按模式选择同一映射' }, { label: '公开回归', title: '三帧覆盖初始化、预测、校正与下一 Guess' }] },
  'matrix-codegen': { eyebrow: 'SYMBOLIC CODEGEN · RUST TYPE SYSTEM', title: '六个元素，不代表它就是六维向量', lead: '生成代码不仅要保留数值，还必须把符号矩阵的行列结构带进目标语言的静态类型。', story: [{ label: '形状丢失', title: '2×3 被压平成 SVector<6>' }, { label: '类型语义', title: '元素数量不能替代行列维度' }, { label: '路径统一', title: '签名与构造器共享 shape-aware formatter' }, { label: '回归边界', title: '矩阵恢复形状，向量保持原行为' }] },
};

type ContributionContent = {
  id: string;
  title: string;
  prHref: string;
  integratedVia?: string;
  mergedAt?: string;
  problem: string;
  reasoning: string;
  solution: string;
  impact: string;
  visualization: OpenSourceVisualization;
  release?: OpenSourceRelease;
  priorRelease?: OpenSourceRelease;
};

export function contributionTitle(kind: OpenSourceVisualization) {
  return presentation[kind].title;
}

export function contributionLinkLabel(href: string) {
  const match = href.match(/\/(pull|issues)\/(\d+)/);
  if (!match) return '查看贡献原文';
  return `${match[1] === 'pull' ? 'PR' : 'Issue'} #${match[2]}`;
}

function ContributionCase({ contribution, index, showSource }: { contribution: ContributionContent; index: number; showSource: boolean }) {
  const copy = presentation[contribution.visualization];
  const paragraphs = [contribution.problem, contribution.reasoning, contribution.solution, contribution.impact];
  return <section className={`contribution-case case-${contribution.visualization}`} id={index === 0 ? 'contribution' : `contribution-${contribution.id}`}>
    <header className="case-header"><span>{copy.eyebrow}</span><h2>{copy.title}</h2><p>{copy.lead}</p>{showSource && <a className="case-source-link" href={contribution.prHref} target="_blank" rel="noopener noreferrer">{contributionLinkLabel(contribution.prHref)}<span>↗</span></a>}</header>
    <div className="case-visual" data-motion data-glow><OpenSourceVisual kind={contribution.visualization} /></div>
    <div className="case-story" data-motion>
      {copy.story.map((item, storyIndex) => <article key={item.title} data-glow><small>{item.label}</small><h3>{item.title}</h3><p>{paragraphs[storyIndex]}</p></article>)}
    </div>
    {contribution.release && <a className="contribution-release" href={contribution.release.href} target="_blank" rel="noopener noreferrer" data-motion data-glow>
      <span className="release-celebration"><PiConfettiBold aria-hidden="true" /></span>
      <div className="release-copy"><strong>{contribution.release.title}</strong><ul>{contribution.release.steps.map((step) => <li key={step}>{step}</li>)}</ul></div>
      <span className="release-link">{contribution.release.linkLabel ?? '查看正式版本'} <PiArrowUpRightBold aria-hidden="true" /></span>
    </a>}
    {contribution.priorRelease && <a className="case-earlier-release" href={contribution.priorRelease.href} target="_blank" rel="noopener noreferrer">
      较早预发布版 {contribution.priorRelease.label}<PiArrowUpRightBold aria-hidden="true" />
    </a>}
    {contribution.integratedVia && <a className="case-earlier-release" href={contribution.integratedVia} target="_blank" rel="noopener noreferrer">
      查看上游实现 · {contributionLinkLabel(contribution.integratedVia)}<PiArrowUpRightBold aria-hidden="true" />
    </a>}
  </section>;
}

export default function OpenSourceContribution({ project }: { project: OpenSourceProject }) {
  const primary: ContributionContent = {
    id: 'latest',
    title: contributionTitle(project.visualization),
    mergedAt: project.mergedAt,
    prHref: project.prHref,
    integratedVia: project.integratedVia,
    problem: project.problem,
    reasoning: project.reasoning,
    solution: project.solution,
    impact: project.impact,
    visualization: project.visualization,
    release: project.release,
    priorRelease: project.priorRelease,
  };
  const contributions: ContributionContent[] = [primary, ...(project.contributions ?? [])];
  const hasArchive = contributions.length > 1;

  return <>
    {hasArchive && <nav className="contribution-ledger" aria-label={`${project.name} 贡献档案`}>
      <header><small>CONTRIBUTION ARCHIVE</small><strong>{contributions.length} 项技术贡献</strong><p>选择标题，直接查看问题、修复过程和验证结果。</p></header>
      <div>{contributions.map((contribution, index) => <a href={index === 0 ? '#contribution' : `#contribution-${contribution.id}`} key={contribution.id}><span>{String(index + 1).padStart(2, '0')}</span><div><small>{[contributionLinkLabel(contribution.prHref), contribution.mergedAt, index === 0 && '最新'].filter(Boolean).join(' · ')}</small><strong>{contribution.title}</strong></div></a>)}</div>
    </nav>}
    {contributions.map((contribution, index) => <ContributionCase contribution={contribution} index={index} showSource={hasArchive} key={contribution.id} />)}
  </>;
}
