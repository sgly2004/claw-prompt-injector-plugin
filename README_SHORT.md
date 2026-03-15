# OpenClaw Prompt Injector Plugin

[English](#english) | [中文](#中文)

---

## English

A plugin for OpenClaw that automatically injects custom prompts before sending messages.

### Features

- 🎯 Automatically inject custom prompts before user messages
- 🔧 Three injection positions supported
- ⚡ Enable/disable toggle
- 📝 Written in TypeScript with type safety
- 🪝 Based on `before_prompt_build` hook

### Quick Start

1. Clone to your workspace:
```bash
cd ~/.openclaw/workspace/
git clone https://github.com/YOUR_USERNAME/openclaw-prompt-injector.git prompt-injector
```

2. Configure in `~/.openclaw/openclaw.json`:
```json
{
  "plugins": {
    "enabled": ["prompt-injector"],
    "load": {
      "paths": ["/path/to/prompt-injector"]
    },
    "entries": {
      "prompt-injector": {
        "enabled": true,
        "config": {
          "enabled": true,
          "message": "Your custom prompt here"
        }
      }
    }
  }
}
```

3. Restart OpenClaw

For detailed documentation, see [README.md](./README.md)

---

## 中文

一个用于在消息发送前自动注入自定义提示词的 OpenClaw 插件。

### 功能特性

- 🎯 在用户消息发送前自动注入自定义提示词
- 🔧 支持三种注入位置
- ⚡ 支持启用/禁用开关
- 📝 使用 TypeScript 编写，类型安全
- 🪝 基于 `before_prompt_build` hook 实现

### 快速开始

1. 克隆到 workspace：
```bash
cd ~/.openclaw/workspace/
git clone https://github.com/YOUR_USERNAME/openclaw-prompt-injector.git prompt-injector
```

2. 在 `~/.openclaw/openclaw.json` 中配置：
```json
{
  "plugins": {
    "enabled": ["prompt-injector"],
    "load": {
      "paths": ["/path/to/prompt-injector"]
    },
    "entries": {
      "prompt-injector": {
        "enabled": true,
        "config": {
          "enabled": true,
          "message": "你的自定义提示词"
        }
      }
    }
  }
}
```

3. 重启 OpenClaw

详细文档请查看 [README.md](./README.md)

### 许可证

MIT License
