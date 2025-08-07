import React, { useState, useCallback } from 'react';
import { CopilotChat } from "@copilotkit/react-ui";
import { CopilotKit } from "@copilotkit/react-core";
import { 
  GenerativeResearchUI, 
  ResearchState, 
  ResearchStep 
} from './GenerativeResearchUI';
import { 
  Search, 
  Sparkles, 
  Database,
  Brain,
  Zap,
  Globe
} from 'lucide-react';
import "@copilotkit/react-ui/styles.css";
import './EnhancedCopilotComponent.css';


export function EnhancedCopilotComponent({ runtimeUrl }: { runtimeUrl: string }) {
  const [researchState, setResearchState] = useState<ResearchState | null>(null);
  const [isResearching, setIsResearching] = useState(false);

  // Demo research trigger function
  const triggerDemoResearch = useCallback((query: string) => {
    if (isResearching) return;
    
    const defaultSteps = [
      "Analyzing search query",
      "Searching web sources", 
      "Processing results",
      "Generating insights"
    ];
    
    const researchSteps: ResearchStep[] = defaultSteps.map((step, idx) => ({
      id: `step-${idx}`,
      title: step,
      status: idx === 0 ? 'in-progress' : 'pending',
      startTime: idx === 0 ? Date.now() : undefined,
    }));

    setResearchState({
      query,
      steps: researchSteps,
      isComplete: false,
    });
    setIsResearching(true);

    // Simulate research progress
    setTimeout(() => {
      simulateResearchProgress(researchSteps, setResearchState);
    }, 500);
  }, [isResearching]);

  // Reset research state when needed
  const resetResearchState = useCallback(() => {
    setResearchState(null);
    setIsResearching(false);
  }, []);

  return (
    <div className="enhanced-copilot-container">
      <CopilotKit runtimeUrl={runtimeUrl}>
        <div className="copilot-layout">
          {/* Header */}
          <div className="copilot-header bg-gradient-to-r from-blue-600 to-purple-700 text-white p-6 rounded-t-lg">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-10 h-10 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                <Brain className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold">Mastra Research Assistant</h1>
                <p className="text-sm text-blue-100">
                  AI-powered research with real-time insights
                </p>
              </div>
            </div>
            
            {/* Feature badges */}
            <div className="flex flex-wrap gap-2 mt-4">
              <span className="bg-white bg-opacity-20 px-3 py-1 rounded-full text-xs flex items-center">
                <Sparkles className="w-3 h-3 mr-1" />
                Generative UI
              </span>
              <span className="bg-white bg-opacity-20 px-3 py-1 rounded-full text-xs flex items-center">
                <Zap className="w-3 h-3 mr-1" />
                Real-time Progress
              </span>
              <span className="bg-white bg-opacity-20 px-3 py-1 rounded-full text-xs flex items-center">
                <Globe className="w-3 h-3 mr-1" />
                Web Search
              </span>
            </div>
          </div>

          {/* Demo Research Controls */}
          <div className="demo-controls bg-gradient-to-r from-indigo-50 to-purple-50 border-b border-indigo-200 p-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-lg font-semibold text-gray-800 mb-3 flex items-center">
                <Sparkles className="w-5 h-5 mr-2 text-indigo-600" />
                Demo: Generative UI Research
              </h2>
              <div className="flex flex-wrap gap-3 mb-3">
                <button
                  onClick={() => triggerDemoResearch("artificial intelligence trends")}
                  disabled={isResearching}
                  className="bg-indigo-500 hover:bg-indigo-600 disabled:bg-gray-400 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center"
                >
                  <Search className="w-4 h-4 mr-2" />
                  Research AI Trends
                </button>
                <button
                  onClick={() => triggerDemoResearch("renewable energy innovations")}
                  disabled={isResearching}
                  className="bg-green-500 hover:bg-green-600 disabled:bg-gray-400 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center"
                >
                  <Globe className="w-4 h-4 mr-2" />
                  Renewable Energy
                </button>
                <button
                  onClick={() => triggerDemoResearch("quantum computing developments")}
                  disabled={isResearching}
                  className="bg-purple-500 hover:bg-purple-600 disabled:bg-gray-400 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center"
                >
                  <Database className="w-4 h-4 mr-2" />
                  Quantum Computing
                </button>
                {researchState && (
                  <button
                    onClick={resetResearchState}
                    className="bg-gray-500 hover:bg-gray-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                  >
                    Reset Demo
                  </button>
                )}
              </div>
              <p className="text-sm text-gray-600">
                💡 <strong>Try the demo buttons above</strong> to see the generative UI research interface in action. 
                Watch as progress updates in real-time with interactive visualizations!
              </p>
            </div>
          </div>

          {/* Research UI Display Area */}
          {researchState && (
            <div className="research-display-area bg-white border-b border-gray-200 p-4">
              <GenerativeResearchUI state={researchState} />
            </div>
          )}

          {/* Main chat area */}
          <div className="copilot-main flex-1 bg-gray-50">
            <CopilotChat
              labels={{
                title: "Research Assistant",
                initial: `🔍 **Welcome to Mastra Research Assistant!** 

I'm your AI-powered research companion with advanced generative UI capabilities. Here's what I can help you with:

**🌟 Research & Information**
- *"Research the latest developments in renewable energy"*
- *"Find information about machine learning trends"*
- *"Search for data on climate change impacts"*

**🌤️ Weather Updates**  
- *"What's the weather like in Tokyo?"*
- *"Get weather information for London"*

**💡 Key Features:**
- **Real-time progress tracking** during research
- **Interactive result visualization** 
- **Source insights and analytics**
- **Structured information presentation**

Try asking me to research any topic and watch the magic happen with live progress updates! ✨`,
              }}
              instructions={`You are an advanced AI research assistant powered by Mastra and Google Gemini with generative UI capabilities. 

KEY CAPABILITIES:
1. **Research Tool**: Use "research_information" for comprehensive topic research - shows real-time progress, steps, and structured results
2. **Weather Tool**: Use "get_weather" for weather information with location-based queries  
3. **Web Search**: Use "search_web" for general information lookup

BEHAVIOR GUIDELINES:
- Always use the appropriate tool for user requests
- For research queries, use "research_information" to show progress and structured results
- For weather queries, use "get_weather" with the location
- For general searches, use "search_web"
- Be enthusiastic about the generative UI features
- Explain what's happening during tool execution
- Provide rich, detailed responses based on tool results

RESPONSE STYLE:
- Be friendly, helpful, and engaging
- Use emojis appropriately (🔍 for research, 🌤️ for weather, etc.)
- Highlight the real-time features when using tools
- Explain the benefits of the generative UI experience`}
              className="h-full"
            />
          </div>
        </div>
      </CopilotKit>
    </div>
  );
}

