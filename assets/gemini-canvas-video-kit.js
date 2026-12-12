const $ = (id) => document.getElementById(id)
const zhTypes = {
  product: {
    label: '产品宣传片',
    beats: [
      '开场钩子：展示用户最想得到的结果',
      '真实痛点：一个具体可感知的问题',
      '产品操作：连续输入、执行、等待、结果',
      '价值展示：用结果解释唯一卖点',
      '结尾：清晰且只有一个行动建议',
    ],
    note: '产品界面优先模拟真实信息架构；未提供截图时必须显著标注「概念演示」。',
  },
  ui: {
    label: '连续 UI Demo',
    beats: [
      '问题与目标：这次操作要完成什么',
      '打开应用：点击入口与确认初始状态',
      '自然操作：点击、输入、加载、反馈',
      '结果核验：输出与前面输入一致',
      '总结：一句话解释操作的价值',
    ],
    note: '每次点击产生明确界面变化，光标路线自然；禁止跳屏、突然出现结果或错误的产品能力。',
  },
  explainer: {
    label: '知识科普',
    beats: [
      '反直觉问题：用一句话引发好奇',
      '简单类比：用生活场景建立直觉',
      '动态拆解：分步展示真正机制',
      '举例验证：展示一个可理解的例子',
      '一句结论：观众能够复述',
    ],
    note: '使用图形/箭头/实物示意让知识可视化，不把相关性说成因果，不捏造实验。',
  },
  data: {
    label: '数据故事',
    beats: [
      '数据悬念：一个问题而不是结论口号',
      '交代样本：来源、日期、统计口径',
      '图表建立：从基线到关键变化',
      '解读：对比与可能解释，保留不确定性',
      '收尾：一个可以被核验的结论',
    ],
    note: '未提供数据时只允许使用明确标注的占位示例值；避免截断坐标轴误导，禁止伪造来源。',
  },
  social: {
    label: '社媒短视频',
    beats: [
      '0–3 秒：结果或反直觉钩子',
      '具体误区：观众常见的错误行动',
      '现场示例：先展示第一步',
      '演示收获：观众能跟做的操作',
      '一句收尾：简单可执行的行动',
    ],
    note: '短句、自然口语、不制造焦虑、不夸张收益，不使用无来源的所谓“数据证据”。',
  },
  course: {
    label: '课程操作演示',
    beats: [
      '教学目标：本节做完能实现什么',
      '初始条件：材料与准备步骤',
      '第一步：清楚展示每个操作',
      '第二步：展示检验结果和常见错误',
      '复盘：三点以内总结可迁移方法',
    ],
    note: '重点让学习者看懂操作，而不是做文字轮播；用清楚编号和视觉标注。',
  },
}
const zhDefaults = {
  topic: 'AI 简报工具 FocusFlow',
  audience: '每天要写周报的产品经理',
  benefit: '把一堆零散工作进度，整理成一页清楚的汇报',
  evidence: '用户输入本周进展 → 点击生成 → 看到结构化简报',
  cta: '了解产品，看看是否适合你的工作',
  duration: '30',
  ratio: '16:9',
  narration: 'silent',
}
let currentType = 'product'
function clean(s) {
  return (
    (s || '')
      .trim()
      .replace(/[\r\n]+/g, ' ')
      .slice(0, 240) ||
    ui.text('（未填写，请由用户补充；不得编造）', '[Ask the user. Do not invent details.]')
  )
}
function timing(seconds) {
  const weights = [0.12, 0.15, 0.4, 0.2, 0.13]
  let sum = 0
  return weights.map((w, i) => {
    let start = sum
    sum = i === 4 ? seconds : Math.round(seconds * weights.slice(0, i + 1).reduce((a, b) => a + b, 0))
    return [start, sum]
  })
}
function generate() {
  if (ui.english) return generateEnglish()
  const type = zhTypes[currentType],
    secs = Number($('duration').value),
    ratio = $('ratio').value,
    topic = clean($('topic').value),
    audience = clean($('audience').value),
    benefit = clean($('benefit').value),
    evidence = $('evidence').value.trim(),
    cta = clean($('cta').value),
    style = $('style').value,
    voice = $('narration').value
  const beats = timing(secs)
    .map(
      ([a, b], i) =>
        `${i + 1}. ${String(a).padStart(2, '0')}–${String(b).padStart(2, '0')} 秒（${b - a}秒）｜${type.beats[i]}\n   - 本镜头必须提供：动态视觉、操作状态（若涉及）、中文字幕、对应的单句旁白文稿。`,
    )
    .join('\n')
  const audio =
    voice === 'speech'
      ? '可选加入由用户主动点击开启的 speechSynthesis 朗读，但必须能静音，且说明语音时长与录屏音轨无法保证同步。不能依赖朗读功能才能播放画面。'
      : '优先无声但完整：五个镜头都必须有适时字幕，并额外输出对应的逐镜头旁白脚本；不要依赖不稳定的浏览器自动配音。'
  const evidenceText = evidence
    ? clean(evidence) +
      '。这是用户提供的演示流程描述，不自动证明产品实际具备相应能力；若无实测 UI/数据，需标注「概念演示」。'
    : '用户尚未提供可核验素材。请全片明确标注「概念演示」，所有产品数值、操作画面仅作虚构示例。'
  return `# Gemini 网页版 Canvas｜完整视频生成指令\n\n请直接在当前 Gemini **网页版 Canvas** 中生成并运行一个 **完整、可自动播放的视频网页**。我不需要策划文字、静态分镜图、PPT、安装命令或 API 调用；请把镜头直接做在一个自包含 HTML 页面里，并在 Canvas 预览中运行。\n\n## 一、任务定义\n- 视频类型：${type.label}\n- 主题：${topic}\n- 目标观众：${audience}\n- 唯一核心价值：${benefit}\n- 已有证据/演示流程：${evidenceText}\n- 总时长：${secs} 秒（按真实时间轴计时，不延长）\n- 画幅：${ratio}，随窗口居中等比缩放，字幕留安全区\n- 视觉语言：${style}\n- 唯一行动引导：${cta}\n\n## 二、精确分镜与秒数\n${beats}\n\n每个镜头的状态要能自然衔接下一个镜头；同一个 UI 的输入、按钮、进度、结果必须因果一致。画面里别让主标题与字幕打架。\n\n## 三、必须交付的可运行页面\n1. 只生成一份完整的 HTML（允许嵌入 CSS/JS/SVG）。默认不依赖 CDN、API Key、外部图片/音频或 npm；必须在 Canvas 预览内能直接运行。\n2. 用同一时间轴控制全部镜头、字幕和模拟交互。支持“从头播放 / 暂停 / 重播 / 全屏”；第一次点击播放能从 0 秒自动播到 ${secs} 秒；重播时正确重置所有按钮、输入框、进度和镜头。\n3. 操作过程不是画五张静态图。需要表现鼠标移动、点击、输入文字、加载/反馈和结果出现，时长合理，避免突然跳变。${type.note}\n4. 用真实应用通常具有的网格、输入框、按钮、层次和留白。不要霓虹、大量粒子、密集弹跳字、默认的“AI 炫光模板”。优先可读性和可信度。\n5. 所有中文字幕校对错别字；字幕与画面不冲突，关键结果留足阅读时间；画面最小字体在目标手机/桌面设备上可读。\n6. ${audio}\n7. 真实产品能力、客户、收入、效果、转化率只能依据用户提供的可检验素材呈现。所有虚构 UI 或数据显著标记“概念演示”，不要让观众误认为真实实录。\n8. 生成后先自查：无白屏、无外部资源失败、无状态跳变、秒数准确、UI 不出框、全屏无字幕裁切、重播正常。\n\n## 四、交付验收\n我应该只需要在 Canvas 中打开网页，点击“从头播放”，全屏录制一次，就能得到一支从开始到结束的完整视频。\n\n请现在直接创建完整网页并运行预览，不要先输出方案，也不要让我另装软件。`
}
const enTypes = {
  product: {
    label: 'Product showcase',
    beats: [
      'Hook — lead with the desired result',
      'Problem — show one concrete frustration',
      'Demo — show input, action, wait and output',
      'Benefit — relate the result to the promise',
      'Close — give one clear next step',
    ],
    note: 'Use realistic product layout. Label any simulated screen as a concept demo.',
  },
  ui: {
    label: 'UI walkthrough',
    beats: [
      'Goal — set the task',
      'Start — show entry and initial state',
      'Action — click, type, load and respond',
      'Verify — match the result to the input',
      'Close — sum up the value',
    ],
    note: 'Move the pointer naturally. Each click needs a visible consequence. Avoid unexplained cuts.',
  },
  explainer: {
    label: 'Explainer',
    beats: [
      'Question — surprise the viewer',
      'Intuition — use an everyday comparison',
      'Mechanism — animate each step',
      'Example — test the idea',
      'Conclusion — give a repeatable takeaway',
    ],
    note: 'Use diagrams, arrows and objects. Never fabricate experiments or infer causation from correlation.',
  },
  data: {
    label: 'Data story',
    beats: [
      'Hook — ask a question',
      'Sample — identify source, date and metric',
      'Chart — reveal the baseline and change',
      'Interpret — compare plausible explanations',
      'Close — frame a verifiable conclusion',
    ],
    note: 'Use clearly labeled examples for missing data. No misleading axes or fabricated sources.',
  },
  social: {
    label: 'Short social video',
    beats: [
      'Hook — start with a result or question',
      'Misconception — show the common mistake',
      'Example — demonstrate the first step',
      'Payoff — show how to repeat it',
      'Close — invite one action',
    ],
    note: 'Use concise speech. Avoid fear, exaggerated promises and unsupported numbers.',
  },
  course: {
    label: 'Lesson',
    beats: [
      'Objective — state the outcome',
      'Before starting — gather the materials',
      'Step one — show the actions',
      'Step two — check the result and errors',
      'Recap — summarize in three points or fewer',
    ],
    note: 'Number the steps and show the actual operations with clear highlights.',
  },
}
const enDefaults = {
  topic: 'FocusFlow AI briefs',
  audience: 'Product managers writing a weekly update',
  benefit: 'Turn scattered progress notes into a clear one-page update',
  evidence: 'Enter notes → Generate → Read the structured brief',
  cta: 'See if the product fits your workflow',
  duration: '30',
  ratio: '16:9',
  narration: 'silent',
}
function generateEnglish() {
  const type = enTypes[currentType]
  const seconds = +$('duration').value
  const styles = [
    'Minimal product presentation with realistic UI proportions and generous spacing',
    'Professional B2B layout with clear details',
    'Documentary feel with natural colors and restrained motion',
    'Educational diagrams with clear structure and quiet transitions',
  ]
  const lines = [
    '# Gemini Canvas video brief',
    '',
    'Create and run a complete playable HTML page in Gemini Canvas for the web. Deliver one self-contained HTML file with inline CSS, JS or SVG. Avoid CDNs, external images, audio files, API keys and build tools. Show the running preview.',
    '',
    '## Brief',
    type.label + ' · ' + seconds + ' s · ' + $('ratio').value,
    'Topic — ' + clean($('topic').value),
    'Audience — ' + clean($('audience').value),
    'Takeaway — ' + clean($('benefit').value),
    'Look — ' + styles[$('style').selectedIndex],
    'Closing action — ' + clean($('cta').value),
    $('evidence').value.trim()
      ? 'User-provided steps, pending verification — ' +
        clean($('evidence').value) +
        '. Mark unverified UI and data as a concept demo.'
      : 'No evidence supplied. Label the entire video “Concept demo” and all simulated values as examples.',
    '',
    '## Timed shots',
  ]
  timing(seconds).forEach(([a, b], i) =>
    lines.push(
      i +
        1 +
        '. ' +
        a +
        '–' +
        b +
        ' s · ' +
        type.beats[i] +
        ' · Include motion, interaction states, timed English captions and a one-sentence voiceover script.',
    ),
  )
  lines.push(
    '',
    '## Playback and review',
    'Keep one continuous timeline with consistent state across shots. Show the pointer, input, click, loading and feedback in sequence. ' +
      type.note,
    'Include play from start, pause, replay and full-screen controls. On replay reset every control, input, progress state and shot. Stop at exactly ' +
      seconds +
      ' seconds.',
    'Center and scale the page to fit. Keep captions inside safe areas and separate from headings. Use readable text, restrained effects and clear spacing. Hold important results long enough to read.',
    $('narration').value === 'speech'
      ? 'Optional speechSynthesis must be user-initiated and mutable. Explain possible recording and timing limitations. The visuals must work without speech.'
      : 'Make every shot understandable without sound. Supply a separate narration script.',
    'Use only verifiable evidence for results, customers and claims. Label simulations clearly. Check for blank frames, missing assets, jumps, clipped captions, timing errors and replay failures. A single full-screen recording should capture the whole video.',
  )
  return lines.join('\n')
}
let focusShot = 0
const edited = new Set()
const fields = ['topic', 'audience', 'benefit', 'evidence', 'cta']
const steps = Array.from({ length: 5 }, (_, i) => {
  const b = document.createElement('button')
  const number = document.createElement('span')
  const separator = document.createElement('span')
  const duration = document.createElement('span')
  number.textContent = String(i + 1).padStart(2, '0')
  separator.textContent = ' · '
  separator.className = 'separator'
  b.append(number, separator, duration)
  b.onclick = () => {
    focusShot = i
    update()
  }
  $('timeline').append(b)
  return b
})
function update() {
  const secs = +$('duration').value
  const beats = (ui.english ? enTypes : zhTypes)[currentType].beats
  const times = timing(secs)
  $('output').textContent = generate()
  $('filename').textContent = 'gemini-canvas-' + currentType + '-' + secs + 's.md'
  $('shotCount').textContent = ui.text('5 镜头', '5 shots') + ' · ' + secs + 's'
  $('format').textContent = $('ratio').value + ' / ' + String(focusShot + 1).padStart(2, '0')
  $('stamp').textContent = times[focusShot].join('–') + 's'
  const topic = $('topic').value.trim()
  $('topicHelp').hidden = !!topic
  $('frameTitle').textContent = topic || ui.text('添加主题', 'Add a topic')
  $('frameNote').textContent =
    [$('benefit').value, $('audience').value, $('evidence').value, $('benefit').value, $('cta').value][
      focusShot
    ].trim() || ui.text('概念演示', 'Concept demo')
  $('shot').textContent = beats[focusShot]
  steps.forEach((b, i) => {
    b.lastElementChild.textContent = times[i][1] - times[i][0] + 's'
    b.setAttribute('aria-pressed', String(focusShot === i))
    b.setAttribute('aria-description', times[i].join('–') + ui.text(' 秒，', ' s. ') + beats[i])
  })
  document
    .querySelectorAll('[data-type]')
    .forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.type === currentType)))
}
function fill(reset = false) {
  const defaults = ui.english ? enDefaults : zhDefaults
  for (const [k, v] of Object.entries(defaults)) {
    if (reset || (fields.includes(k) && !edited.has(k))) $(k).value = v
  }
  update()
}
document.querySelectorAll('[data-type]').forEach(
  (b) =>
    (b.onclick = () => {
      currentType = b.dataset.type
      focusShot = 0
      if (currentType === 'social') {
        $('duration').value = '15'
        $('ratio').value = '9:16'
      }
      if (currentType === 'course') {
        $('duration').value = '45'
        $('ratio').value = '16:9'
      }
      update()
    }),
)
for (const id of [...fields, 'duration', 'ratio', 'style', 'narration']) {
  $(id).oninput = () => {
    edited.add(id)
    update()
  }
}
$('download').onclick = () => {
  const a = document.createElement('a')
  const url = URL.createObjectURL(new Blob([generate()], { type: 'text/markdown;charset=utf-8' }))
  a.href = url
  a.download = $('filename').textContent
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
$('reset').onclick = () => {
  currentType = 'product'
  focusShot = 0
  edited.clear()
  $('style').selectedIndex = 0
  fill(true)
  ui.notify(ui.text('已恢复示例', 'Sample restored'))
}
document.addEventListener('localechange', () => fill())
fill(true)
