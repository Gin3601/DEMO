import {
  ArrowRight,
  Blocks,
  Bot,
  BrainCircuit,
  Camera,
  CheckCheck,
  ClipboardCheck,
  Combine,
  Factory,
  FileCog,
  Flower2,
  ImagePlus,
  MonitorSmartphone,
  PaintbrushVertical,
  Palette,
  Radar,
  ScanSearch,
  Send,
  Shirt,
  Sparkles,
  SquareDashedKanban,
  SwatchBook,
  Wallpaper,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import AutomationWorkflow from './components/AutomationWorkflow';
import ManufacturingCase from './components/ManufacturingCase';

type NavItem = {
  label: string;
  href: string;
};

type CardItem = {
  title: string;
  description: string;
  icon: LucideIcon;
};

type FlowStep = {
  title: string;
  icon: LucideIcon;
};

const navItems: NavItem[] = [
  { label: '行业痛点', href: '#pain-points' },
  { label: '解决方案', href: '#solutions' },
  { label: '流程', href: '#workflow' },
  { label: '自动化流程', href: '#automation-workflow' },
  { label: '智能制造案例', href: '#manufacturing-case' },
  { label: '技术架构', href: '#architecture' },
  { label: '应用场景', href: '#scenarios' },
];

const painPoints: CardItem[] = [
  { title: '图像分辨率不足', description: 'AI 出图难以直接满足大幅面数码印花对像素与细节的要求。', icon: ImagePlus },
  { title: '颜色不一致', description: '屏幕效果与打印结果存在色差，跨设备复现难度高。', icon: Palette },
  { title: '图案无法无缝循环', description: '图案在连续拼接时容易出现断层、错位与重复痕迹。', icon: Combine },
  { title: '印前处理依赖人工', description: '修图、放大、排查问题过度依赖熟练人员，效率不稳定。', icon: FileCog },
  { title: '打印质量难追溯', description: '异常喷头、偏色、断线等问题缺乏统一数据记录和回溯。', icon: ClipboardCheck },
  { title: '工艺经验难复用', description: '参数、模板与异常处理经验沉淀不足，难以规模复制。', icon: BrainCircuit },
];

const solutionModules: CardItem[] = [
  { title: 'AI 图案生成', description: '围绕行业风格、花型规则与客户需求自动生成设计方向。', icon: Sparkles },
  { title: '图像增强与修复', description: '超分、降噪、补边、细节增强，满足生产级图像质量。', icon: ScanSearch },
  { title: '无缝拼接处理', description: '自动识别循环边界并完成可连续打印的无缝循环图。', icon: SquareDashedKanban },
  { title: '色彩管理与 ICC 适配', description: '按材料、墨水与设备特性完成标准化色彩映射。', icon: SwatchBook },
  { title: 'RIP 文件输出', description: '与 RIP、热文件夹和打印机控制系统完成稳定对接。', icon: Send },
  { title: '打印后视觉检测', description: '对偏色、漏喷、断线、瑕疵进行自动识别与报告输出。', icon: Camera },
];

const workflowSteps: FlowStep[] = [
  { title: '需求输入', icon: MonitorSmartphone },
  { title: 'AI 出图', icon: Bot },
  { title: '图像筛选', icon: Radar },
  { title: '超分放大', icon: ImagePlus },
  { title: '无缝拼接', icon: Combine },
  { title: '印前检查', icon: CheckCheck },
  { title: 'RIP 输出', icon: Send },
  { title: '小样打印', icon: Factory },
  { title: '视觉检测', icon: Camera },
  { title: '批量生产', icon: Blocks },
  { title: '数据归档', icon: ClipboardCheck },
];

const featureItems = [
  'Prompt 自动生成',
  '生产级图像处理',
  '无缝循环检测',
  '印前标准化',
  'RIP 对接',
  '质量检测报告',
  '数据追溯',
];

const scenarios: CardItem[] = [
  { title: '服装印花', description: '支持快反打样、成衣定制与柔性生产需求。', icon: Shirt },
  { title: '家纺面料', description: '适用于窗帘、床品、沙发布等大幅面花型生产。', icon: Flower2 },
  { title: '墙布墙纸', description: '面向连续循环纹理与高一致性大面积打印。', icon: Wallpaper },
  { title: '箱包鞋材', description: '适合多材质图案迁移与个性化订单处理。', icon: PaintbrushVertical },
  { title: '包装印刷', description: '覆盖短单、联名包装与快速视觉提案场景。', icon: Blocks },
  { title: '文创定制', description: '支持小批量多花型快速生成与落地生产。', icon: Sparkles },
];

const architectureLayers = [
  { name: '需求层', items: '表单 / ERP / MES' },
  { name: '编排层', items: '龙虾 / OpenClaw / 自动化工作流' },
  { name: '生成层', items: 'Stable Diffusion / ComfyUI / Midjourney / 图像模型' },
  { name: '图像处理层', items: 'Photoshop 脚本 / ImageMagick / OpenCV / Real-ESRGAN' },
  { name: '生产输出层', items: 'RIP / 热文件夹 / 打印机控制系统' },
  { name: '检测层', items: '扫描仪 / 工业相机 / 线扫相机 / 分光测色仪' },
  { name: '数据层', items: '订单库 / 图案库 / 工艺参数库 / 质检报告库' },
];

const values = [
  '缩短设计和打样周期',
  '降低反复修图和返工成本',
  '提升图案打印一致性',
  '减少断线、漏喷、偏色等质量风险',
  '沉淀企业专属图案和工艺数据',
  '支持小批量、多图案、快交付生产模式',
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
            <p className="text-sm text-slate-300">AI 驱动印前生产</p>
            <p className="text-base font-semibold">数码印花自动化平台</p>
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

function HeroFlow() {
  const heroSteps = [
    { label: 'AI 生成', icon: Bot },
    { label: '印前处理', icon: ScanSearch },
    { label: 'RIP 输出', icon: Send },
    { label: '数码打印', icon: Factory },
    { label: '视觉检测', icon: Camera },
    { label: '数据反馈', icon: Radar },
  ];

  return (
    <div className="relative rounded-[2rem] border border-white/10 bg-slate/70 p-6 shadow-panel">
      <div className="absolute inset-0 rounded-[2rem] bg-gradient-to-br from-cyan/10 via-transparent to-teal/10" />
      <div className="relative grid gap-4">
        {heroSteps.map((step, index) => {
          const Icon = step.icon;
          return (
            <div key={step.label} className="flex items-center gap-4">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-cyan/25 bg-white/5 text-cyan shadow-glow">
                <Icon className="h-6 w-6" />
              </div>
              <div className="flex-1 rounded-2xl border border-white/10 bg-white/5 px-4 py-4 text-white">
                <p className="text-sm text-slate-400">步骤 {index + 1}</p>
                <p className="text-lg font-medium">{step.label}</p>
              </div>
              {index < heroSteps.length - 1 ? (
                <ArrowRight className="hidden h-5 w-5 text-cyan/80 lg:block" />
              ) : null}
            </div>
          );
        })}
      </div>
      <div className="relative mt-6 rounded-2xl border border-cyan/15 bg-ink/60 p-4 text-sm text-slate-300">
        通过统一编排与生产数据回流，将创意输出转化为稳定、可复用、可追溯的制造流程。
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

function WorkflowTimeline() {
  return (
    <div className="rounded-[2rem] border border-white/10 bg-slate/60 p-6 shadow-panel md:p-8">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {workflowSteps.map((step, index) => {
          const Icon = step.icon;
          return (
            <div key={step.title} className="relative">
              <div className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-5 transition hover:border-cyan/30 hover:bg-white/[0.05]">
                <div className="mb-4 flex items-center justify-between">
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan/25 bg-cyan/10 text-cyan">
                    <Icon className="h-6 w-6" />
                  </div>
                  <span className="text-xs uppercase tracking-[0.3em] text-slate-500">{String(index + 1).padStart(2, '0')}</span>
                </div>
                <h3 className="text-lg font-medium text-white">{step.title}</h3>
              </div>
              {index < workflowSteps.length - 1 ? (
                <div className="pointer-events-none hidden xl:block">
                  <div className="absolute left-full top-1/2 h-px w-4 -translate-y-1/2 bg-gradient-to-r from-cyan/80 to-transparent animate-pulseLine" />
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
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

function App() {
  return (
    <div className="min-h-screen bg-ink text-white">
      <NavBar />
      <main>
        <section id="hero" className="relative overflow-hidden px-6 pb-24 pt-32 lg:px-8 lg:pt-40">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(56,216,255,0.18),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(77,228,198,0.16),transparent_24%)]" />
          <div className="absolute inset-0 bg-grid bg-[length:44px_44px] opacity-40" />
          <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full border border-cyan/20 bg-cyan/10 px-4 py-2 text-sm text-cyan">
                <BrainCircuit className="h-4 w-4" />
                工业级 AI 图案到打印闭环
              </div>
              <h1 className="mt-8 max-w-4xl text-4xl font-semibold leading-tight text-white md:text-6xl">
                AI 数码印花自动化平台
              </h1>
              <p className="mt-6 text-xl text-mist md:text-2xl">从图像生成到成品打印，让创意真正落地</p>
              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-300">
                面向服装、家纺、墙布、箱包、包装与文创定制行业，打通 AI 图案生成、印前处理、RIP 输出、打印检测与质量追溯，构建设计到生产的自动化闭环。
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#solutions"
                  className="rounded-full bg-cyan px-6 py-3.5 text-center text-sm font-medium text-ink transition hover:-translate-y-0.5 hover:bg-teal"
                >
                  了解解决方案
                </a>
                <a
                  href="#workflow"
                  className="rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-center text-sm font-medium text-white transition hover:-translate-y-0.5 hover:border-cyan/30 hover:bg-white/10"
                >
                  查看流程演示
                </a>
              </div>
            </div>
            <div className="lg:pl-6">
              <HeroFlow />
            </div>
          </div>
        </section>

        <section id="pain-points" className="px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionTitle
              eyebrow="Pain Points"
              title="为什么 AI 图像不能直接拿去打印？"
              description="大多数 AI 图像适合创意表达，但距离稳定生产还差一整套印前、输出与质检标准。"
            />
            <CardGrid items={painPoints} />
          </div>
        </section>

        <section id="solutions" className="px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionTitle
              eyebrow="Solution"
              title="一套打通创意、印前、打印、检测的自动化平台"
              description="把分散的人工作业整合为模块化能力，形成可编排、可复制、可追踪的生产体系。"
            />
            <CardGrid items={solutionModules} />
          </div>
        </section>

        <section id="workflow" className="px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionTitle
              eyebrow="Workflow"
              title="从一张图到一匹布的完整闭环"
              description="页面在桌面端使用横向节点节奏呈现，移动端自动切换为纵向卡片流，兼顾演示与阅读效率。"
            />
            <WorkflowTimeline />
          </div>
        </section>

        <AutomationWorkflow />

        <ManufacturingCase />

        <section className="px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionTitle
              eyebrow="Capabilities"
              title="让每一步都可控、可查、可复用"
              description="关键功能围绕图像标准化、设备衔接和质量闭环展开，确保平台不仅能生成图案，更能稳定交付。"
            />
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              {featureItems.map((feature) => (
                <div
                  key={feature}
                  className="rounded-3xl border border-white/10 bg-white/[0.03] px-5 py-6 text-base font-medium text-white shadow-panel transition hover:-translate-y-1 hover:border-cyan/35"
                >
                  {feature}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="scenarios" className="px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionTitle
              eyebrow="Scenarios"
              title="适用于多种数码印花业务"
              description="覆盖从柔性定制到连续型生产的主流数码印花场景，帮助企业统一创意与制造链路。"
            />
            <CardGrid items={scenarios} />
          </div>
        </section>

        <section id="architecture" className="px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionTitle
              eyebrow="Architecture"
              title="模块化架构，灵活对接现有生产系统"
              description="按照需求接入、流程编排、模型生成、图像处理、生产输出、在线检测与数据沉淀分层设计。"
            />
            <ArchitectureLayers />
          </div>
        </section>

        <section className="px-6 py-24 lg:px-8">
          <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate/80 to-ink p-8 shadow-panel md:p-12">
            <SectionTitle
              eyebrow="Value"
              title="从创意效率到生产稳定性的全面提升"
              description="平台价值不止于生成速度，更在于把创意结果稳定映射到设备、工艺和交付指标。"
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
                <h2 className="mt-4 text-3xl font-semibold text-white md:text-4xl">让 AI 生成的图案，真正进入生产线</h2>
                <p className="mt-5 max-w-3xl text-base leading-8 text-slate-200">
                  我们帮助数码印花企业构建从图像生成、印前处理、打印输出到成品质检的自动化闭环。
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
                  href="#architecture"
                  className="rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-center text-sm font-medium text-white transition hover:-translate-y-0.5 hover:border-cyan/30 hover:bg-white/10"
                >
                  获取方案文档
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;
