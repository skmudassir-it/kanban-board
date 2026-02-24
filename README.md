# Kanban Board

A beautiful, responsive Kanban board built with Next.js 16, TypeScript, Tailwind CSS, and Shadcn UI.

## Features

- ✨ **Drag & Drop**: Smooth drag-and-drop functionality powered by @dnd-kit
- 📱 **Fully Responsive**: Works perfectly on mobile, tablet, and desktop
- 🎨 **Modern UI**: Clean design with Shadcn UI components
- 🌙 **Dark Mode Ready**: Supports light and dark themes
- ⚡ **Fast**: Built with Next.js 16 and Turbopack
- 🎯 **TypeScript**: Fully typed for better developer experience

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn UI
- **Drag & Drop**: @dnd-kit/core
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd kanban-board
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

- **Add Tasks**: Click the "Add Task" button in any column
- **Move Tasks**: Drag and drop tasks between columns (To Do, In Progress, Done)
- **Track Progress**: See task counts in each column

## Build for Production

```bash
npm run build
npm start
```

## Deploy on Vercel

The easiest way to deploy this Kanban board is using [Vercel](https://vercel.com):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone)

1. Push your code to GitHub
2. Import your repository in Vercel
3. Vercel will automatically detect Next.js and deploy

## Project Structure

```
kanban-board/
├── app/
│   ├── page.tsx          # Main page
│   ├── layout.tsx        # Root layout
│   └── globals.css       # Global styles
├── components/
│   ├── kanban-board.tsx  # Main Kanban component
│   └── ui/               # Shadcn UI components
├── lib/
│   └── utils.ts          # Utility functions
└── public/               # Static assets
```

## Features Roadmap

- [ ] Task editing and deletion
- [ ] Task descriptions and details
- [ ] Due dates and priorities
- [ ] Multiple boards
- [ ] Data persistence (localStorage/backend)
- [ ] Task search and filters
- [ ] Collaboration features

## License

MIT

## Created By

Built with ❤️ using Claude Code
