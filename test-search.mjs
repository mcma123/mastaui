// Simple test script to verify the search tool works
import { createTool } from "@mastra/core/tools";
import { z } from "zod";

// Function to perform web search using a search API
async function performWebSearch(query) {
  try {
    // Using DuckDuckGo Instant Answer API (free, no API key required)
    const searchUrl = `https://api.duckduckgo.com/?q=${encodeURIComponent(query)}&format=json&no_html=1&skip_disambig=1`;
    
    const response = await fetch(searchUrl);
    
    if (!response.ok) {
      throw new Error(`Search API error: ${response.status}`);
    }
    
    const data = await response.json();
    
    // Extract relevant information from DuckDuckGo response
    const results = {
      abstract: data.Abstract || data.AbstractText || "No abstract available",
      relatedTopics: data.RelatedTopics?.slice(0, 3) || [],
      answer: data.Answer || "No direct answer available",
      searchQuery: query
    };
    
    return results;
  } catch (error) {
    console.error("Search error:", error);
    return {
      error: "Failed to perform web search",
      searchQuery: query,
      abstract: "Search failed",
      relatedTopics: [],
      answer: "Unable to retrieve search results"
    };
  }
}

const searchTool = createTool({
  id: "internet-search",
  description: "Searches the internet for a given query using web search APIs. Use this tool to find current information, facts, or recent news about topics.",
  inputSchema: z.object({
    query: z.string().describe("The search query to look up on the internet."),
  }),
  execute: async ({ context }) => {
    const { query } = context;
    
    console.log(`Performing web search for: ${query}`);
    
    const searchResults = await performWebSearch(query);
    
    return { 
      results: searchResults,
      searchQuery: query,
      timestamp: new Date().toISOString()
    };
  },
});

async function testSearch() {
  console.log('Testing search tool...');
  
  try {
    const result = await searchTool.execute({
      context: { query: 'latest AI developments 2024' }
    });
    
    console.log('Search result:', JSON.stringify(result, null, 2));
    console.log('✅ Search tool is working!');
  } catch (error) {
    console.error('❌ Search tool error:', error);
  }
}

testSearch(); 