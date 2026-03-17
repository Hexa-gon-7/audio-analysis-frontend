# **App Name**: D360 Voice Agent

## Core Features:

- Sidebar Navigation: Fixed left sidebar displaying D360 logo, app subtitle, and three navigation items (Sentiment Lab, Agent Dialer, Transcribe Pro). Supports active state highlighting.
- Sentiment Lab Panel: UI panel for the Sentiment Lab, featuring record voice functionality with a circular mic button and an audio upload component for various file types.
- Agent Dialer Panel: UI panel for the Agent Dialer, including an input field for phone numbers with a 'Start Call' button and a section to display mock recent call entries with status indicators.
- Transcribe Pro Panel: UI panel for Transcribe Pro, providing a file upload area for recordings and a list to display mock recent transcript entries.
- Top Bar with Status Display: Displays the current section name and a 'SYSTEM ONLINE' status badge, offering a consistent header across the application.
- Mock Real-time Sentiment Analysis Output: Placeholder UI to simulate the output of a real-time sentiment analysis tool, based on user-recorded or uploaded voice input.
- External API Configuration: Configuration file (src/config/baseUrls.ts) for storing placeholder base URLs for sentiment, dialer, and transcribe APIs.

## Style Guidelines:

- Primary color: D360 Company Green (#007150), used for active navigation, primary buttons, and icons.
- Background color: Cream (#FAF7F2), providing a light and airy base for the application.
- Card background: White (#FFFFFF) for distinct content areas.
- Subtle surface color: Warm Gray (#F0EDE8), used for non-primary surface elements.
- Accent color for hover states: Deep Green (#005A3F).
- Accent color for highlights: Soft Gold (#D4A853).
- Headline font: 'DM Serif Display' (Serif) for a distinguished look. Note: currently only Google Fonts are supported.
- Body font: 'DM Sans' (Sans-serif) for clear and modern readability. Note: currently only Google Fonts are supported.
- Utilize Lucide React for crisp, vector-based icons, colored consistently with the primary green (#007150) or white against green.
- Fixed 280px wide left sidebar, main content area, and top bar with section name and 'SYSTEM ONLINE' badge. Overall responsive layout.
- Content cards will feature rounded corners (12px), subtle shadows, and white backgrounds with a cream border.
- Smooth fade transitions for panel switching and clear hover states for all interactive UI elements.