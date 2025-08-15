# Random Stranger Chat

A simple real-time chat application that pairs two random users for a conversation using WebSockets.

## Features

-   Connects two random users for a one-on-one chat.
-   Real-time messaging.
-   "Leave" button to disconnect from the chat.
-   Automatic disconnection notification.
-   Simple and clean interface.

## Technologies Used

-   **Backend:** Node.js, ws (WebSocket library)
-   **Frontend:** HTML, CSS, JavaScript

## How to Run

1.  **Clone the repository or download the files.**

2.  **Install dependencies:**
    Open a terminal in the project directory and run:
    ```
    npm install
    ```

3.  **Start the server:**
    In the same terminal, run:
    ```
    npm start
    ```
    This will start the server on `http://localhost:8080`.

4.  **Start chatting:**
    -   Open two browser windows or tabs and navigate to `http://localhost:8080`.
    -   The first user will see a "Waiting for a stranger to connect..." message.
    -   When the second user connects, both users will be notified that a stranger has connected, and they can start chatting.
    -   To end the chat, click the "Leave" button. The other user will be notified and disconnected.
