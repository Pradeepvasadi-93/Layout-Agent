# Approach

## 1. LLM prompt structure

The prompt is built in `server/src/prompts/systemPrompt.js` and includes:
- a clear agent role: layout transformation assistant
- canvas rules and coordinate semantics
- semantic roles for common node names
- a strict JSON-only output format requirement
- the current layout JSON as context

This encourages the model to return only the expected object shape and avoid freeform text.

## 2. JSON transformation safety

Safety is handled by:
- requiring the assistant to output a JSON object with `explanation` and `updatedLayout`
- validating the returned layout using `server/src/utils/jsonValidator.js`
- using `JSON.parse()` in the service layer only after the model response arrives

The validator checks basic invariants such as:
- `layout` exists
- `rootNodes` is an array
- `nodes` is an object
- every `rootNode` ID exists in `nodes`

## 3. Conversation context maintenance

The backend passes conversation history to the LLM through `history` in `server/src/routes/chat.js` and `server/src/services/llmService.js`.
- The client sends the last few messages with each request
- The server preserves the system prompt and appends history before the user message
- This helps maintain a short local conversation context without sending the entire chat log

## 4. Trade-offs and improvements

### Current trade-offs
- The app relies on the model to return perfectly formatted JSON. If the model produces text outside the JSON block, parsing will fail.
- History is truncated on the client side, which keeps requests smaller but may lose older context.
- Layout validation is intentionally lightweight, not a full JSON schema.

### What I would improve with more time
- add stronger schema validation with a formal JSON schema and better error reporting
- use response parsing guards or a retry flow when the LLM output is malformed
- align frontend/backend port configuration more explicitly, or make the API URL configurable through env vars
- add a dedicated transformation layer in `server/src/services/layoutTransforms.js` for deterministic layout manipulation rather than relying solely on generated JSON
