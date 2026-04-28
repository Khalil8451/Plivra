import { type IPlivraPlugin, type PlivraPluginContext, PluginHook } from '@plivra-cms/plugin-sdk';

export class ExamplePlugin implements IPlivraPlugin {
  async onLoad(ctx: PlivraPluginContext): Promise<void> {
    ctx.on(PluginHook.CONTENT_CREATED, (payload) => {
      process.stderr.write(`[plivra-plugin-example] content.created: ${JSON.stringify(payload)}\n`);
    });
  }
}

export default ExamplePlugin;
