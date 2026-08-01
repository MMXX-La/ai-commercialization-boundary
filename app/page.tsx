"use client";

import { useMemo, useState, type CSSProperties } from "react";

type Level = 1 | 2 | 3;
type SettingKey = "volume" | "ambiguity" | "risk" | "latency" | "privacy";

type Capability = {
  id: string;
  index: string;
  label: string;
  en: string;
  signal: string;
  thesis: string;
  scenario: string;
  buyer: string;
  outcome: string;
  barrier: string;
  modelRole: string;
  longTail: string;
  humanRole: string;
  delivery: string;
  pricing: string;
  proof: string;
  northStar: string;
  frontier: string;
  steps: [string, string, string];
  source: string;
};

const capabilities: Capability[] = [
  {
    id: "face",
    index: "01",
    label: "人脸识别",
    en: "FACE",
    signal: "看见一个人",
    thesis: "人脸不是一个识别问题，而是一笔信任交易。",
    scenario: "远程身份核验",
    buyer: "风控 / 安全 / 业务负责人",
    outcome: "更安全地放行真实用户，同时减少验证摩擦",
    barrier: "攻击风险、数据敏感、误拒绝与误通过的双重代价",
    modelRole: "检测、比对、搜索、活体等稳定且高频的感知任务",
    longTail: "异常行为解释、材料关联与复杂风险线索",
    humanRole: "高风险交易、低置信度结果与申诉复核",
    delivery: "API + SDK；高敏感场景转向端侧或私有部署",
    pricing: "按核验次数、终端授权或私有化许可收费",
    proof: "通过率、攻击拦截与用户放弃率之间的平衡",
    northStar: "安全完成的身份核验数",
    frontier: "从返回相似度，走向为一次可信交易负责",
    steps: ["组合活体与风控", "降低真实用户误拒绝", "嵌入开户、通行与签约流程"],
    source: "https://cloud.baidu.com/doc/FACE/index.html",
  },
  {
    id: "speech",
    index: "02",
    label: "语音识别",
    en: "SPEECH",
    signal: "听懂一段声音",
    thesis: "转写是信息的入口，行动才是信息的出口。",
    scenario: "客服与销售会话分析",
    buyer: "客服运营 / 销售管理 / 内容平台",
    outcome: "让每一次对话可检索、可分析，并触发下一步动作",
    barrier: "噪声、口音、行业词和实时性让演示效果难以复制",
    modelRole: "流式转写、说话人区分与行业词识别",
    longTail: "意图判断、摘要、问题归因与下一步建议",
    humanRole: "争议会话、服务投诉与高价值客户判断",
    delivery: "实时 API、文件转写与行业词自训练",
    pricing: "按时长、并发量或年度资源包收费",
    proof: "减少多少整理时间，以及质检覆盖率提高多少",
    northStar: "被业务真正消费的有效会话时长",
    frontier: "从留下文字，走向推动一次对话产生结果",
    steps: ["转写后自动归因", "生成工单与跟进动作", "沉淀行业会话模板"],
    source: "https://cloud.baidu.com/product/SPEECH/tui02.html",
  },
  {
    id: "ocr",
    index: "03",
    label: "文字识别",
    en: "OCR",
    signal: "读出一行文字",
    thesis: "字符被读出来不值钱，字符不必再被录一遍才值钱。",
    scenario: "票据与证照自动录入",
    buyer: "财务 / 运营 / 审核团队",
    outcome: "把图片里的信息变成能进入业务系统的数据",
    barrier: "通用识别同质化，复杂版式与低质图片拖高人工复核",
    modelRole: "文字定位、识别、版面与标准卡证字段抽取",
    longTail: "非标准字段理解、跨页关系与模糊内容补全",
    humanRole: "缺失字段、关键信息冲突与低质量图片",
    delivery: "云端 API、定制模板或本地化部署",
    pricing: "按页、按次、QPS资源或行业模板收费",
    proof: "无需人工二次录入的页面比例",
    northStar: "无需返工的有效数据页数",
    frontier: "从识别字符，走向消灭一次人工录入",
    steps: ["聚焦高价值票据", "补上字段校验", "直连财务与运营系统"],
    source: "https://cloud.baidu.com/product/OCR/general",
  },
  {
    id: "document",
    index: "04",
    label: "文档分析",
    en: "DOC AI",
    signal: "理解一份材料",
    thesis: "文档不是一页纸，而是一段尚未完成的业务流程。",
    scenario: "合同与理赔材料处理",
    buyer: "法务 / 采购 / 保险运营",
    outcome: "完成抽取、校验、审查与异常复核，而不只解析版面",
    barrier: "文档结构多变，关键风险分散，最终责任不能交给概率",
    modelRole: "版面解析、表格识别、固定字段与高频文档处理",
    longTail: "条款理解、跨页关联、合同风险与非模板文档",
    humanRole: "高风险决策、责任确认与模型无法解释的异常",
    delivery: "在线工具 + API + 私有化的一体化产品",
    pricing: "按文档量、功能模块、席位或企业项目收费",
    proof: "自动处理率提高，同时关键错误不增加",
    northStar: "端到端完成的有效文档任务数",
    frontier: "从解析一份文件，走向完成一段文档工作",
    steps: ["大小模型分层处理", "加入规则与人工复核", "进入合同、招采与理赔主流程"],
    source: "https://cloud.baidu.com/product/textmind.html",
  },
  {
    id: "translation",
    index: "05",
    label: "机器翻译",
    en: "MT",
    signal: "跨过一种语言",
    thesis: "翻译的终点不是另一种语言，而是另一端的业务继续发生。",
    scenario: "跨境客服与内容本地化",
    buyer: "全球化业务 / 客服 / 内容运营",
    outcome: "让商品、服务和沟通以一致口径进入更多市场",
    barrier: "通用翻译价格透明，但术语、格式和上下文决定能否商用",
    modelRole: "高频句段翻译、固定语向与术语约束",
    longTail: "上下文消歧、风格统一与复杂文档理解",
    humanRole: "品牌表达、法律文本与关键对外内容终审",
    delivery: "API、文档翻译与企业术语定制",
    pricing: "按字符量、语种包、并发或企业服务收费",
    proof: "人工改写率下降，跨境内容上线速度提高",
    northStar: "无需人工重译的有效字符数",
    frontier: "从翻译一句话，走向让跨境业务不中断",
    steps: ["沉淀企业术语库", "打通文档与音视频", "嵌入客服和内容工作台"],
    source: "https://cloud.baidu.com/doc/MT/index.html",
  },
];

