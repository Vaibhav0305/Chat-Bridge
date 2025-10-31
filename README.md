# 🌉 Chat Bridge - AI-Powered Customer Support Chatbot

![Chat Bridge Banner](https://img.shields.io/badge/AI-Powered-purple) ![React](https://img.shields.io/badge/React-18.x-blue) ![Base44](https://img.shields.io/badge/Platform-Base44-pink)

*Chat Bridge* is an intelligent AI chatbot platform designed for seamless customer support across multiple domains including Banking, E-commerce, and Technical Support.

## ✨ Features

- 🤖 *AI-Powered Responses* - Context-aware intelligent responses using Large Language Models
- 🏦 *Multi-Domain Support* - Banking, E-commerce, Technical Support, and General inquiries
- 💾 *Conversation Storage* - All conversations stored in database with history
- ⭐ *User Ratings* - Satisfaction rating system for quality tracking
- 🎨 *Beautiful UI* - Modern glassmorphism design with smooth animations
- 📱 *Fully Responsive* - Works perfectly on mobile, tablet, and desktop
- ⚡ *Real-time Chat* - Instant AI responses with typing indicators
- 🔒 *Secure & Private* - Enterprise-grade security for conversations

## 🚀 Live Demo

👉 [View Live Demo](https://your-base44-app-url.com)

## 📸 Screenshots

### Landing Page
![Landing Page](docs/screenshots/home.png)

### Domain Selection
![Domain Selection](docs/screenshots/domains.png)

### Chat Interface
![Chat Interface](docs/screenshots/chat.png)

## 🛠 Tech Stack

- *Frontend Framework*: React 18.x
- *Styling*: Tailwind CSS, shadcn/ui components
- *Animations*: Framer Motion
- *State Management*: TanStack Query (React Query)
- *Icons*: Lucide React
- *Backend Platform*: Base44 (BaaS)
- *AI Integration*: Base44 LLM Integration
- *Database*: Base44 Entity System

## 📦 Installation

### Prerequisites
- Node.js 16+
- Base44 Account ([Sign up here](https://base44.com))

### Setup Instructions

1. *Clone the repository*

```bash
git clone https://github.com/Vaibhav0305/chat-bridge.git
cd chat-bridge
```

2. Install dependencies

```bash
npm install
```

3. Configure Base44

Create a new app on Base44 Platform
Copy your app credentials
Update `src/api/base44Client.js` with your credentials

4. Deploy to Base44

Upload all files from `src/` to your Base44 app
The platform will automatically build and deploy

5. Access your app

Navigate to your Base44 app URL
Start chatting!

## 📁 Project Structure
```
chat-bridge/
├── README.md
├── .gitignore
├── package.json
├── src/
│   ├── entities/
│   │   └── Conversation.json
│   ├── pages/
│   │   ├── Home.js
│   │   └── Chat.js
│   ├── components/
│   │   └── chat/
│   │       ├── ChatMessage.jsx
│   │       ├── DomainSelector.jsx
│   │       └── ChatInput.jsx
│   ├── Layout.js
│   └── api/
│       └── base44Client.js
├── docs/
│   ├── ARCHITECTURE.md
│   └── screenshots/
└── LICENSE
```

## 🎯 How It Works
Domain Selection: Users choose their support category (Banking, E-commerce, Technical, or General)
AI Context: System applies domain-specific context to the AI assistant
Conversation: Users chat with the AI, which provides intelligent, context-aware responses
Storage: All messages are stored in the database for history and analytics
Rating: Users can rate their experience (1-5)

## 🔧 Configuration

Customizing Domains
Edit `src/pages/Chat.js` to modify domain contexts:

```js
const DOMAIN_CONTEXTS = {
  banking: "Your custom banking context...",
  ecommerce: "Your custom e-commerce context...",
  // Add more domains...
};
```

Styling
Customize colors in `src/Layout.js`:

```css
:root {
  --primary: 262 83% 58%;  /* Purple */
  --primary-foreground: 0 0% 100%;
}
```

## 📊 Database Schema
Conversation Entity

```json
{
  "domain": "string (enum)",
  "messages": "array",
  "status": "string (active/resolved/archived)",
  "user_name": "string",
  "satisfaction_rating": "number (1-5)"
}
```

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a new branch (git checkout -b feature/AmazingFeature)
3. Commit your changes (git commit -m 'Add some AmazingFeature')
4. Push to the branch (git push origin feature/AmazingFeature)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 👨‍💻 Author

Vaibhav (repository owner)

GitHub: @Vaibhav0305

Made with ❤ for better customer support
