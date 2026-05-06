import {
  BadgeCheck,
  Bot,
  Camera,
  CheckCircle2,
  ClipboardList,
  Database,
  FileCog,
  FileSearch,
  Factory,
  ImagePlus,
  Palette,
  Printer,
  ScanSearch,
  Settings2,
  ShieldCheck,
  Sparkles,
  SwatchBook,
  UserRoundCog,
  Users,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

type CaseStep = {
  title: string;
  description: string;
  icon: LucideIcon;
};

type RoleCard = {
  role: string;
  responsibility: string;
  deliverable: string;
  icon: LucideIcon;
};

const orderDetails = [
  { label: '产品', value: '窗帘面料' },
  { label: '风格', value: '新中式花卉' },
  { label: '主色', value: '米白、浅蓝、灰绿' },
  { label: '材料', value: '涤纶' },
  { label: '幅宽', value: '1600mm' },
  { label: '重复单元', value: '400mm × 400mm' },
  { label: '要求', value: '无缝循环，适合连续印花' },
  { label: '数量', value: '50 米' },
];

const caseSteps: CaseStep[] = [
  { title: '需求输入', description: '客户提交风格、尺寸、材料和数量', icon: ClipboardList },
  { title: 'AI 出图', description: '系统生成多张候选花型', icon: Bot },
  { title: '图像处理', description: '完成放大、修复、无缝拼接', icon: ImagePlus },
  { title: 'RIP 输出', description: '匹配 ICC 和打印模板', icon: Printer },
  { title: '小样打印', description: '先输出 0.5–1 米样布', icon: Factory },
  { title: '视觉检测', description: '检测色差、断线、接缝和漏喷', icon: Camera },
  { title: '批量生产', description: '小样通过后锁定版本', icon: Settings2 },
  { title: '数据归档', description: '沉淀图案、参数和质检结果', icon: Database },
];

const roles: RoleCard[] = [
  {
    role: '项目负责人',
    responsibility: '负责目标定义、流程设计、资源协调',
    deliverable: '项目计划、验收标准、演示脚本',
    icon: Users,
  },
  {
    role: '行业专家',
    responsibility: '负责真实生产流程和工艺要求',
    deliverable: '工艺参数、痛点清单、订单样例',
    icon: ShieldCheck,
  },
  {
    role: 'AI 图案设计师',
    responsibility: '负责 Prompt 编写、候选图生成、图案筛选',
    deliverable: '候选图、入选图、Prompt 模板',
    icon: Sparkles,
  },
  {
    role: '印前工程师',
    responsibility: '负责图像放大、修复、无缝拼接、尺寸适配',
    deliverable: '生产母图、平铺预览、RIP Ready 文件',
    icon: FileCog,
  },
  {
    role: 'RIP 工程师',
    responsibility: '负责色彩管理、ICC 匹配、打印参数设置',
    deliverable: 'ICC 配置、RIP 模板、打印参数表',
    icon: SwatchBook,
  },
  {
    role: '自动化工程师',
    responsibility: '负责龙虾工作流搭建、任务流转、审批节点和日志记录',
    deliverable: '自动化流程、审批节点、流程日志',
    icon: UserRoundCog,
  },
  {
    role: '设备操作员',
    responsibility: '负责材料上机、设备检查、小样打印和批量打印',
    deliverable: '设备状态记录、打印记录',
    icon: Factory,
  },
  {
    role: '质检工程师',
    responsibility: '负责样布采集、色差检测、缺陷检测和放行判断',
    deliverable: '检测报告、缺陷标注图、放行结论',
    icon: FileSearch,
  },
];

const inspectionResults = [
  { label: '图案还原度', value: '96.2%', tone: 'text-cyan' },
  { label: '平均色差', value: 'ΔE 2.8', tone: 'text-teal' },
  { label: '最大色差', value: 'ΔE 4.9', tone: 'text-white' },
  { label: '接缝检测', value: '未发现明显接缝', tone: 'text-slate-100' },
  { label: '喷头断线', value: '未发现', tone: 'text-slate-100' },
  { label: '综合判定', value: '通过', tone: 'text-teal' },
];

const caseValues = [
  '设计、印前、生产、质检协同更清晰',
  '每一步都有负责人、产出物和确认标准',
  '小样通过后锁定生产版本，降低批量返工风险',
  '图案、工艺、设备和质检数据可归档复用',
];

function ManufacturingCase() {
  return (
    <section id="manufacturing-case" className="px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto mb-12 max-w-4xl text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.35em] text-cyan/80">Manufacturing Case</p>
          <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">智能制造案例</h2>
          <p className="mt-4 text-xl text-mist md:text-2xl">AI 生成家纺花型到数码印花生产的完整闭环</p>
          <p className="mt-5 text-base leading-8 text-slate-300">
            以家纺窗帘面料为例，平台将客户需求、AI 图案生成、印前处理、RIP 输出、小样打印、视觉检测和批量生产连接成可追溯的智能制造流程。每个岗位的经验被固化为标准节点，让生产过程更稳定、更透明、更容易复用。
          </p>
        </div>

        <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
          <article className="rounded-[2rem] border border-cyan/15 bg-[linear-gradient(180deg,rgba(56,216,255,0.08),rgba(255,255,255,0.03))] p-6 shadow-panel">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan/25 bg-cyan/10 text-cyan">
                <Palette className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">客户需求卡片</h3>
                <p className="text-sm text-slate-400">示例订单参数已标准化为可执行生产输入</p>
              </div>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {orderDetails.map((item) => (
                <div key={item.label} className="rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                  <p className="text-sm text-slate-400">{item.label}</p>
                  <p className="mt-2 text-base font-medium text-white">{item.value}</p>
                </div>
              ))}
            </div>
          </article>

          <article className="rounded-[2rem] border border-white/10 bg-slate/60 p-6 shadow-panel">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan/25 bg-cyan/10 text-cyan">
                <BadgeCheck className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-xl font-semibold text-white">检测结果卡片</h3>
                <p className="text-sm text-slate-400">样布检测结果以数据面板形式反馈给生产与工艺节点</p>
              </div>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {inspectionResults.map((item) => (
                <div
                  key={item.label}
                  className="rounded-3xl border border-cyan/15 bg-[radial-gradient(circle_at_top,rgba(56,216,255,0.14),transparent_65%),rgba(255,255,255,0.04)] p-5"
                >
                  <p className="text-sm text-slate-400">{item.label}</p>
                  <p className={`mt-3 text-2xl font-semibold ${item.tone}`}>{item.value}</p>
                </div>
              ))}
            </div>
          </article>
        </div>

        <div className="mt-8 rounded-[2rem] border border-white/10 bg-slate/55 p-6 shadow-panel md:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan/25 bg-cyan/10 text-cyan">
              <ScanSearch className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white">案例流程</h3>
              <p className="text-sm text-slate-400">从需求到归档的闭环过程，PC 端按网格节奏展示，移动端自动转为纵向流</p>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {caseSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="relative">
                  <div className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-5 transition hover:-translate-y-1 hover:border-cyan/30 hover:bg-white/[0.05]">
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan/25 bg-cyan/10 text-cyan">
                        <Icon className="h-6 w-6" />
                      </div>
                      <span className="text-xs uppercase tracking-[0.3em] text-slate-500">{String(index + 1).padStart(2, '0')}</span>
                    </div>
                    <h4 className="text-lg font-medium text-white">{step.title}</h4>
                    <p className="mt-3 text-sm leading-7 text-slate-300">{step.description}</p>
                  </div>
                  {index < caseSteps.length - 1 ? (
                    <div className="pointer-events-none hidden xl:block">
                      <div className="absolute left-full top-1/2 h-px w-4 -translate-y-1/2 bg-gradient-to-r from-cyan/80 to-transparent animate-pulseLine" />
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-8 rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 shadow-panel md:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan/25 bg-cyan/10 text-cyan">
              <Users className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white">角色分工</h3>
              <p className="text-sm text-slate-400">每个岗位对应清晰的职责边界与交付物，避免信息断层和工序回退</p>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {roles.map((item) => {
              const Icon = item.icon;
              return (
                <article
                  key={item.role}
                  className="rounded-3xl border border-white/10 bg-slate/45 p-5 transition hover:-translate-y-1 hover:border-cyan/30"
                >
                  <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan/20 bg-cyan/10 text-cyan">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h4 className="text-lg font-semibold text-white">{item.role}</h4>
                  <p className="mt-3 text-sm leading-6 text-slate-300">{item.responsibility}</p>
                  <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.03] p-3">
                    <p className="text-xs uppercase tracking-[0.25em] text-slate-500">交付物</p>
                    <p className="mt-2 text-sm leading-6 text-slate-200">{item.deliverable}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {caseValues.map((item) => (
            <div key={item} className="rounded-3xl border border-cyan/15 bg-white/[0.04] p-5 shadow-panel">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan/20 bg-cyan/10 text-cyan">
                <CheckCircle2 className="h-5 w-5" />
              </div>
              <p className="text-base leading-7 text-slate-100">{item}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default ManufacturingCase;
