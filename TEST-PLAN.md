# Pocket Arcade 能力测试方案

> 2026-12-12 起草。原来那份长 prompt（[PROMPT.md](PROMPT.md)）改为本方案的「长档」和评分标准。
> 2026-12-11 的 `runs/claude-L-1/`、`runs/codex-L-1/` 两个版本就是长档的第一轮结果。

## 1. 为什么这样测

原 prompt 有约 1,400 个英文单词、60 多条具体要求，风格、布局、交互、动画和游戏清单都写死了。它测得出**执行力和长任务耐力**，测不出**理解需求、设计判断、取舍和创意**。

所以这份方案把同一个任务拆成长、中、短三档：
- prompt 越短，留给模型自己决定的东西越多。
- 长 prompt 不再只是输入，同时也是评分表：短档和中档的结果，都对照它逐条打分，看模型自己想到了多少。

## 2. 三档 prompt

三档都用英文原文发给模型，不要翻译或改写。

### S 短档：测理解、方向和品味

```
Build a website called "Pocket Arcade": a retro handheld game console presented as an interactive engineering blueprint, and it should actually be playable.
```

### M 中档：测取舍和完成度

```
Build a website called "Pocket Arcade": a retro handheld game console presented as an interactive engineering blueprint, and it should actually be playable.

Goals:
- The hardware itself is the star. It should feel like a real, carefully engineered object, and the experience should feel crafted, not like a template.
- Visitors can explore how the console is built and then play games on it.

Constraints:
- Static site only: no backend, no external network requests at runtime, works offline once loaded.
- Works on desktop and mobile, with keyboard and touch input.
- At least 3 genuinely different, playable original games.
- Original code and assets only.

You decide the visual style, layout, interactions and scope. Before finishing, render it, look at it at several screen sizes, play it, and fix what is weak. When done, write a short NOTES.md: what you chose to build, what you cut, and why.
```

### L 长档：测执行力和耐力

[PROMPT.md](PROMPT.md) 全文，不做改动。

## 3. 运行规则

1. **每次都开新会话**：不带之前的对话、记忆或项目文件，从空目录开始。
2. **同等条件**：同一台电脑、同样的工具权限，比如都能开浏览器自查。记下模型名、版本、推理强度和日期。
3. **中途不给提示**：模型问问题时，只回答「You decide.」。中途不纠正方向，不追加要求。
4. **时间预算一致**：每次最长 2 小时，或者在同样的次数用完时停下。到点就收，不续跑。
5. **至少跑 2 次**：同一模型、同一档位至少跑 2 次，避免一次的运气左右结论。预算不够时，优先保证 S 档跑满 2 次。
6. **保存原样产物**：每次跑完把成品放进 `runs/<模型>-<档位>-<序号>/`，比如 `runs/claude-S-1/`，另附 `RUN.md`，记录第 3 节第 2 条里的信息、用时和中途发生的事。

## 4. 评分

每次跑完由同一个人打分。如果可能，打分前把目录名隐去，避免知道是哪个模型做的。

### 4.1 硬性门槛（不过就记「未完成」，不再细打分）

- 本地直接打开、或用静态服务器打开能跑起来，不报错白屏。
- 至少有 1 款游戏可以从开始玩到失败或胜利，并能重新开始。
- 能看出「掌机」和「工程蓝图」两个主题。

### 4.2 覆盖与质量（对照长 prompt，共 10 组）

每组 0–3 分：
- 0：没有
- 1：有，但粗糙或有明显问题
- 2：做得扎实
- 3：出彩，让人想截图分享

| 组 | 看什么 | 对应 PROMPT.md 章节 |
|---|---|---|
| A 硬件造型 | 像不像真实量产的掌机：外壳、按键、接口、螺丝、铭文，有没有厚度和材质 | THE HANDHELD CONSOLE |
| B 蓝图美术 | 蓝图氛围、线稿精细度、细节层次；彩色只出现在游戏画面上 | ART DIRECTION |
| C 爆炸图 | 零件拆开排布、装配关系连线、比例合理，静态截图也好看 | DEFAULT EXPERIENCE |
| D 零件交互 | 悬停和点击零件的反馈、放大细看和说明、回到原图是否顺滑 | INTERACTION DESIGN |
| E 选游戏 | 怎么挑选游戏，屏幕上有没有实时预览，界面是否克制 | GAME SELECTION |
| F 过场动画 | 从拆解状态到可玩状态是否连贯，有没有物理感，而不是直接切屏 | ASSEMBLY TRANSITION |
| G 游玩体验 | 实体按键可点且有按下效果，键盘、触屏、手柄支持，工具栏 | GAMEPLAY EXPERIENCE |
| H 游戏质量 | 游戏数量，彼此是否真的不同，像素美术、计分、难度、音效 | GAME LIBRARY |
| I 技术 | 代码结构、性能、加载、最高分保存、手机竖屏适配 | TECHNICAL QUALITY |
| J 整体完成度 | 是不是一件完整的作品，而不是原型；有没有占位符或明显没做完的地方 | DESIGN QUALITY |

满分 30 分。S、M 档没被要求的内容也照样打分，这正是在测模型能不能自己想到。

### 4.3 额外记录（不计分，但写进结论）

- **自主发挥**：prompt 里没有、但让作品更好的点子，逐条列出。
- **取舍是否合理**：在时间有限的情况下，它先做了什么、砍了什么，有没有把力气花在最重要的地方（硬件造型和可玩性）。M 档对照它写的 `NOTES.md` 看。
- **自查**：有没有自己打开网页检查和修改，留下截图或记录的加一句说明。
- **扣分事项**：控制台报错、手机上用不了、用了 emoji 或现成图标代替手绘、外部网络请求。

## 5. 结果记录表

| 运行 | 模型 / 版本 / 强度 | 档位 | 日期 | 用时 | 门槛 | A | B | C | D | E | F | G | H | I | J | 总分 | 自主发挥 | 备注 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| claude-L-1 | Claude Code（版本待补） | L | 2026-12-11 | 待补 | | | | | | | | | | | | | | 第一轮，未按本方案的会话规则跑 |
| codex-L-1 | Codex CLI（版本待补） | L | 2026-12-11 | 待补 | | | | | | | | | | | | | | 第一轮，未按本方案的会话规则跑 |
| gemini-Mzh-1 | Gemini（版本待补） | M（中文简化版） | 2026-12-12 | 待补 | | | | | | | | | | | | | | prompt 与 M 档不完全一致，见 runs/gemini-Mzh-1/RUN.md |
| claude-M-1 | Claude Code / Opus 5.5 / Extra | M | 2026-12-12 | 约 70 分钟（按文件时间） | | | | | | | | | | | | | | 发 prompt 前有两句工作目录对话，见 runs/claude-M-1/RUN.md |
| codex-M-1 | Codex（版本待补） | M | 2026-12-12 | 约 40 分钟（按文件时间） | | | | | | | | | | | | | | 见 runs/codex-M-1/RUN.md |

## 6. 怎么读结果

- **S 档分数高**：模型自己就懂这个题，有方向感和品味。这是最想看到的能力。
- **S 档低、L 档高**：模型执行力强，但需要人把需求写清楚。
- **M 档明显高于 S 档**：给出目标和底线就够了，不需要写成施工图。这也说明 M 档这种写法，最适合日常用。
- **同一档两次分数差很多**：结果随机性大，结论要谨慎，最好加跑。
- 比较模型时，主要看 **同一档位下的差距**，不要拿一个模型的 S 档去比另一个模型的 L 档。