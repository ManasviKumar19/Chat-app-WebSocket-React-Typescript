
import { useSearchParams } from "react-router-dom"
import { SendChat } from "../components/ChatRoomSendChatButton";
import { InputBoxForMessage } from "../components/ChatRoomMessageInputBox";
import { useEffect, useState } from "react";

export function Chat() {
    // Define variables to store the room.
    const [searchParams, setSearchParams] = useSearchParams();
    const roomJoined: string | null = searchParams.get("room");

    // Define the variable for connecting to WebSocket Server.
    const [socketClient, setSocketClient] = useState<WebSocket | null>(null);

    // Define variable for the messages. We are using an array here.
    const [messageArray, setMessageArray] = useState(["Welcome User"]);

    // Define a variable to store the message that user types.
    const [userMessage, setUserMessage] = useState("");

    // We define the type variable for the join/chat. The join will run once.
    const [type, setType] = useState("join");

    // Now, we define the useEffect to connect to the webSocket server.

    useEffect(function connectToWebSocketServer() {

        const connect: WebSocket = new WebSocket("ws://localhost:8080/");

        connect.onopen = function connected() {
            setSocketClient(connect);
        };

        // error handling event.
        connect.onerror = function error(error: Event) {
            console.log("See error below");
            console.log(error);
        };


        return function closeConnection() { connect.close(); }

    }, []);

    if (!socketClient) {
        return <div>
            Initializing Socket Client
        </div>
    };

    // Now, we define the handler to handle server response.
    socketClient.onmessage = function (message) {
        setMessageArray(function (msgArr) {
            return [...msgArr, message.data] // this syntax is very important.
        });
    };

    // Now, we define the event handler to send message to join the room this will run only once. this is the first message that we send to the websocket server which is to join room that we got from the join room page.
    if (type === "join") {
        socketClient.send(JSON.stringify({ "type": type, "payload": { "roomId": roomJoined } }));
        setType("chat");
    };

    // Function to send messages to the WebSocket server.
    function sendMessageToWebSocketServer() {
        if (socketClient) {
            socketClient.send(JSON.stringify({ "type": "chat", "payload": { "roomId": roomJoined, "message": userMessage } }));
        };
    };

    // Now, we define the function to display the messages.
    function displayMessages(msg: string, id: any) {
        return <div className="bg-amber-200" key={id}>
            {msg}
        </div>
    };

    return <div className="bg-gray-400 h-screen">

        {/* Now we define the chat page */}
        <div className="bg-sky-200 h-120">
            {messageArray.map(displayMessages)}
        </div>

        {/* Now we define the div for the input box and send chat button */}
        <div className="flex justify-center-safe pt-5">
            
            <div className="px-20 pt-1">
                <InputBoxForMessage onChange={function (e: React.ChangeEvent<HTMLInputElement>) {
                    setUserMessage(e.target.value);
                }}></InputBoxForMessage>
            </div>

            <div>
                <SendChat onClick={sendMessageToWebSocketServer}></SendChat>
            </div>

        </div>

    </div>
};