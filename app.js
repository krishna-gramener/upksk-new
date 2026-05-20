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
    
    renderBlocksList();
    renderSampleQuestions();
  } catch (error) {
    console.error('Error loading data:', error);
    alert('Failed to load application data. Please refresh the page.');
  }
}


// Render blocks list in sidebar
function renderBlocksList() {
  const blocksListContainer = document.getElementById('blocksList');
  const blocks = appData.blocks;
  
  const blocksHTML = blocks.map(blockName => `
    <button 
      class="px-3 py-1.5 rounded-md bg-blue-500 hover:bg-blue-600 text-white text-xs font-medium transition-all duration-150 shadow-sm hover:shadow-md"
      onclick="handleBlockClick('${blockName}')"
    >
      ${blockName}
    </button>
  `).join('');
  
  blocksListContainer.innerHTML = blocksHTML;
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

// Show suggested questions after answer
function showBlocksAndSuggestions() {
  // Blocks are now in the sidebar, so just show suggested questions
  showSuggestedQuestions();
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