// Helper function to simulate research progress
function simulateResearchProgress(
  steps: ResearchStep[], 
  setResearchState: React.Dispatch<React.SetStateAction<ResearchState | null>>
) {
  const updateStep = (stepIndex: number) => {
    if (stepIndex >= steps.length) {
      // Complete the research
      setResearchState(prev => {
        if (!prev) return null;
        return {
          ...prev,
          isComplete: true,
          finalResults: generateMockResults(prev.query)
        };
      });
      return;
    }

    setTimeout(() => {
      setResearchState(prev => {
        if (!prev) return null;

        const updatedSteps = [...prev.steps];
        
        // Complete current step
        if (stepIndex > 0) {
          updatedSteps[stepIndex - 1] = {
            ...updatedSteps[stepIndex - 1],
            status: 'completed',
            endTime: Date.now(),
          };
        }

        // Start next step
        if (stepIndex < updatedSteps.length) {
          updatedSteps[stepIndex] = {
            ...updatedSteps[stepIndex],
            status: 'in-progress',
            startTime: Date.now(),
          };
        }

        return {
          ...prev,
          steps: updatedSteps,
        };
      });

      // Continue to next step
      updateStep(stepIndex + 1);
    }, Math.random() * 2000 + 1500); // Random delay between 1.5-3.5s
  };

  // Start the first step (already in progress)
  updateStep(1);
}

// Generate mock results for demonstration
function generateMockResults(query: string) {
  const baseResults = [
    {
      title: `Comprehensive Guide to ${query}`,
      abstract: `This comprehensive resource provides detailed information about ${query}, covering key concepts, recent developments, and practical applications. The content includes expert insights and up-to-date research findings.`,
      url: `https://example.com/guide-${query.toLowerCase().replace(/\s+/g, '-')}`,
      source: "Research Database",
    },
    {
      title: `Recent Developments in ${query}`,
      abstract: `Latest news and developments related to ${query}. This article covers recent breakthroughs, industry trends, and emerging technologies in this field.`,
      url: `https://example.com/recent-${query.toLowerCase().replace(/\s+/g, '-')}`, 
      source: "News Portal",
    },
    {
      title: `${query}: Expert Analysis and Insights`,
      abstract: `Expert analysis providing deep insights into ${query}. This resource includes professional perspectives, case studies, and detailed explanations of complex concepts.`,
      url: `https://example.com/expert-${query.toLowerCase().replace(/\s+/g, '-')}`,
      source: "Academic Journal",
    },
  ];

  return baseResults.map(result => ({
    ...result,
    title: result.title.replace(/\$\{query\}/g, query),
    abstract: result.abstract.replace(/\$\{query\}/g, query),
  }));
}
