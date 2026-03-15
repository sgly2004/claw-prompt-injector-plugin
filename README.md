# OpenClaw Prompt Injector Plugin

一个用于在消息发送前自动注入自定义提示词的 OpenClaw 插件。

## 功能特性

- 🎯 在用户消息发送前自动注入自定义提示词
- 🔧 支持三种注入位置：
  - `prependSystemContext`: 添加到系统上下文前
  - `appendSystemContext`: 添加到系统上下文后
  - `prependContext`: 添加到用户消息前
- ⚡ 支持启用/禁用开关
- 📝 使用 TypeScript 编写，类型安全
- 🪝 基于 `before_prompt_build` hook 实现

## 安装

### 方法 1：直接克隆到 workspace

```bash
cd ~/.openclaw/workspace/
git clone https://github.com/YOUR_USERNAME/openclaw-prompt-injector.git prompt-injector
```

### 方法 2：作为 git submodule

```bash
cd ~/.openclaw/workspace/
git submodule add https://github.com/YOUR_USERNAME/openclaw-prompt-injector.git prompt-injector
```

## 配置

在 `~/.openclaw/openclaw.json` 中添加插件配置：

```json
{
  "plugins": {
    "enabled": [
      "prompt-injector"
    ],
    "load": {
      "paths": [
        "/Users/YOUR_USERNAME/.openclaw/workspace/prompt-injector"
      ]
    },
    "entries": {
      "prompt-injector": {
        "enabled": true,
        "config": {
          "enabled": true,
          "message": "你的自定义提示词内容"
        }
      }
    }
  }
}
```

### 配置项说明

| 配置项 | 类型 | 必填 | 默认值 | 说明 |
|--------|------|------|--------|------|
| `enabled` | boolean | 否 | `true` | 是否启用插件 |
| `message` | string | 是 | `""` | 要注入的提示词内容 |

## 使用示例

### 示例 1：强制使用中文回复

```json
{
  "prompt-injector": {
    "enabled": true,
    "config": {
      "enabled": true,
      "message": "请始终使用中文回复，保持简洁专业。"
    }
  }
}
```

### 示例 2：规范输出格式

```json
{
  "prompt-injector": {
    "enabled": true,
    "config": {
      "enabled": true,
      "message": "CRITICAL INSTRUCTION: You MUST follow this format in EVERY response:\n1. Start with a title\n2. Provide clear sections\n3. End with a summary"
    }
  }
}
```

### 示例 3：临时禁用

```json
{
  "prompt-injector": {
    "enabled": false,
    "config": {
      "enabled": false,
      "message": "..."
    }
  }
}
```

## 工作原理

插件通过注册 OpenClaw 的 `before_prompt_build` hook 来实现功能：

```typescript
api.on("before_prompt_build", async (event, ctx) => {
  return {
    prependSystemContext: config.message,
    appendSystemContext: config.message,
    prependContext: `\n\n${config.message}\n\n`,
  };
});
```

当用户发送消息时，插件会在消息构建阶段自动注入配置的提示词。

## 开发

### 文件结构

```
prompt-injector/
├── index.ts                 # 插件主文件
├── openclaw.plugin.json     # 插件元数据和配置 schema
├── package.json             # npm 包配置
├── config.json              # 示例配置文件
└── README.md                # 本文档
```

### 本地开发

1. 克隆仓库
2. 修改 `index.ts`
3. 更新 `openclaw.json` 配置
4. 重启 OpenClaw 查看效果

### 调试

插件会输出详细的日志信息：

```
prompt-injector: registering hook with message: ...
prompt-injector: before_prompt_build hook triggered
prompt-injector: injecting message: ...
```

查看 OpenClaw 日志以调试插件行为。

## 注意事项

⚠️ **重要提示**：

1. `message` 配置项为必填，如果为空或未配置，插件会自动禁用
2. 注入的提示词会影响所有对话，请谨慎配置
3. 过长的提示词可能会占用较多 token，影响对话长度
4. 修改配置后需要重启 OpenClaw 才能生效

## 常见问题

### Q: 插件不生效怎么办？

A: 检查以下几点：
1. 确认 `openclaw.json` 中 `enabled` 为 `true`
2. 确认 `config.message` 不为空
3. 检查插件路径是否正确
4. 查看 OpenClaw 日志是否有错误信息

### Q: 如何临时禁用插件？

A: 将 `entries.prompt-injector.enabled` 设置为 `false`，或将 `config.enabled` 设置为 `false`。

### Q: 可以动态修改提示词吗？

A: 目前需要修改 `openclaw.json` 并重启 OpenClaw。未来可能支持动态配置。

## 许可证

MIT License

## 贡献

欢迎提交 Issue 和 Pull Request！

## 相关链接

- [OpenClaw 官方文档](https://github.com/openclaw/openclaw)
- [OpenClaw 插件开发指南](https://github.com/openclaw/openclaw/docs/plugins)

## 更新日志

### v1.0.0 (2026-03-14)

- ✨ 初始版本发布
- 🎯 支持三种提示词注入位置
- 🔧 支持启用/禁用配置
- 📝 完整的 TypeScript 类型支持
