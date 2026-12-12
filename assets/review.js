const $ = (id) => document.getElementById(id)
const zhItems = [
  ['首屏', '开场 3 秒可理解主题与唯一受众'],
  ['时间', '实际播放时长与预设一致，没有空白终帧'],
  ['连续性', '操作起点、点击、输入、反馈与结果因果连贯'],
  ['复位', '暂停、重播后光标和输入状态回到正确起点'],
  ['画幅', '目标 16:9 / 9:16 / 1:1 无裁剪与横向溢出'],
  ['字幕', '中文字幕无错别字，阅读速度合理并避开安全区'],
  ['对比度', '文字与背景对比清楚，手机尺寸可辨认'],
  ['真实边界', '模拟界面明确标记“概念演示”，真实结论能核对'],
  ['数据', '所有数字、客户案例、收益与效果有来源或明确为模拟'],
  ['音乐版权', '使用的图片、音频与字体具有相应授权'],
  ['权限与隐私', '视频无账户、令牌、客户姓名等未经允许的敏感信息'],
  ['结尾', 'CTA 清楚，真实播放和录屏回看无白屏/跳帧'],
]

const enItems = [
  ['Opening', 'Topic and target viewer are clear within three seconds.'],
  ['Timing', 'Playback matches the target duration without a blank final frame.'],
  ['Continuity', 'Starting state, input, clicks, feedback and outcome agree.'],
  ['Reset', 'Pause and replay restore the proper cursor and input state.'],
  ['Frame', 'No cropping or horizontal overflow at the chosen aspect ratio.'],
  ['Captions', 'Spelling, reading speed and safe areas are correct.'],
  ['Contrast', 'Text is legible on a phone.'],
  ['Simulation', 'Mock interfaces say “Concept demo” and real claims can be checked.'],
  ['Data', 'Numbers, customers and results have sources or simulation labels.'],
  ['Rights', 'Images, audio and typefaces have the necessary permissions.'],
  ['Privacy', 'No private account details, keys or customer names are visible.'],
  ['Ending', 'The next step is clear and the recorded playback has no gaps.'],
]
const t = ui.text
const weights = [12, 18, 32, 23, 15],
  storage = 'gemini-canvas-qa-20261123'
let checked = {}
let sampleProject = true
try {
  const saved = JSON.parse(localStorage.getItem(storage) || '{}')
  if (saved && typeof saved === 'object') {
    for (const k of ['project', 'seconds', 'ratio', 'proof', 'source', 'notes'])
      if (typeof saved[k] === 'string') $(k).value = saved[k]
    if (typeof saved.project === 'string') sampleProject = saved.sampleProject === true
    if (saved.checked && typeof saved.checked === 'object') checked = saved.checked
  }
} catch (_) {}
const persist = () => {
  try {
    const s = { checked, sampleProject }
    for (const k of ['project', 'seconds', 'ratio', 'proof', 'source', 'notes']) s[k] = $(k).value
    localStorage.setItem(storage, JSON.stringify(s))
    $('status').textContent = ''
  } catch (_) {
    $('status').textContent = t(
      '无法在本机保存，请在刷新前导出。',
      'Storage is unavailable. Export before reloading.',
    )
  }
}
const safe = (v) => String(v || '').trim()

