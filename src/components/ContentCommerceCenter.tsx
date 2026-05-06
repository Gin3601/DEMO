import {
  ArrowRight,
  BarChart3,
  CalendarRange,
  Clapperboard,
  FileVideo,
  Factory,
  Image,
  Megaphone,
  MessageSquareMore,
  MonitorPlay,
  PackagePlus,
  PlaySquare,
  ShoppingBag,
  Sparkles,
  Store,
  UserRound,
  Users,
  Video,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

type CapabilityCard = {
  title: string;
  description: string;
  input: string;
  output: string;
  owner: string;
  icon: LucideIcon;
};

type FlowStep = {
  title: string;
  description: string;
  icon: LucideIcon;
};

const productionPipeline = [
  { label: '商品资料', icon: ShoppingBag },
  { label: '详情图生成', icon: Image },
  { label: '短视频生成', icon: Video },
  { label: '数字人讲解', icon: UserRound },
  { label: '直播素材', icon: MonitorPlay },
  { label: '投放素材', icon: Megaphone },
] as const;

const commerceLoop = [
  { label: '商品上架', icon: PackagePlus },
  { label: '内容发布', icon: PlaySquare },
  { label: '直播转化', icon: MonitorPlay },
  { label: '达人分发', icon: Users },
  { label: '巨量千川投放', icon: Megaphone },
  { label: '数据分析', icon: BarChart3 },
  { label: '反馈生产', icon: MessageSquareMore },
] as const;

const capabilityCards: CapabilityCard[] = [
  {
    title: '商品详情图生成',
    description:
      '读取商品图片、规格参数、材质卖点、生产工艺和使用场景，自动生成商品主图、详情长图、场景图、卖点图和促销图。',
    input: '商品照片、产品参数、材质说明、工艺说明、目标人群。',
    output: '商品主图、详情图、场景图、卖点海报、活动图。',
    owner: '电商设计师 / 运营负责人。',
    icon: Image,
  },
  {
    title: 'AI 短视频生成',
    description:
      '基于商品卖点、目标人群和平台内容风格，自动生成短视频脚本、分镜、旁白、字幕、封面和成片。',
    input: '商品详情、产品卖点、工厂素材、用户痛点、活动信息。',
    output: '短视频脚本、分镜、成片、封面、标题、话题标签。',
    owner: '短视频运营 / 内容策划。',
    icon: Clapperboard,
  },
  {
    title: '数字人讲解系统',
    description:
      '通过数字人系统，将商品卖点、工艺优势、使用方法和促销信息转化为标准化讲解视频。',
    input: '商品卖点、讲解脚本、数字人形象、语音音色、背景模板。',
    output: '数字人口播视频、商品讲解短片、直播预热视频、多语言版本。',
    owner: '内容运营 / 直播运营。',
    icon: UserRound,
  },
  {
    title: '抖音运营助手',
    description:
      '围绕抖音商品卡、短视频、直播、达人分发和投放数据，生成运营计划、内容日历、直播脚本、投放素材和数据复盘。',
    input: '商品链接、内容素材、直播数据、成交数据、评论反馈。',
    output: '发布计划、直播脚本、投放建议、数据报表、产品优化建议。',
    owner: '电商运营 / 投放运营。',
    icon: CalendarRange,
  },
];

const douyinSteps: FlowStep[] = [
  { title: '商品上架', description: '整理标题、类目、价格、库存、SKU 和商品图。', icon: Store },
  { title: '详情图生成', description: '生成主图、长图、卖点图和活动图。', icon: Image },
  { title: '短视频发布', description: '生成脚本、分镜、封面、字幕和商品挂载。', icon: FileVideo },
  { title: '数字人讲解', description: '输出 15 秒、30 秒、60 秒商品讲解视频。', icon: UserRound },
  { title: '直播间转化', description: '准备讲品卡、直播脚本、优惠机制和用户问答。', icon: MonitorPlay },
  { title: '达人 / 矩阵分发', description: '为达人和账号矩阵提供素材包和脚本。', icon: Users },
  { title: '巨量千川投放', description: '筛选高转化素材，配置投放计划并监控 ROI。', icon: Megaphone },
  { title: '店铺数据分析', description: '分析流量、点击、转化、评价、退款和直播数据。', icon: BarChart3 },
  { title: '用户反馈回流', description: '将评论、售后、退货原因和爆款趋势回流给产品和生产。', icon: MessageSquareMore },
  { title: '反向优化生产', description: '根据市场反馈调整图案、SKU、质量标准和生产计划。', icon: Sparkles },
];

function FlowColumn({
  title,
  description,
  items,
}: {
  title: string;
  description: string;
  items: readonly { label: string; icon: LucideIcon }[];
}) {
  return (
    <div className="rounded-[1.75rem] border border-white/10 bg-slate/50 p-6 shadow-panel">
      <div className="mb-6">
        <h3 className="text-2xl font-semibold text-white">{title}</h3>
        <p className="mt-3 text-sm leading-7 text-slate-300">{description}</p>
      </div>
      <div className="space-y-4">
        {items.map((item, index) => {
          const Icon = item.icon;
          return (
            <div key={item.label} className="relative">
              <div className="flex items-center gap-4 rounded-3xl border border-white/10 bg-white/[0.04] p-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan/25 bg-cyan/10 text-cyan">
                  <Icon className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-500">{String(index + 1).padStart(2, '0')}</p>
                  <p className="mt-1 text-lg font-medium text-white">{item.label}</p>
                </div>
              </div>
              {index < items.length - 1 ? (
                <ArrowRight className="mx-auto mt-3 hidden h-4 w-4 text-cyan/70 md:block" />
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}

function ContentCommerceCenter() {
  return (
    <section id="content-growth" className="px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(77,228,198,0.06),rgba(255,255,255,0.03))] p-8 shadow-panel md:p-12">
        <div className="mx-auto mb-12 max-w-4xl text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.35em] text-cyan/80">AI Content Commerce</p>
          <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">AI 内容电商增长中心</h2>
          <p className="mt-4 text-xl text-mist md:text-2xl">
            从商品详情图、短视频生成到数字人讲解和抖音运营，打通生产到销售的内容闭环。
          </p>
          <p className="mt-5 text-base leading-8 text-slate-300">
            平台不仅帮助企业完成产品设计和智能制造，还可以将商品资料、生产卖点、应用场景和用户反馈转化为电商内容资产。通过详情图生成、短视频生成、数字人讲解、直播脚本、投流素材和店铺运营看板，帮助工厂从“会生产”升级为“会表达、会种草、会转化”。
          </p>
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          <FlowColumn
            title="AI 内容生产流水线"
            description="围绕商品表达，把生产资料快速转换为电商内容资产。"
            items={productionPipeline}
          />
          <FlowColumn
            title="抖音电商运营闭环"
            description="围绕上架、分发、转化和复盘，构建内容驱动的增长循环。"
            items={commerceLoop}
          />
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {capabilityCards.map((item) => {
            const Icon = item.icon;
            return (
              <article
                key={item.title}
                className="rounded-3xl border border-white/10 bg-slate/45 p-5 shadow-panel transition hover:-translate-y-1 hover:border-cyan/30"
              >
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan/20 bg-cyan/10 text-cyan">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="text-lg font-semibold text-white">{item.title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{item.description}</p>
                <div className="mt-4 space-y-2 text-sm leading-6 text-slate-300">
                  <p><span className="text-slate-100">输入：</span>{item.input}</p>
                  <p><span className="text-slate-100">输出：</span>{item.output}</p>
                  <p><span className="text-slate-100">负责人：</span>{item.owner}</p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 rounded-[1.75rem] border border-cyan/15 bg-[linear-gradient(180deg,rgba(6,21,38,0.8),rgba(56,216,255,0.04))] p-6 shadow-panel md:p-8">
          <div className="mb-6">
            <h3 className="text-2xl font-semibold text-white">以抖音为例的运营流程</h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              从商品资料生成内容，到投放复盘再回流制造端，形成电商侧的增长执行链路。
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {douyinSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={step.title} className="relative">
                  <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5 transition hover:-translate-y-1 hover:border-cyan/30">
                    <div className="mb-4 flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl border border-cyan/20 bg-cyan/10 text-cyan">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="rounded-full border border-cyan/20 bg-cyan/10 px-3 py-1 text-xs font-medium text-cyan">
                        节点 {index + 1}
                      </span>
                    </div>
                    <h4 className="text-lg font-medium text-white">{step.title}</h4>
                    <p className="mt-3 text-sm leading-7 text-slate-300">{step.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-8 rounded-[1.75rem] border border-cyan/15 bg-white/[0.04] p-6 shadow-panel md:p-8">
          <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
            <div>
              <p className="text-sm uppercase tracking-[0.3em] text-cyan/80">Growth Loop</p>
              <h3 className="mt-3 text-2xl font-semibold text-white">设计 → 制造 → 内容 → 销售 → 反馈 → 迭代</h3>
              <p className="mt-4 text-base leading-8 text-slate-300">
                制造端负责把产品稳定生产出来，内容端负责把产品高效表达出去，电商端负责把市场反馈带回来。最终形成“设计 → 制造 → 内容 → 销售 → 反馈 → 迭代”的增长闭环。
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-3xl border border-white/10 bg-slate/45 p-5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan/20 bg-cyan/10 text-cyan">
                  <Factory className="h-5 w-5" />
                </div>
                <p className="text-base font-medium text-white">制造端</p>
                <p className="mt-2 text-sm leading-7 text-slate-300">稳定交付产品与工艺能力。</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate/45 p-5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan/20 bg-cyan/10 text-cyan">
                  <Video className="h-5 w-5" />
                </div>
                <p className="text-base font-medium text-white">内容端</p>
                <p className="mt-2 text-sm leading-7 text-slate-300">把产品卖点变成可传播资产。</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate/45 p-5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan/20 bg-cyan/10 text-cyan">
                  <Store className="h-5 w-5" />
                </div>
                <p className="text-base font-medium text-white">电商端</p>
                <p className="mt-2 text-sm leading-7 text-slate-300">承接流量、转化订单并监控表现。</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate/45 p-5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-2xl border border-cyan/20 bg-cyan/10 text-cyan">
                  <BarChart3 className="h-5 w-5" />
                </div>
                <p className="text-base font-medium text-white">反馈端</p>
                <p className="mt-2 text-sm leading-7 text-slate-300">把评论、退货和爆款趋势回流工厂。</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContentCommerceCenter;
