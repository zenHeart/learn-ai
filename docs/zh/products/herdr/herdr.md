---
title: Herdr 教程
description: 在 Windows、macOS 和 Linux 上安装 Herdr 0.9.5，用鼠标管理终端与 Agent，配置 SSH 多机连接，验证分离、重连与重启恢复。
---

# Herdr 教程

**把 Herdr 服务器运行在代码和工具所在的机器上。** 客户端可以随时断开，服务器会继续运行终端里的任务。本文以 **Herdr 0.9.5 稳定版（2026 年 12 月）** 为准，带你搭一个左侧跑 Agent、右侧跑测试的工作区，再把远程项目接入同一个窗口。

准备好 Windows、macOS 或 Linux 终端。体验分屏、分离和重连只需要 Herdr。要观察 Agent 状态，先在任务所在机器上安装并登录 Claude Code 或 Codex。远程部分还需要能通过 SSH（安全远程登录）访问目标机器的账号。

## 先分清会话、布局和进程

| 概念 | 它管理什么 | 什么时候用 |
| --- | --- | --- |
| Session（会话） | 持久后台服务器的命名空间。运行 `herdr` 进入默认会话 | 需要完全隔离面板、通信接口和持久状态时，用 `herdr session attach work` 进入命名会话 |
| Workspace（工作区） | 一个项目的容器，包含标签页和面板。侧边栏按工作区汇总 Agent 状态 | 每个仓库、任务或独立调查建一个工作区 |
| Tab（标签页） | 工作区内的一套面板布局 | 在同一项目里分开查看开发、日志和服务 |
| Pane（面板） | 运行真实进程的终端，可以向右或向下拆分。客户端分离后仍存活 | 一边运行 Agent，一边跑测试 |
| Agent（智能体） | Herdr 在面板里识别出的编程助手进程 | 从侧边栏找出需要你回应的任务，点击跳回对应面板 |
| Modes（交互模式） | 鼠标可直接操作界面。键盘输入由当前模式决定 | 终端模式（terminal）把按键交给焦点面板。前缀模式（prefix）接收一次 Herdr 操作。导航模式（navigate）保持导航界面，方便连续切换 |

## 1. 按平台安装和更新 {#install}

### 用官方安装器

按平台选一组命令。新装默认使用 `stable` 通道。安装脚本会下载并执行官方发布的程序，请在允许执行这些脚本的环境中运行。

**Windows x64 · PowerShell**

```powershell
powershell -ExecutionPolicy Bypass -c "irm https://herdr.dev/install.ps1 | iex"
herdr
```

**Windows x64 · 命令提示符（cmd.exe）**

如果终端安全软件拦截直接执行下载内容的 PowerShell 命令，可在策略允许时打开命令提示符，用官方批处理安装器。下面的命令会写入并删除 `install.cmd`，请选用没有同名文件的目录。

```cmd
curl.exe -fsSLo install.cmd https://herdr.dev/install.cmd && install.cmd && del install.cmd
herdr
```

**macOS / Linux · Shell**

```bash
curl -fsSL https://herdr.dev/install.sh | sh
herdr
```

| 平台 | 官方直接安装的位置 | 默认配置文件 |
| --- | --- | --- |
| Windows x64 | 稳定入口 `%LOCALAPPDATA%\Programs\Herdr\bin`，版本文件在 `%USERPROFILE%\.herdr\packages\standalone\releases` 下 | `%APPDATA%\herdr\config.toml` |
| macOS（Apple 芯片或 Intel） | `~/.local/bin/herdr` | `~/.config/herdr/config.toml` |
| Linux（x86_64 或 aarch64） | `~/.local/bin/herdr` | `~/.config/herdr/config.toml` |

Windows 安装器把当前版本目录加入 `PATH`（终端查找命令的路径）。安装或更新后若找不到命令，先重开终端再检查 `PATH`。Windows ARM64 可通过模拟运行 x64 构建，作为远程主机时不保证所有功能可用。

若手动下载 `herdr-windows-x86_64.zip`，请保留完整解压目录，包括随包提供的终端运行库，别只复制 `herdr.exe`。仅 **0.9.5** 的这个压缩包对应以下 SHA-256 校验值。

```text
d2c6c9c971c43a0bfdde8c692a9a1a7a45c3e4807cd01ae45662b4734fac1cbf
```

### 按安装来源更新

已经在用包管理器时，选择下表中对应的一行即可。无论哪种方式，安装后都可以在新终端运行 `herdr --version` 核对版本，再运行 `herdr` 打开终端界面。

| 来源 | 安装 | 后续更新 |
| --- | --- | --- |
| 官方安装器 | 上面的平台脚本 | `herdr update` |
| Homebrew | `brew install herdr` | 用 Homebrew 更新 |
| mise | `mise use -g herdr` | 用 mise 更新 |
| Nix | `nix profile install github:herdrdev/herdr/v0.9.5` | 示例固定版本，升级时用 Nix 指向目标发布标签 |

