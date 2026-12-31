import { PiArrowRightBold } from 'react-icons/pi';
import { contributionExamples } from './open-source-examples';
import type { OpenSourceProject } from './open-source-data';

function Arrow() {
  return <PiArrowRightBold className="visual-arrow" aria-hidden="true" />;
}

type ExampleKind = keyof typeof contributionExamples;

const exampleSteps: Partial<Record<ExampleKind, [string, string, string]>> = {
  'time-limit-bootstrap': ['done = True', '截断标志为 False', '目标值 = 即时奖励'],
  'grayscale-clip-after-weighting': ['RGB (300, 0, 0)', '0.299 × 300 = 89.7', '裁剪并转为整数 89'],
  'rps-reset-seed': ['缓存 Discrete(3)', 'reset(seed=0)', '原空间重置随机序列'],
  'pointcloud-output-status': ['打开文件', '逐点写入', '关闭并复查'],
  'rl-unplugged-shard-publish': ['临时文件', '检查状态和长度', '原子替换'],
  'gps-fractional-degrees': ['12.125°', '0.125 × 60 = 7.5′', '0.5 × 60 = 30″'],
  'device-sampling-keywords': ['samplingPeriod=32', '开启相机识别', '回读 32 ms'],
  'continue-edit-race': ['末条编辑中', '确认新文本', '续写追加到末尾'],
  'transformed-observation-space': ['原区间 [0, 3]', '先减 1，再乘 2', '新区间 [−2, 4]'],
  'sentence-column-concat': ['两列 Column', '两次完整切片', '[a, b, c, d]'],
  'kinematics-options-isolation': ['模块 A 设置选项', '独立的默认字典', '模块 B 保持默认'],
  'cli-path-preflight': ['逐个检查路径', '全部通过', '加载转写模型'],
};

function ExampleDiagram({ kind }: { kind: ExampleKind }) {
  const steps = exampleSteps[kind];
  if (steps) return (
    <div className="example-steps">
      <span>{steps[0]}</span><PiArrowRightBold aria-hidden="true" />
      <span>{steps[1]}</span><PiArrowRightBold aria-hidden="true" /><strong>{steps[2]}</strong>
    </div>
  );

  if (kind === 'terminal-board-masks') return (
    <figure className="example-terminal">
      <div>
        <strong>四子棋</strong>
        <svg viewBox="0 0 154 132" role="img" aria-label="首列从底部连成四子获胜，第二列有三子，七列均未满。">
          <rect width="154" height="132" rx="9" fill="#dbe7fa" />
          {Array.from({ length: 42 }, (_, i) => {
            const col = i % 7;
            const row = Math.floor(i / 7);
            const fill = col === 0 && row >= 2 ? '#c03938' : col === 1 && row >= 3 ? '#efab27' : 'white';
            return <circle key={i} cx={11 + col * 22} cy={11 + row * 22} r="8" fill={fill} />;
          })}
          <path d="M11 53V123" stroke="#782124" strokeWidth="3" strokeLinecap="round" />
        </svg>
        <span>可选列数 7 → 0</span>
      </div>
      <div>
        <strong>井字棋</strong>
        <svg viewBox="0 0 154 132" role="img" aria-label="先手在左列 0、1、2 连成三子获胜，后手落在中列 3、4，仍有四个空格。">
          <path d="M55 0V132M99 0V132M11 44H143M11 88H143" stroke="#a7b9d3" strokeWidth="2" />
          {[22, 66, 110].map(y => (
            <path key={y} transform={`translate(33 ${y})`} d="M-11 -11L11 11M-11 11L11 -11" stroke="#c03938" strokeWidth="5" strokeLinecap="round" />
          ))}
          {[22, 66].map(y => <circle key={y} cx="77" cy={y} r="12" fill="none" stroke="#3364a7" strokeWidth="5" />)}
          <path d="M33 4V128" stroke="#782124" strokeWidth="3" strokeLinecap="round" />
        </svg>
        <span>可选格数 4 → 0</span>
      </div>
      <figcaption>胜负已定，双方动作掩码全为 0，依次执行 <code>step(None)</code>。</figcaption>
    </figure>
  );

  if (kind === 'gnc-optimizer-guard') return (
    <figure className="example-gnc">
      <div className="example-steps">
        <span>Gauss-Newton、LM、Dogleg</span><PiArrowRightBold aria-hidden="true" />
        <span>optimize_using</span><PiArrowRightBold aria-hidden="true" />
        <strong>逐次记录误差</strong>
      </div>
      <div className="example-steps">
        <span>GNC 版 GN、LM</span><PiArrowRightBold aria-hidden="true" />
        <span>用 GNC 参数直接构造</span><PiArrowRightBold aria-hidden="true" />
        <strong>optimize()</strong>
      </div>
      <figcaption>GNC 缺少日志回调所需的 <code>error()</code>，传入 <code>optimize_using</code> 会立即抛出 <code>TypeError</code>。</figcaption>
    </figure>
  );

  if (kind === 'bert-clipping-config') return (
    <figure className="example-clipping">
      <figcaption>CPU 线性层实验 · 优化器更新前的梯度范数</figcaption>
      {[{ label: '未裁剪', norm: 5 }, { label: '裁剪上限 1.0', norm: 0.9999998 }].map(({ label, norm }) => (
        <div key={label}>
          <span>{label}</span><strong>{norm}</strong>
          <div aria-hidden="true"><i style={{ width: `${norm / 5 * 100}%` }} /></div>
        </div>
      ))}
    </figure>
  );

  if (kind === 'fedavg-example-weights') return (
    <div className="example-splits">
      <div><span>按批次</span><strong style={{ flex: 2 }}>A · 50%</strong><strong style={{ flex: 2 }}>B · 50%</strong></div>
      <div><span>按样本</span><strong style={{ flex: 33 }}>A · 34.4%</strong><strong style={{ flex: 63 }}>B · 65.6%</strong></div>
    </div>
  );

  if (kind === 'deepnvme-block-alignment') return (
    <div className="example-blocks" role="img" aria-label="每格 4096 字节，6144 只占一个半块，12288 刚好占三块">
      <span>6144 B</span><i /><i className="partial" /><i className="unused" />
      <span>12288 B</span><i /><i /><i />
    </div>
  );

  if (kind === 'sa-vectorized-rerun' || kind === 'pose-empty-keypoints') {
    const pose = kind === 'pose-empty-keypoints';
    const groups = pose ? 17 : 10;
    const components = pose ? 3 : 2;
    return (
      <figure className="example-dimensions">
        {(pose ? ['每人'] : ['链 1', '链 2']).map(label => (
          <div key={label} aria-hidden="true">
            <span>{label}</span>
            {Array.from({ length: groups }, (_, i) => (
              <b key={i}>{Array.from({ length: components }, (_, j) => <i key={j} />)}</b>
            ))}
          </div>
        ))}
        <figcaption>{pose ? '每人 17 个关节，每个关节 3 列。即使无人通过筛选，列宽仍为 51。' : '每行是一条链，每组是一次采样，组内两个分量组成一个向量。'}</figcaption>
      </figure>
    );
  }

  if (kind === 'vector-buffer-neighbors') return (
    <div className="example-buffer" role="img" aria-label="槽位 3 与 4 物理相邻，但来自不同环境。槽位 3 不能向后跨到槽位 4，槽位 4 也不能向前跨到槽位 3。">
      <span>环境 1</span><strong>3 ↺</strong><strong>↻ 4</strong><span>环境 2</span>
    </div>
  );

  if (kind === 'color-octree-copy') return (
    <figure className="example-radii">
      <svg viewBox="0 0 320 94" role="img" aria-label="示意抽取两个非空分支。旧副本保留根节点颜色但后代失去颜色，递归复制使每层节点都保留 RGB。">
        {[0, 1].map(side => (
          <g key={side} transform={`translate(${side * 160} 0)`} stroke="currentColor" strokeWidth="1.5">
            <path d="M80 15 45 46M80 15 115 46M45 46 23 78M45 46 67 78" fill="none" />
            <circle cx="80" cy="15" r="11" fill="#42a6b9" />
            <circle cx="45" cy="46" r="10" fill={side ? '#f6b846' : 'white'} />
            <circle cx="115" cy="46" r="10" fill={side ? '#9c8ee8' : 'white'} />
            <circle cx="23" cy="78" r="10" fill={side ? '#fb9677' : 'white'} />
            <circle cx="67" cy="78" r="10" fill={side ? '#8acb89' : 'white'} />
          </g>
        ))}
      </svg>
      <figcaption>左图只有根节点保留颜色，右图沿非空分支逐层复制 RGB。</figcaption>
    </figure>
  );

  if (kind === 'keypoint-scalar-array') return (
    <div className="example-points" role="img" aria-label="原始两行中，关节 1 分别位于 (2, 3) 和 (8, 9)。倒序后先取第二行。">
      <span>输入</span><span>关节 0</span><strong>关节 1</strong><span>关节 2</span>
      <span>姿态 0</span><span>(0, 1)</span><strong>(2, 3)</strong><span>(4, 5)</span>
      <span>姿态 1</span><span>(6, 7)</span><strong>(8, 9)</strong><span>(10, 11)</span>
    </div>
  );

  if (kind === 'fkine-path-poses') return (
    <div className="example-poses" role="img" aria-label="路径从基座开始，依次保存六个连杆的位姿。工具变换只作用于第六个连杆。">
      <strong>基座</strong>
      {[1, 2, 3, 4, 5].map(index => <span key={index}>T{index}</span>)}
      <strong>T6 × 工具</strong>
    </div>
  );

  if (kind === 'state-geometry-fit') return (
    <figure className="example-radii">
      <svg viewBox="0 0 300 108" role="img" aria-label="以相同比例画出的椭球中心截面，当前 x 半径为默认值的四倍，z 半径为三倍。">
        <path d="M5 54H295 M150 2V106" stroke="currentColor" opacity=".35" />
        <ellipse cx="150" cy="54" rx="128" ry="48" stroke="currentColor" strokeWidth="2" fill="currentColor" fillOpacity=".08" />
        <ellipse cx="150" cy="54" rx="32" ry="16" stroke="currentColor" strokeWidth="2" strokeDasharray="4 3" fill="none" />
      </svg>
      <figcaption>椭球中心的 XZ 截面，虚线为默认值，实线为当前值</figcaption>
    </figure>
  );

  return null;
}

function isExample(kind: string): kind is keyof typeof contributionExamples {
  return Object.hasOwn(contributionExamples, kind);
}

