import {
  ArrowRight,
  BadgeCheck,
  Bot,
  BrainCircuit,
  ClipboardCheck,
  Factory,
  FileSearch,
  Gauge,
  GraduationCap,
  HardDrive,
  LayoutDashboard,
  Lightbulb,
  PackageSearch,
  Radar,
  ScanSearch,
  Settings2,
  ShieldCheck,
  Shirt,
  Sparkles,
  Target,
  TrendingUp,
  Wrench,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import AutomationWorkflow from './components/AutomationWorkflow';
import ContentCommerceCenter from './components/ContentCommerceCenter';
import CoreCase from './components/CoreCase';
import DouyinOperationsSection from './components/DouyinOperationsSection';

type NavItem = {
  label: string;
  href: string;
};

type CardItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

type SolutionItem = {
  title: string;
  scene: string;
  problem: string;
  value: string;
  icon: LucideIcon;
};

type RoleItem = {
  title: string;
  responsibility: string;
  deliverable: string;
  checkpoint: string;
  icon: LucideIcon;
};

const navItems: NavItem[] = [
  { label: '平台能力', href: '#capabilities' },
  { label: '解决方案', href: '#solutions' },
  { label: '核心案例', href: '#core-case' },
  { label: '抖音运营', href: '#douyin-operations' },
  { label: '流程编排', href: '#workflow-orchestration' },
  { label: '技术架构', href: '#architecture' },
  { label: '应用行业', href: '#industries' },
];

const painPoints: CardItem[] = [
  { title: '订单多变，排产复杂', description: '多品种、小批量、快交付并存，人工排产难以兼顾效率与稳定性。', icon: PackageSearch },
  { title: '质检依赖人工，漏检率高', description: '检测标准难统一，重复性缺陷容易漏判或晚发现。', icon: FileSearch },
  { title: '工艺经验依赖老师傅，难以复制', description: '关键参数和经验靠人记忆，跨班组和跨工厂复用困难。', icon: GraduationCap },
  { title: '设备故障发现滞后，停机损失大', description: '设备状态缺少预测与预警，异常常在停机后才被确认。', icon: Wrench },
  { title: '质量问题难追溯，原因定位慢', description: '订单、设备、工艺、检测数据分散，根因分析链条不完整。', icon: Target },
  { title: '生产数据分散，无法形成闭环', description: 'ERP、MES、设备、检测和文件系统彼此割裂，难以统一编排。', icon: HardDrive },
];

const capabilities: CardItem[] = [
  { title: 'AI 生成与设计辅助', description: '快速生成方案、图样、工艺思路与客户可视化提案。', icon: Sparkles },
  { title: 'AI 视觉质检', description: '自动识别缺陷、偏差与异常，提升检测一致性。', icon: ScanSearch },
  { title: 'AI 工艺参数推荐', description: '基于历史工艺与订单条件给出更稳的参数建议。', icon: Settings2 },
  { title: 'AI 设备预测维护', description: '结合传感器与设备日志预测潜在故障，减少停机。', icon: Radar },
  { title: 'AI 生产排程优化', description: '面向订单波动、设备约束和产能负荷动态调整排程。', icon: TrendingUp },
  { title: 'AI 工业知识助手', description: '把文档、经验和案例沉淀为可问答、可执行的知识入口。', icon: BrainCircuit },
  { title: 'AI 能耗优化', description: '识别高耗能环节，辅助优化设备启停与工艺路径。', icon: Gauge },
  { title: 'AI 缺陷原因分析', description: '从工艺、设备、材料和环境多维度定位质量根因。', icon: Lightbulb },
];

const solutions: SolutionItem[] = [
  {
    title: 'AI 设计到生产闭环',
    scene: '面向定制化制造、打样与柔性生产。',
    problem: '设计输出难快速进入标准化生产流程。',
    value: '缩短从创意到交付的路径，减少中间断点。',
    icon: Sparkles,
  },
  {
    title: 'AI 视觉质检工作站',
    scene: '适用于表面缺陷、图案偏差和外观一致性检测。',
    problem: '人工目检成本高且标准不稳定。',
    value: '提升检出率与一致性，降低漏检风险。',
    icon: ScanSearch,
  },
  {
    title: 'AI 工艺参数推荐',
    scene: '用于多材料、多设备、多产品工艺场景。',
    problem: '工艺调参依赖经验，试错成本高。',
    value: '缩短工艺摸索周期，提高首件成功率。',
    icon: Settings2,
  },
  {
    title: 'AI 设备预测性维护',
    scene: '适用于关键生产设备和连续运行设备。',
    problem: '故障发现滞后，计划外停机损失大。',
    value: '提前预警异常，降低停机与维修成本。',
    icon: Wrench,
  },
  {
    title: 'AI 生产排程助手',
    scene: '面向多订单、多工序、多设备的动态排产。',
    problem: '排程冲突多，交付压力下调整频繁。',
    value: '提升资源利用率与交付稳定性。',
    icon: TrendingUp,
  },
  {
    title: 'AI 工业知识助手',
    scene: '适用于售前、工艺、生产、质检和售后支持。',
    problem: '知识分散在人和文档里，调用效率低。',
    value: '让经验知识可检索、可追问、可复用。',
    icon: BrainCircuit,
  },
  {
    title: 'AI 能耗优化',
    scene: '适用于高能耗工段和多设备协同生产场景。',
    problem: '能耗异常难识别，优化动作缺少依据。',
    value: '辅助降低单位产出能耗，支撑绿色制造。',
    icon: Gauge,
  },
  {
    title: 'AI 缺陷原因分析',
    scene: '适用于质量波动、批量异常与售后追溯场景。',
    problem: '缺陷根因复杂，跨工序追查耗时。',
    value: '加快问题闭环与整改复盘速度。',
    icon: Lightbulb,
  },
];

const roles: RoleItem[] = [
  { title: '项目负责人', responsibility: '统筹目标、节奏、资源与验收标准。', deliverable: '项目计划、里程碑、放行决策。', checkpoint: '关键节点是否达到业务目标。', icon: Target },
  { title: '工艺工程师', responsibility: '梳理工艺规则、窗口和风险点。', deliverable: '工艺参数、标准作业约束。', checkpoint: '参数是否满足可生产性。', icon: Settings2 },
  { title: 'AI 工程师', responsibility: '接入大模型、图像模型和推荐逻辑。', deliverable: '模型服务、Prompt 模板、策略配置。', checkpoint: '输出是否可执行且稳定。', icon: Bot },
  { title: '视觉工程师', responsibility: '建设检测算法、比对标准与缺陷规则。', deliverable: '检测模型、标注规则、检测报告。', checkpoint: '检出率和误报率是否达标。', icon: ScanSearch },
  { title: '设备工程师', responsibility: '打通设备信号、状态与控制接口。', deliverable: '设备接入、状态监控、维护策略。', checkpoint: '设备数据和告警是否可靠。', icon: Wrench },
  { title: '生产主管', responsibility: '协调产能、排程与现场执行。', deliverable: '生产计划、执行反馈、异常升级。', checkpoint: '订单是否按节奏推进。', icon: Factory },
  { title: '质检工程师', responsibility: '定义质量标准并执行放行判断。', deliverable: '质检记录、缺陷结论、放行意见。', checkpoint: '质量风险是否可控。', icon: ShieldCheck },
  { title: '自动化工程师', responsibility: '编排人、工具、设备和审批节点。', deliverable: '工作流、日志、异常回退逻辑。', checkpoint: '流程是否稳定可追溯。', icon: Radar },
  { title: '数据工程师', responsibility: '沉淀订单、设备、质量和工艺数据。', deliverable: '数据模型、归档结构、案例库。', checkpoint: '数据是否完整可复用。', icon: HardDrive },
  { title: '一线操作员', responsibility: '执行上机、换料、打印、巡检等动作。', deliverable: '操作记录、设备状态、现场反馈。', checkpoint: '执行动作是否符合标准。', icon: ClipboardCheck },
];

const architectureLayers = [
  { name: '业务层', items: '订单、客户需求、ERP、MES' },
  { name: '流程编排层', items: '龙虾 / OpenClaw / 自动化工作流' },
  { name: 'AI 能力层', items: '大模型、图像模型、视觉模型、预测模型' },
  { name: '工具执行层', items: 'ComfyUI、OpenCV、RIP、Python 脚本、工业相机' },
  { name: '设备数据层', items: 'PLC、传感器、打印机、检测设备、能耗表' },
  { name: '数据资产层', items: '订单库、图案库、工艺库、质检库、设备库' },
  { name: '展示层', items: 'Web 看板、质检报告、生产驾驶舱' },
];

const industries: CardItem[] = [
  { title: '纺织与数码印花', description: '适配图案生成、印前处理、打印检测和质量追溯。', icon: Shirt },
  { title: '包装印刷', description: '适合多版本打样、视觉检测和订单驱动型生产。', icon: PackageSearch },
  { title: '3C 电子', description: '面向外观检测、参数控制和设备状态分析。', icon: BadgeCheck },
  { title: '注塑与塑胶', description: '适合工艺窗口优化、缺陷追因和排产联动。', icon: Settings2 },
  { title: '机械加工', description: '适合设备监测、质量分析和知识沉淀。', icon: Wrench },
  { title: '汽车零部件', description: '支持多工序协同、质量追溯与异常闭环。', icon: ShieldCheck },
  { title: '食品包装', description: '适合视觉检测、批次追溯与能耗优化。', icon: ClipboardCheck },
  { title: '家居建材', description: '支持柔性订单、表面缺陷检测与工艺标准化。', icon: LayoutDashboard },
];

const values = [
  '缩短设计和打样周期',
  '提升质检稳定性',
  '降低设备停机风险',
  '让工艺经验可复用',
  '减少返工与报废',
  '实现订单、生产、质量和设备数据追溯',
];

function SectionTitle({ eyebrow, title, description }: { eyebrow: string; title: string; description: string }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <p className="mb-4 text-sm font-medium uppercase tracking-[0.35em] text-cyan/80">{eyebrow}</p>
      <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">{title}</h2>
      <p className="mt-4 text-base leading-7 text-slate-300">{description}</p>
    </div>
  );
}