function render() {
  const secs = Number($('seconds').value)
  const valid = Number.isInteger(secs) && secs >= 10 && secs <= 300
  const items = t(zhItems, enItems)
  const names = t(
    ['开场钩子', '问题和用户情境', '连续操作与变化', '结果核对与证据', '结尾与行动'],
    ['Opening', 'Problem and context', 'Action and feedback', 'Result and evidence', 'Close and next step'],
  )
  const unit = t(' 秒', ' s')
  $('timeline').replaceChildren()
  let start = 0
  if (valid)
    names.forEach((name, i) => {
      const end = i === 4 ? secs : start + Math.floor((secs * weights[i]) / 100)
      const li = document.createElement('li')
      const time = document.createElement('span')
      li.textContent = '0' + (i + 1) + ' / ' + name
      time.textContent = start + '–' + end + unit
      li.append(time)
      $('timeline').append(li)
      start = end
    })
  const check = $('durationCheck')
  const input = $('seconds')
  const anchor = valid ? $('timeline') : input
  if (check.previousElementSibling !== anchor) anchor.after(check)
  if (valid) {
    input.removeAttribute('aria-invalid')
    input.removeAttribute('aria-describedby')
  } else {
    input.setAttribute('aria-invalid', 'true')
    input.setAttribute('aria-describedby', 'durationCheck')
  }
  check.textContent = valid
    ? t('合计 ', 'Total ') + start + ' / ' + secs + unit
    : t('请输入 10–300 之间的整数秒。', 'Enter a whole number from 10 to 300 seconds.')
  const missing = items.map((r, i) => (checked[i] === true ? null : '- ' + r.join(' · '))).filter(Boolean)
  const count = items.length - missing.length + ' / ' + items.length
  $('count').textContent =
    t('人工确认 ', 'Manually checked ') + count + t('，待检查 ', ' · remaining ') + missing.length
  const real = $('proof').value === 'verified',
    url = safe($('source').value),
    goodUrl = /^https:\/\/[^\s/]+(?:\/[^\s]*)?$/i.test(url)
  $('warning').textContent =
    real && !goodUrl
      ? t(
          '真实素材缺少公开 HTTPS 来源，不可声明已核实。请补链接或切换为概念演示。',
          'Supply a public HTTPS source or switch to concept mode. This footage cannot be called verified.',
        )
      : t(
          '仅供人工自查。请在真实设备回看成片并检查授权。',
          'This is a self-review. Check rights and replay on a real device.',
        )
  const proof = real
    ? goodUrl
      ? t('用户提供来源，待人工核实', 'Source supplied, pending verification')
      : t('缺少来源，不可宣称实测', 'Missing source, do not claim verification')
    : t('概念演示', 'Concept demo')
  const lines = [
    t('# Gemini Canvas 视频返工与验收单', '# Gemini Canvas revision brief'),
    safe($('project').value) || t('未命名视频', 'Untitled video'),
    (valid ? secs + unit : t('无效时长', 'Invalid duration')) + ' · ' + $('ratio').value,
    proof,
    t('来源 · ', 'Source · ') + (url || t('未填写', 'Not supplied')),
    t('用户自查 · ', 'Self-review · ') + count,
    '',
    t('## 待处理项', '## Remaining fixes'),
    ...(missing.length
      ? missing
      : [t('没有未勾选项，仍需播放和发布前复核。', 'All marked. Replay and review before publishing.')]),
    '',
    t('## 用户记录', '## Notes'),
    safe($('notes').value) || t('暂无', 'None'),
    '',
    t('## 返工要求', '## Revision instructions'),
    t(
      '请在 Gemini 网页版 Canvas 修复这些具体问题，保留其他功能和真实数据。逐项说明位置、验证步骤与失败回退。禁止虚构客户、收入、排名、授权或截图。',
      'Fix these issues in Gemini Canvas on the web. Retain existing behavior and real data. Explain the location, verification and rollback of each change. Never invent customers, earnings, rankings, permissions or screenshots.',
    ),
    t('检查记录仅代表用户自查。', 'These checks reflect user review only.'),
  ]
  $('output').textContent = lines.join('\n')
  $('copy').disabled = $('download').disabled = !valid
  persist()
}
function labels() {
  if (sampleProject) $('project').value = t('教学演示（未录制）', 'Lesson demo (not recorded)')
  $('checks').replaceChildren()
  t(zhItems, enItems).forEach((r, i) => {
    const label = document.createElement('label'),
      c = document.createElement('input'),
      s = document.createElement('span'),
      small = document.createElement('small')
    label.className = 'check'
    c.type = 'checkbox'
    c.checked = checked[i] === true
    c.onchange = () => {
      checked[i] = c.checked
      render()
    }
    s.textContent = r[0]
    small.textContent = r[1]
    s.append(small)
    label.append(c, s)
    $('checks').append(label)
  })
  render()
}
document.addEventListener('localechange', labels)
$('project').oninput = () => {
  sampleProject = false
  render()
}
for (const key of ['seconds', 'ratio', 'proof', 'source', 'notes']) $(key).oninput = render
$('download').onclick = () => {
  const url = URL.createObjectURL(
    new Blob(['\uFEFF' + $('output').textContent], { type: 'text/plain;charset=utf-8' }),
  )
  const a = document.createElement('a')
  a.href = url
  a.download = 'gemini-canvas-video-qa.txt'
  a.click()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
$('reset').onclick = () => {
  if (
    !confirm(
      t('确定清空本机验收记录？无法撤销。', 'Clear this review on this device? This cannot be undone.'),
    )
  )
    return
  checked = {}
  sampleProject = false
  for (const key of ['project', 'source', 'notes']) $(key).value = ''
  $('seconds').value = '30'
  $('ratio').value = '16:9'
  $('proof').value = 'concept'
  labels()
  ui.notify(t('已清空检查记录', 'Review cleared'))
}
labels()
