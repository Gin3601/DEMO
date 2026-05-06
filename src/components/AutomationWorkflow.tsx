import {
  ArrowRight,
  BadgeCheck,
  Bot,
  CheckSquare,
  ClipboardList,
  Cog,
  Database,
  Eye,
  Factory,
  FileCog,
  HardDrive,
  ImagePlus,
  ListChecks,
  Palette,
  Printer,
  Radar,
  ScanSearch,
  Settings2,
  ShieldAlert,
  Users,
  Workflow,
  Wrench,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

type FlowNode = {
  title: string;
  type: 'auto' | 'human';
  icon: LucideIcon;
};

type CapabilityCard = {
  title: string;
  description: string;
  icon: LucideIcon;
};

const orchestrationFlow: FlowNode[] = [
  { title: '订单输入', type: 'human', icon: ClipboardList },
  { title: '读取需求', type: 'auto', icon: Workflow },
  { title: '调用 AI 工具', type: 'auto', icon: Bot },
  { title: '人工确认', type: 'human', icon: Users },
  { title: '调用印前脚本', type: 'auto', icon: ImagePlus },
  { title: 'RIP 输出', type: 'auto', icon: Printer },
  { title: '打印小样', type: 'human', icon: Factory },
  { title: '视觉检测', type: 'auto', icon: Eye },
  { title: '放行判断', type: 'human', icon: CheckSquare },
  { title: '批量生产', type: 'human', icon: Cog },
  { title: '数据归档', type: 'auto', icon: Database },
];

const lobsterFlow: FlowNode[] = [
  { title: '订单输入', type: 'human', icon: ClipboardList },
  { title: '龙虾读取需求', type: 'auto', icon: Workflow },
  { title: '调用 AI 出图', type: 'auto', icon: Bot },
  { title: '设计师选图', type: 'human', icon: Users },
  { title: '调用印前处理', type: 'auto', icon: ImagePlus },
  { title: '印前确认', type: 'human', icon: CheckSquare },
  { title: '匹配 RIP 模板', type: 'auto', icon: Palette },
  { title: '设备确认', type: 'human', icon: Settings2 },
  { title: '打印小样', type: 'human', icon: Printer },
  { title: '调用视觉检测', type: 'auto', icon: ScanSearch },
  { title: '质检放行', type: 'human', icon: BadgeCheck },
  { title: '批量生产', type: 'human', icon: Factory },
  { title: '数据归档', type: 'auto', icon: HardDrive },
];

const capabilities: CapabilityCard[] = [
  { title: '工具调用', description: '调用 ComfyUI、图像处理脚本、RIP 热文件夹、视觉检测脚本。', icon: Wrench },
  { title: '文件流转', description: '自动创建订单目录，统一命名并传递生产文件。', icon: FileCog },
  { title: '审批节点', description: '在选图、无缝拼接、印前、RIP、小样、批量生产前暂停确认。', icon: CheckSquare },
  { title: '异常回退', description: '根据检测结果自动返回图像修复、色彩管理、设备检查等环节。', icon: ShieldAlert },
  { title: '日志追溯', description: '记录每一步的负责人、输入、输出、参数和审批结果。', icon: ListChecks },
  { title: '参数复用', description: '将合格订单沉淀为图案库、工艺参数库和质检案例库。', icon: Database },
];

function FlowBoard({ items }: { items: readonly FlowNode[] }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      {items.map((item, index) => {
        const Icon = item.icon;
        const tone =
          item.type === 'auto'
            ? 'border-cyan/25 bg-cyan/10 text-cyan'
            : 'border-amber-400/25 bg-amber-400/10 text-amber-200';

        return (
          <div key={item.title} className="relative">
            <div className="rounded-3xl border border-white/10 bg-slate/50 p-5 transition hover:-translate-y-1 hover:border-cyan/30">
              <div className="mb-4 flex items-center justify-between gap-3">
                <div className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${tone}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <span
                  className={`rounded-full border px-3 py-1 text-xs font-medium ${
                    item.type === 'auto'
                      ? 'border-cyan/30 bg-cyan/10 text-cyan'
                      : 'border-amber-400/30 bg-amber-400/10 text-amber-200'
                  }`}
                >
                  {item.type === 'auto' ? '自动处理' : '人工判断'}
                </span>
              </div>
              <p className="text-lg font-medium text-white">{item.title}</p>
            </div>
            {index < items.length - 1 ? (
              <div className="pointer-events-none hidden xl:block">
                <ArrowRight className="absolute left-full top-1/2 h-4 w-4 -translate-y-1/2 text-cyan/70" />
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}

function AutomationWorkflow() {
  return (
    <section id="workflow-orchestration" className="px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(56,216,255,0.08),rgba(255,255,255,0.03))] p-8 shadow-panel md:p-12">
        <div className="mx-auto mb-12 max-w-4xl text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.35em] text-cyan/80">Workflow Orchestration</p>
          <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">用龙虾编排人、工具、设备与数据</h2>
          <p className="mt-4 text-base leading-8 text-slate-300">
            龙虾作为流程编排层，不替代专业工具，而是负责读取订单、调用 AI 和图像处理工具、传递文件、设置审批节点、对接 RIP 或热文件夹、调用质检算法，并记录每一步输入、输出、负责人和结果。
          </p>
        </div>

        <div className="mb-6 flex flex-wrap gap-3">
          <span className="rounded-full border border-cyan/30 bg-cyan/10 px-4 py-2 text-sm font-medium text-cyan">
            系统自动处理重复任务
          </span>
          <span className="rounded-full border border-amber-400/30 bg-amber-400/10 px-4 py-2 text-sm font-medium text-amber-200">
            人负责关键判断
          </span>
        </div>

        <div className="rounded-[1.75rem] border border-white/10 bg-slate/55 p-6 shadow-panel md:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan/25 bg-cyan/10 text-cyan">
              <Radar className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white">自动化流程编排</h3>
              <p className="text-sm text-slate-400">订单驱动型流程把 AI、脚本、设备和审批节点串成可执行闭环</p>
            </div>
          </div>
          <FlowBoard items={orchestrationFlow} />
        </div>

        <div className="mt-10 rounded-[1.75rem] border border-cyan/15 bg-[linear-gradient(180deg,rgba(6,21,38,0.78),rgba(56,216,255,0.04))] p-6 shadow-panel md:p-8">
          <div className="mb-8 flex items-start gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan/25 bg-cyan/10 text-cyan">
              <Workflow className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-2xl font-semibold text-white">龙虾如何完成流程编排</h3>
              <p className="mt-3 max-w-4xl text-base leading-8 text-slate-300">
                龙虾 / Lobster 不直接替代 AI 出图、RIP 软件、打印机或质检设备，而是作为流程编排层，把这些工具和人员审批节点串成可执行工作流。它负责读取订单、调用工具、传递文件、设置审批点、记录日志、异常回退和数据归档。
              </p>
            </div>
          </div>

          <div className="rounded-[1.5rem] border border-white/10 bg-white/[0.03] p-5 md:p-6">
            <div className="mb-5 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan/25 bg-cyan/10 text-cyan">
                <ArrowRight className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-lg font-semibold text-white">编排流程图</h4>
                <p className="text-sm text-slate-400">移动端纵向展示，桌面端多列流程节点展示</p>
              </div>
            </div>
            <FlowBoard items={lobsterFlow} />
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {capabilities.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.title}
                  className="rounded-3xl border border-white/10 bg-slate/45 p-5 shadow-panel transition hover:-translate-y-1 hover:border-cyan/30"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan/20 bg-cyan/10 text-cyan">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h4 className="text-lg font-semibold text-white">{item.title}</h4>
                  <p className="mt-3 text-sm leading-7 text-slate-300">{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export default AutomationWorkflow;