**只有官方安装器管理的版本使用 `herdr update`。** 直接安装可用 `herdr channel set preview` 切到预览版，用 `herdr channel set stable` 回到稳定版。切换会尝试安装所选通道的最新版。已有的 Windows 预览版需要显式切回稳定版。

更新客户端后，兼容的旧服务器可能仍在运行。用 `herdr status client` 和 `herdr status server` 分别检查。直接安装的 Unix 版本可用实验性的 `herdr update --handoff` 尝试把运行中的面板交给新服务器。Windows 和包管理器更新不支持这种交接。

## 2. 用鼠标搭出第一个工作区 {#workspace}

1. 在项目目录运行 `herdr`。如果安装后已经进入界面，直接使用当前窗口。空会话会自动打开第一个工作区。
2. **右键点击面板**，从菜单向右拆分。拖动分隔线调整宽度，点击左侧面板，在里面运行已安装的 `claude` 或 `codex`。
3. 点击右侧面板，运行项目已有的测试命令。想保留测试输出时，从右键菜单新建标签页查看日志，再点击原标签页切回来。
4. 点击侧边栏中的工作区或 Agent，确认焦点回到对应位置。Windows 收到 Herdr 通知后，还可以从通知中心点击通知跳回对应面板。

鼠标就能完成以上操作。习惯键盘后，可按默认前缀 **`Ctrl+b`，松开，再按一个动作键**。例如向右拆分时，第二次只按 `v`。

| 动作键 | 效果 |
| --- | --- |
| `?` | 显示当前实际生效的全部键位 |
| `v` / `-`（minus） | 向右 / 向下拆分 |
| `c` | 新建标签页 |
| `w` | 打开工作区导航 |
| `q` | 分离当前客户端，保留面板进程 |

**试一次重连。** 记住左侧对话和右侧测试输出，关闭客户端窗口或按 `Ctrl+b` 再按 `q`。在外层终端依次运行下面两条命令，先检查本地客户端和运行中的服务器，再回到默认会话。

```bash
herdr status
herdr
```

如果练习时进入的是命名会话 `work`，分离后仍要运行 `herdr session attach work`。忘记名称时先用 `herdr session list` 查看。

## 3. 读懂 Agent 状态，准备对话恢复 {#agents}

