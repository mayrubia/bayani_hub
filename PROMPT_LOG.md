# PROMPT_LOG.md
## Bayani Hub — AI Use and Development Activity Log

**Project:** Bayani Hub – Community Resource Sharing  
**Course activity:** Lab 1 — Your Own Community Web App  
**Implementation scope:** One HTML page using HTML, CSS, vanilla JavaScript, and browser `localStorage`  
**Log purpose:** Transparently record where AI assistance was used, what it produced, and what the student should review or verify.

> Keep this log truthful. Add each new prompt and describe the actual changes you accept, edit, test, or reject. Do not claim that a feature was tested unless you personally tested it.

---

## Entry 01 — Project planning and requirements

**Prompt used**

> Act like a senior software engineer and help me complete my Lab 1 community web app. My selected project is Bayani Hub – Community Resource Sharing for a barangay or neighborhood. Start with the project brief, community problem, users, features, architecture, and FR-01.

**Purpose**

Establish a realistic project scope and translate the community idea into requirements that can be implemented within the lab constraints.

**AI assistance received**

- Drafted the community problem and proposed solution.
- Identified item owners, borrowers, and community members as target users.
- Proposed resource listings, search and filtering, borrowing requests, request decisions, return tracking, and summary statistics.
- Recommended a client-side architecture using HTML, CSS, vanilla JavaScript, and `localStorage`.
- Drafted FR-01 for adding a community resource, including its main flow, alternative flow, postcondition, and acceptance criteria.

**Student review / follow-up**

Confirm that the problem description reflects a real need in the selected community. Adjust terminology, examples, and requirements to match the instructor's rubric and the student's own observations.

---

## Entry 02 — Starter application and project files

**Prompt used**

> Can you zip the code?

**Purpose**

Create a runnable starter project package based on the approved Bayani Hub concept and requirements.

**AI assistance received**

Generated a starter implementation containing:

- `index.html` — single-page interface, styles, and JavaScript application logic.
- `README.md` — project overview, setup instructions, features, storage details, and FR-01.
- `PROMPT_LOG.md` — initial record of AI-assisted planning and implementation.
- `.gitignore` — common local editor and operating-system files to exclude from Git.

The starter app includes sample resource listings, item creation, search, category and status filters, borrowing requests, approve/reject actions, return status handling, dashboard counts, and browser storage.

**Student review / follow-up**

Run the page in a browser and verify each workflow. Review the code, understand the event handlers and storage functions, and make any changes required by the lab instructions. Sample listings are demonstration data, not real community submissions.

---

## Entry 03 — Documentation and visual refinement

**Prompt used**

> Can you improve the PROMPT_LOG and don't use a lot of emoji; instead use a real image or icon?

**Purpose**

Improve the transparency and usefulness of the AI-use record, and make the interface more suitable for an academic project presentation.

**AI assistance received**

- Expanded this prompt log to record the purpose, prompt, assistance received, and student review actions for each development activity.
- Replaced decorative emoji in the application branding and category markers with inline SVG interface icons.
- Kept the icons embedded in the HTML so the app does not require an external icon library or internet connection.

**Student review / follow-up**

Inspect the updated interface at desktop and mobile widths. Confirm that icons render correctly and that the application still works after the visual changes.

---

## Testing record — complete this after running the app

Record only tests that have actually been performed.

| Test | Expected result | Actual result / date |
|---|---|---|
| Open `index.html` | App loads without a server | To be completed |
| Add an item with valid fields | Item appears in the listings | To be completed |
| Submit the form with a required field missing | Validation prevents submission | To be completed |
| Search for an item | Matching items are shown | To be completed |
| Filter by category and availability | Only matching items are shown | To be completed |
| Submit a borrowing request | A pending request is created | To be completed |
| Approve or reject a request | Request status is updated | To be completed |
| Mark an approved item as returned | Item becomes available again | To be completed |
| Refresh the browser | Saved items and requests remain | To be completed |

## Student contribution and acknowledgement

The student is responsible for reviewing, understanding, testing, and adapting the generated code. The student should add their own development prompts, manual edits, debugging notes, test results, and Git commit history here as work continues.

**Important limitation:** The current prototype uses `localStorage`, which is specific to one browser profile and device. It does not provide secure accounts, shared live data, or cross-device synchronization.
