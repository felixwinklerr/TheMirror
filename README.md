# The Mirror

A minimal, reflective React interface built with TypeScript and Tailwind CSS.

## Overview

The Mirror is a single-screen application that provides a contemplative space for self-reflection. It features:

- **Signal Pane**: Input area for capturing thoughts and feelings
- **Reflection Pane**: Debounced mirror of your input with memory traces
- **Ephemeral Memory**: Maintains a history of committed reflections (client-side only)
- **Dark, Minimal Design**: Focused aesthetic with lots of breathing room

## Tech Stack

- **React 18** with TypeScript
- **Tailwind CSS** for styling
- **Vite** for fast development and building

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Visit `http://localhost:5173` in your browser.

### Build

```bash
npm run build
```

### Preview Production Build

```bash
npm run preview
```

## Features

### Mirroring Behavior

- As you type in the Signal pane, your text is reflected in the Reflection pane after ~600ms of no changes
- Real-time debounced updates create a contemplative delay

### Commit System

- Click "Commit" or press `Ctrl+Enter` (Windows/Linux) / `Cmd+Enter` (Mac) to commit your reflection
- Committed reflections are added to history and displayed as faded "memory traces"
- The last 3 history items are shown below the current reflection

### Memory Controls

The bottom bar displays three control buttons (UI scaffold for future functionality):

- **Bind**: Future persistence control
- **Wipe**: Future history clearing
- **Export**: Future data export

These controls show a tooltip when clicked but have no functional behavior in this phase.

## Design Philosophy

The Mirror embodies minimalism and symbolic design:

- **Dark Theme**: Near-black background (#050608) with subtle gradients
- **Breathing Room**: Generous spacing and padding throughout
- **Subtle Interactions**: Gentle transitions and hover states
- **No Clutter**: Single-purpose interface with clear hierarchy
- **Ephemeral by Default**: No persistence, network calls, or analytics

## Code Structure

```
src/
├── components/
│   ├── TheMirror.tsx      # Main component with state management
│   ├── TopBar.tsx          # Header with title and metadata
│   ├── SignalPane.tsx      # Left column - user input
│   ├── ReflectionPane.tsx  # Right column - mirrored text + history
│   └── BottomBar.tsx       # Memory controls footer
├── App.tsx                 # Root component
├── main.tsx                # Application entry point
└── index.css               # Tailwind imports
```

## Browser Support

Modern browsers with ES2020 support:

- Chrome/Edge 88+
- Firefox 78+
- Safari 14+

## License

This is an Upwork test project. All rights reserved.

