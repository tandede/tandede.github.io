type ExampleRow = [string, string, string];
type ContributionExample = { caption: string; headers: ExampleRow; rows: ExampleRow[] };

export const contributionExamples = {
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
