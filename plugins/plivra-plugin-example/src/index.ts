import { type IPlivraPlugin, type PlivraPluginContext, PluginHook } from '@plivra-cms/plugin-sdk';

/**
 * Minimal reference plugin.
 *
 * Demonstrates the full Plivra plugin contract: implement `IPlivraPlugin`, subscribe
 * to lifecycle hooks via `ctx.on(...)` inside `onLoad`, and export the class as
 * the default export. The context (`PlivraPluginContext`) exposes `on`,
 * `getConfig`, `setConfig` and `pluginName` — there is no logger, so diagnostics
 * are written to stderr.
 */
export class ExamplePlugin implements IPlivraPlugin {
  async onLoad(ctx: PlivraPluginContext): Promise<void> {
    ctx.on(PluginHook.CONTENT_CREATED, (payload) => {
      process.stderr.write(`[plivra-plugin-example] content.created: ${JSON.stringify(payload)}\n`);
    });
  }
}

export default ExamplePlugin;
