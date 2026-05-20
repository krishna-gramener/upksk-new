// Configuration
const LLM_TOKEN = "";
const LLM_ENDPOINT = "";
const LLM_MODEL = "gpt-5.4-mini";

// System prompt for LLM


// Global data storage
let appData = null;
let currentQuestionId = null;
let currentBlockName = null;

// Initialize the application
async function init() {
  try {
    const response = await fetch('data.json');
    appData = await response.json();
    
    renderDistrictStats();
    renderSampleQuestions();
  } catch (error) {
    console.error('Error loading data:', error);
    alert('Failed to load application data. Please refresh the page.');
  }
}


// Render district statistics
function renderDistrictStats() {
  const statsContainer = document.getElementById('districtStats');
  const stats = appData.district.stats;
  
  const statsHTML = `
    <div class="bg-gradient-to-br from-blue-50 to-blue-100 rounded-lg p-4 mb-4">
      <h3 class="text-lg font-semibold text-blue-900 mb-2">${appData.district.name} District</h3>
      <p class="text-sm text-blue-700">Role: ${appData.district.role}</p>
    </div>
    
    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div class="stat-card bg-gradient-to-br from-indigo-50 to-indigo-100 rounded-lg p-4 border border-indigo-200">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-indigo-600 font-medium">Number of Blocks</p>
            <p class="text-3xl font-bold text-indigo-900 mt-1">${stats.numberOfBlocks}</p>
          </div>
          <div class="bg-indigo-200 rounded-full p-3">
            <svg class="w-8 h-8 text-indigo-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path>
            </svg>
          </div>
        </div>
      </div>
      
      <div class="stat-card bg-gradient-to-br from-green-50 to-green-100 rounded-lg p-4 border border-green-200">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-green-600 font-medium">Total FRUs</p>
            <p class="text-3xl font-bold text-green-900 mt-1">${stats.totalFRUs}</p>
          </div>
          <div class="bg-green-200 rounded-full p-3">
            <svg class="w-8 h-8 text-green-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
            </svg>
          </div>
        </div>
      </div>
      
      <div class="stat-card bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-lg p-4 border border-emerald-200">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-emerald-600 font-medium">Functional FRUs</p>
            <p class="text-3xl font-bold text-emerald-900 mt-1">${stats.totalFunctionalFRUs}</p>
          </div>
          <div class="bg-emerald-200 rounded-full p-3">
            <svg class="w-8 h-8 text-emerald-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
          </div>
        </div>
      </div>
      
      <div class="stat-card bg-gradient-to-br from-red-50 to-red-100 rounded-lg p-4 border border-red-200">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-red-600 font-medium">Non-Functional FRUs</p>
            <p class="text-3xl font-bold text-red-900 mt-1">${stats.totalNonFunctionalFRUs}</p>
          </div>
          <div class="bg-red-200 rounded-full p-3">
            <svg class="w-8 h-8 text-red-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z"></path>
            </svg>
          </div>
        </div>
      </div>
      
      <div class="stat-card bg-gradient-to-br from-amber-50 to-amber-100 rounded-lg p-4 border border-amber-200 md:col-span-2">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm text-amber-600 font-medium">Functional FRUs with 0 Night C-Sections</p>
            <p class="text-3xl font-bold text-amber-900 mt-1">${stats.functionalFRUsWithZeroNightCSections}</p>
          </div>
          <div class="bg-amber-200 rounded-full p-3">
            <svg class="w-8 h-8 text-amber-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
            </svg>
          </div>
        </div>
      </div>
    </div>
  `;
  
  statsContainer.innerHTML = statsHTML;
}

// Render sample questions
function renderSampleQuestions() {
  const questionsContainer = document.getElementById('sampleQuestions');
  
  const questionsHTML = appData.questions.map(q => `
    <div class="question-card bg-gradient-to-r from-blue-50 to-purple-50 border-l-4 ${q.active ? 'border-blue-500 cursor-pointer hover:bg-blue-100' : 'border-gray-300 opacity-60'} p-4 rounded-r-lg" 
         data-question-id="${q.id}" 
         ${q.active ? 'onclick="handleQuestionClick(' + q.id + ')"' : ''}>
      <p class="text-gray-800 font-medium">${q.text}</p>
    </div>
  `).join('');
  
  questionsContainer.innerHTML = questionsHTML;
}

