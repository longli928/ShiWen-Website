import {
  BookOpen,
  Bookmark,
  Download,
  Image as ImageIcon,
  Layers,
  Lock,
  Moon,
  MoveHorizontal,
  Search,
  Sparkles,
  Type,
  LayoutGrid,
  ScrollText,
} from "lucide-react";
import GithubIcon from "@/components/GithubIcon";
import PhoneShot from "@/components/PhoneShot";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import { ButtonLink } from "@/components/ui/button";

const GALLERY = [
  { src: "/screenshots/poems.jpg", alt: "诗文首页截图", caption: "首页 · 诗文" },
  { src: "/screenshots/onepoem.jpg", alt: "首页一首截图", caption: "首页 · 一首" },
  { src: "/screenshots/read-horizontal.jpg", alt: "横排阅读截图", caption: "阅读 · 横排" },
  { src: "/screenshots/read-vertical.jpg", alt: "竖排阅读截图", caption: "阅读 · 竖排" },
  { src: "/screenshots/night.jpg", alt: "夜间模式截图", caption: "夜间模式" },
  { src: "/screenshots/lock.jpg", alt: "诗笺锁屏截图", caption: "诗笺锁屏" },
  { src: "/screenshots/widget.jpg", alt: "桌面小部件截图", caption: "桌面小部件" },
  { src: "/screenshots/poster-preview.jpg", alt: "古风海报预览截图", caption: "海报预览" },
  { src: "/screenshots/poster-saved.jpg", alt: "已保存的诗文海报截图", caption: "诗文 · 海报" },
];

function FeatureItem({
  icon,
  title,
  text,
}: {
  icon: React.ReactNode;
  title: string;
  text: string;
}) {
  return (
    <li className="flex gap-3">
      <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-bronze-soft text-bronze">
        {icon}
      </span>
      <span>
        <span className="block font-medium text-ink">{title}</span>
        <span className="mt-0.5 block text-sm leading-relaxed text-ink-soft">
          {text}
        </span>
      </span>
    </li>
  );
}