const controlDefinitions: Array<{
  key: SettingKey;
  label: string;
  hint: string;
  options: [string, string, string];
}> = [
  { key: "volume", label: "调用密度", hint: "任务一天发生多少次？", options: ["低频", "稳定", "高频"] },
  { key: "ambiguity", label: "输入不确定性", hint: "长尾情况有多少？", options: ["固定", "多变", "长尾"] },
  { key: "risk", label: "出错代价", hint: "错一次会发生什么？", options: ["可回退", "影响效率", "影响业务"] },
  { key: "latency", label: "实时要求", hint: "结果需要多快？", options: ["可等待", "秒级", "实时"] },
  { key: "privacy", label: "数据敏感度", hint: "数据能否离开现场？", options: ["一般", "敏感", "必须本地"] },
];

const evolution = [
  {
    year: "2018",
    title: "AI To B 成为组织命题",
    text: "智能云开始同时承载云与 AI To B。技术不再只证明自己能做什么，也要回答客户为什么需要。",
    href: "https://so.baidu.com/m/news/gsxw/2669.html",
  },
  {
    year: "2019",
    title: "能力被开放为产品",
    text: "语音、视觉、语言等能力通过平台交给开发者。模型第一次拥有了调用量、价格和客户。",
    href: "https://ir.baidu.com/static-files/70a16144-a09f-455f-8dd6-92cdd53ba652",
  },
  {
    year: "2022",
    title: "从能力深入产业",
    text: "云与 AI 走向行业核心场景。竞争不只发生在效果榜单，也发生在交付、稳定和业务理解里。",
    href: "https://cloud.baidu.com/news/detail.html?newsId=093e40f6-46de-40e4-a679-4ad7870ca520",
  },
  {
    year: "NOW",
    title: "大小模型走向任务协同",
    text: "智能文档等产品开始融合大小模型。模型边界变模糊，客户结果反而成为更清晰的产品边界。",
    href: "https://cloud.baidu.com/product/textmind.html",
  },
];

