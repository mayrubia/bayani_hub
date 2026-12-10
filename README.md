# Bayani Hub
**Share More. Waste Less. Help Your Neighbors.**

Bayani Hub is a one-page community resource-sharing web application. Residents can list useful items, browse community resources, submit borrowing requests, and manage request and item statuses.

## Run locally
1. Download or clone this repository.
2. Open `index.html` in a modern web browser.
3. No build tools, server, or external dependencies are required.

## Features
- Add community resource listings with validation.
- Search by item name, description, owner, category, or pickup area.
- Filter by category and availability.
- Submit borrowing requests.
- Approve or reject pending requests.
- Mark approved items as returned.
- Dashboard statistics.
- Persistent data using browser `localStorage`.

## Technology
HTML5, CSS3, Vanilla JavaScript, localStorage, Git, and GitHub.

## Data storage
- `bayani_items`: item listings.
- `bayani_requests`: borrowing requests.

Data is stored in the current browser only. It is not synchronized across devices and is not a secure multi-user system. This is a classroom demonstration prototype.

## Functional Requirement FR-01 — Add Community Resource
The system shall allow a community member to add an item they are willing to lend by entering the item name, category, description, and owner information.

**Acceptance criteria**
- Item name, category, description, and owner are required.
- Each item receives a unique ID.
- A successfully added item appears in the community listings.
- The item remains available after refreshing the browser.

## Suggested Git workflow
Create small commits as you complete each feature. For the required pull request, create a feature branch, make a focused change, push it to GitHub, open a pull request, and merge it into the main branch.
