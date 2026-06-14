# VectorShift Frontend Technical Assessment – Complete Guide

*A step-by-step guide for non-technical readers.*

---

## Table of Contents

1. [What Are You Building?](#what-are-you-building)
2. [Project Structure](#project-structure)
3. [How to Run the Code](#how-to-run-the-code)
4. [Part 1 – Node Abstraction](#part-1--node-abstraction)
5. [Part 2 – Styling](#part-2--styling)
6. [Part 3 – Text Node Logic](#part-3--text-node-logic)
7. [Part 4 – Backend Integration](#part-4--backend-integration)
8. [Suggested Order of Work](#suggested-order-of-work)
9. [Key Files Reference](#key-files-reference)
10. [Concept Glossary](#concept-glossary)

---

## What Are You Building?

You are building a **pipeline builder** — a visual tool where the user drags boxes ("nodes") onto a canvas and connects them with arrows ("edges") to create a flowchart.

| Term | Simple Meaning |
|------|---------------|
| **Node** | A box on the canvas. Each type of box does something different (take input, display output, call AI, process text). |
| **Handle** | A small circle on the side of a node. This is where arrows connect. Left-side handles receive data; right-side handles send data. |
| **Edge** | An arrow connecting two nodes, showing the direction data flows. |
| **Pipeline** | The entire flowchart — a collection of nodes connected by edges. |
| **DAG** | Directed Acyclic Graph. A fancy way of saying "no loops." Data flows forward only; it never circles back to where it started. |

**Real-world analogy:** Think of a factory assembly line. Each node is a workstation (cutting, painting, packaging). Edges are the conveyor belts between them. A DAG means the conveyor belts never loop backward — items always move forward.

---

## Project Structure

```
project-folder/
├── frontend/                  ← Everything the user sees and interacts with
│   ├── src/
│   │   ├── App.js             ← Main application file (the entry point)
│   │   ├── submit.js          ← Handles the Submit button logic
│   │   └── nodes/             ← Folder containing individual node definitions
│   │       ├── InputNode.js   ← A node for taking input
│   │       ├── OutputNode.js  ← A node for displaying output
│   │       ├── LLMNode.js     ← A node for calling an AI language model
│   │       └── TextNode.js    ← A node for typing text
│   ├── package.json           ← List of libraries/packages the frontend uses
│   └── public/                ← Static files (HTML template, icons, etc.)
│
└── backend/                   ← Server-side code (runs "behind the scenes")
    └── main.py                ← The Python/FastAPI server file
```

---

## How to Run the Code

### Start the Frontend (React App)
Open a terminal, then run:
```bash
cd frontend
npm install      # Downloads all required libraries (first time only)
npm start        # Starts the app, opens in browser at http://localhost:3000
```

### Start the Backend (Python Server)
Open a second terminal, then run:
```bash
cd backend
uvicorn main:app --reload    # Starts server at http://localhost:8000
```

> **Tip:** Keep both terminals running. The frontend talks to the backend over the network.

---

## Part 1 – Node Abstraction

### The Problem

You have 4 node files: `InputNode.js`, `OutputNode.js`, `LLMNode.js`, `TextNode.js`. If you open them, you will notice they share a lot of **repeated code** — the same structure, the same boilerplate, the same patterns. If you want to add a 5th or 10th node, you would have to copy-paste all that repeated code again.

This is like having 4 different restaurant menus where 80% of the layout is identical but you're redesigning each from scratch. It's slow and error-prone.

### The Goal

Create **one common "base node"** that contains all the shared code. Then each specific node only defines what makes it unique.

### Step-by-Step Approach

#### Step 1: Study the 4 existing nodes
Open each file in `frontend/src/nodes/` and identify:
- What code is **exactly the same** in all of them?
- What code is **different** in each one?

**Things that are likely shared:**
- The outer box/container structure
- How handles (connection points) are positioned
- The overall layout

**Things that are likely different:**
- The label/title (e.g., "Input", "Output", "LLM", "Text")
- The color or icon
- What's inside the box (a text field? a dropdown? a display?)
- Which handles exist (left handles, right handles, how many)

#### Step 2: Create a Base Node Component

Create a new file, e.g., `frontend/src/nodes/BaseNode.js`.

This file should:
1. Accept **props** (properties/inputs) that let each node customize itself.
2. Render the shared structure (box, handles, common styles).
3. Let each specific node "plug in" its unique content.

**Analogy:** A "props" is like a form you fill out. The base node says "give me a label, a color, and some content, and I'll build the box for you."

**Pseudocode (not real code, just the idea):**
```
function BaseNode(label, color, leftHandles, rightHandles, innerContent):
    Draw a box with the given color
    Write the label at the top
    Add handles on left side (as specified)
    Add handles on right side (as specified)
    Place the innerContent inside the box
```

#### Step 3: Rewrite the 4 existing nodes

Each existing node file should become much shorter. Instead of 100+ lines of code, each might be only 10-20 lines.

**Example (conceptual):**
```
// TextNode.js (after refactoring)
function TextNode():
    return BaseNode(
        label = "Text",
        color = "blue",
        leftHandles = [...],
        rightHandles = [...],
        innerContent = <TextInput />
    )
```

#### Step 4: Create 5 new nodes to demonstrate flexibility

Create 5 new node types (each in its own file) using your base node. They don't need to do anything complex — the point is to show how easy and fast it is to create new nodes now.

**Ideas for new nodes:**
| Node Name | What it could represent |
|-----------|------------------------|
| `TimerNode` | Waits for a certain amount of time |
| `FilterNode` | Filters data based on a condition |
| `MergeNode` | Combines two inputs into one |
| `APINode` | Calls an external API/URL |
| `NotificationNode` | Sends a notification/alert |
| `FileNode` | Reads or writes a file |
| `ConditionNode` | An if/else decision point |

---

## Part 2 – Styling

### The Problem

The app currently has no visual styling. Nodes look plain and unstyled. The overall design is not unified.

### The Goal

Apply consistent, appealing visual design across all components.

### Step-by-Step Approach

#### Step 1: Choose your styling approach

You have options:

| Approach | Tool/Library | Best for |
|----------|-------------|----------|
| Plain CSS | Write `.css` files | Simple, no extra libraries needed |
| Tailwind CSS | Utility classes like `className="bg-blue-500 p-4"` | Fast development, consistent design |
| Material UI (MUI) | Pre-built React components | Professional look out-of-the-box |
| Styled Components | CSS written inside JavaScript files | Component-scoped styles |

#### Step 2: Style the main layout

- **Canvas/background:** Light gray or grid pattern so nodes stand out.
- **Header/Toolbar:** Dark bar at the top with buttons and app name.
- **Sidebar:** Left panel listing available node types to drag in.

#### Step 3: Style individual nodes

Each node should have:
- A **colored header bar** (different color for each node type).
- A **white body** with subtle shadow.
- **Rounded corners** for a modern look.
- **Handles** that are visible small circles on the edges.
- A **hover effect** (the node lights up slightly when you move your mouse over it).

#### Step 4: Style the edges

Arrows between nodes should be visible, possibly with a subtle color or animation to show the direction of data flow.

#### Step 5: Ensure consistency

- Use a limited color palette (3-5 colors).
- Make sure spacing/padding is uniform across all nodes.
- Fonts should be the same across the entire app.

#### Reference for inspiration

Look at [VectorShift's actual product](https://vectorshift.ai) or search for "React Flow pipeline builder" to see examples of polished node-based UI.

---

## Part 3 – Text Node Logic

### The Problem (Two Parts)

The Text node needs two improvements:

**Sub-task A:** The text input box has a fixed size. When a user types a lot, the text overflows or is hard to read. The box should **grow** as the user types.

**Sub-task B:** Users should be able to type `{{ variableName }}` inside the text box, and a handle should automatically appear on the left side of the node for that variable.

### Step-by-Step Approach

#### Sub-task A: Auto-resize the text input

1. **Detect text changes:** Every time the user types, capture the new text.
2. **Measure the text:** Calculate how many lines the text takes up and how wide it is.
3. **Adjust the node size:** Dynamically increase the width and height of the text box (and the node container) based on the text content.

**How this works technically:**
- Use a `<textarea>` HTML element instead of a simple `<input>`.
- Set the textarea to auto-resize (in CSS: remove fixed height, or use JavaScript to set `style.height = element.scrollHeight`).
- Pass the new dimensions up to the node container so the whole box grows.

#### Sub-task B: Variable detection with `{{ }}`

1. **Listen to text changes:** Every time the user types, scan the text.
2. **Find `{{ }}` patterns:** Use a regular expression (a pattern-matching tool) to find all occurrences of `{{ something }}`.
3. **Validate variable names:** Only accept valid JavaScript variable names inside the brackets (letters, numbers, underscores, dollar signs — but no spaces or special characters except `_` and `$`).
4. **Create handles dynamically:**
   - For each unique variable found, create a new Handle on the **left side** of the Text node.
   - Label the handle with the variable name.
   - If the user deletes a `{{ variable }}` from the text, remove that handle.
5. **Handle edge cases:**
   - What if the user types `{{ }}` with nothing inside? → Ignore it, no handle.
   - What if the same variable appears twice (like `{{ name }}` and another `{{ name }}`)? → Only one handle, don't duplicate.
   - What if the user types `{{` but never closes with `}}`? → Ignore incomplete patterns.

**Visual example:**
```
Before typing:          After typing "Hello {{ userName }}!":
┌──────────────┐        ┌──────────────────┐
│    Text      │        │      Text        │
│              │        │                  │
│  [________]  │   →    │(userName)─→ Hello│
│              │        │          {{ user │
│              │        │          Name }}!│
└──────────────┘        └──────────────────┘
                         ↑ New handle appears
                           on the left side
```

---

## Part 4 – Backend Integration

### The Problem

There are three disconnected pieces:
1. The frontend has a Submit button that doesn't send data.
2. The backend has an endpoint that doesn't process real data.
3. There's no feedback to the user after submitting.

### The Goal

When a user builds a pipeline and clicks **Submit**:
1. Frontend sends all nodes and edges to the backend.
2. Backend analyzes the data (counts nodes, counts edges, checks if DAG).
3. Backend sends results back.
4. Frontend shows a friendly popup with the results.

### Step-by-Step Approach

#### Step 1: Wire up the Submit button (Frontend)

File: `frontend/src/submit.js`

What to do:
1. Find the click handler for the Submit button (or create one).
2. When clicked, gather all current nodes and edges from the pipeline canvas.
3. Send them as a **POST request** to `http://localhost:8000/pipelines/parse`.
4. The request body should be JSON containing the nodes and edges.

**Pseudocode:**
```
When Submit is clicked:
    nodes = getCurrentNodesFromCanvas()
    edges = getCurrentEdgesFromCanvas()
    
    Send POST request to http://localhost:8000/pipelines/parse
    Body: { nodes: nodes, edges: edges }
    
    Wait for response...
    Show result in an alert popup
```

**Technical notes:**
- Use `fetch()` or `axios` to make the HTTP request.
- The data should be sent as JSON (JavaScript Object Notation).
- Include `Content-Type: application/json` header.

#### Step 2: Update the backend endpoint

File: `backend/main.py`

The `/pipelines/parse` endpoint needs to:

**a) Count nodes:**
```
num_nodes = length of the nodes list
```

**b) Count edges:**
```
num_edges = length of the edges list
```

**c) Check if DAG:**
A graph is a DAG if there are **no cycles** (no loops). To check this:
- Build a map of which node connects to which.
- Use a cycle-detection algorithm (like DFS — Depth-First Search — with a "visiting" set).
- If any node is visited twice during a single path traversal, there's a cycle → NOT a DAG.

**Response format:**
```json
{
    "num_nodes": 5,
    "num_edges": 4,
    "is_dag": true
}
```

**Simple cycle check explanation:**
Imagine you're walking through a maze. You mark rooms as "currently visiting" (you're inside), "fully visited" (you've been there and exited), or "not visited." If you ever enter a room that's marked "currently visiting," you've found a loop → it's not a DAG.

#### Step 3: Create the result alert (Frontend)

When the frontend receives the response from the backend:
1. Parse the JSON response.
2. Display a popup/alert showing:
   - Number of nodes
   - Number of edges
   - Whether the pipeline is a DAG (yes/no)

**Make it user-friendly:**
```
┌─────────────────────────────────┐
│       Pipeline Submitted!       │
│                                 │
│   📦 Number of Nodes:  5        │
│   🔗 Number of Edges:  4        │
│   ✅ Is DAG:           Yes      │
│                                 │
│            [ OK ]               │
└─────────────────────────────────┘
```

Instead of a plain browser `alert()`, consider using a styled modal/dialog component for a better user experience.

---

## Suggested Order of Work

```
Step 1: Run the existing code first
        → Understand what you have before changing anything.

Step 2: Part 1 (Node Abstraction)
        → This is the foundation. Everything else builds on nodes.

Step 3: Part 2 (Styling)
        → Can be done alongside Part 1. Makes the app look good.

Step 4: Part 3 (Text Node Logic)
        → Specific feature. Depends on having nodes working.

Step 5: Part 4 (Backend Integration)
        → Ties everything together. Best done last since it
          depends on nodes, edges, and the submit button working.
```

---

## Key Files Reference

| File | What it does | Which part uses it |
|------|-------------|-------------------|
| `frontend/src/App.js` | Main app — renders the canvas and toolbar | All parts |
| `frontend/src/nodes/InputNode.js` | Input node definition | Part 1, 2, 3 |
| `frontend/src/nodes/OutputNode.js` | Output node definition | Part 1, 2 |
| `frontend/src/nodes/LLMNode.js` | AI model node definition | Part 1, 2 |
| `frontend/src/nodes/TextNode.js` | Text node with input field | Part 1, 2, 3 |
| `frontend/src/nodes/BaseNode.js` | **New file you create** — shared node logic | Part 1 |
| `frontend/src/submit.js` | Submit button click handler | Part 4 |
| `backend/main.py` | Python server with `/pipelines/parse` | Part 4 |

---

## Concept Glossary

| Term | Explanation |
|------|-------------|
| **React** | A JavaScript library for building user interfaces. Think of it as Lego blocks — you build small pieces (components) and combine them. |
| **Component** | A reusable piece of UI. A button, a node, a sidebar — each is a component. |
| **Props** | Short for "properties." Data passed into a component to customize it. Like filling out a form. |
| **State** | Data that changes over time inside a component. Like the current text in a text box. |
| **FastAPI** | A Python framework for building web APIs. Fast and easy to use. |
| **API Endpoint** | A specific URL on the server that does one thing. Like a specific counter at a bank. |
| **HTTP POST** | A way to send data to a server. Like mailing a form. |
| **JSON** | JavaScript Object Notation. A simple text format for sending structured data. Looks like `{"key": "value"}`. |
| **Handle** | A connection point on a node where edges attach. |
| **DAG** | Directed Acyclic Graph — a graph with no loops where edges have direction. |
| **DFS** | Depth-First Search — an algorithm that traverses a graph by going as deep as possible before backtracking. |
| **npm** | Node Package Manager. Used to install JavaScript libraries and run scripts. |
| **uvicorn** | A program that runs Python web servers (FastAPI servers specifically). |
| **Regular Expression (Regex)** | A pattern-matching language. Used to find patterns like `{{ something }}` in text. |

---

## Quick Checklist

- [ ] Part 1: Created `BaseNode.js` with shared node logic
- [ ] Part 1: Rewrote 4 existing nodes to use `BaseNode`
- [ ] Part 1: Created 5 new nodes using the abstraction
- [ ] Part 2: Applied consistent styling across the app
- [ ] Part 2: Nodes have colors, shadows, rounded corners
- [ ] Part 3: Text node auto-resizes as user types
- [ ] Part 3: Variables in `{{ }}` create handles on text node
- [ ] Part 4: Submit button sends nodes + edges to backend
- [ ] Part 4: Backend calculates `num_nodes`, `num_edges`, `is_dag`
- [ ] Part 4: Frontend shows alert with backend results
- [ ] Tested: Does the full flow work? Build pipeline → Submit → See results

---

*Document created for assessment guidance. Refer to the original PDF for exact requirements.*