export default function HomePage() {
  return (
    <div>
      {/* Hero 首屏 */}
      <section className="relative overflow-hidden">
        <p
          className="vertical-text pointer-events-none absolute right-4 top-24 hidden select-none font-serif text-5xl font-semibold text-ink/10 lg:block"
          aria-hidden="true"
        >
          星辰大海诗和远方
        </p>
        <div className="mx-auto grid max-w-6xl gap-10 px-4 pb-16 pt-14 sm:px-6 md:grid-cols-2 md:items-center md:pt-20">
          <Reveal>
            <p className="flex items-center gap-2 text-sm font-medium tracking-[0.3em] text-cinnabar">
              <span className="h-px w-8 bg-bronze" aria-hidden="true" />
              古诗文阅读
            </p>
            <h1 className="mt-4 font-serif text-5xl font-semibold leading-tight sm:text-6xl">
              诗文
            </h1>
            <p className="mt-5 font-serif text-xl leading-relaxed text-ink-soft sm:text-2xl">
              不变的只有星辰大海，
              <br />
              诗和远方。
            </p>
            <p className="mt-5 max-w-lg text-base leading-relaxed text-ink-soft">
              《诗文》是一款简洁轻量的古诗文阅读应用，支持 Android 5.0
              及以上。诗文、章句、典籍一应俱全，读得进去，也留得下来。
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/download" size="lg">
                <Download className="h-5 w-5" aria-hidden="true" />
                免费下载 APK
              </ButtonLink>
              <ButtonLink href="/changelog" variant="outline" size="lg">
                查看更新日志
              </ButtonLink>
            </div>
            <p className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-sm text-ink-faint">
              <span>最新版 v1.1.3</span>
              <span aria-hidden="true">·</span>
              <span>Android 5.0+</span>
              <span aria-hidden="true">·</span>
              <span>MIT 开源</span>
              <span aria-hidden="true">·</span>
              <span>约 12.5 MB</span>
            </p>
          </Reveal>
          <Reveal delay={0.15} className="relative">
            <PhoneShot
              src="/screenshots/poems.jpg"
              alt="诗文应用首页截图"
              caption="首页 · 诗文"
              priority
            />
          </Reveal>
        </div>
      </section>

      {/* 真实应用截图 */}
      <section id="screenshots" className="scroll-mt-20 border-t border-paper-line py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="真实截图"
            title="一眼见真章"
            description="以下全部为应用真实截图，未使用示意图替代。"
          />
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 lg:grid-cols-3">
            {GALLERY.map((shot, i) => (
              <Reveal key={shot.src} delay={(i % 3) * 0.1}>
                <PhoneShot src={shot.src} alt={shot.alt} caption={shot.caption} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 沉浸式阅读 */}
      <section id="reading" className="scroll-mt-20 border-t border-paper-line bg-paper-deep/50 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-2 md:items-center">
          <div>
            <SectionHeading
              align="left"
              eyebrow="沉浸式阅读"
              title="横竖皆宜，字字从容"
              description="阅读界面干净克制，只留诗文与留白。"
            />
            <ul className="mt-8 space-y-5">
              <FeatureItem
                icon={<MoveHorizontal className="h-4 w-4" aria-hidden="true" />}
                title="横排、竖排两种版式"
                text="随心切换，竖排读古文更有味道。"
              />
              <FeatureItem
                icon={<Type className="h-4 w-4" aria-hidden="true" />}
                title="字号、字距、行距均可调节"
                text="按自己的眼睛调，读多久都不累。"
              />
              <FeatureItem
                icon={<BookOpen className="h-4 w-4" aria-hidden="true" />}
                title="原文与译文、注解、赏析并列对照"
                text="读原文、看译文、品赏析，一屏对照。"
              />
              <FeatureItem
                icon={<Moon className="h-4 w-4" aria-hidden="true" />}
                title="左右或上下滑动翻章，夜间模式护眼"
                text="翻章顺手，深夜读诗也不刺眼。"
              />
            </ul>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <Reveal>
              <PhoneShot
                src="/screenshots/read-horizontal.jpg"
                alt="横排阅读截图"
                caption="阅读 · 横排"
              />
            </Reveal>
            <Reveal delay={0.1}>
              <PhoneShot
                src="/screenshots/read-vertical.jpg"
                alt="竖排阅读截图"
                caption="阅读 · 竖排"
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* 诗文典籍 */}
      <section id="features" className="scroll-mt-20 border-t border-paper-line py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="诗文典籍"
            title="诗文、章句、典籍，一应俱全"
            description="首页诗文、章句、典籍三类内容，切换顺滑，列表滚动有入场动效。"
          />
          <div className="mt-10 grid gap-10 md:grid-cols-2 md:items-start">
            <Reveal className="order-2 md:order-1">
              <PhoneShot
                src="/screenshots/onepoem.jpg"
                alt="首页一首截图"
                caption="首页 · 一首"
              />
            </Reveal>
            <ul className="order-1 space-y-5 md:order-2">
              <FeatureItem
                icon={<ScrollText className="h-4 w-4" aria-hidden="true" />}
                title="典籍直达篇目"
                text="诗经、楚辞、论语、四书五经，可从目录直达任意篇目。"
              />
              <FeatureItem
                icon={<Search className="h-4 w-4" aria-hidden="true" />}
                title="检索与汉字词典"
                text="按关键词检索诗文，按朝代、体裁筛选章句；内置汉字词典可查字义与词句。"
              />
              <FeatureItem
                icon={<Bookmark className="h-4 w-4" aria-hidden="true" />}
                title="三类收藏，多端同步"
                text="云端收藏、生字收藏、本地收藏三类；登录后多端同步，也支持导出。"
              />
              <FeatureItem
                icon={<Layers className="h-4 w-4" aria-hidden="true" />}
                title="首页三类内容"
                text="诗文、章句、典籍切换顺滑，列表滚动有入场动效。"
              />
            </ul>
          </div>
        </div>
      </section>

      {/* AI 赏析 */}
      <section id="ai" className="scroll-mt-20 border-t border-paper-line bg-paper-deep/50 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="问 AI"
            title="读不懂，就问一问"
            description="译文、注解、赏析与自由问答，选中内容即可追问。"
          />
          <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-3">
            {[
              { title: "译文 · 注解 · 赏析", text: "一首诗的译文、注解与赏析，随读随看。" },
              { title: "选中即可追问", text: "选中任意内容就能继续追问，不用重复提问。" },
              { title: "自建 AI 服务", text: "模型为 DeepSeek、GLM、Gemini。" },
            ].map((card, i) => (
              <Reveal key={card.title} delay={i * 0.1}>
                <div className="h-full rounded-2xl border border-paper-line bg-paper p-6 shadow-sm">
                  <Sparkles className="h-6 w-6 text-cinnabar" aria-hidden="true" />
                  <h3 className="mt-4 font-serif text-lg font-semibold">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{card.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mx-auto mt-6 max-w-4xl">
            <p className="rounded-2xl border border-bronze/30 bg-bronze-soft px-5 py-4 text-sm leading-relaxed text-ink-soft">
              提示：AI 生成的译文、注解、赏析仅供参考；AI
              功能仅上传所问的诗文与问题文本。
            </p>
          </Reveal>
        </div>
      </section>

      {/* 锁屏与桌面小部件 */}
      <section id="lockscreen" className="scroll-mt-20 border-t border-paper-line py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="锁屏与小部件"
            title="点亮屏幕，就遇见一句诗"
            description="时间、日期与诗文组成的锁屏，随系统息屏，点亮即见；桌面小部件展示每日诗文。"
          />
          <div className="mx-auto mt-10 grid max-w-2xl grid-cols-2 gap-4">
            <Reveal>
              <PhoneShot
                src="/screenshots/lock.jpg"
                alt="诗笺锁屏截图"
                caption="诗笺锁屏"
              />
            </Reveal>
            <Reveal delay={0.1}>
              <PhoneShot
                src="/screenshots/widget.jpg"
                alt="桌面小部件截图"
                caption="桌面小部件"
              />
            </Reveal>
          </div>
          <div className="mx-auto mt-10 grid max-w-4xl gap-4 sm:grid-cols-2">
            <Reveal>
              <div className="flex gap-3 rounded-2xl border border-paper-line bg-paper p-6 shadow-sm">
                <Lock className="mt-0.5 h-5 w-5 shrink-0 text-cinnabar" aria-hidden="true" />
                <div>
                  <h3 className="font-medium">诗笺锁屏</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                    时间、日期与诗文组成的锁屏，随系统息屏，点亮即见。
                  </p>
                </div>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="flex gap-3 rounded-2xl border border-paper-line bg-paper p-6 shadow-sm">
                <LayoutGrid className="mt-0.5 h-5 w-5 shrink-0 text-cinnabar" aria-hidden="true" />
                <div>
                  <h3 className="font-medium">桌面小部件</h3>
                  <p className="mt-1 text-sm leading-relaxed text-ink-soft">
                    在桌面展示每日诗文，不打开应用也能读一句。
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 古风海报 */}
      <section id="poster" className="scroll-mt-20 border-t border-paper-line bg-paper-deep/50 py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 md:grid-cols-2 md:items-center">
          <div className="grid grid-cols-2 gap-4">
            <Reveal>
              <PhoneShot
                src="/screenshots/poster-preview.jpg"
                alt="古风海报预览截图"
                caption="海报预览"
              />
            </Reveal>
            <Reveal delay={0.1}>
              <PhoneShot
                src="/screenshots/poster-saved.jpg"
                alt="已保存的诗文海报截图"
                caption="诗文 · 海报"
              />
            </Reveal>
          </div>
          <div>
            <SectionHeading
              align="left"
              eyebrow="古风海报"
              title="一键生成古风长图"
              description="把喜欢的诗文做成一张可以分享的海报。"
            />
            <ul className="mt-8 space-y-5">
              <FeatureItem
                icon={<ImageIcon className="h-4 w-4" aria-hidden="true" />}
                title="可换纸纹主题"
                text="换一种纸纹，换一种心境。"
              />
              <FeatureItem
                icon={<span className="seal h-5 w-5 text-[10px]">印</span>}
                title="加印章落款"
                text="加一枚印章落款，海报就有了自己的名字。"
              />
              <FeatureItem
                icon={<Download className="h-4 w-4" aria-hidden="true" />}
                title="直接保存到相册"
                text="生成后直接保存到相册，随时分享。"
              />
            </ul>
          </div>
        </div>
      </section>

      {/* 下载引导 */}
      <section id="download" className="scroll-mt-20 border-t border-paper-line py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <Reveal>
            <span className="seal mx-auto h-12 w-12 text-xl">诗</span>
            <h2 className="mt-6 font-serif text-3xl font-semibold sm:text-4xl">
              把诗文装进口袋
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-ink-soft">
              免费下载最新正式版 v1.1.3，支持 Android 5.0
              及以上。下载链接来自 GitHub Release，无需注册。
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <ButtonLink href="/download" size="lg">
                <Download className="h-5 w-5" aria-hidden="true" />
                前往下载页
              </ButtonLink>
              <ButtonLink
                href="https://github.com/longli928/ShiWen/releases"
                variant="outline"
                size="lg"
                target="_blank"
                rel="noopener noreferrer"
              >
                <GithubIcon className="h-5 w-5" />
                在 GitHub 查看
              </ButtonLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 开源声明 */}
      <section id="opensource" className="scroll-mt-20 border-t border-paper-line py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="开源声明"
            title="开源、免费、学习之作"
            description="本项目基于原作者 @devilist01 的《古诗文》（商店版 1.3.2，包名 app.errang.com.poems）反编译产物，界面、业务逻辑与网络层完整重写为 Kotlin 工程；重写版包名 com.ShiWen，界面风格与交互流程沿用原版。"
          />
          <Reveal className="mt-8">
            <div className="rounded-2xl border border-paper-line bg-paper p-6 text-sm leading-relaxed text-ink-soft shadow-sm sm:p-8">
              <p>
                本项目为个人学习性质的重写实现，与原版应用的作者及发布方无关；诗文内容版权归原作者与内容提供方所有，仅提供阅读工具，不作商业用途。
              </p>
              <p className="mt-3">
                阅读、收藏等数据默认保存在本机；登录后收藏同步云端；AI
                功能仅上传所问的诗文与问题文本。
              </p>
              <p className="mt-3">
                源码以 MIT 许可证开源，见 GitHub 仓库。
              </p>
              <div className="mt-6">
                <ButtonLink
                  href="https://github.com/longli928/ShiWen"
                  variant="outline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <GithubIcon className="h-4 w-4" />
                  longli928 / ShiWen
                </ButtonLink>
              </div>
            </div>
          </Reveal>
          <p className="mt-6 text-center text-sm text-ink-faint">
            技术：Kotlin 1.9 · Jetpack Compose · Gradle 8.13 · JDK 17 ·
            minSdk 21 / targetSdk 28 / compileSdk 36
          </p>
        </div>
      </section>
    </div>
  );
}
