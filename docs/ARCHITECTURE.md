# Chat Bridge - Architecture Documentation

## System Overview

Chat Bridge is a React-based AI chatbot application built on the Base44 platform. It provides intelligent customer support across multiple domains using Large Language Models (LLMs).

## Architecture Diagram

┌─────────────────────────────────────────────────────────┐
│ User Interface (React)                                  │
├─────────────────────────────────────────────────────────┤
│ ┌──────────┐ ┌──────────┐ ┌───────────────────────┐     │
│ │ Home     │ │ Chat     │ │ Layout (Navigation)   │     │
│ │ Page     │ │ Page     │ │                       │     │
│ └──────────┘ └──────────┘ └───────────────────────┘     │
│                                                         │
│ ┌──────────────────────────────────────────────────┐     │
│ │ Chat Components                                  │     │
│ │ • DomainSelector • ChatMessage • ChatInput       │     │
│ └──────────────────────────────────────────────────┘     │
├─────────────────────────────────────────────────────────┤
│ Base44 SDK (@tanstack/react-query)                      │
├─────────────────────────────────────────────────────────┤
│ Base44 Platform                                         │
│ ┌─────────────┐ ┌──────────────┐ ┌──────────────┐      │
│ │ Entity      │ │ LLM          │ │ Storage      │      │
│ │ System      │ │ Integration  │ │              │      │
│ └─────────────┘ └──────────────┘ └──────────────┘      │
└─────────────────────────────────────────────────────────┘


## Component Hierarchy

App
├── Layout
│   ├── Header (Navigation)
│   ├── Main Content
│   │   ├── Home Page
│   │   │   ├── Hero Section
│   │   │   ├── Features Section
│   │   │   ├── Domains Section
│   │   │   └── CTA Section
│   │   └── Chat Page
│   │       ├── DomainSelector
│   │       └── Chat Interface
│   │           ├── Chat Header
│   │           ├── Messages Container
│   │           │   └── ChatMessage (repeated)
│   │           ├── ChatInput
│   │           └── Rating Section
│   └── Footer


## Data Flow

### 1. Domain Selection Flow
User clicks domain → handleDomainSelect() → Create conversation in DB → Display welcome message → Show chat interface


### 2. Message Flow
User types message → ChatInput → handleSendMessage() → Add user message to state → Call LLM API with context → Receive AI response → Add to state → Update DB → Display response


### 3. Database Schema

*Conversation Entity:*

```json
{
  "id": "auto-generated",
  "domain": "banking | ecommerce | technical_support | general",
  "messages": [
    {
      "role": "user | assistant",
      "content": "string",
      "timestamp": "ISO 8601 date"
    }
  ],
  "status": "active | resolved | archived",
  "user_name": "string (optional)",
  "satisfaction_rating": "number 1-5 (optional)",
  "created_date": "auto-generated",
  "updated_date": "auto-generated",
  "created_by": "auto-generated"
}
```

## State Management

Chat Page State
selectedDomain: Current domain (null | string)
messages: Array of message objects
currentConversationId: Current conversation ID in DB

Mutations
createConversationMutation: Creates new conversation
updateConversationMutation: Updates existing conversation
sendMessageMutation: Sends message and gets AI response

## AI Integration

Domain Contexts
Each domain has a specific context prompt:

Banking: Professional, security-focused
E-commerce: Friendly, solution-oriented
Technical Support: Patient, methodical
General: Helpful, versatile

LLM Call Structure

```
prompt = `${DOMAIN_CONTEXT}

Conversation history:
${formatted_history}

Provide response to last message.`

response = await base44.integrations.Core.InvokeLLM({
  prompt,
  add_context_from_internet: false
})
```

## Styling System

Theme
Primary Colors: Purple (#8B5CF6) to Pink (#EC4899)
Background: Dark gradient (Slate to Purple)
Effects: Glassmorphism, blur, shadows

Responsive Breakpoints
Mobile: < 640px
Tablet: 640px - 1024px
Desktop: > 1024px

Performance Optimizations
React Query Caching: Conversations cached for fast retrieval
Lazy Loading: Components loaded on demand
Optimistic Updates: UI updates before API confirmation
Debounced Scrolling: Smooth auto-scroll to bottom
Framer Motion: Hardware-accelerated animations

Security Considerations
All API calls authenticated via Base44
User data stored securely in Base44 database
No sensitive data in client-side code
Rate limiting handled by Base44 platform

Future Enhancements
Multi-language Support: i18n integration
Voice Input: Speech-to-text
File Uploads: Document support
Analytics Dashboard: Conversation metrics
Admin Panel: Manage conversations
WebSocket: Real-time updates
Export History: Download conversations

Suggested Responses: Quick reply buttons
