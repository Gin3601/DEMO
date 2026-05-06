import {
  ArrowRight,
  BarChart3,
  CalendarRange,
  Clapperboard,
  FileText,
  FileVideo,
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

type RouteStep = {
  title: string;
  icon: LucideIcon;
};

type CapabilityCard = {
  title: string;
  description: string;
  owner: string;
  input: string;
  output: string;
  icon: LucideIcon;
};

type OpsStep = {
  title: string;
  description: string;
  icon: LucideIcon;
};

const routeSteps: RouteStep[] = [
  { title: '商品资料沉淀', icon: ShoppingBag },
  { title: '商品详情图生成', icon: Image },
  { title: '短视频脚本与视频生成', icon: Clapperboard },
  { title: '数字人讲解系统', icon: UserRound },
  { title: '抖音商品上架与内容发布', icon: Store },
  { title: '直播 / 短视频 / 达人分发', icon: PlaySquare },
  { title: '巨量千川投放', icon: Megaphone },
  { title: '运营数据分析', icon: BarChart3 },
  { title: '反馈产品与生产', icon: MessageSquareMore },
];

const capabilityCards: CapabilityCard[] = [
  {
    title: '商品资料沉淀',
    description:
      '整理商品名称、规格参数、材质信息、工艺说明、使用场景、目标人群、生产实拍图、质检报告和常见问题。',
    owner: '产品负责人 / 电商运营 / 工艺工程师',
    input: '商品资料、生产实拍、规格参数、质检报告',
    output: '商品资料包、卖点文案、FAQ、素材目录',
    icon: FileText,
  },
  {
    title: '商品详情图生成',
    description:
      '读取商品图片、规格参数、材质卖点、生产工艺和使用场景，自动生成主图、详情图、场景图、卖点图和促销图。',
    owner: '电商设计师 / 运营负责人',
    input: '商品照片、产品参数、材质说明、工艺说明、目标人群',
    output: '商品主图、详情长图、场景图、卖点海报、活动图',
    icon: Image,
  },
  {
    title: 'AI 短视频生成',
    description:
      '基于商品卖点、目标人群和平台内容风格，自动生成短视频选题、脚本、分镜、旁白、字幕、封面和成片。',
    owner: '短视频运营 / 内容策划',
    input: '商品详情、产品卖点、工厂素材、用户痛点、活动信息',
    output: '短视频脚本、分镜、成片、封面、标题、话题标签',
    icon: FileVideo,
  },
  {
    title: '数字人讲解系统',
    description:
      '通过数字人系统，将商品卖点、工艺优势、使用方法和促销信息转化为标准化讲解视频。',
    owner: '内容运营 / 直播运营',
    input: '商品卖点、讲解脚本、数字人形象、语音音色、背景模板',
    output: '数字人口播视频、商品讲解短片、直播预热视频、FAQ 问答视频',
    icon: UserRound,
  },
  {
    title: '抖音运营闭环',
    description:
      '围绕商品上架、短视频发布、直播间转化、达人分发、巨量千川投放和店铺数据复盘，形成从内容到成交再到生产反馈的闭环。',
    owner: '电商运营 / 投放运营 / 数据运营',
    input: '商品链接、内容素材、直播数据、成交数据、评论反馈',
    output: '发布计划、直播脚本、投放建议、运营报表、产品优化建议',
    icon: CalendarRange,
  },
];

const opsSteps: OpsStep[] = [
  { title: '商品上架', description: '整理标题、类目、价格、库存、SKU 和商品图。', icon: PackagePlus },
  { title: '内容发布', description: '发布短视频，设置标题、话题和商品挂载。', icon: PlaySquare },
  { title: '数字人视频分发', description: '批量生成不同卖点版本，用于短视频矩阵和直播预热。', icon: UserRound },
  { title: '直播间转化', description: '准备讲品卡、直播脚本、优惠机制和用户问答。', icon: MonitorPlay },
  { title: '达人 / 矩阵分发', description: '为达人和账号矩阵提供素材包和脚本。', icon: Users },
  { title: '巨量千川投放', description: '筛选高转化素材，配置投放计划并监控 ROI。', icon: Megaphone },
  { title: '数据复盘', description: '分析流量、点击、转化、评论、退款和直播数据。', icon: BarChart3 },
  { title: '反馈生产', description: '将用户反馈、退货原因、爆款趋势和高转化卖点回流到产品与生产。', icon: Sparkles },
];

function DouyinOperationsSection() {
  return (
    <section id="douyin-operations" className="px-6 py-24 lg:px-8">
      <div className="mx-auto max-w-7xl rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(56,216,255,0.08),rgba(255,255,255,0.03))] p-8 shadow-panel md:p-12">
        <div className="mx-auto mb-12 max-w-4xl text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.35em] text-cyan/80">Douyin Operations</p>
          <h2 className="text-3xl font-semibold tracking-tight text-white md:text-4xl">AI 抖音内容运营技术路线</h2>
          <p className="mt-4 text-xl text-mist md:text-2xl">
            用详情图、短视频、数字人和运营数据，打通商品从生产到销售的增长闭环。
          </p>
          <p className="mt-5 text-base leading-8 text-slate-300">
            平台在完成产品设计、智能制造和质检后，可进一步将商品资料、生产工艺、产品卖点和应用场景转化为抖音电商内容资产。通过 AI 生成商品详情图、短视频素材、数字人口播视频、直播脚本和投放素材，帮助企业完成从“产品生产”到“内容种草”再到“电商转化”的闭环。
          </p>
        </div>

        <div className="rounded-[1.75rem] border border-white/10 bg-slate/55 p-6 shadow-panel md:p-8">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan/25 bg-cyan/10 text-cyan">
              <Video className="h-6 w-6" />
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white">技术路线总览</h3>
              <p className="text-sm text-slate-400">从商品资料沉淀到市场反馈回流，构建内容驱动型增长流程</p>
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            {routeSteps.map((step, index) => {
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
                    <p className="text-lg font-medium text-white">{step.title}</p>
                  </div>
                  {index < routeSteps.length - 1 ? (
                    <div className="pointer-events-none hidden xl:block">
                      <ArrowRight className="absolute left-full top-1/2 h-4 w-4 -translate-y-1/2 text-cyan/70" />
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-5">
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
                  <p><span className="text-slate-100">负责人：</span>{item.owner}</p>
                  <p><span className="text-slate-100">输入：</span>{item.input}</p>
                  <p><span className="text-slate-100">输出：</span>{item.output}</p>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-10 rounded-[1.75rem] border border-cyan/15 bg-[linear-gradient(180deg,rgba(6,21,38,0.8),rgba(56,216,255,0.04))] p-6 shadow-panel md:p-8">
          <div className="mb-6">
            <h3 className="text-2xl font-semibold text-white">以抖音为例的运营流程</h3>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              从商品上架、内容分发到投放复盘与生产反馈，形成完整的电商执行链路。
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            {opsSteps.map((step, index) => {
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
              <p className="text-sm uppercase tracking-[0.3em] text-cyan/80">Closed Loop</p>
              <h3 className="mt-3 text-2xl font-semibold text-white">制造、内容、电商三端协同</h3>
              <p className="mt-4 text-base leading-8 text-slate-300">
                制造端负责把产品稳定生产出来，内容端负责把产品高效表达出去，电商端负责把市场反馈带回来。
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-3xl border border-white/10 bg-slate/45 p-5">
                <p className="text-base font-medium text-white">制造端</p>
                <p className="mt-2 text-sm leading-7 text-slate-300">稳定生产与质量交付。</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate/45 p-5">
                <p className="text-base font-medium text-white">内容端</p>
                <p className="mt-2 text-sm leading-7 text-slate-300">把卖点转成可传播素材。</p>
              </div>
              <div className="rounded-3xl border border-white/10 bg-slate/45 p-5">
                <p className="text-base font-medium text-white">电商端</p>
                <p className="mt-2 text-sm leading-7 text-slate-300">用转化数据反向优化产品与生产。</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default DouyinOperationsSection;
