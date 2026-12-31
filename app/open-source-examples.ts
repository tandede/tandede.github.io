type ExampleRow = [string, string, string];
type ContributionExample = { caption: string; headers: ExampleRow; rows: ExampleRow[] };

export const contributionExamples = {
  'terminal-board-masks': {
    caption: '从开局到退出，什么时候可以提交整数动作？',
    headers: ['玩家状态', '动作掩码', '下一步'],
    rows: [
      ['轮到己方', '标记空位', '选择合法动作'],
      ['轮到对方', '全部为 0', '等待轮次'],
      ['终局轮到己方', '全部为 0', 'step(None)'],
    ],
  },
  'grayscale-clip-after-weighting': {
    caption: '灰度转换如何处理负数、过亮像素和单个越界通道？',
    headers: ['RGB', '加权灰度', '输出灰度'],
    rows: [
      ['(−1, −1, −1)', '−1', '0'],
      ['(256, 256, 256)', '256', '255'],
      ['(300, 0, 0)', '89.7', '89'],
    ],
  },
  'rps-reset-seed': {
    caption: '连续重置如何影响已经缓存的动作空间？',
    headers: ['调用', '对象', '采样结果'],
    rows: [
      ['首次无种子', '按需创建', '可直接采样'],
      ['重复传入 42', '继续复用', '重放原序列'],
      ['改为 0', '继续复用', '匹配种子 0'],
    ],
  },
  'aec-last-fields': {
    caption: '两种结束方式在当前玩家的观测中如何区分？',
    headers: ['场景', '终止', '截断'],
    rows: [
      ['正常行动', 'False', 'False'],
      ['达到时间上限', 'False', 'True'],
      ['四子棋获胜', 'True', 'False'],
    ],
  },
  'wrapper-exception-list': {
    caption: '如何确认这次调整修复了文档结构？',
    headers: ['检查项', '调整前', '调整后'],
    rows: [
      ['引导句之后', '紧接首项', '空一行'],
      ['列表项数', '2', '3'],
      ['缩进检查', '出现警告', '通过'],
    ],
  },
  'gnc-optimizer-guard': {
    caption: '传入不同类型的优化器时，日志入口如何处理参数？',
    headers: ['优化器', '传入参数', '日志入口'],
    rows: [
      ['两种 GNC', '省略参数', '提前报错'],
      ['两种 GNC', '显式 GNC 参数', '同样提前报错'],
      ['普通 GN、LM、Dogleg', '常规参数', '保留日志回调'],
    ],
  },
  'bert-clipping-config': {
    caption: '同一阈值放在不同位置，对初始化和更新有什么影响？',
    headers: ['阈值位置', '初始化', '更新前范数'],
    rows: [
      ['Adam 参数', '失败', '未运行'],
      ['配置顶层', '通过', '约 1'],
      ['不设上限', '通过', '5'],
    ],
  },
  'time-limit-bootstrap': {
    caption: '假设回合已结束，即时奖励为 1，下一状态的折扣价值为 9。',
    headers: ['截断标志', '原目标值', '修正后'],
    rows: [
      ['缺失', '1', '1'],
      ['False', '10', '1'],
      ['True', '10', '10'],
    ],
  },
  'vector-buffer-neighbors': {
    caption: '两个槽位的 done 都为假，为什么导航仍停在原处？',
    headers: ['槽位', '环境内位置', '导航结果'],
    rows: [
      ['3 · 环境 1', '最新一条', 'next(3) = 3'],
      ['4 · 环境 2', '唯一一条', 'prev(4) = 4'],
    ],
  },
  'rl-unplugged-shard-publish': {
    caption: '两个转换任务使用同一份分片时，各阶段允许看到什么？',
    headers: ['阶段', '原流程风险', '修正后'],
    rows: [
      ['下载中', '读到半份', '临时隔离'],
      ['下载中断', '残留半份', '可重新下载'],
      ['写入结果', '覆盖已有文件', '独占创建'],
    ],
  },
  'sphinx-api-source': {
    caption: '一条 API 说明怎样变成可浏览的参考页？',
    headers: ['阶段', '内容', '维护方式'],
    rows: [
      ['源码', '文档字符串', '手动编辑'],
      ['中间文件', 'RST 页面', '脚本生成'],
      ['参考站点', 'HTML 页面', 'Sphinx 渲染'],
    ],
  },
  'atari-command-defaults': {
    caption: '检查全部 56 条命令，按解析结果分类',
    headers: ['结果', '修正前', '修正后'],
    rows: [
      ['无法解析', '19 条', '0 条'],
      ['任务名不符', '2 条', '0 条'],
      ['符合预期', '35 条', '56 条'],
    ],
  },
  'napi-rs-guide-redirect': {
    caption: '访问指南中的 napi-rs 链接，第一次请求会得到什么？',
    headers: ['目标', '首次响应', '后续行为'],
    rows: [
      ['旧主页', '301', '回到原址'],
      ['官方仓库', '200', '显示内容'],
    ],
  },
  'scalar-index-prefilter-chain': {
    caption: '示例在将结果转成表格前，向查询对象传入了哪些参数？',
    headers: ['步骤', '调用', '参数或结果'],
    rows: [
      ['向量搜索', 'search', '[1, 2, 3, 4]'],
      ['预过滤', 'where', 'my_col != 7'],
      ['结果转换', 'to_pandas', '数据表'],
    ],
  },
  'embedding-registry-snippets': {
    caption: '三段参考页代码与一段类文档示例的离线编译结果',
    headers: ['示例来源', '原先通过', '修正后通过'],
    rows: [
      ['OCI 页面', '0 / 2', '2 / 2'],
      ['VoyageAI 页面', '0 / 1', '1 / 1'],
      ['类文档', '0 / 1', '1 / 1'],
    ],
  },
  'envpool-sweep-matrix': {
    caption: '启动器在创建进程前能构造哪些任务？',
    headers: ['示例', '模块加载', '实验清单'],
    rows: [
      ['旧并行命令', '找不到模块', '未生成'],
      ['MuJoCo', '成功', '9×3 = 27'],
    ],
  },
  'actor-critic-constructor': {
    caption: '工厂交给自定义模型的三个输入',
    headers: ['位置', '参数', '用途'],
    rows: [
      ['1', 'cfg', '模型配置'],
      ['2', 'obs_space', '观测空间'],
      ['3', 'action_space', '动作空间'],
    ],
  },
  'per-policy-worker-count': {
    caption: '每个策略分配一个推理进程，采样进程数固定为一',
    headers: ['策略数', '采样进程', '推理进程'],
    rows: [
      ['1', '1', '1'],
      ['2', '1', '2'],
    ],
  },
  'pointcloud-output-status': {
    caption: '输入相同的八叉树，只改变点云文件的写入条件',
    headers: ['输出条件', '原退出码', '现退出码'],
    rows: [
      ['正常导出', '0', '0'],
      ['缺少父目录', '0', '1'],
      ['限写 4096 B', '0', '1'],
    ],
  },
  'color-octree-copy': {
    caption: '复制相同的彩色八叉树，按层次检查副本',
    headers: ['检查位置', '原复制逻辑', '递归复制'],
    rows: [
      ['根节点颜色', '保留', '保留'],
      ['后代颜色', '丢失', '保留'],
      ['整树比较', '不相等', '相等'],
    ],
  },
  'octovis-qt-dependencies': {
    caption: '构建可选的 Octovis 查看器，图形依赖有哪些选择？',
    headers: ['构建环节', '所需工具', '可用版本'],
    rows: [
      ['图形界面', 'Qt', '5 或 6'],
      ['三维交互', 'QGLViewer', '系统或内置'],
    ],
  },
  'octovis-license-paths': {
    caption: '从 octovis/README.md 出发，检查两个入口',
    headers: ['入口', '原问题', '修正后'],
    rows: [
      ['许可文件', '文件名拼错', '可打开'],
      ['例外文件', '路径重复', '可打开'],
    ],
  },
  'octomap-clean-build': {
    caption: '两个构建入口分别从哪里开始？',
    headers: ['构建范围', '起点', '构建目录'],
    rows: [
      ['核心库', 'octomap/', 'octomap/build/'],
      ['完整工程', '仓库根目录', 'build/'],
    ],
  },
  'octomap-example-source': {
    caption: '以库目录为起点，两个入口都指向 simple_example.cpp',
    headers: ['入口', '旧目录', '实际目录'],
    rows: [
      ['README', 'src/octomap/', 'src/'],
      ['Doxygen', 'src/octomap/', 'src/'],
    ],
  },
  'batch-view-online-default': {
    caption: '对照创建方式和保存后的在线检索开关',
    headers: ['创建视图时', '视图对象', '序列化结果'],
    rows: [
      ['省略参数', 'False', 'False'],
      ['显式开启', 'True', 'True'],
    ],
  },
  'label-view-dual-store': {
    caption: '从一条历史标签开始，推送两条新反馈后对照两种模式',
    headers: ['推送方式', '在线新标签', '离线总行数'],
    rows: [
      ['默认模式', '2 条', '1 行'],
      ['双写模式', '2 条', '3 行'],
    ],
  },
  'on-demand-request-fields': {
    caption: '将基础转化率记为 r，请求值分别为 a 和 b',
    headers: ['输入列名形式', '第一列输出', '第二列输出'],
    rows: [
      ['直接使用列名', 'r + a', 'r + b'],
      ['带视图前缀', 'r + a', 'r + b'],
    ],
  },
  'custom-file-source-roundtrip': {
    caption: '重新读取注册表时，各项信息分别用来恢复什么？',
    headers: ['写入内容', '保存形式', '读取用途'],
    rows: [
      ['源类型', '自定义标记', '选择恢复方式'],
      ['完整类名', '导入路径', '加载实现类'],
      ['文件路径', 'JSON 字节', '定位数据'],
    ],
  },
  'stream-feature-view-team-tag': {
    caption: '建立带有团队标签的流式视图前，需要准备哪些输入？',
    headers: ['输入', '定义方式', '用途'],
    rows: [
      ['司机实体', '沿用 driver', '关联司机'],
      ['转化率', 'Float32', '声明特征'],
      ['数据流', 'Kafka 源', '接收记录'],
    ],
  },
  'kinesis-source-view-contract': {
    caption: '按数据流向划分摄取任务与特征视图的职责',
    headers: ['环节', '输入', '输出或用途'],
    rows: [
      ['接入数据流', '区域与流名', '定位流'],
      ['摄取任务', '两项原始比率', '批量文件'],
      ['特征视图', '司机键', '查询两项比率'],
    ],
  },
  'dbt-cli-manifest-filter': {
    caption: '清单路径、筛选标签和时间戳列各自使用哪个选项？',
    headers: ['用途', '选项', '示例取值'],
    rows: [
      ['读取清单', '-m', 'manifest.json'],
      ['筛选标签', '--tag', 'feast'],
      ['时间戳列', '-t', 'event_time'],
    ],
  },
  'gitbook-monitoring-targets': {
    caption: '文档站的不同入口分别按什么规则检查？',
    headers: ['入口类型', '核对范围', '验证目标'],
    rows: [
      ['相对链接', '236 条', '文件存在'],
      ['重定向', '4 条', '目标可达'],
      ['监控菜单', '1 个入口', '没有重复'],
    ],
  },
  'rps-action-sprites': {
    caption: '双方可以独立选择手势，每组出招组合分别检查三种画面高度。',
    headers: ['模式', '出招组合', '检查帧数'],
    rows: [
      ['三动作', '3×3 = 9', '27 帧'],
      ['五动作', '5×5 = 25', '75 帧'],
      ['合计', '34 组', '102 帧'],
    ],
  },
  'go-board-intersections': {
    caption: '原始画布边长为 8N + 5。沿横轴从最左侧交叉点走到最右侧。',
    headers: ['棋盘路数', '画布边长', '首末横坐标'],
    rows: [
      ['9 路', '77 像素', '6 → 70'],
      ['19 路', '157 像素', '6 → 150'],
    ],
  },
  'connect-four-canvas': {
    caption: '在原始画布中，以零为起点计算落点。第一步选第 6 列，第二步选第 0 列。',
    headers: ['行列位置', '孔心坐标', '落子后'],
    rows: [
      ['第 5 行第 6 列', '(116, 100)', '红子'],
      ['第 5 行第 0 列', '(20, 100)', '黄子'],
      ['第 0 行第 0 列', '(20, 20)', '空位'],
    ],
  },
  'chess-sprite-grid': {
    caption: '在不同输出尺寸下对照同一组棋局',
    headers: ['画面边长', '每格边长', '核对局面'],
    rows: [
      ['128 像素', '16 像素', '5 个'],
      ['256 像素', '32 像素', '5 个'],
      ['800 像素', '100 像素', '5 个'],
    ],
  },
  'seed-test-instances': {
    caption: '两种测试入口如何初始化环境？',
    headers: ['环境类型', '独立实例', '重置种子'],
    rows: [
      ['轮流行动', '2 个', '42 和 42'],
      ['并行行动', '2 个', '42 和 42'],
    ],
  },
  'transformed-observation-space': {
    caption: '设某一维原取值范围为 L 到 H，变换后如何声明边界？',
    headers: ['变换', '下界', '上界'],
    rows: [
      ['加入非负噪声', 'L', 'H + 0.1'],
      ['先减一再乘二', '2(L − 1)', '2(H − 1)'],
    ],
  },
  'vector-autoreset-skip': {
    caption: '四个环境同时采样，只有第四个环境在第 17 步结束。',
    headers: ['调用序号', '前三个环境', '第四个环境'],
    rows: [
      ['第 17 步', '写入动作结果', '保留终止步'],
      ['第 18 步', '继续写入', '跳过重置步'],
    ],
  },
  'frozen-lake-hole-state': {
    caption: '从左上角向右移动一格后，两处冰洞分别显示什么？',
    headers: ['所在格', '移动前', '落水后'],
    rows: [
      ['右上', '普通冰洞', '碎冰'],
      ['左下', '普通冰洞', '普通冰洞'],
    ],
  },
  'fedavg-example-weights': {
    caption: '每批最多 32 条，各客户端处理了多少样本？',
    headers: ['客户端', '每批样本量', '聚合权重'],
    rows: [
      ['A', '32 + 1', '33 / 96'],
      ['B', '32 + 31', '63 / 96'],
    ],
  },
  'tensor-loss-axes': {
    caption: '三处图注各自表示的观测量',
    headers: ['图中位置', '对应量', '单位或定义'],
    rows: [
      ['CP 横轴', '运行时间', '秒'],
      ['CP 纵轴', '超额误差', '当前值减参考值'],
      ['PARAFAC2', '相对误差', '残差范数÷输入范数'],
    ],
  },
  'sentence-column-concat': {
    caption: '第一列为 a、b，第二列为 c、d，最终顺序如何确定？',
    headers: ['步骤', '取出的值', '累计顺序'],
    rows: [
      ['第一列', 'a、b', 'a、b'],
      ['追加第二列', 'c、d', 'a、b、c、d'],
    ],
  },
  'bert-device-property': {
    caption: '模型属性和首个参数的位置一致时，断言应如何判断？',
    headers: ['实际设备', '旧白名单', '参数对照'],
    rows: [
      ['cpu', '通过', '通过'],
      ['mps:0', '拒绝', '通过'],
    ],
  },
  'splade-quora-weights': {
    caption: 'Quora 脚本中两项正则权重的对应关系',
    headers: ['编码端', '原示例', '修正后'],
    rows: [
      ['查询', '变量未定义', '5 × 10⁻⁵'],
      ['文档', '变量未定义', '3 × 10⁻⁵'],
    ],
  },
  'tts-provider-ready': {
    caption: '同样遇到服务不可用，三种结束方式会发生什么？',
    headers: ['检查结果', '获取语音', '界面状态'],
    rows: [
      ['返回 Error', '继续', '已加载'],
      ['抛出异常', '停止', '显示错误'],
      ['异步拒绝', '停止', '显示错误'],
    ],
  },
  'continue-edit-race': {
    caption: '以最后一条回复为续写目标，比较三种操作次序',
    headers: ['当前状态', '下一步', '结果'],
    rows: [
      ['正在续写', '编辑末条', '暂缓编辑'],
      ['末条编辑中', '请求续写', '提示确认'],
      ['编辑已保存', '重新续写', '追加新文本'],
    ],
  },
  'device-sampling-keywords': {
    caption: '向同一台相机请求 32 毫秒的识别周期，三种写法的结果有何不同？',
    headers: ['写法', '修正前', '修正后'],
    rows: [
      ['位置传参', '可用', '可用'],
      ['驼峰命名', '报错', '可用'],
      ['下划线命名', '可用', '需改名'],
    ],
  },
  'sensor-enable-period': {
    caption: '四个 enable 实现覆盖了哪些 Python 设备？',
    headers: ['实现位置', '设备数', '关键字调用'],
    rows: [
      ['Sensor', '15', '全部通过'],
      ['Keyboard', '1', '通过'],
      ['Joystick', '1', '通过'],
      ['Mouse', '1', '通过'],
    ],
  },
  'gps-fractional-degrees': {
    caption: '三个输入如何拆成整度、整分与剩余秒数？',
    headers: ['十进制度', '度与分', '秒'],
    rows: [
      ['12.5', '12° 30′', '0″'],
      ['12.125', '12° 7′', '30″'],
      ['−0.125', '0° −7′', '−30″'],
    ],
  },
  'supervisor-proto-signatures': {
    caption: '查询派生关系或父原型时，各语言的实际接口',
    headers: ['接口', '原说明', '实际声明'],
    rows: [
      ['C 派生判断', '两个参数', '一个参数'],
      ['C++ 父原型', 'Node', 'Proto *'],
      ['Java 父原型', 'Node', 'Proto'],
    ],
  },
  'joystick-button-iteration': {
    caption: '假设 A、B 两键同时按下，按实际返回顺序依次读取',
    headers: ['调用次序', '返回值', '控制流'],
    rows: [
      ['第一次', '一个键号', '处理并继续'],
      ['第二次', '另一键号', '处理并继续'],
      ['第三次', '−1', '结束读取'],
    ],
  },
  'associated-device-getters': {
    caption: '同一关节的三个设备，每个标签都能查询另外两个设备',
    headers: ['已知标签', '可查对象一', '可查对象二'],
    rows: [
      ['位置传感器', '制动器', '电机'],
      ['电机', '制动器', '位置传感器'],
      ['制动器', '电机', '位置传感器'],
    ],
  },
  'camera-segmentation-bool': {
    caption: '同一状态查询的声明与编译检查',
    headers: ['检查项', '修正前', '修正后'],
    rows: [
      ['设备参数', 'WbDeviceTag', 'WbDeviceTag'],
      ['返回类型', 'void', 'bool'],
      ['引入头文件', '声明冲突', '类型一致'],
    ],
  },
  'receiver-queue-capacity': {
    caption: '四字节缓冲区依次收到三个包，最后移除当前包',
    headers: ['操作', '队内载荷', '剩余空间'],
    rows: [
      ['收到 3 B', '3 B', '1 B'],
      ['尝试收 2 B', '3 B', '1 B'],
      ['再收 1 B', '3 B + 1 B', '0 B'],
      ['移除首包', '1 B', '3 B'],
    ],
  },
  'rtb-example-directories': {
    caption: 'README 中的两类示例分别放在哪里？',
    headers: ['示例形式', '所在目录', '目录内容'],
    rows: [
      ['交互教程', 'docs/notebooks', '18 份笔记本'],
      ['独立脚本', 'examples', '33 个脚本'],
    ],
  },
  'ets-fallback-test-patches': {
    caption: '三份测试在加载扩展时全部通过，屏蔽扩展后单独运行回退测试',
    headers: ['扩展状态', '通过', '跳过'],
    rows: [
      ['加载 · 三个文件', '117 项', '0 项'],
      ['屏蔽 · 回退测试', '38 项', '42 项'],
    ],
  },
  'kinematics-options-isolation': {
    caption: '为两个运动学模块创建选项，不同传参方式下字典归谁所有？',
    headers: ['构造参数', '保存的字典', '后续修改'],
    rows: [
      ['省略', '实例新建', '仅该实例'],
      ['None', '实例新建', '仅该实例'],
      ['传入空字典', '原对象', '调用方可见'],
      ['传入已有配置', '原对象', '调用方可见'],
    ],
  },
  'simbody-package-discovery': {
    caption: '从安装前缀开始，配置文件通常放在哪里？',
    headers: ['布局', '相对目录', '传入值'],
    rows: [
      ['Windows', 'cmake', '配置目录'],
      ['Unix', 'lib/cmake/simbody', '配置目录'],
      ['只知前缀', '安装根目录', '搜索前缀'],
    ],
  },
  'fixed-lag-example-index': {
    caption: '源码移动后，两份示例索引分别该做什么？',
    headers: ['索引位置', '原状态', '当前状态'],
    rows: [
      ['实验版', '仍有说明', '移除旧项'],
      ['稳定版', '缺少入口', '链接源码'],
    ],
  },
  'sincos-angle-reduction': {
    caption: '同一朝向可以用多个弧度值表示，如何让累加器保持在一圈内？',
    headers: ['累计角度', '减去整圈', '折回后'],
    rows: [
      ['5π/2', '2π', 'π/2'],
      ['9π/2', '4π', 'π/2'],
      ['−3π/2', '−2π', 'π/2'],
    ],
  },
  'soft-body-query-scope': {
    caption: '按要解决的问题选择软体接口',
    headers: ['操作', '对象', '支持情况'],
    rows: [
      ['仿真碰撞', '软体与刚体', '支持'],
      ['软体互撞', '两个软体', '不支持'],
      ['射线投射', '软体表面', '支持'],
      ['形状投射', '软体表面', '支持'],
    ],
  },
  'performance-scene-switches': {
    caption: '切换 JPH_OBJECT_STREAM 后，场景选择如何变化？',
    headers: ['检查项', '启用', '关闭'],
    rows: [
      ['可选场景', '9 个', '7 个'],
      ['布娃娃场景', '2 个', '0 个'],
      ['省略场景', 'Ragdoll', 'ConvexVsMesh'],
    ],
  },
  'debug-library-postfix': {
    caption: '在 macOS 上检查生成的静态库名',
    headers: ['配置', '安装开关', '文件名'],
    rows: [
      ['Debug 默认', '开', 'libJoltd.a'],
      ['Release 默认', '开', 'libJolt.a'],
      ['Debug 自定义', '关', 'libJolt.a'],
    ],
  },
  'release-note-build-links': {
    caption: '以 Docs 中的版本说明为起点，跟踪三种阅读方式',
    headers: ['检查位置', '解析目标', '结果'],
    rows: [
      ['原仓库链接', 'Docs/Build', '目录不存在'],
      ['修正后链接', '../Build', '找到指南'],
      ['生成页面', '指南页面', '跳转正常'],
    ],
  },
  'ninja-debug-executable': {
    caption: '按指南操作时，需要依次通过哪两个检查？',
    headers: ['步骤', '原设置', '修正后'],
    rows: [
      ['执行脚本', '100644', '100755'],
      ['测试程序', './UnitTests', './Debug/UnitTests'],
    ],
  },
  'sa-vectorized-rerun': {
    caption: '两条链各采样十次，按链分组后的形状',
    headers: ['隐变量', '原表现', '修正后'],
    rows: [
      ['标量', '映射报错', '2×10'],
      ['二维向量', '2×10', '2×10×2'],
    ],
  },
  'deepnvme-block-alignment': {
    caption: '显式块长除以 4096 后是否还剩半个块？',
    headers: ['块长（字节）', '余数', '配置结果'],
    rows: [
      ['4096', '0', '对齐'],
      ['6144', '2048', '拒绝'],
      ['12288', '0', '对齐'],
    ],
  },
  'pose-empty-keypoints': {
    caption: '每个关节保存三个分量，保留下来的检测数只改变第一维',
    headers: ['输入场景', '检测数', '关键点形状'],
    rows: [
      ['空白图', '0', '0×17×3'],
      ['公交图 · 0.99', '0', '0×17×3'],
      ['公交图 · 0.25', '4', '4×17×3'],
    ],
  },
  'cli-path-preflight': {
    caption: '第一个文件存在时，第二个路径怎样影响整批任务？',
    headers: ['第二项', '退出码', '路径检查后'],
    rows: [
      ['缺失', '1', '整批停止'],
      ['目录', '1', '整批停止'],
      ['普通文件', '待执行', '继续加载'],
    ],
  },
  'http-client-audio-args': {
    caption: '同一音频参数交给两个入口时的差别',
    headers: ['脚本', '音频路径', '执行结果'],
    rows: [
      ['server.py', '无法识别', '退出码 2'],
      ['client.py', '保留空格', '构造上传请求'],
    ],
  },
  'lancedb-jest-upsert-filter': {
    caption: '在同一组九个用例名中，命令选择了哪些测试？',
    headers: ['写法', 'Jest 解析为', '选中范围'],
    rows: [
      ['多余的 --', '文件匹配', '全部 9 项'],
      ['仅写组名', '部分匹配', '同组多项'],
      ['锚定全名', '精确匹配', '仅 upsert'],
    ],
  },
  'lancedb-quickstart-dependencies': {
    caption: '快速入门的两条路径分别依赖哪个包？',
    headers: ['步骤', '所需依赖', '验证结果'],
    rows: [
      ['检索转表', 'pandas', '2 张猫图'],
      ['训练取数', 'PyTorch', '首批 4 条'],
    ],
  },
  'sample-factory-upstream-ref': {
    caption: '对照两份指南中的变基目标和远程引用',
    headers: ['检查位置', '引用', '结果'],
    rows: [
      ['旧命令', 'upstream/main', '不存在'],
      ['远程 HEAD', 'master', '默认分支'],
      ['新命令', 'upstream/master', '提交一致'],
    ],
  },
  'sample-factory-doc-links': {
    caption: '按 README 入口对照实际打开的内容',
    headers: ['入口', '原目标', '修正后'],
    rows: [
      ['PBT', '多策略训练', '群体训练'],
      ['多策略训练', '多策略训练', '保持原页'],
      ['贡献指南', '404', '社区指南'],
    ],
  },
  'cmake-devel-badge': {
    caption: '从项目首页追踪一次 devel 构建',
    headers: ['入口', '来源', '检查结果'],
    rows: [
      ['旧徽章', 'Travis', 'HTTP 404'],
      ['新徽章', 'Actions · devel', 'HTTP 200'],
      ['点击徽章', '工作流历史', 'HTTP 200'],
    ],
  },
  'feast-log-service-scope': {
    caption: '同样查询日志，哪一个参数能缩小服务范围？',
    headers: ['查询方式', '筛选选项', '查询范围'],
    rows: [
      ['日志 · 无条件', '省略', '全部服务'],
      ['日志 · 按视图', '-v 视图', '全部服务'],
      ['日志 · 按服务', '-s 服务', '指定服务'],
      ['批量 · 按视图', '-v 视图', '指定视图'],
    ],
  },
  'feast-rbac-guide-targets': {
    caption: '四个失效入口分布在三个位置',
    headers: ['入口', '失效原因', '修正方式'],
    rows: [
      ['页内目录', '两节缺失', '按七节重排'],
      ['用户组', '旧页缺失', '定位新章节'],
      ['本地演示', '缺连字符', '核对文件名'],
    ],
  },
  'feast-component-index': {
    caption: '从首页进入组件目录后，应当打开哪份文件？',
    headers: ['组件', '目标文件名', '说明内容'],
    rows: [
      ['计算引擎', 'compute-engine.md', '物化与检索'],
      ['授权管理', 'authz_manager.md', '资源访问'],
      ['可观测性', 'open-telemetry.md', '链路追踪'],
    ],
  },
  'rps-history-columns': {
    caption: '历史区第一行，玩家一先出 Spock 或蜥蜴，玩家二出石头。',
    headers: ['对局与阶段', '玩家一列', '玩家二列'],
    rows: [
      ['Spock · 原来', '空白', 'Spock 与石头重叠'],
      ['Spock · 修正', 'Spock', '石头'],
      ['蜥蜴 · 原来', '空白', '蜥蜴与石头重叠'],
      ['蜥蜴 · 修正', '蜥蜴', '石头'],
    ],
  },
  'adam-multiple-outputs': {
    caption: '一次双参数 Adam 更新应返回六个张量，按输出类型对照两组参数。',
    headers: ['输出类型', '参数组 1', '参数组 2'],
    rows: [
      ['更新后参数', 'X₁', 'X₂'],
      ['一阶矩', 'V₁', 'V₂'],
      ['二阶矩', 'H₁', 'H₂'],
    ],
  },
  'crossencoder-metric-key': {
    caption: '评估器命名为 my-rerank 时，NDCG 指标如何形成？',
    headers: ['阶段', '指标名', '来源'],
    rows: [
      ['运行前', 'ndcg@10', '指标本名'],
      ['运行后', 'my-rerank_ndcg@10', '评估器'],
      ['日志', 'eval_my-rerank_ndcg@10', '训练器'],
    ],
  },
  'zip-entry-segments': {
    caption: '同样以两个点开头，哪些 ZIP 条目可以读取？',
    headers: ['条目路径', '首段含义', '修复后'],
    rows: [
      ['..icon.png', '普通文件名', '保留图标'],
      ['..assets/icon.png', '普通目录名', '保留图标'],
      ['../icon.png', '上级目录', '拒绝读取'],
      ['..', '上级目录', '拒绝读取'],
    ],
  },
  'system-message-extra': {
    caption: '给第一条系统消息加备注后，分别读取三个对象',
    headers: ['读取对象', '修复前', '修复后'],
    rows: [
      ['第一条消息', '有备注', '有备注'],
      ['第二条消息', '有备注', '无备注'],
      ['消息模板', '有备注', '无备注'],
    ],
  },
  'lorebook-scan-order': {
    caption: '常规词条优先级更高，扩展激活了另一本世界书中的同编号词条',
    headers: ['可用预算', '先写入', '再写入'],
    rows: [
      ['仅够一条', '常规词条', '预算用尽'],
      ['可容纳两条', '常规词条', '扩展改写文本'],
    ],
  },
  'continue-hidden-reply': {
    caption: '对同一条回复先隐藏再恢复，分别点击续写',
    headers: ['末条回复', '生成请求', '原回复'],
    rows: [
      ['隐藏', '0 次', '原样保留'],
      ['恢复可见', '1 次', '末尾追加'],
    ],
  },
  'quick-reply-disposal': {
    caption: '连续打开并关闭编辑器三次，比较浏览器中的资源数量',
    headers: ['检查项', '修复前', '修复后'],
    rows: [
      ['窗口尺寸监听器', '6 → 9 个', '6 → 6 个'],
      ['残留测量节点', '3 个', '0 个'],
    ],
  },
  'provider-status-switch': {
    caption: '从 OpenAI 切换到 Google AI Studio 时，请求按什么顺序执行？',
    headers: ['事件', '修复前', '修复后'],
    rows: [
      ['切换服务', '取消旧请求', '取消旧请求'],
      ['检查新服务', '发起请求', '发起请求'],
      ['收到切换通知', '取消新请求', '仅刷新界面'],
      ['连接状态', '按钮禁用', '可用并显示模型'],
    ],
  },
  'comment-only-yaml': {
    caption: '每次仅在一个字段中写入注释，检查请求是否发往上游',
    headers: ['仅含注释的字段', '解析值', '上游收到'],
    rows: [
      ['额外请求头', 'null', '1 次'],
      ['额外请求体', 'null', '1 次'],
      ['请求体排除字段', 'null', '1 次'],
    ],
  },
  'fresh-profile-model': {
    caption: '同一客户端加载两种配置，模型名从哪里取得？',
    headers: ['配置来源', '修复前', '修复后'],
    rows: [
      ['新建配置', '旧模板指定', '客户端默认'],
      ['已选模型', '用户保存值', '用户保存值'],
    ],
  },
  'vivit-example-class': {
    caption: '对四段视频分别运行 factorized_encoder 与 factorized_self_attention',
    headers: ['分解方式', '分数形状', '有限值'],
    rows: [
      ['编码器', '4×1000', '4000 个'],
      ['自注意力', '4×1000', '4000 个'],
    ],
  },
  'webots-templated-links': {
    caption: '317 条模板链接分别要核对什么？',
    headers: ['链接类型', '文档中数量', '检查对象'],
    rows: [
      ['tree', '187', '目录或文件'],
      ['blob', '129', '文件路径'],
      ['raw', '1', '原始文件'],
    ],
  },
  'webots-vehicle-proto-paths': {
    caption: '核对汽车指南和更新日志中的 40 条车辆模型链接',
    headers: ['页面', '原缺失路径', '修正后'],
    rows: [
      ['汽车指南', '21 条', '0 条'],
      ['更新日志', '1 条', '0 条'],
      ['合计', '22 条', '0 条'],
    ],
  },
  'fkine-path-poses': {
    caption: '固定 Puma 560 的基座对象，计算六个连杆的位姿，比较基座与路径各自保存的帧数。',
    headers: ['计算阶段', '共用基座', '独立路径'],
    rows: [
      ['起始基座', '1 帧', '1 帧'],
      ['计算完的基座', '7 帧', '1 帧'],
      ['返回路径', '7 帧', '7 帧'],
    ],
  },
  'armplot-headless': {
    caption: '每一步输入关节向量 q，按绘图环境决定更新范围',
    headers: ['绘图环境', '机械臂状态', '图形更新'],
    rows: [
      ['已关闭', '写入 q', '跳过'],
      ['已创建', '写入 q', '同步到窗口'],
    ],
  },
  'state-geometry-fit': {
    caption: '三组回归在创建拓扑后修改几何参数，初始拟合应读取每组的当前值。',
    headers: ['几何量', '默认值', '当前值'],
    rows: [
      ['椭球半径', '1, 1, 0.5', '4, 4, 1.5'],
      ['悬臂梁长度', '3', '1'],
      ['两端 y 偏移', '0, 0', '−0.1, +0.1'],
    ],
  },
  'wrapper-python-constraints': {
    caption: '固定包装器开发依赖，切换目标解释器做安装预演',
    headers: ['Python', 'pytest 要求', '依赖解析'],
    rows: [
      ['3.8', '不满足', '失败'],
      ['3.9', '不满足', '失败'],
      ['3.10', '满足', '成功'],
      ['3.11', '满足', '成功'],
    ],
  },
  'lm-eval-dev-install-arguments': {
    caption: '两种安装方式都要把开发依赖组完整传给 pip',
    headers: ['安装方式', '依赖参数', '额外工具'],
    rows: [
      ['普通安装', '"lm_eval[dev]"', 'pre-commit'],
      ['可编辑安装', '-e ".[dev]"', 'pre-commit'],
    ],
  },
  'lm-eval-mixed-task-loading': {
    caption: '同一次调用如何找到三种评测任务？',
    headers: ['任务来源', '查找依据', '加载内容'],
    rows: [
      ['内置任务', '任务名称', 'HellaSwag'],
      ['外部任务', '配置目录', '自定义任务'],
      ['内联任务', 'qa.jsonl', '问答字段'],
    ],
  },
  'jax-mass-matrix-order': {
    caption: '先插入 b = 3，再插入 a = (1, 2)，普通字典的三个标量怎样排列？',
    headers: ['坐标', '参数路径', '标量值'],
    rows: [
      ['0', 'a[0]', '1'],
      ['1', 'a[1]', '2'],
      ['2', 'b', '3'],
    ],
  },
  'editable-install-groups': {
    caption: '同样使用可编辑安装，pip 如何解释项目路径？',
    headers: ['路径参数', '安装源码', '额外请求'],
    rows: [
      ['.[dev]', '是', '未定义的扩展'],
      ['.', '是', '无'],
    ],
  },
  'zero-inflated-poisson-example': {
    caption: '同一组计数数据上，三种推断分别输出什么？',
    headers: ['方法', '预测误差', '系数分布'],
    rows: [
      ['MAP', 'RMSE', '点估计'],
      ['VI', 'RMSE', '5 列样本'],
      ['MCMC', 'RMSE', '5 列样本'],
    ],
  },
  'keypoint-scalar-array': {
    caption: '两组姿态各含三个关节。先倒序取行，再用零维整数数组选择关节 1。',
    headers: ['输出顺序', '来源', '关节 1 坐标'],
    rows: [
      ['第一行', '姿态 1', '(8, 9)'],
      ['第二行', '姿态 0', '(2, 3)'],
    ],
  },
  'automodel-registration-syntax': {
    caption: '对照中英文 AutoModel 示例，检查三个参数的值和类型',
    headers: ['参数用途', '取值', '类型'],
    rows: [
      ['模型标识', 'iic/SenseVoiceSmall', '字符串'],
      ['允许加载', 'True', '布尔值'],
      ['代码路径', './model.py', '字符串'],
    ],
  },
} satisfies Record<string, ContributionExample>;