function CapabilityTabs({
  activeId,
  onChange,
  compact = false,
}: {
  activeId: string;
  onChange: (id: string) => void;
  compact?: boolean;
}) {
  return (
    <div className={compact ? "capability-tabs compact" : "capability-tabs"} role="tablist" aria-label="选择AI能力">
      {capabilities.map((capability) => (
        <button
          key={capability.id}
          type="button"
          role="tab"
          aria-selected={activeId === capability.id}
          className={activeId === capability.id ? "capability-tab active" : "capability-tab"}
          onClick={() => onChange(capability.id)}
        >
          <span>{capability.index}</span>
          {compact ? capability.label : <><strong>{capability.label}</strong><small>{capability.en}</small></>}
        </button>
      ))}
    </div>
  );
}

export default function Home() {
  const [activeId, setActiveId] = useState("document");
  const [settings, setSettings] = useState<Record<SettingKey, Level>>({
    volume: 3,
    ambiguity: 3,
    risk: 3,
    latency: 2,
    privacy: 2,
  });

  const active = capabilities.find((item) => item.id === activeId) ?? capabilities[3];

  const route = useMemo(() => {
    const { volume, ambiguity, risk, latency, privacy } = settings;
    let architecture = "专用模型主导";
    let note = "标准任务足够清晰。让轻量、稳定的模型把高频工作做到底。";

    if (privacy === 3 && ambiguity <= 2) {
      architecture = "端侧 / 私有专用模型";
      note = "数据边界比模型上限更重要。先让任务在现场可靠完成。";
    } else if (ambiguity >= 2 && (volume >= 2 || risk >= 2)) {
      architecture = "大小模型混合编排";
      note = "让专用模型守住成本和速度，让大模型只处理它真正擅长的长尾。";
    } else if (ambiguity === 3 && volume === 1) {
      architecture = "大模型增强";
      note = "任务低频但复杂，理解力比单位调用成本更决定成败。";
    } else if (risk === 3) {
      architecture = "专用模型 + 强校验";
      note = "高风险场景里，模型负责提效，规则与人负责最终责任。";
    }

    const deployment = privacy === 3
      ? "私有化 / 离线 SDK"
      : latency === 3
        ? "实时 API + 边缘推理"
        : volume === 3
          ? "API 资源包 + 弹性并发"
          : "在线试用 → 标准 API";

    return { architecture, note, deployment };
  }, [settings]);

  const setLevel = (key: SettingKey, value: Level) => {
    setSettings((current) => ({ ...current, [key]: value }));
  };

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#top" aria-label="返回首页">
          <span className="brand-mark">B</span>
          <span>边界实验室</span>
        </a>
        <nav aria-label="页面导航">
          <a href="#business">业务理解</a>
          <a href="#router">任务路由</a>
          <a href="#growth">增长边界</a>
          <a href="#plan">90天</a>
        </nav>
        <span className="research-stamp">公开研究 · 2026</span>
      </header>

      <section className="hero section-shell" id="top">
        <div className="hero-copy">
          <div className="eyebrow"><span>AFTER TWO INTERVIEWS</span><span>一份尚待验证的业务理解</span></div>
          <h1>
            AI 商业化的边界，<br />
            不在模型有多大，<br />
            <em>在问题消失了多少。</em>
          </h1>
          <p className="hero-lead">
            基于人脸识别、语音识别、文字识别、文档分析与机器翻译，
            我试着回答两个问题：大小模型应该如何协同，以及一项已经成立的业务，下一步还能往哪里长。
          </p>
          <div className="hero-actions">
            <a className="primary-button" href="#router">进入任务路由器 <span>↘</span></a>
            <a className="text-link" href="#business">先看我的业务理解</a>
          </div>
        </div>

        <div className="hero-system" aria-label="从信号到业务价值的路径">
          <div className="system-label"><span>MODEL INPUT</span><span>BUSINESS OUTPUT</span></div>
          <div className="signal-stack">
            {capabilities.map((capability, index) => (
              <div className="signal-row" key={capability.id} style={{ "--delay": `${index * 0.12}s` } as CSSProperties}>
                <span className="signal-dot" />
                <span>{capability.en}</span>
                <i />
                <strong>{capability.signal}</strong>
              </div>
            ))}
          </div>
          <div className="system-turn">
            <span>不是交付一个结果字段</span>
            <b>→</b>
            <strong>而是完成一个业务任务</strong>
          </div>
          <div className="value-cell">
            <small>THE UNIT OF VALUE</small>
            <strong>Task Done</strong>
            <p>客户不为能力存在付费，<br />只为问题持续消失付费。</p>
          </div>
        </div>
      </section>

      <section className="manifesto-strip" aria-label="核心判断">
        <p>模型解决识别，产品建立信任，商业化让价值重复发生。</p>
        <span>01 — THESIS</span>
      </section>

      <section className="section-shell business-section" id="business">
        <div className="section-heading">
          <span className="section-number">01</span>
          <div>
            <p className="kicker">我看到的不是五个模型</p>
            <h2>而是一条不断靠近<br />客户结果的产品路径。</h2>
          </div>
          <p className="section-intro">
            技术进步是纵轴，离业务结果的距离是横轴。真正的产品化，不是让能力列表越来越长，
            而是让客户需要自己补完的那一段越来越短。
          </p>
        </div>

        <div className="evolution-grid">
          {evolution.map((item, index) => (
            <article className="evolution-card" key={item.year}>
              <div className="evolution-top"><span>{item.year}</span><i>{String(index + 1).padStart(2, "0")}</i></div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <a href={item.href} target="_blank" rel="noreferrer">查看公开来源 ↗</a>
            </article>
          ))}
        </div>

        <div className="reading-note">
          <span className="tag fact">公开事实</span>
          <p>公开产品已经从单一 API 延伸到 SDK、私有化与场景产品；智能文档分析进一步覆盖抽取、审查、比对和格式转换。</p>
          <span className="tag judgment">我的判断</span>
          <p>模型的边界正在变模糊，客户任务反而正在成为更清晰的产品边界。</p>
        </div>
      </section>

      <section className="router-section" id="router">
        <div className="section-shell">
          <div className="section-heading light">
            <span className="section-number">02</span>
            <div>
              <p className="kicker">大小模型不是新旧交替</p>
              <h2>它们是同一个任务里，<br />不同成本的分工。</h2>
            </div>
            <p className="section-intro">
              企业不需要最强的模型，需要的是在效果、成本、延迟和安全约束下，完成任务的最低总成本组合。
            </p>
          </div>

          <div className="router-frame">
            <div className="router-controls">
              <div className="router-title-row">
                <span>01 / 选择能力</span>
                <strong>{active.en}</strong>
              </div>
              <CapabilityTabs activeId={activeId} onChange={setActiveId} compact />

              <div className="router-title-row second">
                <span>02 / 描述任务</span>
                <small>没有最好的模型，只有更诚实的约束。</small>
              </div>
              <div className="control-list">
                {controlDefinitions.map((control) => (
                  <div className="control-row" key={control.key}>
                    <div>
                      <strong>{control.label}</strong>
                      <small>{control.hint}</small>
                    </div>
                    <div className="level-options" role="group" aria-label={control.label}>
                      {control.options.map((option, optionIndex) => {
                        const level = (optionIndex + 1) as Level;
                        return (
                          <button
                            key={option}
                            type="button"
                            aria-pressed={settings[control.key] === level}
                            className={settings[control.key] === level ? "selected" : ""}
                            onClick={() => setLevel(control.key, level)}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="router-result" aria-live="polite">
              <div className="result-head">
                <span>ROUTING RESULT</span>
                <i className="live-dot" />
              </div>
              <p className="scenario-label">以「{active.scenario}」为例</p>
              <h3>{route.architecture}</h3>
              <p className="route-note">{route.note}</p>

              <div className="model-lanes">
                <article>
                  <span>专用模型</span>
                  <strong>守住基本盘</strong>
                  <p>{active.modelRole}</p>
                </article>
                <article>
                  <span>大模型</span>
                  <strong>处理不确定</strong>
                  <p>{active.longTail}</p>
                </article>
                <article>
                  <span>规则与人</span>
                  <strong>承担最终责任</strong>
                  <p>{active.humanRole}</p>
                </article>
              </div>

              <div className="commercial-output">
                <div><small>建议交付</small><strong>{route.deployment}</strong></div>
                <div><small>价值证明</small><strong>{active.proof}</strong></div>
                <div><small>北极星指标</small><strong>{active.northStar}</strong></div>
              </div>
              <p className="result-bottom-line">未来客户买的不是大模型或小模型，而是一个满足 SLA 的业务任务。</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell capability-section" id="capabilities">
        <div className="section-heading">
          <span className="section-number">03</span>
          <div>
            <p className="kicker">五种能力，五条价值路径</p>
            <h2>从技术输出，<br />走到客户结果。</h2>
          </div>
          <p className="section-intro">
            每种能力的商业化起点不同，但都要跨过同一道门：从“我能识别什么”，变成“我替客户完成什么”。
          </p>
        </div>

        <CapabilityTabs activeId={activeId} onChange={setActiveId} />

        <div className="capability-detail" key={active.id}>
          <div className="detail-thesis">
            <span>{active.index} / {active.en}</span>
            <h3>{active.thesis}</h3>
            <p>{active.frontier}</p>
            <a href={active.source} target="_blank" rel="noreferrer">产品公开资料 ↗</a>
          </div>
          <div className="detail-grid">
            <article><small>典型买方</small><strong>{active.buyer}</strong></article>
            <article><small>客户结果</small><strong>{active.outcome}</strong></article>
            <article><small>商业化阻力</small><strong>{active.barrier}</strong></article>
            <article><small>建议收费</small><strong>{active.pricing}</strong></article>
          </div>
          <div className="frontier-steps">
            {active.steps.map((step, index) => (
              <div key={step}><span>0{index + 1}</span><strong>{step}</strong></div>
            ))}
          </div>
        </div>
      </section>

      <section className="growth-section" id="growth">
        <div className="section-shell">
          <div className="section-heading light">
            <span className="section-number">04</span>
            <div>
              <p className="kicker">如果商业化已经成立</p>
              <h2>下一步不是喊得更响，<br />而是让边界再向外一步。</h2>
            </div>
            <p className="section-intro">
              一项任务只有在客户价值覆盖采购成本、同时收入覆盖厂商成本时，才落在商业化边界之内。
            </p>
          </div>

          <div className="frontier-visual">
            <div className="frontier-axis vertical"><span>客户价值</span></div>
            <div className="frontier-axis horizontal"><span>可承受成本</span></div>
            <div className="frontier-zone old-zone"><span>今天能做</span></div>
            <div className="frontier-zone new-zone"><span>下一段增长</span></div>
            <div className="frontier-point point-a"><i />标准任务</div>
            <div className="frontier-point point-b"><i />高价值流程</div>
            <div className="frontier-point point-c"><i />过去不经济的长尾</div>
            <div className="frontier-annotation value"><span>↑</span>向上：完成更值钱的任务</div>
            <div className="frontier-annotation cost"><span>→</span>向右：降低单位处理成本</div>
          </div>

          <div className="growth-judgments">
            <article>
              <span className="judgment-index">A</span>
              <p className="kicker">提高价值上限</p>
              <h3>从识别走向决策与行动</h3>
              <p>补齐校验、复核、工作流和系统写入。越接近客户结果，越有机会提高客单价与续费。</p>
            </article>
            <article>
              <span className="judgment-index">B</span>
              <p className="kicker">降低成本下限</p>
              <h3>让过去不经济的任务也成立</h3>
              <p>用模型路由、配置模板与伙伴交付降低成本。降本不是增长的尾声，而是新市场的开场。</p>
            </article>
            <article>
              <span className="judgment-index">C</span>
              <p className="kicker">增加分发密度</p>
              <h3>让能力藏进客户已有的产品</h3>
              <p>通过 ISV、硬件厂商和行业方案伙伴，把一次主动购买变成无感使用与持续调用。</p>
            </article>
          </div>

          <div className="growth-formula">
            <span>HEALTHY GROWTH</span>
            <strong>场景数</strong><i>×</i><strong>生产转化</strong><i>×</i><strong>任务渗透</strong><i>×</i><strong>续费增购</strong><i>−</i><strong>交付成本</strong>
          </div>
        </div>
      </section>

      <section className="section-shell metric-section">
        <div className="metric-intro">
          <span className="section-number">05</span>
          <p className="kicker">数据应该跟着价值走</p>
          <h2>调用量证明模型被碰过，<br />任务完成量才证明产品被需要。</h2>
        </div>
        <div className="metric-funnel">
          <article><span>01 / REACH</span><h3>找到对的问题</h3><p>有效场景线索数<br />预算与业务负责人明确率</p></article>
          <article><span>02 / PROVE</span><h3>证明可以工作</h3><p>客户样本通过率<br />PoC 到生产转化率</p></article>
          <article><span>03 / USE</span><h3>进入主要流程</h3><p>成功任务完成量<br />人工接管与返工率</p></article>
          <article><span>04 / GROW</span><h3>让价值重复</h3><p>续费与增购率<br />单任务毛利与交付周期</p></article>
        </div>
      </section>

      <section className="plan-section" id="plan">
        <div className="section-shell">
          <div className="section-heading">
            <span className="section-number">06</span>
            <div>
              <p className="kicker">如果有机会加入团队</p>
              <h2>前90天，我不会急着<br />给业务一个答案。</h2>
            </div>
            <p className="section-intro">
              我会先找到增长真正卡住的位置。因为运营不是把动作做满，而是把最关键的变量推过去。
            </p>
          </div>

          <div className="plan-grid">
            <article>
              <span className="day">DAY 01—30</span>
              <h3>看见真实漏斗</h3>
              <p>梳理五类产品的客户、场景、价格、交付形态与渠道；访谈销售、产品和客户成功，确认增长断点。</p>
              <ul><li>市场与竞品地图</li><li>试用—PoC—生产漏斗</li><li>客户流失原因样本</li></ul>
            </article>
            <article>
              <span className="day">DAY 31—60</span>
              <h3>把判断变成实验</h3>
              <p>选择一个有流量、有数据也有业务价值的场景，建立标准评测、价值证明和转化材料。</p>
              <ul><li>客户样本评测模板</li><li>ROI 与销售话术</li><li>一个可归因增长实验</li></ul>
            </article>
            <article>
              <span className="day">DAY 61—90</span>
              <h3>把成功变成复制</h3>
              <p>验证方案能否被第二类客户、第二个渠道或第二个部门复用，并计算收入之外的交付成本。</p>
              <ul><li>行业方案标准化</li><li>伙伴联合推广机制</li><li>续费与增购看板</li></ul>
            </article>
          </div>
        </div>
      </section>

      <section className="questions-section">
        <div className="section-shell questions-grid">
          <div>
            <span className="tag hypothesis">待验证假设</span>
            <h2>我不会假装知道<br />团队内部的答案。</h2>
            <p>但我想先把值得问的问题带来。</p>
          </div>
          <ol>
            <li><span>01</span><p>当前增长最大的损耗，发生在获客、测试、接入，还是从 PoC 进入生产？</p></li>
            <li><span>02</span><p>五类能力中，哪些组合最容易在同一客户内产生增购？</p></li>
            <li><span>03</span><p>大模型目前扩大了可处理任务边界，还是先增加了单位成本？</p></li>
            <li><span>04</span><p>哪些场景应该由团队直接做，哪些更适合交给生态伙伴？</p></li>
          </ol>
        </div>
      </section>

      <footer className="site-footer">
        <div>
          <span className="brand-mark">B</span>
          <p>一份基于两轮面试与公开资料的业务思考。<br />事实有来源，判断有边界，假设等待验证。</p>
        </div>
        <div className="footer-sources">
          <span>PUBLIC SOURCES</span>
          <a href="https://cloud.baidu.com/products/index.html/" target="_blank" rel="noreferrer">百度智能云产品目录</a>
          <a href="https://cloud.baidu.com/doc/AI_REFERENCE/s/Im3zhy4w6" target="_blank" rel="noreferrer">AI开放能力接入指南</a>
          <a href="https://cloud.baidu.com/product/textmind.html" target="_blank" rel="noreferrer">智能文档分析平台</a>
          <a href="https://ir.baidu.com/static-files/7004dcea-6dcf-4a4d-be0d-f6fa1eb2695f" target="_blank" rel="noreferrer">百度2025年度财报</a>
        </div>
        <p className="footer-line">增长不是把已有答案放大，而是找到那个仍值得回答的问题。</p>
      </footer>
    </main>
  );
}