function NavBar() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-ink/75 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-8">
        <a href="#hero" className="flex items-center gap-3 text-white">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan/30 bg-white/5 shadow-glow">
            <Bot className="h-5 w-5 text-cyan" />
          </div>
          <div>
            <p className="text-sm text-slate-300">AI 驱动制造流程</p>
            <p className="text-base font-semibold">AI 智造与电商增长平台</p>
          </div>
        </a>
        <nav className="hidden items-center gap-8 lg:flex">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} className="text-sm text-slate-300 transition hover:text-white">
              {item.label}
            </a>
          ))}
        </nav>
        <a
          href="#cta"
          className="rounded-full border border-cyan/40 bg-cyan/10 px-5 py-2.5 text-sm font-medium text-white transition hover:-translate-y-0.5 hover:bg-cyan/20"
        >
          预约演示
        </a>
      </div>
    </header>
  );
}

function HeroLoop() {
  const loopSteps = [
    { label: '订单需求', icon: ClipboardCheck },
    { label: 'AI 辅助', icon: Sparkles },
    { label: '生产执行', icon: Factory },
    { label: '视觉质检', icon: ScanSearch },
    { label: '设备监控', icon: Radar },
    { label: '数据归档', icon: HardDrive },
    { label: '持续优化', icon: TrendingUp },
  ];

  return (
    <div className="relative rounded-[2rem] border border-white/10 bg-slate/70 p-6 shadow-panel">
      <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-cyan/10 via-transparent to-teal/10" />
      <div className="relative grid gap-4 md:grid-cols-2">
        {loopSteps.map((step, index) => {
          const Icon = step.icon;
          return (
            <div key={step.label} className="relative rounded-3xl border border-white/10 bg-white/[0.04] p-5">
              <div className="mb-4 flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan/25 bg-cyan/10 text-cyan">
                  <Icon className="h-6 w-6" />
                </div>
                <span className="text-xs uppercase tracking-[0.3em] text-slate-500">{String(index + 1).padStart(2, '0')}</span>
              </div>
              <p className="text-lg font-medium text-white">{step.label}</p>
            </div>
          );
        })}
      </div>
      <div className="relative mt-6 rounded-2xl border border-cyan/15 bg-ink/60 p-4 text-sm text-slate-300">
        人员、工具、设备和数据由统一流程编排层连接，形成可执行、可追溯、可优化的制造闭环。
      </div>
    </div>
  );
}

