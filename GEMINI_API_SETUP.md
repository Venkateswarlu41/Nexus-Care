# Gemini API Setup Guide for Hygeia Nexus

This guide will help you set up the Gemini API for the AI Medical Assistant chatbot in your Hygeia Nexus application.

## Prerequisites

- A Google account
- Access to Google AI Studio (formerly MakerSuite)

## Step 1: Get Your Gemini API Key

1. **Visit Google AI Studio**: Go to [https://makersuite.google.com/app/apikey](https://makersuite.google.com/app/apikey)

2. **Sign in**: Use your Google account to sign in

3. **Create API Key**: 
   - Click the "+ Create an API key" button
   - Give your API key a name (e.g., "Hygeia Nexus Medical Assistant")
   - Copy the generated API key (it will start with "AIza")

4. **Save the Key**: Store this key securely - you'll need it for the next step

## Step 2: Configure Environment Variables

1. **Navigate to Client Directory**: Open your project and go to the `client` folder

2. **Create Environment File**: Create a new file named `.env` in the client directory

3. **Add Your API Key**: Add the following content to the `.env` file:
   ```
   VITE_GEMINI_API_KEY=your_actual_api_key_here
   ```
   
   Replace `your_actual_api_key_here` with the API key you copied from Google AI Studio.

4. **Example**: If your API key is `AIzaSyDhRb7fLT6gV0zNUcQaZGDtwmnmYRjmZU0`, your `.env` file should contain:
   ```
   VITE_GEMINI_API_KEY=AIzaSyDhRb7fLT6gV0zNUcQaZGDtwmnmYRjmZU0
   ```

## Step 3: Restart Your Development Server

1. **Stop the Server**: If your development server is running, stop it (Ctrl+C)

2. **Restart**: Start the development server again:
   ```bash
   npm run dev
   # or
   yarn dev
   ```

## Step 4: Verify the Setup

1. **Open the Application**: Navigate to the AI Diagnostics page in your application

2. **Check Status**: You should see a green success message indicating "Gemini API connection successful"

3. **Test the Chat**: Try sending a message to the AI Medical Assistant to verify it's working

## API Configuration Details

The application is configured to use:
- **Model**: `gemini-2.0-flash` (latest and fastest Gemini model)
- **Endpoint**: `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent`
- **Temperature**: 0.7 (balanced creativity and consistency)
- **Max Tokens**: 1024 (reasonable response length)
- **Context**: Last 3 messages for conversation continuity

## Security Notes

- **Never commit your API key**: The `.env` file is already in `.gitignore` to prevent accidental commits
- **Keep it private**: Don't share your API key publicly
- **Monitor usage**: Check your Google AI Studio dashboard for usage statistics

## Troubleshooting

### "No Gemini API key found" Error
- Make sure the `.env` file is in the `client` directory
- Verify the variable name is exactly `VITE_GEMINI_API_KEY`
- Restart your development server after creating the `.env` file

### "Invalid API key format" Error
- Ensure your API key starts with "AIza"
- Check that there are no extra spaces or characters

### "Gemini API returned an error" Error
- Check your internet connection
- Verify your API key is valid in Google AI Studio
- Check the browser console for detailed error messages

### API Quota Issues
- Monitor your usage in Google AI Studio
- The free tier has generous limits for development
- Consider upgrading if you need higher limits for production

## Features

Once configured, your AI Medical Assistant will provide:
- **Medical Information**: Evidence-based health information
- **Symptom Analysis**: AI-powered symptom assessment
- **Health Education**: General health guidance and recommendations
- **Professional Tone**: Medical-appropriate responses with disclaimers
- **Conversation Memory**: Context-aware responses based on chat history

## Support

If you encounter issues:
1. Check the browser console for error messages
2. Verify your API key is working in Google AI Studio
3. Ensure your `.env` file is properly configured
4. Restart your development server

The application will automatically fall back to mock responses if the API is unavailable, ensuring the chatbot always works for testing purposes. 