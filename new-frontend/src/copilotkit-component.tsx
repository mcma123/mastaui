import { CopilotChat } from "@copilotkit/react-ui";
import { CopilotKit } from "@copilotkit/react-core";
import "@copilotkit/react-ui/styles.css";

export function CopilotKitComponent({ runtimeUrl }: { runtimeUrl: string }) {
  return (
    <CopilotKit
      runtimeUrl={runtimeUrl}
    >
      <div style={{ width: '100%', height: '100vh' }}>
        <CopilotChat
          labels={{
            title: "Mastra + Gemini Assistant",
            initial: "Hi! 👋 I'm your AI assistant powered by Mastra and Google Gemini. I can help you search for information and get weather updates. What would you like to know?",
          }}
          instructions="You are a helpful AI assistant powered by Google Gemini that can get weather information and search for information on any topic. Be friendly and helpful. Use the available tools when users ask for weather or want to search for information."
        />
      </div>
    </CopilotKit>
  );
}