// Handle question click
async function handleQuestionClick(questionId) {
  const question = appData.questions.find(q => q.id === questionId);
  if (!question || !question.active) return;
  
  currentQuestionId = questionId;
  currentBlockName = null;
  
  // Add user message to chat
  addMessageToChat('user', question.text);
  
  // Show loading
  showLoading();
  
  try {
    const answer = await callLLM(question.text, questionId, null);
    
    // Remove loading
    removeLoading();
    
    // Add AI response
    addMessageToChat('ai', answer);
    
    // Show blocks and suggested questions
    showBlocksAndSuggestions();
    
  } catch (error) {
    removeLoading();
    addMessageToChat('ai', `Error: ${error.message}`);
  }
}

// Handle block click
async function handleBlockClick(blockName) {
  if (!currentQuestionId) return;
  
  const question = appData.questions.find(q => q.id === currentQuestionId);
  if (!question) return;
  
  currentBlockName = blockName;
  const blockQuestion = `${question.text} in ${blockName}?`;
  
  // Add user message
  addMessageToChat('user', blockQuestion);
  
  // Show loading
  showLoading();
  
  try {
    const answer = await callLLM(blockQuestion, currentQuestionId, blockName);
    
    // Remove loading
    removeLoading();
    
    // Add AI response
    addMessageToChat('ai', answer);
    
    // Show suggested questions
    showSuggestedQuestions();
    
  } catch (error) {
    removeLoading();
    addMessageToChat('ai', `Error: ${error.message}`);
  }
}

// Call LLM
async function callLLM(question, questionId, blockName) {

const SYSTEM_PROMPT = `You are a healthcare data analyst. Answer questions with precision and clarity.

**Instructions:**
1. **Answer only what is asked** - Be precise and relevant to the specific question
2. **Use markdown tables** for structured data comparison
3. **Use bullet lists** for key points or findings
4. **Use simple headers** (##, ###) to organize sections
5. **Minimize text** - Present data visually, avoid lengthy explanations
6. **For visualizations**: Describe data in markdown format suitable for:
   - Tables for comparisons
   - Lists for sequential or categorical data
   - Simple text-based charts using characters (█ ▓ ░ ─ │)

**Formatting Style:**
- Keep it clean and minimalistic
- Use consistent, subtle formatting
- Focus on data clarity over decoration

**Example:**
## Analysis

| Block | Months | Deliveries |
|-------|--------|------------|
| Jamalpur | 4 | 245 |
| Lalganj | 5 | 312 |

**Key Point:** 2 FRUs with zero night C-sections for 3+ months.`;

  if (!LLM_TOKEN || LLM_TOKEN === "your-llm-token-here") {
    throw new Error("LLM token is not configured. Please update LLM_TOKEN in app.js");
  }
  
  if (!LLM_ENDPOINT || LLM_ENDPOINT === "https://your-llm-endpoint.com/v1/chat/completions") {
    throw new Error("LLM endpoint is not configured. Please update LLM_ENDPOINT in app.js");
  }
  
  // Get relevant data - always pass the same data from the question
  let relevantData;
  if (questionId !== null) {
    const questionObj = appData.questions.find(item => item.id === questionId);
    relevantData = questionObj ? (questionObj.data || []) : [];
    // Note: We pass the same data regardless of block filtering
    // The LLM will handle block-specific filtering based on the question
  } else {
    relevantData = appData.questions.flatMap(item => item.data || []);
  }
  
  // Build user prompt
  let userPrompt = `User question: "${question}"\n\n`;
  userPrompt += `Healthcare Data:\n${JSON.stringify(relevantData, null, 2)}`;
  
  const body = {
    model: LLM_MODEL,
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      { role: "user", content: userPrompt }
    ]
  };
  
  const headers = {
    "Content-Type": "application/json",
    "Authorization": `Bearer ${LLM_TOKEN.trim()}:upksk`
  };
  
  const response = await fetch(LLM_ENDPOINT, {
    method: "POST",
    headers,
    body: JSON.stringify(body)
  });
  
  if (!response.ok) {
    const text = await response.text();
    console.error("LLM error:", response.status, text);
    
    if (response.status === 401) {
      throw new Error("Unauthorized (401). Check that your LLM token is correct and active.");
    }
    
    throw new Error("LLM request failed with status " + response.status);
  }
  
  const data = await response.json();
  const answer = data.choices?.[0]?.message?.content || "No answer returned.";
  console.log(answer);
  return answer.trim();
}