| 状态 | 含义 | 接下来做什么 |
| --- | --- | --- |
| `working` | 正在运行 | 可以转去处理其他工作区 |
| `blocked` | 等待输入、批准或决定 | 点击面板，阅读请求后再决定 |
| `done` | 已完成，当前客户端还没看过结果 | 打开面板检查输出 |
| `idle` | 已查看完成结果，或正在等待下一条输入 | 核对提示符后继续输入 |
| `unknown` | Herdr 无法可靠判断状态 | 查看面板并按[排错步骤](#troubleshooting)检查识别依据 |

每个客户端分别记录自己看过的完成结果，命令行读取服务器的记录。因此一个窗口仍显示 `done`，另一个窗口可能已经显示 `idle`。这两个状态都不能证明测试通过。

**需要重启后继续同一段对话时**，在运行 Agent 的机器上，先检查集成，再为实际使用的工具安装对应项。安装集成会修改该 Agent 的配置，写入用于上报会话标识的钩子。只想观察状态时可以跳过安装。

```bash
herdr integration status
```

| 已初始化的工具 | 安装或更新集成 | 支持恢复的最低集成版本 |
| --- | --- | --- |
| Claude Code | `herdr integration install claude` | 6 |
| Codex | `herdr integration install codex` | 5 |

再次运行 `herdr integration status` 核对集成版本，再在面板内启动新的 Agent 对话。Claude Code 和 Codex 的状态仍由 Herdr 读取面板内容判定，集成提供恢复对话所需的会话标识。

## 4. 连接一台远程机器 {#remote}

以下示例用 `workbox` 表示已配置的 SSH 主机别名。没有别名时，换成实际的 `用户名@主机名`。先确认能从本机登录，且远端有项目和所需的 Agent。

### 方式 A · 先登录，再在远端运行 Herdr

适合已经在用 SSH 终端的场景。在本机运行第一行，登录成功后在远端运行第二行。若远端尚未安装 Herdr，先在远端按[第 1 步](#install)安装。

```bash
ssh workbox
herdr
```

界面、服务器和面板都在远端运行。分离客户端后可以断开 SSH。下次重复这两步，就能回到远端默认会话。

### 方式 B · 用本地客户端附着远端会话

适合希望保留本机主题、键位和图片剪贴板的场景。在**本机终端**运行下面一条命令。服务器和面板仍在远端，本机通过 SSH 接收终端内容并绘制界面。

```bash
herdr --remote workbox
```

要连接远端命名会话 `agents`，改用下面这条。下次重连也要指定同一名称。

```bash
herdr --remote workbox --session agents
```

首次连接需要安装或更换远端程序时，先核对目标主机和对运行中任务的影响，再决定是否确认。只连接一台机器时，无需先保存机器。

## 5. 在一个窗口管理多台机器 {#machines}

`herdr machine add` 会通过 SSH **检查远端程序、准备并启动目标会话的服务器，成功后才保存机器**。每条记录对应一台主机上的一个会话。以下示例把 SSH 主机 `workbox` 上的 `agents` 会话保存为侧边栏名称 `Build box`。

### 先检查远端

1. 在本机运行 `ssh workbox`，确认能登录正确的主机和账号。在远端运行 `herdr --version`，再与本机版本对照。
2. **交互式添加**时，缺少兼容程序可按提示批准安装或更新。如果提示要替换正在运行的服务器，先保存工作。停止服务器会结束其面板进程，取消添加则不会保存记录。
3. **脚本或非交互终端**无法代替你批准安装。先让执行脚本的账号能免交互登录，再在远端预装与本机匹配的 **0.9.5**。Linux / macOS 使用 `~/.local/bin/herdr`，Windows 使用完整安装包。确认该 SSH 用户在新连接中能找到程序。

如果看到 `matching remote herdr 0.9.5 is not installed at "$HOME/.local/bin/herdr"`，随后出现 `run from an interactive terminal to approve installation; machine was not saved`，说明本次准备失败。按上一步预装同版，或回到交互终端批准安装，然后重新添加。已有兼容程序和服务器时，Herdr 可以复用它们，无需仅因版本号不同就停服。

### 在本机添加并验证

回到本机终端执行。指定 `--remote-session` 可以避免选错会话。

```bash
herdr machine add workbox --label "Build box" --remote-session agents
herdr machine list
herdr machine status "Build box"
```

省略 `--remote-session agents` 时，交互终端会查找运行中的会话。只有一个时自动选中，有多个时让你选择，没有时使用 `default`。非交互终端省略该参数会选 `default`。

- **核对保存结果**。在 `machine list` 输出里找到 `Build box`。`machine status` 不弹出认证提示，显示 `reachable` 表示本次检查可达。运行 `herdr machine status` 可一次检查所有已保存机器。
- **核对实际连接**。在本机运行 `herdr`，点击侧边栏的 `Build box`，打开远端工作区，确认能看到 `agents` 的面板，再点 `Local` 回本机。其他主机使用各自的 SSH 地址和标签重复添加。
- **核对命令目标**。在本机运行 `herdr --machine "Build box" agent list` 查看该记录对应的远端 Agent。切换侧边栏不会改变已有终端里命令的目标。`--remote` 接 SSH 地址，`--machine` 接已保存的标签或 ID。

### 处理断线和认证

出现 `! auth` 时，点击提示查看原因。在支持共享 SSH 连接的 macOS / Linux 客户端上，回到交互终端重新认证并复查。

```bash
herdr machine reconnect "Build box"
herdr machine status "Build box"
```

`reconnect` 只负责认证和验证连通性，不会安装或更新远端程序。Windows 本地客户端暂不支持上述共享认证恢复流程，可先用 `ssh workbox` 排查登录，再用 `herdr --remote workbox --session agents` 验证目标会话。缺少兼容程序时，回到交互终端处理安装提示。

管理记录时，`herdr machine` 下的 `rename` 用于改名，`disable` / `enable` 用于停用和重新启用，`remove` 用于移除记录。停用或移除记录后，远端会话仍可继续运行。

## 6. 按断开原因恢复会话 {#restore}

| 发生了什么 | 保留了什么 | 如何继续 |
| --- | --- | --- |
| 分离客户端、关闭终端或 SSH 断开，服务器仍在运行 | 原面板和进程继续运行 | 回到同一机器、同一会话，用原连接命令重新附着 |
| Mac 正常重启或 Windows 正常关机后再开机 | Herdr 在系统关闭应用前保存状态。原进程已结束 | 启动 Herdr，检查工作区、标签页、面板和目录，再核对 Agent 对话 |
| 主动停止服务器后重新启动 | 从已保存的布局重建面板。普通 shell、开发服务和测试进程不会自动续跑 | 检查输出和任务进度，按需重新启动服务或测试 |

**怎样判断对话恢复成功？** 默认启用原生会话恢复。重新附着后，有效的集成会话标识或 Agent 自己上报的恢复命令可让 Herdr 在原面板续接对话。打开面板，确认能看到并继续之前的对话。仅有历史画面不能证明原进程还在。如果只看到原目录下的新 shell，检查集成及会话标识。强制关机或断电时，最后一次变更可能来不及保存。

**确定要结束任务时**，先保存工作，在目标机器的外层终端核对会话，再选择对应的停止命令。停止操作会终止目标会话的全部面板进程。

| 操作目标 | 检查 | 停止 | 再次打开 |
| --- | --- | --- | --- |
| 默认会话 | `herdr status server` | `herdr server stop` | `herdr` |
| 命名会话 `work` | `herdr session list` | `herdr session stop work` | `herdr session attach work` |

从 0.9.4 起，Linux / macOS 上关闭启动 Herdr 的 shell 不再停止服务器。旧脚本如果依赖 `SIGHUP` 停服，请改用 `herdr server stop` 或向目标服务器发送 `SIGTERM`。

## 7. 按症状排错 {#troubleshooting}

### 看不到 Agent，或状态和面板不一致

在目标会话的另一个面板里，先运行 `herdr agent list`。若列表里没有目标，用 `herdr pane list` 找到面板 ID。把示例中的 `w1:p1` 换成实际 ID。

```bash
herdr agent list
herdr pane list
herdr agent explain w1:p1 --json
herdr integration status
```

查看判定结果、命中规则和回退原因。若 Agent 藏在面板内另开的 tmux 中，Herdr 可能只看到 tmux。可在 Herdr 面板直接启动 Agent 再比较。涉及批准请求时，以面板实际内容为准。

### 键位无效或配置没生效

先按 `Ctrl+b` 再按 `?` 查当前绑定。若前缀本身就没反应，检查自定义前缀，以及外层终端或桌面环境是否先拦截了按键。

| 命令 | 作用 |
| --- | --- |
| `herdr --default-config` | 打印完整默认配置，供对照 |
| `herdr server reload-config` | 让运行中的服务器重新读取 `config.toml` |
| `herdr config reset-keys` | 备份 `config.toml` 并移除自定义键位。仅在确定放弃自定义绑定时使用 |
| `herdr completion zsh` | 生成 zsh 补全脚本 |

### 找到对应会话的日志

在出现问题的机器上查找 `herdr.log`、`herdr-client.log` 和 `herdr-server.log`。下表用命名会话 `work` 举例。

| 平台 | 默认会话 | 命名会话 `work` |
| --- | --- | --- |
| Windows | `%APPDATA%\herdr\` | `%APPDATA%\herdr\sessions\work\` |
| macOS / Linux | `~/.config/herdr/` | `~/.config/herdr/sessions/work/` |

## 验收检查清单

- [ ] 在实际使用的 Windows、macOS 或 Linux 主机上，`herdr --version` 返回预期版本，`herdr` 能打开界面。能指出该平台的配置路径和对应安装来源的更新方式。
- [ ] 能用鼠标拆分、调整宽度、切换标签页。分离后 `herdr status` 仍能看到运行中的服务器，重新附着能回到原面板。
- [ ] 能区分 `working`、`blocked`、`done`、`idle` 和 `unknown`。状态存疑时能用实际面板 ID 查看 `agent explain` 的判定依据。
- [ ] 添加机器前已验证 SSH 和远端程序。非交互场景已预装匹配版本，无需临时批准安装。添加后能在列表找到记录、检查连通性并切到目标会话。
- [ ] 能区分 `herdr status` 的只读检查与 `herdr server stop` 的停服效果。只在可丢弃的测试会话验证停止，确认原面板进程已结束。
- [ ] 重启后分别核对布局和 Agent 对话。能识别只恢复了目录和新 shell 的情形，知道哪些服务或测试需要手动重启。

## 相关

- [Herdr 产品入口](./) · [官方文档](https://herdr.dev/tui/docs/) · [安装与更新](https://herdr.dev/tui/docs/install/) · [Windows 支持](https://herdr.dev/tui/docs/windows-beta/)
- [核心概念](https://herdr.dev/tui/docs/concepts/) · [鼠标和键盘入门](https://herdr.dev/tui/docs/quick-start/) · [配置文件](https://herdr.dev/tui/docs/configuration/)
- [远程工作方式](https://herdr.dev/tui/docs/how-to-work/) · [多机器连接](https://herdr.dev/tui/docs/connecting-machines/) · [远端安装与连接](https://herdr.dev/tui/docs/persistence-remote/)
- [Agent 状态](https://herdr.dev/tui/docs/agents/) · [集成](https://herdr.dev/tui/docs/integrations/) · [会话恢复](https://herdr.dev/tui/docs/session-state/) · [CLI 参考](https://herdr.dev/tui/docs/cli-reference/) · [故障排查](https://herdr.dev/tui/docs/troubleshooting/)