function CardGrid({ items, columns = 'md:grid-cols-2 xl:grid-cols-3' }: { items: CardItem[]; columns?: string }) {
  return (
    <div className={`grid gap-6 ${columns}`}>
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <article
            key={item.title}
            className="group rounded-3xl border border-white/10 bg-white/[0.03] p-6 shadow-panel transition duration-300 hover:-translate-y-1 hover:border-cyan/35 hover:bg-white/[0.05]"
          >
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan/20 bg-cyan/10 text-cyan transition group-hover:scale-105">
              <Icon className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-semibold text-white">{item.title}</h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">{item.description}</p>
          </article>
        );
      })}
    </div>
  );
}

function SolutionGrid() {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {solutions.map((item) => {
        const Icon = item.icon;
        return (
          <article
            key={item.title}
            className="rounded-3xl border border-white/10 bg-slate/45 p-6 shadow-panel transition hover:-translate-y-1 hover:border-cyan/30"
          >
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan/20 bg-cyan/10 text-cyan">
              <Icon className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-semibold text-white">{item.title}</h3>
            <div className="mt-4 space-y-3 text-sm leading-7 text-slate-300">
              <p><span className="text-slate-100">适用场景：</span>{item.scene}</p>
              <p><span className="text-slate-100">解决问题：</span>{item.problem}</p>
              <p><span className="text-slate-100">核心价值：</span>{item.value}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}

function RoleGrid() {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
      {roles.map((role) => {
        const Icon = role.icon;
        return (
          <article key={role.title} className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 shadow-panel transition hover:-translate-y-1 hover:border-cyan/30">
            <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan/20 bg-cyan/10 text-cyan">
              <Icon className="h-5 w-5" />
            </div>
            <h3 className="text-lg font-semibold text-white">{role.title}</h3>
            <div className="mt-4 space-y-3 text-sm leading-6 text-slate-300">
              <p><span className="text-slate-100">负责什么：</span>{role.responsibility}</p>
              <p><span className="text-slate-100">交付什么：</span>{role.deliverable}</p>
              <p><span className="text-slate-100">确认什么：</span>{role.checkpoint}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}

function ArchitectureLayers() {
  return (
    <div className="space-y-4">
      {architectureLayers.map((layer, index) => (
        <div
          key={layer.name}
          className="grid gap-3 rounded-3xl border border-white/10 bg-white/[0.03] p-5 shadow-panel md:grid-cols-[180px_1fr]"
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan/20 bg-cyan/10 text-cyan">
              <span className="text-sm font-semibold">{index + 1}</span>
            </div>
            <h3 className="text-lg font-semibold text-white">{layer.name}</h3>
          </div>
          <p className="text-sm leading-7 text-slate-300">{layer.items}</p>
        </div>
      ))}
    </div>
  );
}

function HomePage() {
  return (
    <div className="min-h-screen bg-ink text-white">
      <NavBar />
      <main>
        <section id="hero" className="relative overflow-hidden px-6 pb-24 pt-32 lg:px-8 lg:pt-40">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(56,216,255,0.18),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(77,228,198,0.16),transparent_24%)]" />
          <div className="absolute inset-0 bg-grid bg-[length:44px_44px] opacity-40" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.05fr_0.95fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan/20 bg-cyan/10 px-4 py-2 text-sm text-cyan">
                <BrainCircuit className="h-4 w-4" />
                可执行的 AI 智能制造闭环
              </div>
              <h1 className="mt-8 max-w-4xl text-4xl font-semibold leading-tight text-white md:text-6xl">
                AI 智造与电商增长平台
              </h1>
              <p className="mt-6 text-xl text-mist md:text-2xl">把 AI 接入设计、工艺、生产、质检、设备与管理流程</p>
              <p className="mt-6 max-w-3xl text-base leading-8 text-slate-300">
                平台面向制造企业，融合 AI 生成、视觉检测、工艺参数推荐、设备预测维护、生产排程、工业知识助手和质量追溯能力，通过自动化流程编排，将人员、工具、设备和数据连接成可执行的智能制造闭环。
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#solutions"
                  className="rounded-full bg-cyan px-6 py-3.5 text-center text-sm font-medium text-ink transition hover:-translate-y-0.5 hover:bg-teal"
                >
                  查看解决方案
                </a>
                <a
                  href="#core-case"
                  className="rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-center text-sm font-medium text-white transition hover:-translate-y-0.5 hover:border-cyan/30 hover:bg-white/10"
                >
                  了解核心案例
                </a>
              </div>
            </div>
            <div className="lg:pl-6">
              <HeroLoop />
            </div>
          </div>
        </section>

        <section className="px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionTitle
              eyebrow="Pain Points"
              title="制造企业为什么需要 AI 自动化？"
              description="真正的难题不只是单点效率，而是订单、工艺、设备、质检与数据之间缺少贯通的执行闭环。"
            />
            <CardGrid items={painPoints} />
          </div>
        </section>

        <section id="capabilities" className="px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionTitle
              eyebrow="Capabilities"
              title="一套平台，连接制造现场的关键环节"
              description="把 AI 能力从演示工具变成可接入生产、可挂接节点、可归档复用的平台能力。"
            />
            <CardGrid items={capabilities} columns="md:grid-cols-2 xl:grid-cols-4" />
          </div>
        </section>

        <section id="solutions" className="px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionTitle
              eyebrow="Solutions"
              title="AI 智能制造解决方案矩阵"
              description="面向不同制造问题提供可拆分、可组合、可编排的方案模块，从设计到现场执行形成统一解决框架。"
            />
            <SolutionGrid />
          </div>
        </section>

        <CoreCase />

        <DouyinOperationsSection />

        <ContentCommerceCenter />

        <AutomationWorkflow />

        <section className="px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionTitle
              eyebrow="Collaboration"
              title="每个岗位都有清晰职责和确认节点"
              description="平台不是替代人，而是让不同岗位围绕统一流程和标准交付协同工作。"
            />
            <RoleGrid />
          </div>
        </section>

        <section id="architecture" className="px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionTitle
              eyebrow="Architecture"
              title="模块化架构，灵活接入现有工厂系统"
              description="从业务系统、流程编排、AI 能力、执行工具到设备数据和资产沉淀，形成平台化集成底座。"
            />
            <ArchitectureLayers />
          </div>
        </section>

        <section id="industries" className="px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionTitle
              eyebrow="Industries"
              title="适用于多种制造场景"
              description="既能落在单一工序，也能串到整条生产链，用统一平台支撑不同行业的智能制造升级。"
            />
            <CardGrid items={industries} columns="md:grid-cols-2 xl:grid-cols-4" />
          </div>
        </section>

        <section className="px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate/80 to-ink p-8 shadow-panel md:p-12">
            <SectionTitle
              eyebrow="Value"
              title="从单点 AI 工具到智能制造闭环"
              description="平台价值不止是某个模型更聪明，而是把 AI 放进真实流程后，形成持续复用和持续优化能力。"
            />
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {values.map((value) => (
                <div key={value} className="rounded-3xl border border-cyan/15 bg-white/[0.04] p-5 text-slate-100">
                  {value}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="cta" className="px-6 pb-24 pt-12 lg:px-8">
          <div className="mx-auto max-w-6xl rounded-[2.25rem] border border-cyan/20 bg-[linear-gradient(135deg,rgba(56,216,255,0.16),rgba(6,21,38,0.94)_45%,rgba(77,228,198,0.12))] p-8 shadow-glow md:p-12">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <p className="text-sm uppercase tracking-[0.35em] text-cyan/80">CTA</p>
                <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">让 AI 真正进入制造现场</h2>
                <p className="mt-5 max-w-3xl text-base leading-8 text-slate-200">
                  我们帮助制造企业将 AI 能力接入真实生产流程，构建从订单、工艺、生产、质检到数据归档的智能制造闭环。
                </p>
              </div>
              <div className="flex flex-col gap-4 sm:flex-row">
                <a
                  href="#hero"
                  className="rounded-full bg-cyan px-6 py-3.5 text-center text-sm font-medium text-ink transition hover:-translate-y-0.5 hover:bg-teal"
                >
                  预约演示
                </a>
                <a
                  href="#solutions"
                  className="rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-center text-sm font-medium text-white transition hover:-translate-y-0.5 hover:border-cyan/30 hover:bg-white/10"
                >
                  获取方案
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default HomePage;
