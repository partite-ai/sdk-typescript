# Reference
## Conversations
<details><summary><code>client.conversations.<a href="/src/api/resources/conversations/client/Client.ts">createEmptyConversation</a>({ ...params }) -> PartiteAi.CreateConversationResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Creates a new conversation, without specifying an initial request or assets. If neither the version_ordinal nor version_label query parameters are provided, the draft version of the mesh will be used.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.conversations.createEmptyConversation({
    meshId: "mesh_id",
    versionOrdinal: 1,
    versionLabel: "version_label"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `PartiteAi.CreateEmptyConversationRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Conversations.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.conversations.<a href="/src/api/resources/conversations/client/Client.ts">getIntentsForNewConversation</a>({ ...params }) -> PartiteAi.ListIntentsResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieves the list of intents defined on a particular mesh version for which a new conversation can be started.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.conversations.getIntentsForNewConversation({
    meshId: "mesh_id",
    versionOrdinal: 1,
    versionLabel: "version_label"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `PartiteAi.GetIntentsForNewConversationRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Conversations.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.conversations.<a href="/src/api/resources/conversations/client/Client.ts">createConversationWithInitialRequest</a>({ ...params }) -> PartiteAi.CreateRequestResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Creates a new conversation, specifying an initial request and attachments to start the conversation. If neither the version_ordinal nor version_label query parameters are provided, the draft version of the mesh will be used.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.conversations.createConversationWithInitialRequest({
    intentName: "intent_name",
    meshId: "mesh_id",
    versionOrdinal: 1,
    versionLabel: "version_label",
    inputMessage: {
        "key": "value"
    }
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `PartiteAi.CreateConversationWithInitialRequestRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Conversations.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.conversations.<a href="/src/api/resources/conversations/client/Client.ts">getIntentsForConversation</a>({ ...params }) -> PartiteAi.ListIntentsResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieves the list of intents associated with a particular conversation.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.conversations.getIntentsForConversation({
    conversationId: "conversation_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `PartiteAi.GetIntentsForConversationRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Conversations.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.conversations.<a href="/src/api/resources/conversations/client/Client.ts">createConversationRequest</a>({ ...params }) -> PartiteAi.CreateRequestResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Adds a request specified in JSON to an existing conversation.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.conversations.createConversationRequest({
    conversationId: "conversation_id",
    intentName: "intent_name",
    inputMessage: {
        "key": "value"
    }
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `PartiteAi.CreateConversationRequestRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Conversations.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.conversations.<a href="/src/api/resources/conversations/client/Client.ts">getConversationRequests</a>({ ...params }) -> PartiteAi.GetConversationRequestsResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Retrieves a list of requests that have been made within a particular conversation.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.conversations.getConversationRequests({
    conversationId: "conversation_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `PartiteAi.GetConversationRequestsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Conversations.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.conversations.<a href="/src/api/resources/conversations/client/Client.ts">cancelRequest</a>({ ...params }) -> void</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Cancels execution of a previously submitted request. Processing will be stopped at the next checkpoint, and the request will have a cancellation event added to its output.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.conversations.cancelRequest({
    conversationId: "conversation_id",
    requestId: "request_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `PartiteAi.CancelRequestRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Conversations.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.conversations.<a href="/src/api/resources/conversations/client/Client.ts">completeTask</a>({ ...params }) -> void</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Used to submit the results of a task event that previously appeared as an output on the request.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.conversations.completeTask({
    conversationId: "conversation_id",
    requestId: "request_id",
    taskId: "task_id",
    body: {
        "key": "value"
    }
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `PartiteAi.CompleteTaskRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Conversations.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.conversations.<a href="/src/api/resources/conversations/client/Client.ts">getRequestEvents</a>({ ...params }) -> core.Stream<PartiteAi.ResponseEventData></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Gets the results of a request, as a stream of events. This allows for real-time updates and progress tracking.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
const response = await client.conversations.getRequestEvents({
    lastEventId: "Last-Event-ID",
    conversationId: "conversation_id",
    requestId: "request_id"
});
for await (const item of response) {
    console.log(item);
}

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `PartiteAi.GetRequestEventsRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Conversations.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.conversations.<a href="/src/api/resources/conversations/client/Client.ts">getRequestResponse</a>({ ...params }) -> Record<string, unknown></code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Gets the final response of a request. This will block until the request is complete.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.conversations.getRequestResponse({
    conversationId: "conversation_id",
    requestId: "request_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `PartiteAi.GetRequestResponseRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Conversations.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.conversations.<a href="/src/api/resources/conversations/client/Client.ts">getRequestTask</a>({ ...params }) -> PartiteAi.GetTaskResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

If the request is currently waiting for a task to be completed, this endpoint will return the details of the task. It will block until a task is available or the request completes.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.conversations.getRequestTask({
    conversationId: "conversation_id",
    requestId: "request_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `PartiteAi.GetRequestTaskRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Conversations.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>

<details><summary><code>client.conversations.<a href="/src/api/resources/conversations/client/Client.ts">attachAssetsToConversation</a>({ ...params }) -> PartiteAi.AttachAssetsToConversationResponse</code></summary>
<dl>
<dd>

#### 📝 Description

<dl>
<dd>

<dl>
<dd>

Adds assets to an existing conversation.
</dd>
</dl>
</dd>
</dl>

#### 🔌 Usage

<dl>
<dd>

<dl>
<dd>

```typescript
await client.conversations.attachAssetsToConversation({
    attachments: [fs.createReadStream("/path/to/your/file")],
    conversationId: "conversation_id"
});

```
</dd>
</dl>
</dd>
</dl>

#### ⚙️ Parameters

<dl>
<dd>

<dl>
<dd>

**request:** `PartiteAi.AttachAssetsToConversationRequest` 
    
</dd>
</dl>

<dl>
<dd>

**requestOptions:** `Conversations.RequestOptions` 
    
</dd>
</dl>
</dd>
</dl>


</dd>
</dl>
</details>
