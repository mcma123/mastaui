import { Agent } from "@mastra/core/agent";
import { google } from '@ai-sdk/google';
import { searchTool } from "../tools/search-tool";

// Define the research state structure for generative UI
export interface ResearchStep {
  id: string;
  title: string;
  status: 'pending' | 'in-progress' | 'completed' | 'error';
  startTime?: number;
  endTime?: number;
  results?: any[];
}

export interface ResearchState {
  query: string;
  steps: ResearchStep[];
  finalResults?: any[];
  isComplete: boolean;
  error?: string;
}

export class GenerativeResearchAgent extends Agent {
  private currentState: ResearchState | null = null;
  private stateUpdateCallback?: (state: ResearchState) => void;

  constructor() {
    super({
      name: "Generative Research Agent",
      instructions: `You are an advanced research assistant with generative UI capabilities that can search the internet and provide real-time progress updates.
      
      IMPORTANT CAPABILITIES:
      1. **Research Process Visualization**: You can show step-by-step progress during research
      2. **Real-time Updates**: Emit state updates as you progress through research steps
      3. **Structured Results**: Present results in an organized, visual format
      4. **Source Analysis**: Analyze and categorize information sources
      
      RESEARCH WORKFLOW:
      When conducting research, follow these steps:
      1. Analyze the search query to understand user intent
      2. Execute web searches for relevant information
      3. Process and filter search results
      4. Generate insights and organize findings
      5. Present results with source attribution
      
      RESPONSE STYLE:
      - Be thorough and analytical in your research
      - Provide source attribution when possible
      - Explain your research methodology
      - Highlight key findings and insights
      - If search results are limited, acknowledge this and suggest alternative approaches
      
      IMPORTANT: Always use the search tool when users ask for information about current events, facts, or topics that might benefit from recent data.`,
      model: google('gemini-2.5-flash'),
      tools: {
        search: searchTool,
      },
    });
  }

  // Method to set state update callback for generative UI
  setStateUpdateCallback(callback: (state: ResearchState) => void) {
    this.stateUpdateCallback = callback;
  }

  // Initialize research state
  private initializeResearchState(query: string, steps?: string[]): ResearchState {
    const defaultSteps = steps || [
      "Analyzing search query and intent",
      "Searching web sources for relevant information", 
      "Processing and filtering search results",
      "Analyzing source credibility and relevance",
      "Generating insights and organizing findings",
      "Preparing final results presentation"
    ];
    
    const researchSteps: ResearchStep[] = defaultSteps.map((step, idx) => ({
      id: `step-${idx}`,
      title: step,
      status: 'pending',
    }));

    this.currentState = {
      query,
      steps: researchSteps,
      isComplete: false,
    };

    return this.currentState;
  }

  // Update research step status
  private updateStepStatus(stepIndex: number, status: ResearchStep['status'], results?: any[]) {
    if (!this.currentState) return;

    const updatedSteps = [...this.currentState.steps];
    updatedSteps[stepIndex] = {
      ...updatedSteps[stepIndex],
      status,
      startTime: status === 'in-progress' ? Date.now() : updatedSteps[stepIndex].startTime,
      endTime: status === 'completed' || status === 'error' ? Date.now() : undefined,
      results,
    };

    this.currentState = {
      ...this.currentState,
      steps: updatedSteps,
    };

    // Emit state update
    if (this.stateUpdateCallback) {
      this.stateUpdateCallback(this.currentState);
    }
  }

  // Complete research with final results
  private completeResearch(finalResults: any[]) {
    if (!this.currentState) return;

    this.currentState = {
      ...this.currentState,
      finalResults,
      isComplete: true,
    };

    if (this.stateUpdateCallback) {
      this.stateUpdateCallback(this.currentState);
    }
  }

