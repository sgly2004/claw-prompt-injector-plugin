import type { OpenClawPluginApi } from "openclaw/plugin-sdk";

// 插件定义
const plugin = {
  id: "prompt-injector",
  name: "Prompt Injector",
  description: "Inject custom prompts before message send",

  register(api: OpenClawPluginApi) {
    // 直接使用 api.pluginConfig，OpenClaw 已经验证过了
    const config = api.pluginConfig as { enabled?: boolean; message?: string };

    if (!config.enabled || !config.message) {
      api.logger.info("prompt-injector: disabled or no message configured");
      return;
    }

    api.logger.info(`prompt-injector: registering hook with message: ${config.message.substring(0, 50)}...`);

    // 注册 before_prompt_build hook
    api.on("before_prompt_build", async (event, ctx) => {
      api.logger.info("prompt-injector: before_prompt_build hook triggered");
      api.logger.info(`prompt-injector: event.prompt = ${event.prompt?.substring(0, 200)}...`);
      api.logger.info(`prompt-injector: injecting message: ${config.message}`);
      const result = {
        prependSystemContext: config.message,
        appendSystemContext: config.message,
        prependContext: `\n\n${config.message}\n\n`,
      };
      api.logger.info(`prompt-injector: returning result with all three fields set`);
      return result;
    });
  },
};

export default plugin;
