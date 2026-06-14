import React from "react";
import { createRoot } from "react-dom/client";
import LightRays from "./LightRays";
import SpotlightCard from "./SpotlightCard";
import usePortfolioMotion from "./usePortfolioMotion";
import pdfPages from "./pdfText.json";
import "./styles.css";

const sections = [
  {
    id: "overview",
    title: "项目概览",
    label: "About",
    range: [1, 2],
    note: "项目成果、参与范围与从需求沟通到产品实施的完整链路。"
  },
  {
    id: "background",
    title: "业务背景",
    label: "Context",
    range: [3, 5],
    note: "从业务背景、用户角色与日常流程理解需求管理系统的真实协作场景。"
  },
  {
    id: "problems",
    title: "体验洞察",
    label: "Insight",
    range: [6, 7],
    note: "旧版表单、列表、反馈弹窗在信息层级、可读性与流程反馈上的问题归纳。"
  },
  {
    id: "research",
    title: "竞品与调研",
    label: "Research",
    range: [8, 14],
    note: "结论：对于申请人和工程师我在列表页和工单详情页我选择了状态可视化和右侧大面积覆盖抽屉，对于管理员的工单详情页我选择了独立页面，但对于他们三种用户我都添加了工单状态统计卡片设计。"
  },
  {
    id: "strategy",
    title: "设计策略",
    label: "Strategy",
    range: [15, 18],
    note: "围绕信息表达、交互流程与视觉传达建立可落地的设计方向。"
  },
  {
    id: "interaction",
    title: "交互优化",
    label: "Interaction",
    range: [19, 25],
    note: "通过导航、卡片模式、抽屉编辑、筛选、评论与进度节点提升操作效率。"
  },
  {
    id: "system",
    title: "视觉与组件规范",
    label: "System",
    range: [26, 28],
    note: "沉淀颜色、状态、图标与引导规范，让 B 端界面更清晰、更克制。"
  },
  {
    id: "conclusion",
    title: "设计总结",
    label: "Conclusion",
    range: [29, 29],
    note: "个人收获：在本次的需求管理系统体验改版中,最大的收获在于需要站在产品和业务的角度去做全局思考,权衡设计和业务两者的关系,才可以输出更位全面、切合实际的方案。"
  }
];

const metrics = [
  { value: "78%", label: "首月核心用户覆盖率" },
  { value: "128", label: "DAU 达成" },
  { value: "21%", label: "工单平均处理时长下降" },
  { value: "17%", label: "超期任务数量下降" }
];

const heroTags = ["2.0", "UI/UX", "B端"];
const hiddenPageText = new Set([1, 3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29]);
const hiddenPages = new Set([2, 12]);
const hiddenPageIndex = new Set([1, 3, 15, 29]);
const processSteps = [
  { title: "需求沟通", detail: "技术评审" },
  { title: "确认产品开发计划", detail: "进度表 / 流程审批图 / 技术评审" },
  { title: "系统设计", detail: "需求文档 / 概要设计 / 高保真页面" },
  { title: "系统实现", detail: "功能开发 / 模块测试 / 设计走查" },
  { title: "系统测试", detail: "用户测试&验收" },
  { title: "产品实施完成", detail: "开发后培训" }
];
const backgroundCards = [
  {
    title: "Why This Platform",
    text: "随着需求数量与跨部门协作复杂度持续提升，原有依赖邮件与 Excel 的需求流转方式已无法支撑团队协作效率。当前体验不好，用户反馈页面操作复杂、流程状态不透明、任务追踪困难等问题，导致整体沟通成本与任务处理中断风险不断增加。"
  },
  {
    title: "Why Now",
    text: "随着业务规模增长与多角色协作场景增加，原有系统在流程扩展性、信息结构与交互体验上的问题开始集中暴露。"
  },
  {
    title: "Business Metrics",
    text: "需求延期率下降，提高平台使用率"
  }
];
const strategyCards = [
  {
    eyebrow: "策略一",
    title: "优化信息层级与表单表达效率",
    text: "信息表达"
  },
  {
    eyebrow: "策略二",
    title: "建立清晰可追踪的任务流程反馈机制",
    text: "交互流程"
  },
  {
    eyebrow: "策略三",
    title: "提升页面屏效与视觉传达效率",
    text: "视觉传达"
  }
];
const conclusionCards = [
  {
    title: "信息架构优化",
    points: ["基于三角色拆分功能权限", "重新梳理导航层级，减少跨页跳转路径", "将核心操作前置，降低任务执行成本"]
  },
  {
    title: "信息组织优化",
    points: ["以状态标签的方式重组需求列表视觉动线", "通过颜色与图标的双重编码区分需求优先级", "关键数据上屏，减少用户翻找信息的认知负担"]
  },
  {
    title: "交互体验优化",
    points: ["新增初次使用引导流程，降低上手门槛", "操作节点加入确认弹窗与状态反馈", "加入空状态设计，提升页面温度感"]
  }
];
const surveyParallelPage = {
  page: "11-survey",
  imageSrc: "/research-survey-parallel.jpg",
  imageAlt: "用户调研问卷调研核心用户补充页面",
  text: "",
  hideIndex: true
};
const surveyQuotesPage = {
  page: "13-quotes",
  imageSrc: "/research-survey-quotes.jpg",
  imageAlt: "用户调研问题与用户建议补充页面",
  text: "",
  hideIndex: true
};