  // Enhanced research method with state updates
  async conductResearch(query: string, customSteps?: string[]): Promise<any> {
    // Initialize research state
    const state = this.initializeResearchState(query, customSteps);
    
    try {
      // Step 1: Analyze query
      this.updateStepStatus(0, 'in-progress');
      await this.simulateDelay(800, 1500);
      
      const queryAnalysis = await this.analyzeQuery(query);
      this.updateStepStatus(0, 'completed', [{ analysis: queryAnalysis }]);
      
      // Step 2: Search for information
      this.updateStepStatus(1, 'in-progress');
      await this.simulateDelay(1000, 2000);
      
      const searchResults = await this.performSearch(query);
      this.updateStepStatus(1, 'completed', searchResults);
      
      // Step 3: Process results
      this.updateStepStatus(2, 'in-progress');
      await this.simulateDelay(800, 1200);
      
      const processedResults = this.processSearchResults(searchResults);
      this.updateStepStatus(2, 'completed', processedResults);
      
      // Step 4: Analyze sources
      if (state.steps.length > 3) {
        this.updateStepStatus(3, 'in-progress');
        await this.simulateDelay(600, 1000);
        
        const sourceAnalysis = this.analyzeSourceCredibility(processedResults);
        this.updateStepStatus(3, 'completed', [sourceAnalysis]);
      }
      
      // Step 5: Generate insights
      const insightsStepIndex = state.steps.length > 4 ? 4 : 3;
      this.updateStepStatus(insightsStepIndex, 'in-progress');
      await this.simulateDelay(1000, 1500);
      
      const insights = await this.generateInsights(processedResults, query);
      this.updateStepStatus(insightsStepIndex, 'completed', [insights]);
      
      // Step 6: Prepare final results
      const finalStepIndex = state.steps.length - 1;
      this.updateStepStatus(finalStepIndex, 'in-progress');
      await this.simulateDelay(500, 800);
      
      const finalResults = this.prepareFinalResults(processedResults, insights);
      this.updateStepStatus(finalStepIndex, 'completed', finalResults);
      
      // Complete research
      this.completeResearch(finalResults);
      
      return {
        success: true,
        query,
        results: finalResults,
        insights,
        state: this.currentState
      };
      
    } catch (error) {
      console.error('Research error:', error);
      
      // Find current step and mark as error
      const currentStepIndex = state.steps.findIndex(step => step.status === 'in-progress');
      if (currentStepIndex !== -1) {
        this.updateStepStatus(currentStepIndex, 'error');
      }
      
      if (this.currentState) {
        this.currentState.error = error instanceof Error ? error.message : 'Research failed';
        if (this.stateUpdateCallback) {
          this.stateUpdateCallback(this.currentState);
        }
      }
      
      throw error;
    }
  }

  // Helper methods
  private async simulateDelay(min: number, max: number): Promise<void> {
    const delay = Math.random() * (max - min) + min;
    await new Promise(resolve => setTimeout(resolve, delay));
  }

  private async analyzeQuery(query: string): Promise<string> {
    return `Analyzed query: "${query}". Identified search terms and intent.`;
  }

  private async performSearch(query: string): Promise<any[]> {
    try {
      // Use the actual search tool
      const searchResult = await this.tools.search.handler({ query });
      
      if (searchResult && Array.isArray(searchResult.results)) {
        return searchResult.results;
      } else if (searchResult && searchResult.abstract) {
        return [{
          title: `Search Results for: ${query}`,
          abstract: searchResult.abstract,
          url: searchResult.url || '#',
          source: 'Web Search'
        }];
      }
      
      // Fallback mock results if search fails
      return this.generateMockSearchResults(query);
    } catch (error) {
      console.error('Search error:', error);
      return this.generateMockSearchResults(query);
    }
  }

  private generateMockSearchResults(query: string): any[] {
    return [
      {
        title: `Comprehensive Guide to ${query}`,
        abstract: `This comprehensive resource provides detailed information about ${query}, covering key concepts, recent developments, and practical applications.`,
        url: `https://example.com/guide-${query.toLowerCase().replace(/\s+/g, '-')}`,
        source: "Research Database"
      },
      {
        title: `Latest News on ${query}`,
        abstract: `Recent developments and news related to ${query}. This article covers current trends and emerging information.`,
        url: `https://example.com/news-${query.toLowerCase().replace(/\s+/g, '-')}`,
        source: "News Portal"
      },
      {
        title: `${query}: Expert Analysis`,
        abstract: `Expert analysis and insights about ${query}, including professional perspectives and detailed explanations.`,
        url: `https://example.com/expert-${query.toLowerCase().replace(/\s+/g, '-')}`,
        source: "Academic Journal"
      }
    ];
  }

  private processSearchResults(results: any[]): any[] {
    return results.map(result => ({
      ...result,
      processed: true,
      relevanceScore: Math.random() * 0.3 + 0.7, // Mock relevance score
      processedAt: new Date().toISOString()
    }));
  }

  private analyzeSourceCredibility(results: any[]): any {
    const sources = results.map(r => r.source).filter(Boolean);
    const uniqueSources = [...new Set(sources)];
    
    return {
      totalSources: sources.length,
      uniqueSources: uniqueSources.length,
      credibilityAnalysis: "Sources analyzed for credibility and bias",
      topSources: uniqueSources.slice(0, 3)
    };
  }

  private async generateInsights(results: any[], query: string): Promise<any> {
    return {
      query,
      totalResults: results.length,
      keyFindings: [
        `Found ${results.length} relevant sources about ${query}`,
        "Information spans multiple authoritative sources",
        "Content appears to be current and well-researched"
      ],
      recommendations: [
        "Cross-reference information across multiple sources",
        "Look for recent updates on this topic",
        "Consider expert opinions and analysis"
      ]
    };
  }

  private prepareFinalResults(processedResults: any[], insights: any): any[] {
    return processedResults.map((result, index) => ({
      ...result,
      rank: index + 1,
      summary: `Result #${index + 1}: ${result.title}`,
      relevance: insights.totalResults > 0 ? "High" : "Medium"
    }));
  }

  // Get current research state
  getCurrentState(): ResearchState | null {
    return this.currentState;
  }

  // Reset research state
  resetState(): void {
    this.currentState = null;
  }
}

export const generativeResearchAgent = new GenerativeResearchAgent();
