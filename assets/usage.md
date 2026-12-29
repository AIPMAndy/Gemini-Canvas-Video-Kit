# Gemini-Canvas-Video-Kit · 使用说明

[Gemini-Canvas-Video-Kit](https://aipmandy.github.io/Gemini-Canvas-Video-Kit/) · [JSON 示例](https://aipmandy.github.io/Gemini-Canvas-Video-Kit/assets/usage.json)

## 如何生成 15 秒竖屏分镜？可以直接下载视频吗？

Gemini Canvas Video Kit 会生成五镜提示词，可复制或下载 Markdown。选择社媒短片、15 秒和 9:16，五镜分别为 2、2、6、3、2 秒。生成页面、预览和录屏需要另行完成。

## 输入与预期结果

这是可离线核对的静态示例。只读取示例无需登录、上传或调用接口。

```json
{
  "input": {
    "topic": "演示如何筛选读书笔记",
    "audience": "读书会成员",
    "benefit": "根据标签查找笔记",
    "evidence": "",
    "cta": "试着筛选一条笔记",
    "type": "social",
    "duration": 15,
    "ratio": "9:16"
  },
  "expected": {
    "shots": 5,
    "seconds": [
      2,
      2,
      6,
      3,
      2
    ],
    "total": 15,
    "notice": "请全片明确标注「概念演示」",
    "filename": "gemini-canvas-social-15s.md",
    "format": "Markdown"
  },
  "review": {
    "input": {
      "project": "教学演示（未录制）",
      "seconds": 15,
      "ratio": "16:9",
      "proof": "concept",
      "checked": 0
    },
    "expected": {
      "checks": 12,
      "pending": 12,
      "filename": "gemini-canvas-video-qa.txt",
      "format": "TXT"
    },
    "invalidSeconds": [
      9,
      301
    ],
    "whenInvalid": "Copy and download are disabled."
  }
}
```

## 操作顺序

1. 只读核对样例时，将五段秒数相加。
2. 选「社媒短片」，替换主题、受众、要点和结尾行动。清空示例证据，检查提示词是否要求标注「概念演示」。
3. 验收单是另一项独立示例。输入 15 秒，选择 16:9 的概念演示，保留 12 项未勾选，下载 TXT 检查待处理清单。

## 限制与排错

工作室支持 15、30、45、60 秒和 9:16、16:9。生成提示词无需登录或密钥。进入外部 Gemini 服务受其账号和可用性限制。验收页接受 10 至 300 的整数秒，导出 TXT。

主题为空时会保留占位提示。改主题时，其他预填内容不会一起替换。请逐项检查，缺少素材时清空证据。验收时长无效会禁用复制和下载，请改成范围内的整数。

## Can I download a 15-second vertical video from the planner?

Select the social preset, 15 seconds and 9:16 for a five-shot prompt with 2, 2, 6, 3 and 2 seconds per shot. Copy or save Markdown. Page generation and screen recording are separate steps.

1. Add the five durations and compare with the requested length.
2. Choose Social. Replace the topic, audience, benefit and call to action. Clear the demo evidence and check the concept label instruction.
3. For a separate checklist example, use a 15-second 16:9 concept demo. Leave all 12 items unchecked and inspect the downloaded TXT brief.

The planner supports 15, 30, 45 or 60 seconds in 9:16 or 16:9. Local planning needs no login or key. External access to Gemini may require an account. The separate review tool accepts 10–300 whole seconds and exports TXT.

An empty topic leaves a placeholder. Changing the topic leaves other defaults in place. Review each field and clear the evidence if none is available. Invalid review durations disable copy and download until corrected.

## 来源与下一步 · References

- [提示词工作室](https://aipmandy.github.io/Gemini-Canvas-Video-Kit/#studio)
- [人工验收与返工单](https://aipmandy.github.io/Gemini-Canvas-Video-Kit/review.html)
- [时间分配逻辑](https://github.com/AIPMAndy/Gemini-Canvas-Video-Kit/blob/42e2887763c4f27c84bf3513db4cba2ad08c3e80/assets/gemini-canvas-video-kit.js)
- [验收规则](https://github.com/AIPMAndy/Gemini-Canvas-Video-Kit/blob/42e2887763c4f27c84bf3513db4cba2ad08c3e80/assets/review.js)
