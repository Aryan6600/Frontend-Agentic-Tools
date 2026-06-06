import {
    CopilotRuntime,
    copilotRuntimeNextJSAppRouterEndpoint,
} from "@copilotkit/runtime";
import { BuiltInAgent } from "@copilotkit/runtime/v2";
import { NextRequest } from "next/server";

import { createOpenAI } from "@ai-sdk/openai";

const customProvider = createOpenAI({
    apiKey: "fw_9QQdyMMGRNEL6VY6eV7vab",
    baseURL: "https://api.fireworks.ai/inference/v1",
});


const fireworksAgent = new BuiltInAgent({
    model: customProvider("accounts/fireworks/models/gpt-oss-20b"),
});

const runtime = new CopilotRuntime({
    agents: { default: fireworksAgent },
});
const { handleRequest } = copilotRuntimeNextJSAppRouterEndpoint({
    runtime,
    endpoint: "/api/copilotkit",
});

export const POST = async (req: NextRequest) => {
    return handleRequest(req);
};