// Add message to chat
function addMessageToChat(sender, message) {
  const chatMessages = document.getElementById('chatMessages');
  const initialView = document.getElementById('initialView');
  
  // Hide initial view on first message
  if (initialView && sender === 'user') {
    initialView.style.display = 'none';
  }
  
  const messageDiv = document.createElement('div');
  messageDiv.className = `chat-message ${sender === 'user' ? 'flex justify-end' : 'flex justify-start'}`;
  
  if (sender === 'user') {
    messageDiv.innerHTML = `
      <div class="bg-blue-600 text-white rounded-lg px-4 py-2 max-w-[80%]">
        <p class="text-sm">${message}</p>
      </div>
    `;
  } else {
    const parsedMessage = marked.parse(message);
    messageDiv.innerHTML = `
      <div class="bg-gray-100 text-gray-800 rounded-lg px-4 py-2 max-w-[80%]">
        <div class="text-sm prose prose-sm max-w-none">${parsedMessage}</div>
      </div>
    `;
  }
  
  chatMessages.appendChild(messageDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Show loading indicator
function showLoading() {
  const chatMessages = document.getElementById('chatMessages');
  const loadingDiv = document.createElement('div');
  loadingDiv.id = 'loadingIndicator';
  loadingDiv.className = 'chat-message flex justify-start';
  loadingDiv.innerHTML = `
    <div class="bg-gray-100 text-gray-800 rounded-lg px-4 py-2">
      <div class="loading-dots flex gap-1">
        <span class="w-2 h-2 bg-gray-500 rounded-full"></span>
        <span class="w-2 h-2 bg-gray-500 rounded-full"></span>
        <span class="w-2 h-2 bg-gray-500 rounded-full"></span>
      </div>
    </div>
  `;
  chatMessages.appendChild(loadingDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Remove loading indicator
function removeLoading() {
  const loadingIndicator = document.getElementById('loadingIndicator');
  if (loadingIndicator) {
    loadingIndicator.remove();
  }
}

// Show blocks and suggested questions
function showBlocksAndSuggestions() {
  const chatMessages = document.getElementById('chatMessages');
  
  // All blocks are now simple strings
  const blocks = appData.blocks;
  
  const blocksDiv = document.createElement('div');
  blocksDiv.className = 'chat-message my-4';
  blocksDiv.innerHTML = `
    <div class="w-full">
      <p class="text-sm text-gray-600 font-medium mb-2">Explore by Block:</p>
      <div class="flex flex-wrap gap-2">
        ${blocks.map(blockName => `
          <button 
            class="block-chip bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium hover:bg-blue-600"
            onclick="handleBlockClick('${blockName}')"
          >
            ${blockName}
          </button>
        `).join('')}
      </div>
    </div>
  `;
  
  chatMessages.appendChild(blocksDiv);
  
  // Show suggested questions
  showSuggestedQuestions();
  
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Show suggested questions
function showSuggestedQuestions() {
  const chatMessages = document.getElementById('chatMessages');
  
  const suggestionsDiv = document.createElement('div');
  suggestionsDiv.className = 'chat-message my-4';
  suggestionsDiv.innerHTML = `
    <div class="w-full">
      <p class="text-sm text-gray-600 font-medium mb-2">Suggested Questions:</p>
      <div class="space-y-2">
        ${appData.suggestedQuestions.map(sq => `
          <div class="bg-purple-50 border border-purple-200 rounded-lg px-3 py-2 text-sm text-gray-700 hover:bg-purple-100 cursor-pointer">
            ${sq}
          </div>
        `).join('')}
      </div>
    </div>
  `;
  
  chatMessages.appendChild(suggestionsDiv);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', init);
