import {
  ArrowRight,
  Bot,
  Camera,
  CheckCircle2,
  ClipboardList,
  Combine,
  Database,
  Factory,
  ImagePlus,
  Printer,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

type CaseStep = {
  title: string;
  detail: string;
  icon: LucideIcon;
};

const caseSteps: CaseStep[] = [
  { title: '客户需求', detail: '输入产品、风格、颜色、幅宽与交付要求。', icon: ClipboardList },
  { title: 'AI 出图', detail: '生成多版候选花型并进入人工筛选。', icon: Bot },
  { title: '图像增强', detail: '放大、修复、去噪并提升生产级细节。', icon: ImagePlus },
  { title: '无缝拼接', detail: '处理循环边界并验证平铺效果。', icon: Combine },
  { title: 'RIP 输出', detail: '匹配 ICC、模板和设备参数。', icon: Printer },
  { title: '小样打印', detail: '先输出样布验证颜色、接缝与状态。', icon: Factory },
  { title: '视觉检测', detail: '检查色差、断线、漏喷和接缝表现。', icon: Camera },
  { title: '批量生产', detail: '样布通过后锁定版本进入正式生产。', icon: CheckCircle2 },
  { title: '数据归档', detail: '沉淀图案、参数、检测和生产记录。', icon: Database },
];

const caseHighlights = [
  '保留数码印花全流程经验，作为平台型能力中的示范案例',
  '从 AI 图像生成到打印交付，覆盖设计、印前、RIP、质检和归档',
  '可进一步复用到包装印刷、装饰面材和定制制造场景',
];

function CoreCase() {
  return (
    <section id="core-case" className="px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(56,216,255,0.08),rgba(255,255,255,0.03))] p-8 shadow-panel md:p-12">
        <div className="mx-auto mb-12 max-w-4xl text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.35em] text-cyan/80">Core Case</p>
          <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">核心案例｜AI 数码印花自动化闭环</h2>
          <p className="mt-4 text-xl text-mist md:text-2xl">从图像生成到成品打印，打通设计、印前、RIP、打印、检测与归档</p>
        </div>

        <div className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
          <div className="rounded-[1.75rem] border border-white/10 bg-slate/50 p-6">
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {caseSteps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div key={step.title} className="relative">
                    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 transition hover:-translate-y-1 hover:border-cyan/30">
                      <div className="mb-4 flex items-center justify-between">
                        <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan/20 bg-cyan/10 text-cyan">
                          <Icon className="h-5 w-5" />
                        </div>
                        <span className="text-xs uppercase tracking-[0.3em] text-slate-500">{String(index + 1).padStart(2, '0')}</span>
                      </div>
                      <h3 className="text-lg font-medium text-white">{step.title}</h3>
                      <p className="mt-3 text-sm leading-7 text-slate-300">{step.detail}</p>
                    </div>
                    {index < caseSteps.length - 1 ? (
                      <div className="pointer-events-none hidden xl:block">
                        <ArrowRight className="absolute left-full top-1/2 h-4 w-4 -translate-y-1/2 text-cyan/70" />
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="space-y-4">
            {caseHighlights.map((item) => (
              <div key={item} className="rounded-3xl border border-cyan/15 bg-white/[0.04] p-5 text-base leading-7 text-slate-100 shadow-panel">
                {item}
              </div>
            ))}
            <div className="rounded-3xl border border-white/10 bg-slate/45 p-5 shadow-panel">
              <p className="text-sm uppercase tracking-[0.25em] text-cyan/80">案例定位</p>
              <p className="mt-3 text-base leading-8 text-slate-300">
                数码印花不再是整站唯一主题，而是平台能力最完整、最容易理解的核心案例，用来展示 AI 如何真正进入制造执行链路。
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CoreCase;
