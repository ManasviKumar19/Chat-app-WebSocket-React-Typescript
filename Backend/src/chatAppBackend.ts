// In this file we create the backend for people to join rooms on the websocket server and chat only with people in their room.

// We will recieve two types of input from the users.
// 1) First to join the room.
// 2) To chat in the room.

// Now, Websocket Servers don't have the concept of routes as you know, so you can't have routes for different inputs from the user, like a route like ("/join") or ("/chat") to handle user input, you only have the socket object and the message which will be string form of the user input.

// Now, below we define the input that the user will send. Note that you will send it as JSON, but it'll get converted to string when it reaches the websocket server. We will handle that in the code.

// User Inputs:-
// 1) To join a room {type:"join","payload":{"roomId":"red"}}, now, when this reaches the server it'll become '{type:"join","payload":{"roomId":"red"}}'
// 2) To chat in the room {type:"chat","payload":{"message":"I love haein-ssi","roomId":"red"}}, now, when this reaches the server, it'll become '{type:"chat","payload":{"message":"I love haein-ssi","roomId":"red"}}'



// Now, we write the server code.

// Import the WebSocketServer from the library.
import { WebSocketServer, WebSocket } from "ws";

// Define the object for the server.
const chatAppWebSocketServer = new WebSocketServer({ port: 8080 });

// Define the interface for the user input, we'll be using maps from typeScript. Don't get overwhelmed, it is simple, refer the maps code for typescript in folder 5-typescript and file advances typescript API.
const userInputMap = new Map<string, WebSocket[]>(); // What this map does it stores the user input in the form { 'redroom' => [ 'socket1', 'socket2' ] };

// Now,we can define the logic to establish the connection for the user to the websocket server.

chatAppWebSocketServer.on("connection", function connect(socket: WebSocket) {

    if (1) {
        socket.send("You are connected to the websocket server successfully");
    }

    console.log("connection requested");

    // Now, define the various event handlers.
    // 1) Error event handler.
    socket.on("error", console.error);

    // Now, this is the main event handler, the message event handler that will do two things:-
    // 1) When the user wants to join the room, it'll allocate the user to the particular room.
    // 2) When the user wants to chat, it'll send the message sent by the user to all other users.

    // Now, remember, the input that the user will send, it'll be a string that we'll first need to convert to JSON.
    socket.on("message", function message(data: string) {


        // Convert the data to proper JSON.
        const userInput = JSON.parse(data.toString());

        // Now, check the type from the JSON to differentiate it from joining a room and chatting.

        // Check the type of input.
        if (userInput.type === "join") {
            // if the type is join, then first check if the room already exists.
            const roomExists = userInputMap.get(userInput.payload.roomId);
            // If room exists, that is, the array already exists, then push the new users' socket to this room
            if (roomExists) {
                roomExists.push(socket);

                // Send back acknowledgement response.
                socket.send("Welcome, you have joined room " + userInput.payload.roomId);

            }

            // However, if this is new room request, then create a new entry in the map with this users' socket as the first entry for the room.
            else {
                userInputMap.set(userInput.payload.roomId, [socket]);

                // Send back acknowledgement response.
                socket.send("Welcome, new room with room ID " + userInput.payload.roomId + " has been created for you. You can now share this room ID and ask you other friends to join you. Have fun. P.S. Don't discuss naughty stuff");
            };


        };

        // Now, we define the logic for when the user wants to chat.
        if (userInput.type === "chat") {
            // Here what we do is just get all the users' sockets for the particular roomId that the user sent in input from the map and then send the message to all the users in that roomId.
            const usersInTheRoom: WebSocket[] | undefined = userInputMap.get(userInput.payload.roomId);

            // If the user array exists, then iterate over the array and send message to the users.
            if (usersInTheRoom) {
                for (let i = 0; i < usersInTheRoom.length; i++) {
                    usersInTheRoom[i]?.send(userInput.payload.message);
                };

            };
        };



    });

});

