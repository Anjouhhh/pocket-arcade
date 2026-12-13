# Pocket Arcade

同一个题目交给不同的 AI 编程工具来做：一台真的能玩的复古掌机，用工程蓝图的方式呈现。这个仓库存放每次运行的原样产物、prompt、测试方案和运行记录。

入口页：<https://anjouhhh.github.io/pocket-arcade/>

## 在线地址

| 运行 | 模型 / 工具 | 档位 | 日期 | 在线地址 | 运行记录 |
|---|---|---|---|---|---|
| claude-L-1 | Claude Code | L 长档 | 2026-12-11 | <https://anjouhhh.github.io/pocket-arcade/runs/claude-L-1/> | [RUN.md](runs/claude-L-1/RUN.md) |
| codex-L-1 | Codex CLI | L 长档 | 2026-12-11 | <https://anjouhhh.github.io/pocket-arcade/runs/codex-L-1/> | [RUN.md](runs/codex-L-1/RUN.md) |
| codex-L-1（单文件版） | Codex CLI | L 长档 | 2026-12-11 | <https://anjouhhh.github.io/pocket-arcade/runs/codex-L-1/Pocket%20Arcade.html> | 同上 |
| gemini-Mzh-1 | Gemini | M 中文简化版 | 2026-12-12 | <https://anjouhhh.github.io/pocket-arcade/runs/gemini-Mzh-1/> | [RUN.md](runs/gemini-Mzh-1/RUN.md) |
| claude-M-1 | Claude Code / Opus 5.5 | M 中档 | 2026-12-12 | <https://anjouhhh.github.io/pocket-arcade/runs/claude-M-1/> | [RUN.md](runs/claude-M-1/RUN.md) · [NOTES.md](runs/claude-M-1/NOTES.md) |
| codex-M-1 | Codex | M 中档 | 2026-12-12 | <https://anjouhhh.github.io/pocket-arcade/runs/codex-M-1/> | [RUN.md](runs/codex-M-1/RUN.md) · [NOTES.md](runs/codex-M-1/NOTES.md) |

旧地址 `/claude/`、`/codex/`、`/gemini/` 仍然能打开，会自动跳到上面对应的新地址。

## 目录

```
index.html      入口页（GitHub Pages 首页）
404.html        找不到页面时显示；旧地址在这里跳到新地址
PROMPT.md       长档（L）prompt 原文
TEST-PLAN.md    测试方案：三档 prompt、运行规则、评分表、结果记录
runs/
  <模型>-<档位>-<序号>/   一次运行的原样产物，另附 RUN.md
```

- 档位见 [TEST-PLAN.md](TEST-PLAN.md) 第 2 节：S 短档、M 中档、L 长档。`Mzh` 指 Gemini 那次用的中文简化版 M 档 prompt，和英文 M 档不完全一样，见它的 RUN.md。
- `runs/` 下每个目录都是模型交出来的原样产物，只另加了 `RUN.md`。`NOTES.md`、`tests/`、`qa/` 这些是模型自己写的。
- 新的运行按同样的规则放：`runs/claude-S-1/`、`runs/codex-M-2/` 这样命名，再在 `index.html`、本文件的表格和 TEST-PLAN.md 第 5 节各加一行。

## 本地打开

所有版本都是纯静态网页。在仓库根目录运行：

```
python3 -m http.server 8000
```

再打开 <http://localhost:8000/>。
