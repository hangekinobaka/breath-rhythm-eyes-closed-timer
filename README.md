# 呼吸节奏 · 闭眼计时器 / Breath Rhythm · Eyes-Closed Timer

## 中文

### 关于

我因为需要一个好用的呼吸计时器，找了一圈发现网上没有顺手的，就干脆用 **Vibe coding** 做了一个；顺便也练了练 Vibe coding。它是一个纯静态网页应用（HTML / CSS / JS 三个文件），无需安装依赖、无需联网。界面是为睡前场景设计的暗色极简风格：第一屏是标题与设置，向下滚动会自动吸附到第二屏居中的呼吸球体，点按球体即可开始 / 暂停；不依赖任何外部图片或字体。

### 使用

直接用浏览器打开 `index.html` 即可。在第一屏调整时长等参数，向下滚动（或点「开始呼吸 ↓」）会自动对齐到计时器一屏；点击中央球体开始 / 暂停。浏览器要求先有一次用户操作才允许发声。

### 功能

- 四段时长可分别设置，填 `0` 会自动跳过该阶段；运行中修改会按新时长重新开始当前阶段
- 四种预设：箱式 4-4-4-4、安睡 4-7-8、放松 4-0-6、深长 5-5-5-5
- 「记住常用搭配」选项：每次开始计时自动记录用户自定义的秒数组合（内置预设不记录），按使用次数排序展示（最多 8 个），点击即可套用，可单项删除或清空；记录保存在浏览器本地
- 循环轮数（`0` = 无限）、音量调节
- 四套深色渐变主题：太空（紫）、森林（绿）、海洋（蓝）、太极（黑白灰），默认太空；主题选择保存在浏览器本地。文字、气体和阶段色都随主题主色调变化，不用纯白
- 三种声音提示**默认全部开启**：阶段提示音、语音播报、每秒轻响，可分别关闭
- 中文 / English 语言切换，选择会保存在浏览器本地
- 两屏滚动吸附布局：标题 + 设置在上，居中呼吸球体（兼开始 / 暂停按钮）+ 超大倒计时在下
- 重置、全屏、屏幕常亮
- 快捷键：`空格` 开始 / 暂停，`R` 重置，`F` 全屏

### 声音说明

提示音由 Web Audio API 实时合成，不依赖音频文件：吸气上扬、憋气低音、呼气下降、停住轻音，结束时播放三音和弦。语音播报使用浏览器自带的 `speechSynthesis`，实际音色取决于系统安装的语音包。

### 文件

- `index.html`：页面结构
- `style.css`：样式与主题
- `app.js`：计时、声音与交互逻辑
- `favicon.ico`：浏览器标签图标
- `imgs/`：图标原图与缩放后的移动端图标（180×180、192×192）
- `README.md`：本说明

## English

### About

I needed a good breathing timer, but couldn't find one online that felt right, so I built one with **vibe coding** — and practiced vibe coding along the way. It is a plain static web app (HTML / CSS / JS files) with no dependencies and no network required. The dark, minimal interface is made for bedtime: the first screen holds the title and settings, and scrolling down snaps to a second screen with a breathing orb centered. Tap the orb to start/pause. No external images or fonts.

### Usage

Open `index.html` directly in a browser. Adjust durations on the first screen, then scroll down (or tap **Start breathing ↓**) to snap to the centered timer; tap the orb to start/pause. Browsers require a user interaction before audio can play.

### Features

- Four adjustable durations; `0` skips that phase. Editing while running restarts the current phase with the new duration
- Four presets: Box 4-4-4-4, Sleep 4-7-8, Relax 4-0-6, Deep 5-5-5-5
- "Remember frequent combos" option: every Start records custom four-duration combos (built-in presets are excluded), sorted by usage count (up to 8). Click a combo to apply it, remove one, or clear all. Data is stored locally in the browser
- Cycle count (`0` = endless) and volume control
- Four dark, non-solid themes: Space (purple), Forest (green), Ocean (blue), Taiji (black/white/gray), with Space as the default. The choice is saved locally, and text, gas, and phase colors follow each theme's palette
- All three sound cues **enabled by default**: phase cues, voice announcements, and second ticks; each can be turned off individually
- Chinese / English UI switch, with the choice saved locally in the browser
- Two-screen scroll-snap layout: title and settings first, then a centered breathing orb that doubles as the start/pause button with a large countdown
- Reset, fullscreen, and screen wake lock
- Shortcuts: `Space` start/pause, `R` reset, `F` fullscreen

### Sound

Cue tones are synthesized in real time with the Web Audio API — no audio files involved: rising for inhale, low and steady for hold, falling for exhale, soft and low for rest, plus a three-note chord on completion. Voice announcements use the browser's built-in `speechSynthesis`; the actual voice depends on the speech packs installed on the system.

### Files

- `index.html`: page structure
- `style.css`: styles and themes
- `app.js`: timer, audio, and interaction logic
- `favicon.ico`: browser tab icon
- `imgs/`: source art and resized mobile icons (180×180, 192×192)
- `README.md`: this document