export default function OpenSourceVisual({ kind }: { kind: OpenSourceProject['visualization'] }) {
  if (isExample(kind)) {
    const example = contributionExamples[kind];
    return <div className="contribution-visual visual-contract-table" data-visual={kind}>
      <table>
        <caption>{example.caption}<ExampleDiagram kind={kind} /></caption>
        <thead><tr>{example.headers.map(heading => <th key={heading} scope="col">{heading}</th>)}</tr></thead>
        <tbody>
          {example.rows.map(([label, first, second]) => (
            <tr key={label}><th scope="row">{label}</th><td>{first}</td><td>{second}</td></tr>
          ))}
        </tbody>
      </table>
    </div>;
  }

  if (kind === 'tangent-ray-root') return <div className="contribution-visual visual-tangent-ray" data-visual={kind}>
    <div className="tangent-plane" role="img" aria-label="从负四到正四的水平射线在中点与半径为二的球相切">
      <div className="tangent-sphere"><span>半径 2</span></div>
      <div className="tangent-segment"><span>起点</span><strong>切点 · t = 0.5</strong><span>终点</span></div>
    </div>
    <div className="tangent-result">
      <strong>球面在路径中点与射线相切</strong>
      <p>从 (−4, 2, 0) 到 (4, 2, 0)，切点为 (0, 2, 0)。</p>
      <dl>
        <div><dt>修复前</dt><dd>2 次 · 0.5 和 0.5</dd></div>
        <div><dt>修复后</dt><dd>1 次 · 0.5</dd></div>
      </dl>
    </div>
  </div>;

  if (kind === 'compose-output-batch') return <div className="contribution-visual visual-contract-table" data-visual={kind}>
    <table>
      <caption>在第 0 轴加入批次维度，让下游接收 1 张图像</caption>
      <colgroup><col style={{ width: '30%' }} /><col style={{ width: '20%' }} /><col /></colgroup>
      <thead><tr><th scope="col">连接步骤</th><th scope="col">端口</th><th scope="col">张量形状</th></tr></thead>
      <tbody>
        <tr><th scope="row">上游输出</th><td>out0</td><td>200×200×3</td></tr>
        <tr><th scope="row">插入新轴</th><td>out0</td><td>1×200×200×3</td></tr>
        <tr><th scope="row">下游输入</th><td>in0</td><td>N×200×200×3<br />本次 N = 1</td></tr>
      </tbody>
    </table>
  </div>;

  if (kind === 'bge-batched-top-k') return <div className="contribution-visual visual-contract-table" data-visual={kind}>
    <table>
      <caption>回归用例用字符数模拟得分。每批最多 2 篇，最终取前 2 篇。</caption>
      <thead><tr><th scope="col">批次</th><th scope="col">输入文档</th><th scope="col">得分</th><th scope="col">入选结果</th></tr></thead>
      <tbody>
        <tr><th scope="row">第 1 批</th><td>a、aaaa</td><td>1、4</td><td>第 2 名<br />aaaa</td></tr>
        <tr><th scope="row">第 2 批</th><td>aa、aaa</td><td>2、3</td><td>未入选</td></tr>
        <tr><th scope="row">第 3 批</th><td>aaaaa</td><td>5</td><td>第 1 名<br />aaaaa</td></tr>
      </tbody>
    </table>
  </div>;

  if (kind === 'feature-service-request') return <div className="contribution-visual visual-contract-table" data-visual={kind}>
    <table>
      <caption>同一特征服务在两行请求中使用不同加数（r 为该司机的基础转化率）</caption>
      <thead><tr><th scope="col">司机 ID</th><th scope="col">请求值</th><th scope="col">按需输出</th></tr></thead>
      <tbody>
        <tr><th scope="row">1004</th><td>1 和 10</td><td>r + 1、r + 10</td></tr>
        <tr><th scope="row">1005</th><td>2 和 20</td><td>r + 2、r + 20</td></tr>
      </tbody>
    </table>
  </div>;

  if (kind === 'artist-style-aliases') return <div className="contribution-visual visual-contract-table" data-visual={kind}>
    <table>
      <caption>两个实际绘图对象如何应用覆盖值</caption>
      <thead><tr><th scope="col">图元</th><th scope="col">原样式</th><th scope="col">调用参数</th><th scope="col">最终属性</th></tr></thead>
      <tbody>
        <tr><th scope="row">目标标记</th><td>markersize 16</td><td>ms 8</td><td>尺寸 8</td></tr>
        <tr><th scope="row">车辆多边形</th><td>lw 2</td><td>linewidth 5</td><td>线宽 5</td></tr>
      </tbody>
    </table>
  </div>;

  if (kind === 'notebook-bootstrap-header') return <div className="contribution-visual visual-contract-table" data-visual={kind}>
    <table>
      <caption>从打开笔记本到看到运行状态</caption>
      <thead><tr><th scope="col">阶段</th><th scope="col">读者能看到什么</th></tr></thead>
      <tbody>
        <tr><th scope="row">打开折叠单元格</th><td>首行注释提示安装需要时间，等待 “Running ...”</td></tr>
        <tr><th scope="row">启动浏览器内核</th><td>安装函数里的 print 还不能执行</td></tr>
        <tr><th scope="row">安装与初始化完成</th><td>单元格输出 “Running ...” 状态行</td></tr>
      </tbody>
    </table>
  </div>;

  if (kind === 'camera-recognition-colors') return <div className="contribution-visual visual-contract-table" data-visual={kind}>
    <table>
      <caption>物体配置红、绿两种识别色时，控制器能读到什么？</caption>
      <thead><tr><th scope="col">读取目标</th><th scope="col">来源</th><th scope="col">返回内容</th></tr></thead>
      <tbody>
        <tr><th scope="row">识别色数量</th><td>物体配置</td><td>2 个三元组</td></tr>
        <tr><th scope="row">识别色分量</th><td>按配置顺序</td><td><code>(1, 0, 0)</code><br /><code>(0, 1, 0)</code></td></tr>
        <tr><th scope="row">画面颜色</th><td>相机图像</td><td>指定像素的颜色</td></tr>
      </tbody>
    </table>
  </div>;

  if (kind === 'markdown-fenced-examples') return <div className="contribution-visual visual-contract-table" data-visual={kind}>
    <table>
      <caption>校验器沿文档向下扫描时，哪些内容会留下？</caption>
      <thead><tr><th scope="col">位置</th><th scope="col">示例内容</th><th scope="col">处理</th></tr></thead>
      <tbody>
        <tr><th scope="row">开头正文</th><td>指向本节的链接</td><td>检查目标</td></tr>
        <tr><th scope="row">围栏内部</th><td>矩阵索引、样例标题</td><td>跳过整块</td></tr>
        <tr><th scope="row">结束围栏后</th><td>指向 missing.md 的链接</td><td>检查并报告缺失</td></tr>
      </tbody>
    </table>
  </div>;

  if (kind === 'setup-cmake-selection') return <div className="contribution-visual visual-contract-table" data-visual={kind}>
    <table>
      <caption>最低要求为 3.28.0 时，父脚本最终会调用哪个版本？</caption>
      <thead><tr><th scope="col">父进程原版本</th><th scope="col">安装的 3.28.3</th><th scope="col">配置时使用</th></tr></thead>
      <tbody>
        <tr><th scope="row">3.22.1</th><td>可执行</td><td>3.28.3</td></tr>
        <tr><th scope="row">找不到命令</th><td>可执行</td><td>3.28.3</td></tr>
        <tr><th scope="row">3.28.0</th><td>可执行</td><td>3.28.0</td></tr>
        <tr><th scope="row">3.30.1</th><td>可执行</td><td>3.30.1</td></tr>
        <tr><th scope="row">3.22.1</th><td>缺失</td><td>3.22.1，仍低于要求</td></tr>
      </tbody>
    </table>
  </div>;

  if (kind === 'remote-checkpoint-retention') return <div className="contribution-visual visual-contract-table" data-visual={kind}>
    <table>
      <caption>新检查点保存后，旧文件如何处理？</caption>
      <thead><tr><th scope="col">候选文件</th><th scope="col">所处位置</th><th scope="col">结果</th></tr></thead>
      <tbody>
        <tr><th scope="row">续训输入</th><td>当前远程目录</td><td>保留</td></tr>
        <tr><th scope="row">旧运行文件</th><td>另一个目录</td><td>保留</td></tr>
        <tr><th scope="row">已被替代的普通结果</th><td>当前远程目录</td><td>允许轮换</td></tr>
      </tbody>
    </table>
  </div>;

  if (kind === 'classwise-label-mapping') return <div className="contribution-visual visual-contract-table" data-visual={kind}>
    <table>
      <caption>同一组三分类分数，标签怎样影响结果？</caption>
      <thead><tr><th scope="col">自定义标签</th><th scope="col">旧行为</th><th scope="col">校验结果</th></tr></thead>
      <tbody>
        <tr><th scope="row">马、鱼</th><td>第 3 个分数消失</td><td>需要 3 项，实得 2 项</td></tr>
        <tr><th scope="row">马、鱼、猫、狗</th><td>第 4 个名称被忽略</td><td>需要 3 项，实得 4 项</td></tr>
        <tr><th scope="row">马、马、猫</th><td>后一个“马”覆盖前值</td><td>构造时报告重名</td></tr>
        <tr><th scope="row">马、鱼、猫</th><td>按位置配对</td><td>返回 3 个独立结果</td></tr>
      </tbody>
    </table>
  </div>;

  if (kind === 'episode-hook-overlap') return <div className="contribution-visual visual-contract-table" data-visual={kind}>
    <table>
      <caption>收集器逐次检查新键与已有键的交集</caption>
      <thead><tr><th scope="col">已有键</th><th scope="col">钩子返回</th><th scope="col">交集</th><th scope="col">写入结果</th></tr></thead>
      <tbody>
        <tr><th scope="row">∅</th><td>first</td><td>∅</td><td>保留 first</td></tr>
        <tr><th scope="row">first</th><td>second</td><td>∅</td><td>保留两项</td></tr>
        <tr><th scope="row">shared</th><td>shared</td><td>shared</td><td>抛出 KeyError</td></tr>
      </tbody>
    </table>
  </div>;

  if (kind === 'protobuf-large-initializer') return <div className="contribution-visual visual-new-fix">
    <div><small>BEFORE · REPEATED FIELD EXTEND</small><strong>TensorProto &gt; 2 GiB</strong><code>initializer.extend(values)</code><span>serialize while copying</span><b>EncodeError ✕</b></div>
    <div><small>BOUNDARY · GRAPH CONSTRUCTION</small><strong>EXTERNAL DATA</strong><p>后续保存路径能够承载超大权重，但 GraphProto 必须先完成构造。</p><code>make_graph → save_model</code></div>
    <div><small>AFTER · MESSAGE COPY</small><strong>ADD + COPYFROM</strong><code>add().CopyFrom(tensor)</code><span>2 GiB + 2 bytes</span><b>GRAPH BUILT ✓</b></div>
  </div>;

  if (kind === 'zero-blend-trajectory') return <div className="contribution-visual visual-new-fix">
    <div><small>BOUNDARY INPUT</small><strong>q₀=0 · qf=1 · T=1</strong><code>V = (qf-q₀)/T = 1</code><span>tb = 0</span><b>VALID PROFILE</b></div>
    <div><small>BEFORE · GENERAL BLEND FORMULA</small><strong>a = V / tb</strong><code>1 / 0 → Inf</code><span>q · qd · qdd</span><b>NaN / Inf ✕</b></div>
    <div><small>AFTER · DEGENERATE BRANCH</small><strong>CONSTANT VELOCITY</strong><code>q=q₀+Vt · qd=V · qdd=0</code><span>0 → 0.5 → 1</span><b>FORWARD + REVERSE ✓</b></div>
  </div>;

  if (kind === 'video-frame-export') return <div className="contribution-visual visual-contract-table" data-visual={kind}>
    <table>
      <caption>两帧输入在带帧号的 CSV / JSON 示例中如何流转</caption>
      <thead><tr><th>迭代</th><th>模型输入</th><th>导出记录</th></tr></thead>
      <tbody>
        <tr><th scope="row">第 1 帧</th><td>帧 A</td><td>A 的检测结果<br /><code>frame_index = 0</code></td></tr>
        <tr><th scope="row">第 2 帧</th><td>帧 B</td><td>B 的检测结果<br /><code>frame_index = 1</code></td></tr>
      </tbody>
    </table>
  </div>;

  if (kind === 'polars-stream-backpressure') return <div className="contribution-visual visual-contract-table" data-visual={kind}>
    <table>
      <caption>同一份 1,024 分块输入，首批读取前后发生了什么？</caption>
      <thead><tr><th scope="col">观察点</th><th scope="col">整表转换</th><th scope="col">有界通道</th></tr></thead>
      <tbody>
        <tr><th scope="row">读取首批的条件</th><td>全部批次转换完毕</td><td>首批送达</td></tr>
        <tr><th scope="row">取首批后暂停 200 ms</th><td>已转换 1,024 批</td><td>实测已转换 3 批</td></tr>
        <tr><th scope="row">持续读到末尾</th><td>收到 1,024 批</td><td>收到 1,024 批</td></tr>
      </tbody>
    </table>
  </div>;

  if (kind === 'largest-approx-mismatch') return <div className="contribution-visual visual-contract-table" data-visual={kind}>
    <table>
      <caption>相对容差 1% 时，为什么绝对差 4.5 入选，5 却没有？</caption>
      <thead><tr><th scope="col">展平索引</th><th scope="col">绝对差</th><th scope="col">诊断结果</th></tr></thead>
      <tbody>
        <tr><th scope="row">0</th><td>5</td><td>1000 与 995 通过比较</td></tr>
        <tr><th scope="row">1 至 5</th><td>0.5、1、2、3、4</td><td>列出五条明细</td></tr>
        <tr><th scope="row">6</th><td>4.5</td><td>首个最大差值</td></tr>
        <tr><th scope="row">7</th><td>4.5</td><td>并列，仍选 6</td></tr>
      </tbody>
    </table>
  </div>;

  if (kind === 'enum-checkpoint-paths') return <div className="contribution-visual visual-contract-table" data-visual={kind}>
    <table>
      <caption>同一个线性层，三种保存与加载组合</caption>
      <thead><tr><th scope="col">保存对象</th><th scope="col">加载目标</th><th scope="col">参数匹配</th></tr></thead>
      <tbody>
        <tr><th scope="row">Head::Small</th><td>Head::Small</td><td>读取 Small.weight</td></tr>
        <tr><th scope="row">Linear</th><td>Linear</td><td>读取 weight</td></tr>
        <tr><th scope="row">Head::Small</th><td>Linear</td><td>缺少 weight</td></tr>
      </tbody>
    </table>
  </div>;

  if (kind === 'mask-broadcast-check') return <div className="contribution-visual visual-contract-table" data-visual={kind}>
    <table>
      <caption>mask_where 在同一轴上比较三个长度</caption>
      <thead><tr><th scope="col">输入</th><th scope="col">掩码</th><th scope="col">替换值</th><th scope="col">结果</th></tr></thead>
      <tbody>
        <tr><th scope="row">1</th><td>3</td><td>3</td><td>扩展到 3</td></tr>
        <tr><th scope="row">1</th><td>3</td><td>2</td><td>3 和 2 冲突</td></tr>
        <tr><th scope="row">2</th><td>3</td><td>1</td><td>2 和 3 冲突</td></tr>
      </tbody>
    </table>
  </div>;

  if (kind === 'rank-one-transpose') return <div className="contribution-visual visual-contract-table" data-visual={kind}>
    <table>
      <caption>不同阶数的张量转置后，哪些轴会交换？</caption>
      <thead><tr><th scope="col">输入形状</th><th scope="col">交换的轴</th><th scope="col">输出形状</th></tr></thead>
      <tbody>
        <tr><th scope="row">[2]</th><td>无</td><td>[2]</td></tr>
        <tr><th scope="row">[2, 3]</th><td>第 1、2 轴</td><td>[3, 2]</td></tr>
        <tr><th scope="row">[1, 2, 3, 4]</th><td>第 3、4 轴</td><td>[1, 2, 4, 3]</td></tr>
      </tbody>
    </table>
  </div>;

  if (kind === 'flex32-sort-dispatch') return <div className="contribution-visual visual-contract-table" data-visual={kind}>
    <table>
      <caption>二维 Flex32 张量沿每行降序排序时，索引指向原列</caption>
      <thead><tr><th scope="col">输入行</th><th scope="col">排序后的值<br />（Flex32）</th><th scope="col">原列索引<br />（整数）</th></tr></thead>
      <tbody>
        <tr><th scope="row">1，3</th><td>3，1</td><td>1，0</td></tr>
        <tr><th scope="row">2，−1</th><td>2，−1</td><td>0，1</td></tr>
      </tbody>
    </table>
  </div>;

  if (kind === 'cubecl-cargo-features') return <div className="contribution-visual visual-contract-table" data-visual={kind}>
    <table>
      <caption>关闭默认特性后，Burn Book 的 CUDA 示例启用了什么</caption>
      <thead><tr><th>后端能力</th><th>原示例</th><th>修正后的示例</th></tr></thead>
      <tbody>
        <tr><th scope="row">自动选择内核</th><td>关闭</td><td><code>autotune</code></td></tr>
        <tr><th scope="row">跨运行缓存</th><td><code>persistence</code></td><td><code>persistence</code></td></tr>
        <tr><th scope="row">融合算子</th><td>关闭</td><td><code>fusion</code></td></tr>
      </tbody>
    </table>
  </div>;

  if (kind === 'scalar-morphology-tail') return <div className="contribution-visual visual-contract-table" data-visual={kind}>
    <table>
      <caption>回归样例同时检查两个有效像素和行尾填充</caption>
      <thead><tr><th>滤波结果</th><th>像素 1</th><th>像素 2</th><th>填充区</th></tr></thead>
      <tbody>
        <tr><th scope="row">行最大值</th><td>4</td><td>3</td><td>哨兵原值</td></tr>
        <tr><th scope="row">列最大值（首行）</th><td>9</td><td>8</td><td>哨兵原值</td></tr>
        <tr><th scope="row">二维最大值</th><td>3</td><td>4</td><td>哨兵原值</td></tr>
      </tbody>
    </table>
  </div>;

  if (kind === 'onehot-depth-scalar') return <div className="contribution-visual visual-new-fix">
    <div><small>ONNX INPUT · 0D CONSTANT</small><strong>DEPTH</strong><code>TensorProto.FLOAT = 10.0</code><span>规范：使用前转换为 int64</span><b>ONE VALUE</b></div>
    <div><small>BEFORE · CONTAINER LEAK</small><strong>.tolist()</strong><code>array(10.0) → 10.0</code><span>Relax depth parameter</span><b>FLOAT ✕</b></div>
    <div><small>AFTER · SCALAR CONTRACT</small><strong>.item() → int()</strong><code>array(10.0) → 10.0 → 10</code><span>INT64 / FLOAT inputs</span><b>[2, 10, 2] ✓</b></div>
  </div>;

  if (kind === 'dataset-license-scope') return <div className="contribution-visual visual-license-scope">
    <div className="license-source-stage">
      <small>THIRD-PARTY SOURCE · DOTAv1</small>
      <strong>IMAGES + ANNOTATIONS</strong>
      <div><span>ACADEMIC USE</span><b>ONLY</b></div>
      <div><span>COMMERCIAL USE</span><b>PROHIBITED</b></div>
      <p>原始条款始终链接到 DOTA 官方页面</p>
    </div>
    <div className="license-before-stage">
      <small>BEFORE · CONTEXT SPLIT ACROSS PAGES</small>
      <div><span>OBB MODEL TABLE</span><strong>YOLO26 · pretrained</strong><em>NO LICENSE CONTEXT</em></div>
      <div><span>DATASET PAGE</span><strong>one isolated warning</strong><em>NO PROVENANCE TITLE</em></div>
      <p>数据许可与模型权重许可容易被合并理解</p>
    </div>
    <div className="license-after-stage">
      <small>AFTER · TRACEABLE DECISION CHAIN</small>
      <div className="license-scope-chain"><span><b>DATA SOURCE</b>DOTA</span><i>→</i><span><b>TERM SCOPE</b>images + labels</span><i>→</i><span><b>MODEL WEIGHTS</b>Ultralytics interpretation</span></div>
      <strong>2 PAGES · 1 CONSISTENT NOTE</strong>
      <code>Licensing and dataset provenance</code>
      <p>项目解释 + 原始条款 + intended-use 提示</p>
    </div>
  </div>;

  if (kind === 'tensor-t-import') return <div className="contribution-visual visual-tensor-t">
    <div className="tensor-t-input-stage">
      <small>PYTORCH FX GRAPH</small>
      <strong>call_method · t</strong>
      <code>x.shape = [2, 3]</code>
      <div><span>FX NODE</span><b>x.t()</b></div>
      <p>合法图已捕获，Importer 仍需语义映射</p>
    </div>
    <div className="tensor-t-rank-stage">
      <small>RANK-AWARE CONTRACT</small>
      <div><span><b>0D / 1D</b><em>return x</em></span><span className="is-active"><b>2D</b><em>swap axes</em></span><span><b>&gt; 2D</b><em>ValueError</em></span></div>
      <code>rank = len(shape_of(x))</code>
      <p>与 PyTorch Tensor.t() 边界保持一致</p>
    </div>
    <div className="tensor-t-ir-stage">
      <small>RELAX IR · 2D PATH</small>
      <code>R.permute_dims(x, axes=[1, 0])</code>
      <div className="tensor-t-shape"><span><b>INPUT</b>2 × 3</span><i>→</i><span><b>OUTPUT</b>3 × 2</span></div>
      <strong>FX IMPORT SUCCEEDS</strong>
      <p>CPU · GPU · ARM · WASM · Mac · Windows ✓</p>
    </div>
  </div>;

  if (kind === 'vector-query-containers') return <div className="contribution-visual visual-vector-containers">
    <div className="vector-container-inputs">
      <small>PUBLIC INPUT CONTRACT</small>
      <strong>ONE VECTOR · FIVE CONTAINERS</strong>
      <div><span>list</span><span>tuple</span><span>ndarray</span><span>Arrow Array</span><span>ChunkedArray</span></div>
      <p>相同数值 · 相同查询语义</p>
    </div>
    <div className="vector-container-before">
      <small>BEFORE · SYNC TYPE SPLIT</small>
      <div className="vector-container-broken"><span>list / ndarray</span><i>→</i><b>VECTOR</b><span>tuple / Arrow</span><i>→</i><strong>EMBEDDING / FTS ✕</strong></div>
      <code>query dimension = None</code>
      <p>合法输入被拒绝 · 多向量列可能选错</p>
    </div>
    <div className="vector-container-after">
      <small>AFTER · SHARED QUERY BOUNDARY</small>
      <code>container → float32 ndarray</code>
      <div className="vector-container-dim"><span>tuple</span><b>len</b><span>Arrow primitive</span><b>len</b><span>Arrow list</span><b>list_size</b></div>
      <div className="vector-column-match"><span>QUERY DIM 2</span><i>→</i><strong>VECTOR COLUMN DIM 2 ✓</strong></div>
    </div>
  </div>;

  if (kind === 'make-clean-dispatch') return <div className="contribution-visual visual-make-clean">
    <div className="make-clean-graph">
      <small>BUILD · COMPLETE DEPENDENCY GRAPH</small>
      <strong>release · debug · profile</strong>
      <div><span>PARENT TARGET</span><i>→</i><b>SUBPROJECTS</b></div>
      <code>api · cache · child target · parser · …</code>
      <p>每个子目录已经拥有自己的 clean target</p>
    </div>
    <div className="make-clean-before">
      <small>BEFORE · MISSING CLEAN EDGE</small>
      <strong>make clean / make cleanse</strong>
      <div><span>api</span><span>cache</span><span className="is-missing">child target</span><span>parser</span></div>
      <code>old build/ + controller binary</code>
      <p>下一次构建可能复用旧编译器产物</p>
    </div>
    <div className="make-clean-after">
      <small>AFTER · SYMMETRIC DISPATCH</small>
      <strong>clean: … child target …</strong>
      <div><span>PARENT CLEAN</span><i>→</i><b>CHILD CLEAN</b></div>
      <div className="make-clean-result"><span>build dirs</span><b>REMOVED</b><span>old binaries</span><b>REMOVED ✓</b></div>
    </div>
  </div>;

  if (kind === 'empty-axis-variance') return <div className="contribution-visual visual-empty-variance">
    <div className="empty-variance-input">
      <small>EMPTY REDUCTION · SAME INPUT</small>
      <strong>Tensor [0, 3]</strong>
      <div><span>REDUCE DIM</span><code>0</code></div>
      <div><span>SAMPLE COUNT</span><code>n = 0</code></div>
      <p>输出形状仍应保持 [1, 3]</p>
    </div>
    <div className="empty-variance-before">
      <small>BEFORE · UNSIGNED UNDERFLOW</small>
      <code>usize: 0 - 1</code>
      <div className="empty-variance-split"><span><b>DEBUG</b><em>PANIC</em></span><span><b>RELEASE</b><em>WRAP → 0</em></span></div>
      <p>同一张量随构建模式改变结果</p>
    </div>
    <div className="empty-variance-after">
      <small>AFTER · DEFINED EMPTY-AXIS PATH</small>
      <code>0.saturating_sub(1) → 0</code>
      <div><span>var(0)</span><strong>NaN · NaN · NaN</strong></div>
      <div><span>var_bias(0)</span><strong>NaN · NaN · NaN</strong></div>
      <p>[1, 3] · 16 CI CHECKS ✓</p>
    </div>
  </div>;

  if (kind === 'tensor-rank-downcast') return <div className="contribution-visual visual-tensor-rank">
    <div className="tensor-rank-container">
      <small>TENSOR CONTAINER · TYPE ERASED</small>
      <strong>HashMap&lt;ID, Box&lt;dyn Any&gt;&gt;</strong>
      <div><span>REGISTERED</span><code>Tensor&lt;2&gt;</code></div>
      <div><span>REQUESTED</span><code>Tensor&lt;1&gt;</code></div>
      <p>同一个 ID · 不同的静态 rank</p>
    </div>
    <div className="tensor-rank-before">
      <small>BEFORE · OPAQUE DOWNCAST</small>
      <code>downcast_ref::&lt;T&gt;().unwrap()</code>
      <div><span>Any</span><i>→</i><strong>None</strong><i>→</i><b>PANIC</b></div>
      <p>called Option::unwrap() on a None value</p>
      <em>哪一个 ID？请求了什么类型？</em>
    </div>
    <div className="tensor-rank-after">
      <small>AFTER · SHARED TYPE DIAGNOSTIC</small>
      <code>panic_type_mismatch::&lt;T&gt;(id)</code>
      <div className="tensor-rank-message"><b>Tensor type mismatch</b><span>ID · requested type</span><span>check tensor rank</span></div>
      <div className="tensor-rank-routes"><span>get</span><span>get_mut_ref</span><span>remove</span></div>
      <strong>ACTIONABLE PANIC ✓</strong>
    </div>
  </div>;

  if (kind === 'classifier-eval-labels') return <div className="contribution-visual visual-classifier-labels">
    <div className="classifier-label-input">
      <small>PUBLIC LABELS · SAME TASK</small>
      <strong>LGBMClassifier.fit()</strong>
      <div><span>TRAIN y</span><code>[&quot;down&quot;, &quot;up&quot;]</code></div>
      <div><span>EVAL y</span><code>[&quot;down&quot;, &quot;up&quot;]</code></div>
      <p>也适用于 [1, 2] 与 [0, 2, 7, 10]</p>
    </div>
    <div className="classifier-label-before">
      <small>BEFORE · SPLIT LABEL SPACES</small>
      <div className="classifier-label-split"><span>TRAIN</span><i>→</i><strong>[0, 1]</strong><span>EVAL</span><i>→</i><b>RAW LABELS</b></div>
      <div className="classifier-label-failures"><span><b>STRING</b><em>ValueError</em></span><span><b>INTEGER</b><em>wrong metric</em></span></div>
      <code>early stopping → wrong best_iteration_</code>
    </div>
    <div className="classifier-label-after">
      <small>AFTER · ONE FITTED ENCODER</small>
      <code>self._le.transform(eval_y)</code>
      <div className="classifier-label-routes"><span><b>SINGLE</b><i>array → encoded array</i></span><span><b>MULTIPLE</b><i>tuple → tuple(map)</i></span></div>
      <div className="classifier-label-result"><span>TRAIN</span><strong>[0, 1]</strong><span>EVAL</span><strong>[0, 1] ✓</strong></div>
    </div>
  </div>;

  if (kind === 'float8e8m0-rounding') return <div className="contribution-visual visual-float8e8m0">
    <div className="float8-input-stage">
      <small>INPUT · SOURCE PRECISION</small>
      <strong>FLOAT32 / FLOAT64</strong>
      <div><span>float32 subnormal</span><code>0x00400000</code><b>2⁻¹²⁷</b></div>
      <div><span>float64 boundary</span><code>0x380F…FFFF</code><b>&lt; 2⁻¹²⁶</b></div>
      <div><span>float64 wide range</span><code>1e39</code><b>finite</b></div>
    </div>
    <div className="float8-before-stage">
      <small>BEFORE · FORMAT-SPECIFIC SHORTCUTS</small>
      <div className="float8-broken-route"><span>float64</span><i>→</i><strong>float32</strong><i>→</i><span>E8M0</span></div>
      <p>double rounding · overflow before quantization</p>
      <div className="float8-wrong-results"><span><b>2⁻¹²⁷</b><em>code 1 ✕</em></span><span><b>1e39</b><em>0xFF NaN ✕</em></span></div>
    </div>
    <div className="float8-after-stage">
      <small>AFTER · ONE NUMERICAL DECOMPOSITION</small>
      <code>|x| = m × 2ᵉ · np.frexp()</code>
      <div className="float8-round-modes"><span><b>DOWN</b><i>keep e</i></span><span><b>UP</b><i>m &gt; 0.5</i></span><span><b>NEAREST</b><i>m ≥ 0.75</i></span></div>
      <div className="float8-correct-results"><span>2⁻¹²⁷</span><strong>CODE 0 ✓</strong><span>1e39 · SATURATE</span><strong>0xFE ✓</strong></div>
    </div>
  </div>;

  if (kind === 'check-range-depths') return <div className="contribution-visual visual-check-range">
    <div className="check-range-before-stage">
      <small>BEFORE · FALLTHROUGH</small>
      <strong>depth ≠ reader type</strong>
      <div className="check-range-fail-route"><span>CV_16F</span><i>→</i><b>double*</b></div>
      <div className="check-range-fail-route"><span>CV_64U</span><i>→</i><b>IEEE-754</b></div>
      <p>wrong stride · wrong bits · possible crash</p>
    </div>
    <div className="check-range-dispatch-stage">
      <small>AFTER · EXPLICIT DEPTH DISPATCH</small>
      <code>checkTypedRange&lt;T&gt;()</code>
      <div className="check-range-route-grid"><span><b>CV_16F</b><i>hfloat</i></span><span><b>CV_16BF</b><i>bfloat</i></span><span><b>CV_Bool</b><i>uchar</i></span><span><b>CV_32U</b><i>uint32</i></span><span><b>CV_64U</b><i>uint64</i></span><span><b>CV_64S</b><i>int64</i></span></div>
    </div>
    <div className="check-range-result-stage">
      <small>SHARED RANGE CONTRACT</small>
      <div className="check-range-contract"><span>finite</span><strong>PASS</strong><span>out of [min,max)</span><strong>BAD POINT</strong><span>NaN / Inf</span><strong>BAD POINT</strong><span>unknown depth</span><strong>REJECT</strong></div>
      <div className="check-range-coordinate"><span>channels + step</span><i>→</i><b>(x, y) ✓</b></div>
      <p>typed reads · stable pixel coordinates</p>
    </div>
  </div>;

  if (kind === 'armv7-fp64-gemm') return <div className="contribution-visual visual-armv7-gemm">
    <div className="armv7-capability-stage">
      <small>ARMv7 · NEON CAPABILITIES</small>
      <strong>CV_64F GEMM</strong>
      <div><span>CV_SIMD</span><b>1</b></div>
      <div><span>CV_SIMD_64F</span><b>0</b></div>
      <p>向量指令可用 · 双精度向量指令不可用</p>
    </div>
    <div className="armv7-before-stage">
      <small>BEFORE · PREPROCESSOR RESIDUE</small>
      <code>if (sizeof(WT) == sizeof(double))</code>
      <div className="armv7-type-confusion"><span>double*</span><i>→</i><strong>float SIMD kernel</strong><i>→</i><span>float*</span></div>
      <div className="armv7-corruption"><span>NaN</span><span>±Inf</span><span>~1e307</span></div>
      <p>64-bit buffers consumed and written at 32-bit stride</p>
    </div>
    <div className="armv7-after-stage">
      <small>AFTER · TYPE-AWARE DISPATCH</small>
      <code>#if CV_SIMD_64F</code>
      <div className="armv7-routes"><span><b>FP64 SIMD = 1</b><i>x86-64 · AArch64</i><strong>vector path</strong></span><span><b>FP64 SIMD = 0</b><i>ARMv7 NEON</i><strong>scalar double</strong></span></div>
      <div className="armv7-result"><span>CV_32F</span><strong>UNCHANGED</strong><span>CV_64F</span><strong>TYPE SAFE ✓</strong></div>
    </div>
  </div>;

  if (kind === 'missing-terminal-frame') return <div className="contribution-visual visual-missing-frame">
    <div className="missing-frame-input">
      <small>ENV STEP · TERMINAL BOUNDARY</small>
      <div className="missing-frame-packet"><span>observation</span><strong>None / empty</strong><span>action</span><strong>0</strong><span>reward</span><strong>+1.0</strong></div>
      <code>env.step(action)</code>
      <p>图像缺失 · 环境步骤仍然有效</p>
    </div>
    <div className="missing-frame-before">
      <small>BEFORE · RECORD EVERYTHING</small>
      <code>cv2.cvtColor(observation)</code>
      <div className="missing-frame-failure"><span>EMPTY SRC</span><i>→</i><strong>ASSERTION FAILED</strong></div>
      <div className="missing-frame-stalled"><span>ACTION</span><b>APPENDED</b><span>REWARD</span><b>NOT UPDATED</b><span>WORKER</span><b>RETRY LOOP</b></div>
    </div>
    <div className="missing-frame-after">
      <small>AFTER · ENCODING BOUNDARY</small>
      <code>if img is None or np.size(img) == 0: return</code>
      <div className="missing-frame-flow"><span>SKIP FRAME</span><i>→</i><span>KEEP STEP</span></div>
      <div className="missing-frame-result"><span>next image</span><strong>00000.png</strong><span>actions</span><strong>[0, 1]</strong><span>episode</span><strong>r2.00 ✓</strong></div>
    </div>
  </div>;

  if (kind === 'gp-zero-sum-roulette') return <div className="contribution-visual visual-gp-zero-sum">
    <div className="gp-zero-input">
      <small>REAL LogEI · DEFAULT GPSAMPLER</small>
      <strong>2,048 Sobol candidates</strong>
      <div className="gp-zero-scores"><span><b>BEST</b><code>−108.30</code></span><span><b>SECOND</b><code>−893.55</code></span><span><b>GAP</b><code>785.25</code></span></div>
      <code>exp(f − max(f))</code>
      <p>10 local searches · seed 22</p>
    </div>
    <div className="gp-zero-before">
      <small>BEFORE · UNCONDITIONAL NORMALIZATION</small>
      <div className="gp-zero-weights"><span>BEST<strong>1 → 0</strong></span><span>OTHERS<strong>0 · 0 · 0</strong></span></div>
      <code>probs /= probs.sum()</code>
      <div className="gp-zero-failure"><span>Σp = 0</span><i>÷</i><span>0 / 0</span></div>
      <strong>RuntimeWarning → NaN</strong>
    </div>
    <div className="gp-zero-after">
      <small>AFTER · ZERO-SUM CONVERGENCE PATH</small>
      <code>probs / sum if sum &gt; 0 else probs</code>
      <div className="gp-zero-branches"><span><b>Σp &gt; 0</b><i>normalize</i></span><span><b>Σp = 0</b><i>keep zeros</i></span></div>
      <div className="gp-zero-result"><span>extra starts</span><strong>0</strong><span>best start</span><strong>KEPT ✓</strong></div>
      <p>91 trials complete · no fabricated distribution</p>
    </div>
  </div>;

  if (kind === 'cmake-build-type-scope') return <div className="contribution-visual visual-cmake-scope">
    <div className="cmake-scope-before">
      <small>BEFORE · SPLIT CONFIGURATION</small>
      <div><span>ROOT</span><code>CMAKE_BUILD_TYPE = &quot;&quot;</code></div>
      <div><span>OCTOMAP SUBDIR</span><code>Release</code></div>
      <div className="cmake-scope-artifact"><b>BUILD</b><strong>targets-release.cmake</strong><b>INSTALL</b><strong>config = empty</strong></div>
      <p>find_package succeeds · imported location missing</p>
    </div>
    <div className="cmake-scope-owner">
      <small>CONFIGURATION OWNER</small>
      <div className="cmake-scope-gate"><span>TOP LEVEL?</span><span>SINGLE CONFIG?</span><span>UNSPECIFIED?</span></div>
      <strong>YES × YES × YES</strong>
      <code>set(CMAKE_BUILD_TYPE Release)</code>
      <p>在 add_subdirectory() 之前统一完整发行包</p>
    </div>
    <div className="cmake-scope-after">
      <small>AFTER · FOUR SUPPORTED MODES</small>
      <div><span>distribution default</span><b>release</b></div>
      <div><span>explicit Debug</span><b>debug</b></div>
      <div><span>standalone subproject</span><b>release</b></div>
      <div><span>host add_subdirectory</span><b>noconfig</b></div>
      <strong>CONFIGURE · LINK · RUN ✓</strong>
    </div>
  </div>;

  if (kind === 'registry-backend-selection') return <div className="contribution-visual visual-registry-backend">
    <div className="registry-config-stage">
      <small>REPO CONFIG</small>
      <strong>registry</strong>
      <code>sqlite:///registry.db</code>
      <div><span>project</span><b>driver_features</b></div>
      <div><span>command</span><b>feast registry-dump</b></div>
    </div>
    <div className="registry-before-stage">
      <small>BEFORE · HARDCODED FILE REGISTRY</small>
      <code>Registry(config, repo_path)</code>
      <div><span>SQL URL</span><i>→</i><span>URI PARSER</span></div>
      <strong>UNSUPPORTED SCHEME</strong>
      <p>metadata read never starts</p>
    </div>
    <div className="registry-after-stage">
      <small>AFTER · FEATURESTORE DISPATCH</small>
      <code>FeatureStore(...).registry</code>
      <div className="registry-backend-grid"><span>FILE</span><span>SQL</span><span>SNOWFLAKE</span><span>REMOTE</span></div>
      <div className="registry-json-result"><span>SQLite entity</span><b>driver</b><i>→</i><strong>JSON ✓</strong></div>
      <p>one configuration · one backend path</p>
    </div>
  </div>;

  if (kind === 'tictactoe-state-copy') return <div className="contribution-visual visual-tictactoe-copy">
    <div className="tictactoe-stage tictactoe-source">
      <small>LIVE ENV · AFTER TWO MOVES</small>
      <div className="tictactoe-board" aria-label="进行中的棋盘：左上角 X、中央 O"><span>X</span><span></span><span></span><span></span><span>O</span><span></span><span></span><span></span><span></span></div>
      <div className="tictactoe-state"><span>agent_selection</span><strong>player_1</strong><span>legal moves</span><strong>7 cells</strong></div>
      <p>棋盘、回合、奖励与终止状态都属于运行中的对局</p>
    </div>
    <div className="tictactoe-stage tictactoe-before">
      <small>BEFORE · EZPICKLE</small>
      <code>deepcopy(env) → raw_env(render_mode, size)</code>
      <div className="tictactoe-lost"><span>BOARD</span><strong>RESET</strong><span>TURN</span><strong>RESET</strong><span>REWARDS</span><strong>RESET</strong></div>
      <p>只重放构造参数，无法接着当前局面行动</p>
    </div>
    <div className="tictactoe-stage tictactoe-after">
      <small>AFTER · STATEFUL COPY</small>
      <code>__getstate__ → __setstate__</code>
      <div className="tictactoe-kept"><span>GAME STATE</span><strong>PRESERVED ✓</strong><span>SCREEN · CLOCK</span><strong>RECREATED</strong><span>RENDER</span><strong>LAZY INIT</strong></div>
      <p>deepcopy 与 pickle：同一局面，两个独立环境</p>
    </div>
  </div>;

  if (kind === 'multi-hop-storage-options') return <div className="contribution-visual visual-multi-hop-options">
    <div className="multi-hop-input-stage">
      <small>CHAINED URL · TWO HOPS</small>
      <code>zip://data.jsonl</code>
      <span>＂::＂</span>
      <code>https://domain.org/archive.zip</code>
      <div><b>ZIP</b><i>mode = r</i></div>
      <div><b>HTTPS</b><i>block_size = omit</i></div>
    </div>
    <div className="multi-hop-before-stage">
      <small>BEFORE · LOOP-LOCAL RETURN</small>
      <code>return urlpath, storage_options</code>
      <div><span>ZIP</span><strong>DROPPED</strong></div>
      <div><span>HTTPS</span><strong>KEPT</strong></div>
      <p>完整路径 · 不完整配置</p>
    </div>
    <div className="multi-hop-after-stage">
      <small>AFTER · ACCUMULATED RETURN</small>
      <code>return urlpath, prepared_storage_options</code>
      <div className="multi-hop-option-map"><span><b>zip</b><i>mode: r</i></span><span><b>https</b><i>block_size: omit</i><i>trust_env: true</i></span></div>
      <strong>2 HOPS · 2 CONFIGS ✓</strong>
      <p>路径链与配置链重新对齐</p>
    </div>
  </div>;

  if (kind === 'cli-path-lookup') return <div className="contribution-visual visual-cli-path">
    <div className="cli-path-input">
      <small>EXPLICIT INVOCATION</small>
      <code>/opt/venv/bin/accelerate env</code>
      <div><span>PROCESS</span><strong>RUNNING</strong></div>
      <div><span>PATH LOOKUP</span><strong>ABSENT</strong></div>
      <p>PATH=/usr/bin:/bin</p>
    </div>
    <div className="cli-path-before">
      <small>BEFORE · EXTERNAL PROCESS</small>
      <div className="cli-path-commands"><span><b>POSIX</b><code>which accelerate</code></span><span><b>WINDOWS</b><code>where accelerate</code></span></div>
      <div className="cli-path-failure"><span>EXIT 1</span><i>→</i><code>check_output()</code></div>
      <strong>CalledProcessError</strong>
      <p>environment report aborted</p>
    </div>
    <div className="cli-path-after">
      <small>AFTER · OPTIONAL LOOKUP</small>
      <code>which(&quot;accelerate&quot;)</code>
      <div className="cli-path-routes"><span><b>FOUND</b><i>/path/to/accelerate</i></span><span><b>MISSING</b><i>None → Not found</i></span></div>
      <div className="cli-path-report"><span>EXECUTABLE</span><strong>Not found</strong><span>ENV REPORT</span><strong>CONTINUES ✓</strong></div>
    </div>
  </div>;

  if (kind === 'porter-duff-alpha') return <div className="contribution-visual visual-porter-duff">
    <div className="porter-input-stage">
      <small>PREMULTIPLIED INPUTS</small>
      <div className="porter-layer porter-source"><span><b>SOURCE</b><i>αs = 1.0</i></span><strong>OPAQUE COLOR</strong></div>
      <div className="porter-layer porter-backdrop"><span><b>BACKDROP</b><i>αb = 0.0</i></span><strong>TRANSPARENT</strong></div>
      <code>Cs′ = αsCs · Cb′ = αbCb</code>
    </div>
    <div className="porter-before-stage">
      <small>BEFORE · INCOMPLETE COMPOSITE</small>
      <div className="porter-mode-grid"><span>DARKEN</span><span>LIGHTEN</span><span>MULTIPLY</span><span>OVERLAY</span></div>
      <code>overlap only / wrong α pairing</code>
      <div className="porter-missing-regions"><i></i><b>BLEND</b><i></i></div>
      <strong>OPAQUE SOURCE → DISAPPEARS</strong>
    </div>
    <div className="porter-after-stage">
      <small>AFTER · SOURCE-OVER</small>
      <code>αo = αs + αb − αsαb</code>
      <div className="porter-equation">
        <span><b>SRC ONLY</b><i>(1−αb)Cs′</i></span><em>+</em>
        <span><b>BLEND</b><i>αsαb·B</i></span><em>+</em>
        <span><b>DST ONLY</b><i>(1−αs)Cb′</i></span>
      </div>
      <div className="porter-alpha-cases"><span>1 / 0</span><span>0 / 1</span><span>.35 / .65</span><span>1 / 1</span></div>
      <strong>RGB + MASK MATCH REFERENCE</strong>
    </div>
  </div>;

  if (kind === 'wrapper-entry-metadata') return <div className="contribution-visual visual-wrapper-entry">
    <div className="wrapper-entry-input">
      <small>REGISTERED ENTRY POINT</small>
      <strong>RegisteredWrapper</strong>
      <code>class RegisteredWrapper(gym.Wrapper)</code>
      <div><span>class access</span><b>metadata → property</b></div>
      <p>instance access delegates to wrapped Env</p>
    </div>
    <div className="wrapper-entry-before">
      <small>BEFORE · PRE-CONSTRUCTION CHECK</small>
      <code>_check_metadata(env_creator.metadata)</code>
      <div><span>expected</span><b>dict</b><span>received</span><b>property</b></div>
      <strong>InvalidMetadata</strong>
      <p>make() · make_vec() stop before __init__</p>
    </div>
    <div className="wrapper-entry-after">
      <small>AFTER · DESCRIPTOR-AWARE BRANCH</small>
      <code>if not isinstance(metadata, property)</code>
      <div className="wrapper-entry-routes"><span><b>PROPERTY</b><i>construct Wrapper</i></span><span><b>CONCRETE VALUE</b><i>validate dict</i></span></div>
      <div className="wrapper-entry-results"><span>2 wrappers created ✓</span><span>list metadata rejected ✓</span></div>
      <strong>VALID ENTRY · STRICT CONTRACT</strong>
    </div>
  </div>;

  if (kind === 'compile-config-immutability') return <div className="contribution-visual visual-compile-config">
    <div className="compile-config-live">
      <small>LIVE MODEL · BEFORE SAVE</small>
      <strong>compile_config</strong>
      <div><span>optimizer</span><b>Adam</b></div>
      <div><span>loss</span><b>mean_squared_error</b></div>
      <code>model.get_compile_config()</code>
    </div>
    <div className="compile-config-before">
      <small>BEFORE · SHARED DICTIONARY</small>
      <code>training_config = model._compile_config.config</code>
      <div><span>HDF5 metadata</span><i>↔</i><span>live model</span></div>
      <code>training_config.pop(&quot;optimizer&quot;)</code>
      <strong>.keras reload → RMSprop</strong>
    </div>
    <div className="compile-config-after">
      <small>AFTER · PRIVATE SERIALIZATION COPY</small>
      <code>training_config = config.copy()</code>
      <div className="compile-config-paths"><span><b>HDF5 COPY</b><i>optimizer removed</i></span><span><b>LIVE MODEL</b><i>optimizer = Adam</i></span></div>
      <strong>SAVE ≠ MUTATE</strong>
      <p>Torch · TensorFlow · JAX</p>
    </div>
  </div>;

  if (kind === 'trimmed-mean-boundary') return <div className="contribution-visual visual-trimmed-mean-boundary">
    <div className="trimmed-input-stage">
      <small>CLIENT UPDATES · EVEN COUNT</small>
      <div className="trimmed-values"><span>−4</span><span>−3</span><span>−2</span><span>−1</span><span>1</span><span>2</span><span>3</span><span>4</span></div>
      <div className="trimmed-beta"><span>beta</span><strong>0.5</strong><code>cut 50% from each tail</code></div>
      <p>8 updates · symmetric tails</p>
    </div>
    <div className="trimmed-before-stage">
      <small>BEFORE · EQUAL BOUNDARIES MISSED</small>
      <div><span>lowercut</span><strong>4</strong></div>
      <div><span>uppercut</span><strong>4</strong></div>
      <code>partitioned[4:4] → []</code>
      <strong>mean([]) → NaN</strong>
      <p>lowercut &gt; uppercut is false</p>
    </div>
    <div className="trimmed-after-stage">
      <small>AFTER · SHARED DOMAIN GUARD</small>
      <strong>0 ≤ beta &lt; 0.5</strong>
      <div className="trimmed-guard-grid"><span>ServerApp<small>FedTrimmedAvg</small></span><span>Legacy<small>FedTrimmedAvg</small></span><span>Helper<small>trim_mean</small></span><span>Helper<small>_trim_mean</small></span></div>
      <code>ValueError before np.partition</code>
      <p>−0.1 rejected · 0.5 rejected</p>
    </div>
  </div>;

  if (kind === 'sparse-svd-backend') return <div className="contribution-visual visual-sparse-svd">
    <div className="sparse-svd-input">
      <small>SPARSE INPUT · RANK DEFICIENT</small>
      <strong>A ∈ COO<sup>m×n</sup></strong>
      <div><span>shape</span><code>m ≠ n</code></div>
      <div><span>rank</span><code>r &lt; min(m,n)</code></div>
      <p>Robust PCA → singular-value thresholding</p>
    </div>
    <div className="sparse-svd-before">
      <small>BEFORE · BROKEN PATH</small>
      <code>tl.svd(A, full_matrices=False)</code>
      <strong>NO SPARSE SVD CONTRACT</strong>
      <div><span>λ ≈ 0</span><b>σ = √λ</b><b>1 / σ → NaN</b></div>
      <p>interface failure · unstable rank-deficient basis</p>
    </div>
    <div className="sparse-svd-after">
      <small>AFTER · SPARSE REDUCED SVD</small>
      <div className="sparse-svd-route"><span>FULL</span><b>dense SciPy SVD</b><span>REDUCED</span><b>sparse Gram matrix</b></div>
      <div className="sparse-svd-steps"><span>clip λ ≥ 0</span><span>masked 1 / σ</span><span>QR complete U or V</span></div>
      <strong>A ≈ U Σ Vᵀ</strong>
      <p>finite · reconstructable · orthonormal</p>
    </div>
  </div>;

  if (kind === 'memory-config-immutability') return <div className="contribution-visual visual-memory-config">
    <div className="memory-config-input">
      <small>CALLER-OWNED CONFIG</small>
      <div><span>memory</span><strong>Memory A</strong></div>
      <div><span>root_path</span><code>/agent/1</code></div>
      <div><span>scopes</span><code>[&quot;/team/&quot;, &quot;/&quot;]</code></div>
      <p>one dictionary · reusable input</p>
    </div>
    <div className="memory-config-before">
      <small>BEFORE · SHARED MAPPING</small>
      <div><b>VALIDATE 01</b><code>data.pop(&quot;memory&quot;)</code><span>scope → Memory A</span></div>
      <div><b>VALIDATE 02</b><code>memory = None</code><span>scope → unbound</span></div>
      <strong>INPUT CONSUMED</strong>
      <p>scopes rewritten · memory_kind inserted</p>
    </div>
    <div className="memory-config-after">
      <small>AFTER · PRIVATE VALIDATION COPY</small>
      <code>data = dict(data)</code>
      <div className="memory-copy-routes"><span>MemoryScope<br /><b>pop memory</b></span><span>MemorySlice<br /><b>normalize paths</b></span><span>legacy config<br /><b>infer kind</b></span></div>
      <div className="memory-reuse-result"><span><b>VALIDATE 01</b>Memory A</span><span><b>VALIDATE 02</b>Memory A</span></div>
      <strong>ORIGINAL CONFIG UNCHANGED</strong>
    </div>
  </div>;

  if (kind === 'encoded-drive-uri') return <div className="contribution-visual visual-encoded-drive-uri">
    <div className="uri-input-stage">
      <small>INPUT · FILE URI</small>
      <strong>file:///C%3A/Temp/example.md</strong>
      <div><span>%3A</span><i>percent-encoded colon</i></div>
      <code>parsed.path = /C%3A/Temp/example.md</code>
    </div>
    <div className="uri-before-stage">
      <small>BEFORE · DETECT TOO EARLY</small>
      <ol><li><b>01</b><span>DOS drive check</span><em>miss</em></li><li><b>02</b><span>url2pathname()</span><em>/C:/...</em></li><li><b>03</b><span>abspath()</span><em>prepend C:</em></li></ol>
      <code>{'C:\\C:\\Temp\\example.md'}</code>
      <strong>INVALID ARGUMENT</strong>
    </div>
    <div className="uri-after-stage">
      <small>AFTER · DECODE, THEN NORMALIZE</small>
      <code>path = url2pathname(parsed.path)</code>
      <div className="uri-drive-guard"><span>Windows</span><span>{'/ or \\'}</span><span>path[2] = :</span></div>
      <code>path = path[1:] → abspath(path)</code>
      <strong>{'C:\\Temp\\example.md'}</strong>
      <p>POSIX unchanged · UNC unchanged</p>
    </div>
  </div>;

  if (kind === 'lrn-channel-axis') return <div className="contribution-visual visual-lrn-channel-axis">
    <div className="lrn-input-stage">
      <small>LRN INPUT CONTRACT</small>
      <strong>[ N · C · D₁ … Dₙ ]</strong>
      <div><span><b>N</b>batch</span><span className="lrn-channel"><b>C</b>channel</span><span><b>D</b>spatial</span></div>
      <code>window = channels around c</code>
    </div>
    <div className="lrn-before-stage">
      <small>BEFORE · BATCH DRIVES CHANNEL</small>
      <code>for c in range(x.shape[0])</code>
      <div><span><b>N &lt; C</b><i>channels left at zero</i></span><span><b>N &gt; C</b><i>channel index out of range</i></span></div>
      <strong>BATCH ≠ CHANNEL</strong>
    </div>
    <div className="lrn-after-stage">
      <small>AFTER · CHANNEL-AXIS WINDOW</small>
      <code>channel_count = x.shape[1]</code>
      <code>sum(x[:, begin:end, ...]², axis=1)</code>
      <div><span>3D</span><span>4D</span><span>5D</span><span>4 DTYPES</span></div>
      <strong>EVERY CHANNEL NORMALIZED</strong>
    </div>
  </div>;

  if (kind === 'binary-rescoring') return <div className="contribution-visual visual-binary-rescoring">
    <div className="binary-byte-stage">
      <small>SIGNED BINARY · BYTE DOMAIN</small>
      <div className="binary-byte-pair"><span><b>PACKED</b><code>01101101</code><i>uint8 · 109</i></span><span><b>STORED</b><code>11101101</code><i>int8 · −19</i></span></div>
      <div className="binary-byte-paths"><span><em>BEFORE</em><code>astype(uint8)</code><b>237 · MSB FLIPPED</b></span><span><em>AFTER</em><code>int16 + 128</code><b>109 · BITS RESTORED</b></span></div>
    </div>
    <div className="binary-padding-stage">
      <small>NON-BYTE-ALIGNED DIMENSION</small>
      <strong>query_dim = 10</strong>
      <div className="binary-dimension-bits">{Array.from({ length: 16 }, (_, index) => <i className={index >= 10 ? 'is-padding' : ''} key={index}>{index >= 10 ? 'P' : index + 1}</i>)}</div>
      <div className="binary-shape-mismatch"><span><b>QUERY</b><code>[10]</code></span><em>≠</em><span><b>UNPACKED</b><code>[16]</code></span></div>
      <code className="binary-trim-code">unpackbits(...)[..., :query_dim]</code>
    </div>
    <div className="binary-recall-stage">
      <small>RECALL@5 · 200 DOCUMENTS</small>
      <div className="binary-recall-legend"><span>BEFORE</span><span>AFTER</span></div>
      <div className="binary-recall-row"><strong>×2</strong><span><i style={{ width: '48%' }}></i><b>0.48</b></span><span><i style={{ width: '66%' }}></i><b>0.66</b></span></div>
      <div className="binary-recall-row"><strong>×8</strong><span><i style={{ width: '28%' }}></i><b>0.28</b></span><span><i style={{ width: '98%' }}></i><b>0.98</b></span></div>
      <div className="binary-recall-row"><strong>×40</strong><span><i style={{ width: '24%' }}></i><b>0.24</b></span><span><i style={{ width: '100%' }}></i><b>1.00</b></span></div>
      <strong className="binary-recall-result">MORE CANDIDATES → CORRECT RANKING</strong>
    </div>
  </div>;

  if (kind === 'nullish-zero') return <div className="contribution-visual visual-nullish-zero">
    <div className="nullish-domain-stage"><small>MATH1 LINEAR CONTRACT</small><strong>temperature</strong><div><span>0</span><i></i><span>1.5</span></div><em>ZERO IS VALID</em><p>saved value · preset value · runtime value</p></div>
    <div className="nullish-before-stage"><small>BEFORE · TRUTHINESS FALLBACK</small><code>math1_temp = 0</code><strong>0 || 1</strong><div><span>loaded</span><b>1</b></div><em>VALUE SILENTLY CHANGED</em></div>
    <div className="nullish-after-stage"><small>AFTER · PRESENCE FALLBACK</small><strong>value ?? 1</strong><div><span><code>0 ?? 1</code><b>0</b></span><span><code>undefined ?? 1</code><b>1</b></span></div><em>PRESET + SAVED SETTINGS</em></div>
  </div>;

  if (kind === 'local-aba-gravity') return <div className="contribution-visual visual-contract-table" data-visual={kind}>
    <table>
      <caption>两个关节依次绕父坐标系的 x 轴转 +90°，重力在各自坐标系里指向哪里？</caption>
      <thead><tr><th scope="col">坐标系</th><th scope="col">旧实现<br />新建 Data</th><th scope="col">修复后<br />逐级旋转</th></tr></thead>
      <tbody>
        <tr><th scope="row">世界坐标系</th><td>−z（输入）</td><td>−z（输入）</td></tr>
        <tr><th scope="row">第一关节</th><td>−z</td><td>−y</td></tr>
        <tr><th scope="row">第二关节</th><td>−z</td><td>+z</td></tr>
      </tbody>
    </table>
  </div>;

  if (kind === 'aligned-map-base') return <div className="contribution-visual visual-aligned-map">
    <div className="aligned-map-input"><small>CONCRETE EIGEN TYPE</small><strong>Map&lt;RowVector,<br />Aligned16&gt;</strong><div><span>dynamic row</span><span>16-byte aligned</span></div><p>used by MatrixStackTpl::operator==</p></div>
    <div className="aligned-map-before"><small>BEFORE · GCC 10</small><strong>MapBase&lt;D, Level&gt;</strong><div><span>inheritance path A</span><span>inheritance path B</span></div><em>AMBIGUOUS BASE</em><code>no matching function</code></div>
    <div className="aligned-map-after"><small>AFTER · EXPRESSION CONTRACT</small><strong>MatrixBase&lt;D&gt;</strong><div><span>rows()</span><span>cols()</span><span>coeff</span></div><em>ONE DEDUCTION PATH</em><code>size check · exact compare</code></div>
  </div>;

  if (kind === 'path-rpe-pairs') return <div className="contribution-visual visual-path-rpe">
    <div className="rpe-axis-stage"><small>DETERMINISTIC STRAIGHT PATH</small><strong>delta = 2 m</strong><div>{[0, 1, 2, 3, 4].map((point) => <span key={point}><i></i><b>{point} m</b></span>)}</div><p>pose index follows distance on this test path</p></div>
    <div className="rpe-pair-stage rpe-pair-before"><small>BEFORE · START OMITTED</small><div className="rpe-pair-row"><span className="rpe-missed">0 → 2<em>MISSING</em></span><span>2 → 4<em>COUNTED</em></span></div><strong>1 PAIR</strong><p>initial trajectory error is absent from RPE statistics</p></div>
    <div className="rpe-pair-stage rpe-pair-after"><small>AFTER · COMPLETE COVERAGE</small><div className="rpe-pair-row"><span>0 → 2<em>COUNTED</em></span><span>2 → 4<em>COUNTED</em></span></div><strong>2 PAIRS</strong><p>ids = [0] · accumulate from pose 1</p></div>
  </div>;

  if (kind === 'token-axis-sampling') return <div className="contribution-visual visual-token-axis-sampling">
    <div className="token-input-stage"><small>VIT ACTIVATIONS</small><strong>[ L · B · N · D ]</strong><div><span><b>L</b>layer</span><span><b>B</b>batch</span><span className="token-axis"><b>N</b>token</span><span><b>D</b>embedding</span></div><code>sample_frac = 0.5</code></div>
    <div className="token-before-stage"><small>BEFORE · WRONG AXIS</small><code>rand(tokens.shape[:2])</code><div><span>B₀</span><span>B₀</span><span>B₂</span></div><strong>N stays unchanged</strong><p>batch reordered / duplicated</p></div>
    <div className="token-after-stage"><small>AFTER · TOKEN GATHER</small><code>argsort(..., dim=-1)[..., :k]</code><code>tokens.gather(-2, indices)</code><div><span>[ L · B ·</span><b>k</b><span>· D ]</span></div><strong>LEADING DIMS UNCHANGED</strong><p>actual loss = explicit token subset</p></div>
  </div>;

  if (kind === 'content-immutability') return <div className="contribution-visual visual-content-immutability">
    <div className="content-mutation-before"><small>BEFORE · READ WITH SIDE EFFECTS</small><strong>message.content</strong><code>&quot;hello&quot;</code><div><span>content_blocks</span><b>READ #1</b></div><code>[&#123;&quot;type&quot;: &quot;text&quot;, …&#125;]</code><em>SOURCE MUTATED</em></div>
    <div className="content-read-contract"><small>AFTER · DERIVED VIEW</small><div className="content-derive-flow"><span><b>SOURCE</b><code>message.content</code></span><i>→ local derive →</i><span><b>VIEW</b><code>content_blocks</code></span></div><div className="content-index-lift"><code>&#123; type: &quot;custom&quot;, index: 3 &#125;</code><span>copy · lift index</span><code>source keeps index ✓</code></div><strong>READ #1 = READ #2 · SOURCE UNCHANGED</strong></div>
  </div>;

  if (kind === 'caller-immutability') return <div className="contribution-visual visual-caller-immutability">
    <div className="caller-input-stage"><small>CALLER-OWNED CONFIG</small><strong>safety_settings</strong><div><span>HATE</span><b>BLOCK_ONLY_HIGH</b></div><code>id: config_A</code></div>
    <div className="caller-alias-stage"><small>BEFORE · SHALLOW COPY</small><div><code>result = kwargs.copy()</code><b>nested mapping</b><strong>config_A ↔ config_A</strong></div><span>apply defaults</span><em>CALLER MUTATED</em></div>
    <div className="caller-copy-stage"><small>AFTER · DETACHED MERGE</small><div className="caller-copy-flow"><span><b>INPUT</b><code>config_A</code></span><i>→ copy →</i><span><b>OUTPUT</b><code>config_B</code></span></div><div className="caller-contracts"><span>input unchanged ✓</span><span>identity differs ✓</span><span>defaults applied ✓</span></div><strong>NO SHARED MUTABLE STATE</strong></div>
  </div>;

  if (kind === 'reflection') return <div className="contribution-visual visual-reflection">
    <div className="visual-lane visual-lane-old"><small>BEFORE · 逐次反射</small><div><span>INT_MAX</span><i>↔</i><i>↔</i><i>↔</i><b>… 10⁹ 次</b></div><strong>O(N) + overflow risk</strong></div>
    <Arrow />
    <div className="visual-lane visual-lane-new"><small>AFTER · 周期映射</small><div><span>int64 coordinate</span><b>% period</b><em>valid index</em></div><strong>O(1)</strong></div>
  </div>;

  if (kind === 'routing') return <div className="contribution-visual visual-routing">
    <div className="route-source"><small>INPUT</small><strong>N embeddings</strong><span>K 是否已知？</span></div><div className="route-branches"><div><span>N &lt; 2048</span><strong>Spectral</strong><small>保留小样本效果</small></div><div><span>N ≥ 2048 · K known</span><strong>Normalized K-means</strong><small>O(N × K × D)</small></div><div><span>N ≥ 2048 · K unknown</span><strong>UMAP / HDBSCAN</strong><small>保留原有路径</small></div></div>
  </div>;

  if (kind === 'identity') return <div className="contribution-visual visual-identity">
    <div><small>BEFORE · LABEL AS ID</small><div className="identity-nodes"><span>Agent · search</span><span>Tool · search</span></div><Arrow /><strong className="identity-collision">search<br /><small>错误合并 / 自环</small></strong></div>
    <div><small>AFTER · IDENTITY + LABEL</small><div className="identity-result"><span><b>agent_01</b>label: search</span><i>→</i><span><b>tool_02</b>label: search</span></div><strong>两个实体，两个稳定 ID</strong></div>
  </div>;

  if (kind === 'adapter') return <div className="contribution-visual visual-adapter">
    <div className="adapter-state"><small>EXISTING STATE</small><strong>adapter: finance</strong><span>trained weights ✓</span></div><Arrow /><div className="adapter-gate"><small>UNIQUENESS GATE</small><strong>name exists?</strong><div><span>YES → ValueError</span><span>NO → mutate</span></div></div><Arrow /><div className="adapter-state"><small>FAILED REQUEST</small><strong>state_dict unchanged</strong><span>原配置对象保持不变</span></div>
  </div>;

  if (kind === 'axis') return <div className="contribution-visual visual-axis">
    <div className="axis-image"><span className="axis-box" /><b>x<small>gain_x</small></b><i>y<small>gain_y</small></i></div><div className="axis-equations"><small>INVERSE TRANSFORM</small><code>x₀ = (x - pad_x) / gain_x</code><code>y₀ = (y - pad_y) / gain_y</code><strong>两个轴分别还原</strong></div>
  </div>;

  if (kind === 'boundary') return <div className="contribution-visual visual-boundary">
    <div><small>BEFORE · HIGH EXCLUSIVE</small><div className="sample-grid"><i /><i /><i /><i className="miss" /><i /><i /><i /><i className="miss" /><i /><i /><i /><i className="miss" /><i className="miss" /><i className="miss" /><i className="miss" /><i className="miss" /></div><strong>右边 / 下边永远采不到</strong></div><Arrow /><div><small>AFTER · +1</small><div className="sample-grid sample-grid-fixed"><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /><i /></div><strong>完整、近似均匀覆盖</strong></div>
  </div>;

  if (kind === 'coordinate') return <div className="contribution-visual visual-coordinate">
    <div><small>GLOBAL COORDINATES</small><strong>≈ 10¹²</strong><span>乘积 ≈ 10²⁴<br />溢出 / 浮点消减</span></div><Arrow /><div className="coordinate-origin"><small>TRANSLATE</small><strong>p′ = p − origin</strong><span>float64 · local frame</span></div><Arrow /><div><small>LOCAL COMPUTE</small><strong>0 … 50,000</strong><span>求质心后加回 origin</span></div>
  </div>;

  if (kind === 'config') return <div className="contribution-visual visual-config">
    <div className="config-inputs"><span>CLI<br /><code>key=value</code></span><span>YAML<br /><code>&quot;key=value&quot;</code></span></div><Arrow /><div className="config-core"><small>SINGLE SOURCE OF TRUTH</small><strong>DICT_KEYS</strong><span>shared _configure()</span></div><Arrow /><div className="config-output"><span>model_args</span><span>gen_kwargs</span><span>metadata</span><strong>dict</strong></div>
  </div>;

  if (kind === 'jaxpr') return <div className="contribution-visual visual-jaxpr">
    <div><small>PRIVATE TRACE · JAX 0.11.1</small><div className="jaxpr-stack"><span>invars</span><b>closed const</b><b>dynamic x</b></div><div className="jaxpr-stack provenance"><span>provenance</span><b>x</b></div><strong className="mismatch">[2] ≠ [1]</strong></div><Arrow /><div><small>PUBLIC jax.make_jaxpr</small><div className="jaxpr-split"><span><small>consts</small>closed const</span><span><small>invars</small>dynamic x</span></div><strong>ClosedJaxpr 对齐</strong></div>
  </div>;

  if (kind === 'shared-state') return <div className="contribution-visual visual-shared-state">
    <div className="shared-state-before"><small>BEFORE · MUTABLE DEFAULT</small><div className="shared-instances"><span>Concept A</span><span>Concept B</span></div><div className="shared-container"><b>shared [] / set()</b><i>A.add(...) → B changed</i></div><strong>STATE LEAK</strong></div>
    <Arrow />
    <div className="shared-state-after"><small>AFTER · NONE SENTINEL</small><div className="fresh-containers"><span><b>Concept A</b><i>labels_A · set_A</i></span><span><b>Concept B</b><i>labels_B · set_B</i></span></div><strong>A ≠ B · ISOLATED</strong></div>
  </div>;

  if (kind === 'reshape-semantics') return <div className="contribution-visual visual-reshape-semantics">
    <div className="reshape-source"><small>ONNX RESHAPE</small><strong>Target Shape</strong><code>[ 0 · −1 · N ]</code><span>读取 allowzero 与字面值</span></div>
    <div className="reshape-routes">
      <div><span>allowzero = 0</span><strong>0 → input_dim[i]</strong><small>规范化后常量折叠</small></div>
      <div><span>allowzero = 1 · has 0</span><strong>0 stays literal 0</strong><small>ShapeExpr 保留零维输出</small></div>
      <div><span>no literal 0</span><strong>−1 keeps inference</strong><small>继续使用正常 Reshape 路径</small></div>
    </div>
  </div>;

  if (kind === 'quaternion') return <div className="contribution-visual visual-quaternion">
    <div className="quaternion-equivalence"><small>ROTATION EQUIVALENCE</small><div><span>q</span><i>≡</i><span>−q</span></div><strong>同一个 SO(3) 姿态</strong></div>
    <div className="quaternion-orbit" aria-hidden="true"><span>−1</span><i /><i /><i /><b>IDENTITY</b></div>
    <div className="quaternion-guard"><small>VECTOR NORM GUARD</small><code>‖(x, y, z)‖ ≈ 0</code><Arrow /><strong>(0, 0, 1, 0)</strong><span>FINITE CANONICAL ROTATION</span></div>
    <div className="quaternion-status"><span>BEFORE</span><b>NaN · NaN · NaN · 2π</b><span>AFTER</span><strong>0 · 0 · 1 · 0</strong></div>
  </div>;

  if (kind === 'tensor-layout') return <div className="contribution-visual visual-tensor-layout">
    <div className="tensor-layout-input"><small>TRANSPOSED BATCH</small><div className="tensor-shape"><span>3</span><span>2</span><span>3</span><span>16</span><span>16</span></div><strong>shape is valid</strong><code>stride is non-contiguous</code></div>
    <div className="tensor-layout-paths">
      <div className="tensor-view-path"><span>BEFORE</span><code>.view(-1, C, H, W)</code><strong>RuntimeError</strong><small>内存布局不兼容</small></div>
      <div className="tensor-reshape-path"><span>AFTER</span><code>.reshape(-1, C, H, W)</code><strong>6 × 3 × 16 × 16</strong><small>兼容时零复制，必要时物化</small></div>
    </div>
    <div className="tensor-layout-output"><small>JPEG KERNEL</small><div><i /><i /><i /><i /><i /><i /></div><Arrow /><strong>restore original shape</strong><code>[3, 2, 3, H′, W′]</code></div>
  </div>;

  if (kind === 'parallel-inputs') return <div className="contribution-visual visual-parallel-inputs">
    <div className="parallel-input-stack"><small>PARALLEL INPUTS</small><div className="parallel-input-row"><span>repo_ids</span><i>dataset_a</i><i>dataset_b</i><i>dataset_c</i><i className="orphan">dataset_d</i></div><div className="parallel-input-row"><span>roots</span><i>/a</i><i>/b</i><i>/c</i><b>missing</b></div></div>
    <div className="parallel-input-gate"><small>PUBLIC API BOUNDARY</small><code>len(repo_ids) == len(roots)</code><div><span>FALSE</span><Arrow /><strong>ValueError</strong></div><p>0 metadata loaded</p></div>
    <div className="parallel-input-result"><small>VALID REQUEST</small><div><span><b>A</b><i>/a</i></span><span><b>B</b><i>/b</i></span><span><b>C</b><i>/c</i></span><span><b>D</b><i>/d</i></span></div><strong>STRICT 1 : 1 AGGREGATION</strong></div>
  </div>;

  if (kind === 'operational-acceleration') return <div className="contribution-visual visual-operational-acceleration">
    <div className="accel-inputs"><small>OPERATIONAL INPUT</small><div><span><b>q</b><i>n joints</i></span><span><b>ẋ</b><i>6D velocity</i></span><span><b>w</b><i>6D wrench</i></span></div><p>Puma 560 · Panda 7-DoF</p></div>
    <div className="accel-kinematics"><small>ANALYTICAL KINEMATICS</small><div className="accel-recover"><code>q̇ = Jₐ⁺ ẋ</code><span>recover joint velocity</span></div><div className="accel-equation"><b>ẍ</b><i>=</i><code>J̇ₐ q̇</code><i>+</i><code>Jₐ q̈</code></div><div className="accel-components"><span>frame motion</span><span>joint dynamics</span></div><p><del>T · (J̇q̇ + Jq̈)</del><strong> no undefined T / J</strong></p></div>
    <div className="accel-output"><small>CARTESIAN OUTPUT</small><div className="accel-six-axis"><span>ẍ</span><span>ÿ</span><span>z̈</span><span>ω̇x</span><span>ω̇y</span><span>ω̇z</span></div><strong>shape = (6,)</strong><p>independent of joint count</p></div>
  </div>;

  if (kind === 'zenflow') return <div className="contribution-visual visual-zenflow">
    <div className="zenflow-config"><small>CONFIG BOUNDARY</small><div className="zenflow-ratio"><span>0</span><i><b /></i><span>1</span></div><code>0 &lt; topk_ratio &lt; 1</code><div className="zenflow-interval"><span>auto</span><b>OR</b><strong>update_interval ≥ 1</strong></div></div>
    <div className="zenflow-paths"><article><small>AUTO UPDATE</small><code>selected / ratio</code><code>unselected / (1 − ratio)</code><strong>两个除数都非零</strong></article><article><small>EXPLICIT UPDATE</small><code>micro_step // interval</code><strong>调度间隔始终有效</strong></article></div>
    <div className="zenflow-partition"><small>PER-PARTITION INVARIANT</small><div><span>50 columns</span><b>× 0.01</b><strong>→ 1 selected</strong></div><code>max(1, int(columns × ratio))</code><p><span>selection</span><i>=</i><span>index buffer</span><i>=</i><span>grad buffer</span></p></div>
  </div>;

  if (kind === 'obj-whitespace') return <div className="contribution-visual visual-obj-whitespace">
    <div className="obj-record">
      <small>OBJ FACE RECORD · MIXED WHITESPACE</small>
      <div className="obj-token-line"><b>f</b><span>1/1/1</span><i>⇥ TAB</i><span>2/2/1</span><i>↕ VT</i><span>3/3/1</span><i>↡ FF</i><span>4/4/1</span></div>
      <div className="obj-token-line"><b>f</b><span>1/1/1</span><i>SPACE × 2</i><span>2/2/1</span><i>↩ CONTINUE</i><span>3/3/1</span><i>↕ VT</i><span>4/4/1</span></div>
    </div>
    <div className="obj-parser-paths">
      <article className="obj-parser-before"><small>BEFORE · DOUBLE PARSING</small><code>stream &gt;&gt; token</code><b>+</b><code>ignore(..., &apos; &apos;)</code><strong>继续扫描，吞掉后续 token</strong></article>
      <article className="obj-parser-after"><small>AFTER · SINGLE EXTRACTION PATH</small><code>while (stream &gt;&gt; token)</code><div><span>SPACE</span><span>TAB</span><span>VT</span><span>FF</span></div><strong>每次只消费一个顶点 token</strong></article>
    </div>
    <div className="obj-face-output">
      <small>PARSED GEOMETRY</small>
      <div><span><b>FACE 01</b><i>1</i><i>2</i><i>3</i><i>4</i></span><span><b>FACE 02</b><i>1</i><i>2</i><i>3</i><i>4</i></span></div>
      <code>vertex / texture / normal ✓</code>
      <strong>2 faces · 4 vertices each</strong>
    </div>
  </div>;

  if (kind === 'empty-index') return <div className="contribution-visual visual-empty-index">
    <div className="empty-index-input">
      <small>EXHAUSTIVE SEARCH INPUT</small>
      <div className="query-batch"><span><b>Q</b><i>001</i></span><span><b>Q</b><i>···</i></span><span><b>Q</b><i>1000</i></span></div>
      <code>nq × d ≥ BLAS threshold</code>
      <div className="empty-database"><b>INDEX FLAT</b><strong>0</strong><span>database vectors · ny</span></div>
    </div>
    <div className="empty-index-paths">
      <article className="empty-path-before"><small>BEFORE · BLAS PATH</small><code>if (ny == 0) return;</code><div><span>D = 42</span><span>I = 99</span></div><strong>CALLER BUFFER UNTOUCHED</strong></article>
      <article className="empty-path-after"><small>AFTER · EMPTY INDEX ROUTE</small><code>res.sel || ny == 0 || below_threshold</code><div><span>TOP 1</span><span>HEAP</span><span>RESERVOIR</span></div><strong>RESULT HANDLER COMPLETES</strong></article>
    </div>
    <div className="empty-index-output">
      <small>OUTPUT CONTRACT · 2 METRICS × 3 HANDLERS</small>
      <div className="sentinel-row"><span>L2</span><code>+ FLOAT MAX</code><b>label −1</b></div>
      <div className="sentinel-row"><span>IP</span><code>− FLOAT MAX</code><b>label −1</b></div>
      <div className="empty-test-grid"><i /><i /><i /><i /><i /><i /></div>
      <strong>6 / 6 REGRESSION CASES PASS</strong>
    </div>
  </div>;

  if (kind === 'fixed-lag-pending') return <div className="contribution-visual visual-fixed-lag">
    <div className="lag-timeline">
      <small>TIME-ORDERED UPDATES · LAG = 1.0</small>
      <div className="lag-axis"><i /><span>t0</span><span>t1</span><span>t2</span><span>t3</span></div>
      <article><b>X0</b><div><strong>VALUE + PRIOR</strong><span>connected · clique ✓</span></div></article>
      <article className="lag-pending"><b>X1</b><div><strong>VALUE FIRST</strong><span>factor ∅ · clique ∅</span></div></article>
      <article><b>X2</b><div><strong>CLOCK ADVANCES</strong><span>X1 leaves lag window</span></div></article>
    </div>
    <div className="lag-classifier">
      <small>ACTIVE KEY SPLIT</small>
      <div><span>new factor keys</span><b>+</b><span>VariableIndex</span></div>
      <code>is key active?</code>
      <article className="lag-old-route"><span>BEFORE</span><strong>all expired → marginalizeLeaves</strong><i>clique required ✕</i></article>
      <article className="lag-new-route"><span>AFTER</span><strong>connected ≠ pending</strong><i>two safe lifecycles ✓</i></article>
    </div>
    <div className="lag-outcomes">
      <small>FIXED-LAG LIFECYCLE</small>
      <article className="lag-connect-outcome"><span>FACTOR ARRIVES IN WINDOW</span><div><b>X0</b><i>— factor —</i><b>X1</b></div><strong>CONNECT · OPTIMIZE · MARGINALIZE</strong></article>
      <article className="lag-reap-outcome"><span>STILL UNCONNECTED AT EXPIRY</span><div><b>X1</b><i>→</i><code>remove value</code><code>erase timestamp</code></div><strong>REAP DIRECTLY · NO BAYES CLIQUE</strong></article>
    </div>
  </div>;

  if (kind === 'gjk-simplex') return <div className="contribution-visual visual-gjk-simplex">
    <div className="gjk-cast-stage">
      <small>SHAPE CAST · CYLINDER → CAPSULE</small>
      <div className="gjk-shapes">
        <span className="gjk-cylinder"><i /></span>
        <b><i />CAST &lt; 1 CM</b>
        <span className="gjk-capsule"><i /></span>
      </div>
      <div className="gjk-cast-facts"><span><b>FRACTION</b><strong>0.0</strong></span><span><b>START</b><strong>TOUCHING</strong></span></div>
    </div>
    <div className="gjk-invalid-stage">
      <small>BEFORE · REJECTED POINT RETAINED</small>
      <div className="gjk-simplex-map gjk-simplex-invalid"><i className="gjk-edge edge-ab" /><i className="gjk-edge edge-bc" /><i className="gjk-edge edge-ca" /><span className="point-a">A</span><span className="point-b">B</span><span className="point-c">C<sup>×</sup></span></div>
      <code>mNumPoints still includes C</code>
      <div className="gjk-error-metric"><span>near-degenerate triangle</span><strong>7.24732 m</strong><b>FALSE PENETRATION</b></div>
    </div>
    <div className="gjk-restored-stage">
      <small>AFTER · PREVIOUS VALID SIMPLEX</small>
      <div className="gjk-pop-step"><span>C<sup>×</sup></span><code>--mNumPoints</code><b>REJECT</b></div>
      <div className="gjk-valid-simplex"><span>A</span><i /><span>B</span><strong>CONTACT RECONSTRUCTION</strong></div>
      <div className="gjk-result-metric"><span>penetration depth</span><strong>4.81e-6 m</strong><b>&lt; 1e-4 m · PASS</b></div>
    </div>
  </div>;

  if (kind === 'frustum-culling') return <div className="contribution-visual visual-frustum-culling">
    <div className="frustum-tensor-stage">
      <small>TENSOR LAYOUT · FACE_VERTS</small>
      <div className="frustum-tensor-shape"><span><b>F</b><i>FACE</i></span><span><b>3</b><i>VERTEX</i></span><span><b>3</b><i>XYZ</i></span></div>
      <article className="frustum-index-old"><span>BEFORE</span><code>face_verts[:, axis]</code><strong>selects one vertex · [F, xyz]</strong></article>
      <article className="frustum-index-new"><span>AFTER</span><code>face_verts[:, :, axis]</code><strong>selects one coordinate · [F, vertex]</strong></article>
    </div>
    <div className="frustum-plane-stage">
      <small>SIX-PLANE CULLING CONTRACT</small>
      <div className="frustum-frame"><span className="plane-left">L</span><span className="plane-right">R</span><span className="plane-top">T</span><span className="plane-bottom">B</span><span className="plane-near">N</span><span className="plane-far">F</span><div className="frustum-triangle"><i /><i /><i /><b /><b /><b /></div></div>
      <div className="frustum-rule"><span>v0</span><span>v1</span><span>v2</span><strong>all(dim=1)</strong></div>
      <p>只有三个顶点位于同一裁剪平面外，面片才会被删除。</p>
    </div>
    <div className="frustum-camera-stage">
      <small>PERSPECTIVE CAMERA GUARD</small>
      <div className="camera-plane"><b>CAMERA PLANE · Z = 0</b><i /><span className="camera-front">FRONT</span><span className="camera-behind">BEHIND</span><div className="straddling-face"><em>A</em><em>B</em><em>C</em><u /><u /></div></div>
      <article><span>all vertices in front?</span><code>xy_cullable = False</code><strong>DEFER TO Z CLIPPING</strong></article>
      <div className="frustum-oracle"><span><b>604</b> false positive</span><span><b>603</b> false negative</span><strong>FIX · 0 / 4096 MISMATCH</strong></div>
    </div>
  </div>;

  if (kind === 'kalman-state-indexing') return <div className="contribution-visual visual-kalman-state">
    <div className="kalman-layout-stage">
      <small>TWO MODES · TWO STATE LAYOUTS</small>
      <div className="kalman-layout-row is-3dof"><b>3DoF</b><span>x</span><span>y</span><strong>vx<sup>2</sup></strong><strong>vy<sup>3</sup></strong><span>ax</span><span>ay</span></div>
      <div className="kalman-layout-row is-6dof"><b>6DoF</b><span>x</span><span>y</span><span>z</span><strong>vx<sup>3</sup></strong><strong>vy<sup>4</sup></strong><span>vz</span></div>
      <p>相同接口，不代表状态向量拥有相同坐标。</p>
    </div>
    <div className="kalman-mismatch-stage">
      <small>BEFORE · 6DoF INDICES EVERYWHERE</small>
      <code>vx = state[3] · vy = state[4]</code>
      <div className="kalman-wrong-read"><span><b>vx</b><em>← y′</em></span><span><b>vy</b><em>← x″</em></span></div>
      <div className="kalman-failure-chain"><span>WRONG GUESS</span><i>→</i><span>ICP CORRECTION ↑</span><i>→</i><strong>REJECT</strong></div>
      <p>预测和校正同时把错位状态带入下一帧。</p>
    </div>
    <div className="kalman-fixed-stage">
      <small>AFTER · MODE-AWARE INDEX PAIR</small>
      <div className="kalman-mode-gate"><span>Force3DoF?</span><b>YES · [2,3]</b><b>NO · [3,4]</b></div>
      <div className="kalman-api-sequence"><span>INIT</span><i>→</i><span>PREDICT</span><i>→</i><span>CORRECT</span><i>→</i><span>NEXT GUESS</span></div>
      <code>filtered transform ≈ measured step</code>
      <strong>44 CI CHECKS · MULTI-PLATFORM ✓</strong>
    </div>
  </div>;

  if (kind === 'ui-lifecycle') return <div className="contribution-visual visual-ui-lifecycle">
    <div className="loop-config-stage">
      <small>REQUEST · DETECT MORE LOOP CLOSURES</small>
      <div className="loop-option-list">
        <article><span>INTRA-SESSION</span><b>OFF</b></article>
        <article><span>INTER-SESSION</span><b>OFF</b></article>
        <article><span>SELECTED NODES</span><b>0</b></article>
      </div>
      <strong className="loop-invalid-state">NO EXECUTABLE WORK</strong>
    </div>
    <div className="dialog-before-stage">
      <small>BEFORE · ALLOCATE THEN VALIDATE</small>
      <div className="orphan-dialog"><span>rtabmap-databaseViewer</span><i /><i /><strong>Cancel</strong></div>
      <div className="dialog-before-flow"><b>SHOW DIALOG</b><i>→</i><b>WARNING</b><i>→</i><b>RETURN</b></div>
      <strong className="orphan-status">1 ORPHANED WINDOW</strong>
    </div>
    <div className="dialog-after-stage">
      <small>AFTER · VALIDATE THEN ALLOCATE</small>
      <div className="lifecycle-gate"><span>OPTIONS VALID?</span><b>NO</b></div>
      <div className="lifecycle-safe-return"><span>warning</span><i>→</i><strong>RETURN · 0 DIALOGS</strong></div>
      <div className="lifecycle-valid-path"><span>YES</span><i>→</i><code>same 7 lines</code><i>→</i><strong>RUN</strong></div>
    </div>
  </div>;

  if (kind === 'matrix-codegen') return <div className="contribution-visual visual-matrix-codegen">
    <div className="matrix-symbolic-stage">
      <small>SYMBOLIC RETURN · MATRIX23</small>
      <div className="matrix-shape-grid"><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span><span>6</span></div>
      <div className="matrix-shape-meta"><span><b>ROWS</b>2</span><i>×</i><span><b>COLS</b>3</span></div>
      <strong>SHAPE · 2 × 3</strong>
    </div>
    <div className="matrix-flatten-stage">
      <small>BEFORE · ELEMENT COUNT ONLY</small>
      <code>SVector&lt;f64, 6&gt;</code>
      <div className="matrix-flat-cells"><i>1</i><i>4</i><i>2</i><i>5</i><i>3</i><i>6</i></div>
      <div className="matrix-lost-axes"><span>ROWS ?</span><span>COLS ?</span></div>
      <strong>2 × 3 → 6 × 1</strong>
    </div>
    <div className="matrix-typed-stage">
      <small>AFTER · SHAPE-AWARE FORMATTER</small>
      <div className="matrix-type-gate"><span>rows == 1<br />or cols == 1?</span><b>NO</b></div>
      <code>SMatrix&lt;f64, 2, 3&gt;</code>
      <div className="matrix-contract-pair"><span>RETURN SIGNATURE</span><i>＝</i><span>CONSTRUCTOR</span></div>
      <strong>2 BACKENDS · CARGO BUILD ✓</strong>
    </div>
  </div>;

  return <div className="contribution-visual visual-numeric">
    <div className="numeric-path"><small>COMMON PATH</small><strong>finite weights</strong><span>原向量化快速卷积</span><b>FAST</b></div><div className="numeric-condition"><span>padding?</span><span>Inf / NaN?</span></div><div className="numeric-path"><small>RARE PATH</small><strong>non-finite weights</strong><span>精确后处理 padding 区域</span><b>IEEE 754</b></div>
  </div>;
}
