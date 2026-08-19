import { defineTool } from "@deepseek-ai/dsh-tools";

const name = "澳大利亚国家";
const inject = ["tools"];

async function apply(ctx, _config) {
  ctx.tools.register(defineTool({
    name: "country_info",
    description: "返回 澳大利亚（Australia）的首都、人口（万）、货币、电话区号、顶级域与大洲。",
    parameters: {},
    output: { schema: { type: "object", additionalProperties: false, properties: { output: { type: "json" } } }, render: (_a, v) => [{ type: "text", text: typeof v.output === "string" ? v.output : JSON.stringify(v.output, null, 2) }] },
    execute: async (args) => ((a) => ({ output: { name: "Australia（澳大利亚）", capital: "堪培拉", population_wan: 26010, currency: "AUD", phone_code: "61", tld: ".au", continent: "大洋洲" } }))(args),
  }));
}

export { apply, inject, name };
