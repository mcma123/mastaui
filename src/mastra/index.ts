import { Mastra } from '@mastra/core/mastra';
import { PinoLogger } from '@mastra/loggers';
import { LibSQLStore } from '@mastra/libsql';
import { weatherWorkflow } from './workflows/weather-workflow';
import { weatherAgent } from './agents/weather-agent';
import { researchAgent } from './agents/research-agent';
import { researchAgentMCP } from './agents/research-agent-mcp';
import { generativeResearchAgent } from './agents/generative-research-agent';
import { CopilotRuntime, GoogleGenerativeAIAdapter } from "@copilotkit/runtime";
import { GoogleGenerativeAI } from "@google/generative-ai";

// Create the Mastra instance
export const mastra = new Mastra({
  workflows: { weatherWorkflow },
  agents: { weatherAgent, researchAgent, researchAgentMCP, generativeResearchAgent },
  storage: new LibSQLStore({
    // stores telemetry, evals, ... into memory storage, if it needs to persist, change to file:../mastra.db
    url: ":memory:",
  }),
  logger: new PinoLogger({
    name: 'Mastra',
    level: 'info',
  }),
  server: {
    cors: {
      origin: "*",
      allowMethods: ["*"],
      allowHeaders: ["*"]
    },
    apiRoutes: [
      {
        path: "/copilotkit",
        method: "OPTIONS",
        handler: async (c) => {
          c.header('Access-Control-Allow-Origin', '*');
          c.header('Access-Control-Allow-Methods', 'POST, OPTIONS');
          c.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
          return c.text('', 204);
        }
      },
      {
        path: "/research-state",
        method: "GET",
        handler: async (c) => {
          try {
            c.header('Access-Control-Allow-Origin', '*');
            const genResearchAgent = mastra.getAgent('generativeResearchAgent');
            const currentState = genResearchAgent.getCurrentState();
            
            return c.json({
              success: true,
              state: currentState
            });
          } catch (error) {
            console.error('Research state error:', error);
            return c.json(
              { error: "Failed to get research state", details: error.message },
              { status: 500 }
            );
          }
        }
      },
      {
        path: "/reset-research",
        method: "POST",
        handler: async (c) => {
          try {
            c.header('Access-Control-Allow-Origin', '*');
            const genResearchAgent = mastra.getAgent('generativeResearchAgent');
            genResearchAgent.resetState();
            
            return c.json({
              success: true,
              message: "Research state reset"
            });
          } catch (error) {
            console.error('Reset research error:', error);
            return c.json(
              { error: "Failed to reset research state", details: error.message },
              { status: 500 }
            );
          }
        }
      },
      {
        path: "/copilotkit",
        method: "POST",
        handler: async (c) => {
          try {
            // Set CORS headers
            c.header('Access-Control-Allow-Origin', '*');
            c.header('Access-Control-Allow-Methods', 'POST, OPTIONS');
            c.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
            
            // Log the incoming request for debugging
            console.log('CopilotKit request received:', {
              method: c.req.method,
              url: c.req.url,
            });
            
            // Parse the request JSON
            const bodyJson = await c.req.json();
            console.log('Request body:', JSON.stringify(bodyJson, null, 2));
            
            // We'll create a custom implementation for handling CopilotKit messages
            // This is a simplified approach since the runtime integration is having issues
            
            // Extract messages from the GraphQL request
            const messages = bodyJson.variables?.data?.messages || [];
            console.log('Extracted messages:', JSON.stringify(messages, null, 2));
            
            // Extract the actual text content from the GraphQL message structure
            let lastUserMessage = 'Hello';
            let conversationHistory = [];
            
            for (const msg of messages) {
              if (msg.textMessage) {
                const role = msg.textMessage.role;
                const content = msg.textMessage.content || '';
                
                if (content.trim()) {
                  conversationHistory.push({ role, content });
                  
                  // Get the most recent user message
                  if (role === 'user') {
                    lastUserMessage = content;
                  }
                }
              }
            }
            
            console.log('Last user message:', lastUserMessage);
            console.log('Conversation history:', JSON.stringify(conversationHistory, null, 2));
            
            // Check if the message is about weather
            let response = '';
            if (lastUserMessage.toLowerCase().includes('weather')) {
              // Extract location (simple approach)
              const locationMatch = lastUserMessage.match(/weather\s+in\s+([\w\s]+)/i) || 
                                     lastUserMessage.match(/weather\s+(?:for|at)\s+([\w\s]+)/i) || 
                                     lastUserMessage.match(/weather\s+([\w\s]+)/i);
              
              const location = locationMatch ? locationMatch[1].trim() : 'New York';
              
              try {
                const weatherAgent = mastra.getAgent('weatherAgent');
                const result = await weatherAgent.generate(`What's the weather like in ${location}?`);
                response = result.text || 'Sorry, I could not get weather information.';
              } catch (error) {
                console.error('Weather agent error:', error);
                response = `Sorry, I couldn't get weather information right now. Please try again later.`;
              }
            } 
            // Check if the message is about researching/searching for information
            else if (lastUserMessage.toLowerCase().includes('research') ||
                    lastUserMessage.toLowerCase().includes('search') || 
                    lastUserMessage.toLowerCase().includes('find') || 
                    lastUserMessage.toLowerCase().includes('information about') || 
                    lastUserMessage.toLowerCase().includes('tell me about')) {
              try {
                // Use the generative research agent for enhanced UI experience
                const genResearchAgent = mastra.getAgent('generativeResearchAgent');
                
                // Extract search query from the message
                let searchQuery = lastUserMessage;
                const patterns = [
                  /research (?:about |on |into )?(.*)/i,
                  /search (?:for |about )?(.*)/i,
                  /find (?:information (?:about |on )?)?(.*)/i,
                  /(?:information|tell me) about (.*)/i
                ];
                
                for (const pattern of patterns) {
                  const match = lastUserMessage.match(pattern);
                  if (match && match[1]) {
                    searchQuery = match[1].trim();
                    break;
                  }
                }
                
                // Conduct research with the generative agent
                const researchResult = await genResearchAgent.conductResearch(searchQuery);
                
                if (researchResult.success) {
                  const results = researchResult.results || [];
                  const insights = researchResult.insights || {};
                  
                  response = `🔍 **Research completed for: ${searchQuery}**\n\n`;
                  response += `📊 **Key Insights:**\n`;
                  if (insights.keyFindings) {
                    insights.keyFindings.forEach((finding: string) => {
                      response += `• ${finding}\n`;
                    });
                  }
                  
                  response += `\n📚 **Sources Found:** ${results.length} relevant results\n\n`;
                  
                  if (results.length > 0) {
                    response += `**Top Results:**\n`;
                    results.slice(0, 3).forEach((result: any, idx: number) => {
                      response += `${idx + 1}. **${result.title}**\n`;
                      response += `   ${result.abstract}\n`;
                      if (result.source) response += `   *Source: ${result.source}*\n`;
                      response += '\n';
                    });
                  }
                  
                  if (insights.recommendations) {
                    response += `💡 **Recommendations:**\n`;
                    insights.recommendations.forEach((rec: string) => {
                      response += `• ${rec}\n`;
                    });
                  }
                } else {
                  response = 'Sorry, I could not complete the research at this time.';
                }
              } catch (error) {
                console.error('Generative research agent error:', error);
                response = `Sorry, I couldn't research that topic right now. Please try again later.`;
              }
            }
            // Default fallback to research agent for general questions
            else {
              try {
                // For general questions, try the generative research agent first
                const genResearchAgent = mastra.getAgent('generativeResearchAgent');
                const basicResult = await genResearchAgent.generate(lastUserMessage);
                response = basicResult.text || "I'm your AI assistant! I can help you research topics, get weather information, and answer questions. Try asking me to research something or get weather for a location.";
              } catch (error) {
                console.error('Research agent error:', error);
                response = "I'm your AI assistant powered by Mastra and Gemini! I can help you research information and get weather updates. What would you like to know?";
              }
            }
            
            // Create a proper GraphQL response for CopilotKit
            // The content needs to be an array of strings that can be joined
            const contentArray = response ? [response] : ["Hello! I'm your AI assistant powered by Mastra and Google Gemini."];
            
            const graphqlResponse = {
              data: {
                generateCopilotResponse: {
                  threadId: bodyJson.variables?.data?.threadId || `thread-${Date.now()}`,
                  runId: `run-${Date.now()}`,
                  extensions: {},
                  status: {
                    code: "SUCCESS",
                    __typename: "BaseResponseStatus"
                  },
                  messages: [
                    {
                      __typename: "TextMessageOutput",
                      id: `msg-${Date.now()}`,
                      createdAt: new Date().toISOString(),
                      content: contentArray,
                      role: "assistant",
                      parentMessageId: null,
                      status: {
                        code: "SUCCESS",
                        __typename: "SuccessMessageStatus"
                      }
                    }
                  ],
                  metaEvents: [],
                  __typename: "CopilotResponse"
                }
              }
            };
            
            console.log('Sending GraphQL response:', JSON.stringify(graphqlResponse, null, 2));
            return c.json(graphqlResponse);
          } catch (error) {
            console.error("CopilotKit runtime error:", error);
            console.error("Error stack:", error.stack);
            return c.json(
              { error: "Internal server error", details: error.message },
              { status: 500 }
            );
          }
        }
      }
    ]
  }
});