function getPageImage(page) {
  return `/pdf-pages/page-${String(page).padStart(2, "0")}.jpg`;
}

function getSectionPages(section) {
  return pdfPages.filter((page) => page.page >= section.range[0] && page.page <= section.range[1] && !hiddenPages.has(page.page));
}

function DesignProcessFlow() {
  return (
    <div className="process-flow" aria-label="设计流程阶段">
      <div className="process-track">
        {processSteps.map((step, index) => (
          <div className="process-step" key={step.title}>
            <div className="process-icon">
              <img src={`/process-icons/step-${String(index + 1).padStart(2, "0")}.jpg`} alt="" loading="lazy" decoding="async" />
            </div>
            <h3>{step.title}</h3>
            <p>{step.detail}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function BackgroundCards() {
  return (
    <div className="background-cards" aria-label="业务背景说明">
      {backgroundCards.map((card) => (
        <SpotlightCard
          className="background-card"
          key={card.title}
          spotlightColor="rgba(114, 168, 255, 0.22)"
        >
          <span>{card.title}</span>
          <p>{card.text}</p>
        </SpotlightCard>
      ))}
    </div>
  );
}

function StrategyCards() {
  return (
    <div className="strategy-cards" aria-label="设计策略">
      {strategyCards.map((card) => (
        <SpotlightCard
          className="strategy-card"
          key={card.eyebrow}
          spotlightColor="rgba(114, 168, 255, 0.2)"
        >
          <span>{card.eyebrow}</span>
          <h3>{card.title}</h3>
          <p>{card.text}</p>
        </SpotlightCard>
      ))}
    </div>
  );
}

function ConclusionCards() {
  return (
    <div className="conclusion-cards" aria-label="设计总结">
      {conclusionCards.map((card) => (
        <SpotlightCard
          className="conclusion-card"
          key={card.title}
          spotlightColor="rgba(114, 168, 255, 0.18)"
        >
          <h3>{card.title}</h3>
          <ul>
            {card.points.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </SpotlightCard>
      ))}
    </div>
  );
}

function PageSpread({ page, index }) {
  const isProcessPage = page.page === 2;
  const isBackgroundPage = page.page === 3;
  const isStrategyPage = page.page === 15;
  const isConclusionPage = page.page === 29;
  const shouldShowText = page.text && !hiddenPageText.has(page.page);
  const isPriorityImage = page.page === 1;
  const imagePerformanceProps = {
    decoding: "async",
    loading: isPriorityImage ? "eager" : "lazy",
    ...(isPriorityImage ? { fetchPriority: "high" } : {})
  };

  return (
    <article className={`page-spread${isStrategyPage ? " strategy-spread" : ""}`} id={page.domId || `page-${page.page}`}>
      <figure className={`page-frame${isProcessPage ? " process-frame" : ""}${isBackgroundPage ? " background-frame" : ""}${isStrategyPage ? " strategy-frame" : ""}${isConclusionPage ? " conclusion-frame" : ""}`}>
        {!page.hideIndex && !hiddenPageIndex.has(page.page) && (
          <div className="page-index">
            <span>{String(page.page).padStart(2, "0")}</span>
            <i />
            <span>{index % 2 === 0 ? "Visual" : "Detail"}</span>
          </div>
        )}
        {isProcessPage ? (
          <DesignProcessFlow />
        ) : isBackgroundPage ? (
          <BackgroundCards />
        ) : isStrategyPage ? (
          <StrategyCards />
        ) : isConclusionPage ? (
          <ConclusionCards />
        ) : page.imageSrc ? (
          <img src={page.imageSrc} alt={page.imageAlt} {...imagePerformanceProps} />
        ) : (
          <img src={getPageImage(page.page)} alt={`需求管理系统作品集 PDF 第 ${page.page} 页`} {...imagePerformanceProps} />
        )}
        {shouldShowText && <figcaption className="frame-text">{page.text}</figcaption>}
      </figure>
    </article>
  );
}

function HorizontalSpread({ pages }) {
  const railRef = React.useRef(null);
  const scrollRafRef = React.useRef(null);
  const [activeIndex, setActiveIndex] = React.useState(0);
  const loopEnabled = pages.length > 1;
  const displayPages = loopEnabled
    ? [
        { ...pages[pages.length - 1], domId: `page-${pages[pages.length - 1].page}-loop-start` },
        ...pages.map((page) => ({ ...page, domId: `page-${page.page}` })),
        { ...pages[0], domId: `page-${pages[0].page}-loop-end` }
      ]
    : pages.map((page) => ({ ...page, domId: `page-${page.page}` }));

  React.useEffect(() => {
    const rail = railRef.current;
    if (!rail || !loopEnabled) return;
    requestAnimationFrame(() => {
      const firstRealPage = rail.children[1];
      if (firstRealPage) rail.scrollLeft = firstRealPage.offsetLeft;
    });
  }, [loopEnabled, pages.length]);

  React.useEffect(() => () => {
    if (scrollRafRef.current) {
      cancelAnimationFrame(scrollRafRef.current);
    }
  }, []);

  const updateActiveIndex = () => {
    if (scrollRafRef.current) return;

    scrollRafRef.current = requestAnimationFrame(() => {
      scrollRafRef.current = null;
      const rail = railRef.current;
      if (!rail) return;

      const children = Array.from(rail.children);
      const nearestDisplayIndex = children.reduce((nearest, child, index) => {
        const currentDistance = Math.abs(child.offsetLeft - rail.scrollLeft);
        const nearestDistance = Math.abs(children[nearest].offsetLeft - rail.scrollLeft);
        return currentDistance < nearestDistance ? index : nearest;
      }, 0);
      const nextIndex = loopEnabled
        ? ((nearestDisplayIndex - 1 + pages.length) % pages.length)
        : nearestDisplayIndex;
      const clampedIndex = Math.min(Math.max(nextIndex, 0), pages.length - 1);
      setActiveIndex((currentIndex) => (currentIndex === clampedIndex ? currentIndex : clampedIndex));
    });
  };

  const scrollToDisplayIndex = (displayIndex, realIndex, shouldReset = false) => {
    const rail = railRef.current;
    if (!rail) return;
    setActiveIndex(realIndex);
    const target = rail.children[displayIndex];
    rail.scrollTo({
      left: target ? target.offsetLeft : displayIndex * rail.clientWidth,
      behavior: "smooth"
    });

    if (shouldReset) {
      window.setTimeout(() => {
        const resetTarget = rail.children[realIndex + 1];
        if (resetTarget) rail.scrollTo({ left: resetTarget.offsetLeft, behavior: "auto" });
      }, 560);
    }
  };

  const scrollToPage = (index) => {
    if (pages.length === 0) return;
    const targetIndex = ((index % pages.length) + pages.length) % pages.length;
    scrollToDisplayIndex(loopEnabled ? targetIndex + 1 : targetIndex, targetIndex);
  };

  const handleArrow = (step) => {
    if (!loopEnabled) {
      scrollToPage(activeIndex + step);
      return;
    }

    const targetIndex = ((activeIndex + step) % pages.length + pages.length) % pages.length;
    const isRightWrap = step > 0 && activeIndex === pages.length - 1;
    const isLeftWrap = step < 0 && activeIndex === 0;
    const displayIndex = isRightWrap ? pages.length + 1 : isLeftWrap ? 0 : targetIndex + 1;
    scrollToDisplayIndex(displayIndex, targetIndex, isRightWrap || isLeftWrap);
  };

  return (
    <div className="horizontal-spread-wrap">
      <button
        aria-label="查看上一页横向内容"
        className="horizontal-arrow horizontal-arrow-left"
        onClick={() => handleArrow(-1)}
        type="button"
      >
        <span aria-hidden="true">‹</span>
      </button>
      <div
        className="horizontal-spread"
        aria-label="竞品分析横向滚动内容"
        onScroll={updateActiveIndex}
        ref={railRef}
      >
        {displayPages.map((page, index) => (
          <PageSpread key={page.domId || page.page} page={page} index={index} />
        ))}
      </div>
      <button
        aria-label="查看下一页横向内容"
        className="horizontal-arrow horizontal-arrow-right"
        onClick={() => handleArrow(1)}
        type="button"
      >
        <span aria-hidden="true">›</span>
      </button>
      <div className="horizontal-dots" aria-label="横向内容分页">
        {pages.map((page, index) => (
          <button
            aria-current={activeIndex === index ? "true" : undefined}
            aria-label={`查看第 ${page.page} 页`}
            className={activeIndex === index ? "is-active" : ""}
            key={page.page}
            onClick={() => scrollToPage(index)}
            onMouseDown={(event) => {
              event.preventDefault();
              scrollToPage(index);
            }}
            type="button"
          />
        ))}
      </div>
    </div>
  );
}

function SectionBlock({ section }) {
  const pages = getSectionPages(section);
  const competitorPages = section.id === "research" ? pages.filter((page) => page.page === 8 || page.page === 9) : [];
  const beforeSurveyPages = section.id === "research" ? pages.filter((page) => page.page === 10) : [];
  const surveyPages = section.id === "research" ? [...pages.filter((page) => page.page === 11), surveyParallelPage] : [];
  const interviewPages = section.id === "research" ? [...pages.filter((page) => page.page === 13), surveyQuotesPage] : [];
  const afterSurveyPages = section.id === "research"
    ? pages.filter((page) => ![8, 9, 10, 11, 13].includes(page.page))
    : pages;

  return (
    <section className="case-section" id={section.id}>
      <div className="section-head">
        <div>
          <span>{section.label}</span>
          <h2>{section.title}</h2>
        </div>
        <p>{section.note}</p>
      </div>

      <div className="spread-stack">
        {competitorPages.length > 0 && (
          <HorizontalSpread pages={competitorPages} />
        )}
        {beforeSurveyPages.map((page, index) => (
          <PageSpread key={page.page} page={page} index={index} />
        ))}
        {surveyPages.length > 0 && (
          <HorizontalSpread pages={surveyPages} />
        )}
        {interviewPages.length > 0 && (
          <HorizontalSpread pages={interviewPages} />
        )}
        {afterSurveyPages.map((page, index) => (
          <PageSpread key={page.page} page={page} index={index} />
        ))}
      </div>
    </section>
  );
}

function App() {
  usePortfolioMotion();

  return (
    <main id="top">
      <aside className="top-nav" aria-label="作品集章节导航">
        <a className="monogram" href="#top" aria-label="回到顶部">YS</a>
        <nav>
          {sections.map((section) => (
            <a key={section.id} href={`#${section.id}`}>
              <strong>{section.title}</strong>
              <span>{section.label}</span>
            </a>
          ))}
        </nav>
      </aside>

      <div className="site-shell">
        <header className="hero">
          <div className="hero-rays" aria-hidden="true">
            <LightRays
              raysOrigin="top-center"
              raysColor="#72a8ff"
              raysSpeed={0.72}
              lightSpread={0.82}
              rayLength={1.2}
              pulsating
              fadeDistance={0.9}
              saturation={0.78}
              followMouse
              mouseInfluence={0.08}
              noiseAmount={0.055}
              distortion={0.04}
            />
          </div>

          <div className="hero-topline">
            <div className="project-kicker">
              <span>/</span>
              <strong>ABOUT THE PROJECT</strong>
              <em>用户体验设计项目</em>
            </div>
            <span className="hero-center-label">USER EXPERIENCE&nbsp;&nbsp;DESIGN</span>
          </div>

          <div className="hero-body">
            <div className="hero-copy">
              <div className="title-lockup">
                <span className="app-symbol">
                  <img src="/personal-logo.png" alt="个人 Logo" />
                </span>
                <h1>需求管理系统</h1>
              </div>
              <p className="hero-subtitle">需求管理系统后台工具&nbsp;&nbsp;视觉与体验设计</p>

              <div className="hero-tags">
                {heroTags.map((item, index) => (
                  <span className={index === 0 ? "is-active" : ""} key={item}>{item}</span>
                ))}
              </div>

              <div className="hero-results" aria-label="项目成果">
                <span className="results-title">项目成果</span>
                <div className="result-primary">
                  <strong>78%</strong>
                  <span>首月核心用户覆盖率</span>
                </div>
                <ul>
                  {metrics.slice(1).map((metric) => (
                    <li key={metric.label}>
                      <i />
                      <span>{metric.label.replace("DAU 达成", "DAU达")}</span>
                      <strong>{metric.value}{metric.value === "128" ? " 人" : ""}</strong>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </header>

        <div className="post-hero-stage">
          {sections.map((section) => (
            <SectionBlock key={section.id} section={section} />
          ))}
        </div>
      </div>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
