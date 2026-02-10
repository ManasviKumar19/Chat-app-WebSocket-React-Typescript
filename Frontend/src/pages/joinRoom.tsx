import { useState } from "react";
import { ButtonToJoinRoom } from "../components/JoinRoomButton";
import { InputBoxToJoinRoom } from "../components/JoinRoomInputBox";
import { useNavigate } from "react-router-dom";

export function Join() {

    // Define the variable for storing the room.
    const [room, setRoom] = useState("");
    const navigateToChatRoom = useNavigate();

    // Define the function to redirect user to the chat room page by passing in the type and the room based on the schema defined in the chatAppBackend.ts

    function redirectToChatRoom() {
        navigateToChatRoom("/chat?room=" + room)

    };


    return <div className="h-screen bg-zinc-600 flex justify-center p-50">

        <div className=" p-10 w-lg h-max  text-center text-4xl rounded-4xl">

            Welcome To the Chat App!
            <br></br>
            <br></br>
            <br></br>

            <div className="">

                <div className="pb-2">
                    <InputBoxToJoinRoom onChange={function (e: React.ChangeEvent<HTMLInputElement>) {
                        setRoom(e.target.value);
                    }}></InputBoxToJoinRoom>
                </div>

                <div>
                    <ButtonToJoinRoom onClick={redirectToChatRoom}></ButtonToJoinRoom>
                </div>

            </div>

        </div>




    </div>
}