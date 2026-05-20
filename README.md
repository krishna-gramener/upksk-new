# Mirzapur District Health Dashboard

A healthcare analytics dashboard for the Chief Medical Officer of Mirzapur district, featuring AI-powered insights and data visualization.

## Features

- **Know Your District**: View key statistics about FRUs (First Referral Units) in Mirzapur
- **AI Chatbot**: Ask questions about healthcare data and get AI-powered insights
- **Block-level Analysis**: Drill down into specific blocks for detailed information
- **Sample Questions**: Pre-configured questions with relevant data
- **Suggested Follow-ups**: Get recommendations for further analysis

## Setup

1. **Configure LLM Settings**
   
   Open `app.js` and update the following constants at the top of the file:
   
   ```javascript
   const LLM_TOKEN = "your-actual-llm-token";
   const LLM_ENDPOINT = "https://your-actual-endpoint.com/v1/chat/completions";
   const LLM_MODEL = "gpt-3.5-turbo"; // or your preferred model
   ```

2. **Run the Application**
   
   Simply open `index.html` in a web browser, or use a local server:
   
   ```bash
   # Using Python 3
   python3 -m http.server 8000
   
   # Using Node.js (if you have http-server installed)
   npx http-server -p 8000
   ```
   
   Then navigate to `http://localhost:8000`

## Data Structure

The application uses `data.json` which contains:

- **District Information**: Basic stats about Mirzapur district
- **Blocks**: List of all 13 blocks with their FRU status
- **Questions**: Pre-configured questions with associated data
- **Suggested Questions**: Follow-up questions for further analysis

## Usage

1. **View District Stats**: The left panel shows key metrics for Mirzapur district
2. **Ask Questions**: Click on one of the sample questions or type your own
3. **Explore Blocks**: After getting an answer, click on block names to drill down
4. **Follow Suggestions**: Use suggested questions for deeper insights

## Customization

- **Add More Questions**: Edit `data.json` to add new questions with their data
- **Modify Stats**: Update district statistics in `data.json`
- **Change Styling**: Tailwind CSS classes can be modified in `index.html`
- **Update System Prompt**: Modify `SYSTEM_PROMPT` in `app.js` to change AI behavior

## Technologies Used

- HTML5
- Tailwind CSS (via CDN)
- Vanilla JavaScript
- Marked.js (for Markdown parsing)
- OpenAI-compatible LLM API

## Notes

- Only the first sample question is active by default
- The LLM will format responses using markdown
- Block filtering works only for questions with block-specific data
- Make sure to configure your LLM credentials before using the chatbot
