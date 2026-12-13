import style from "@/components/new-chat/NewChat.module.scss"
import { useState } from "react";
import PromptInput from "../chat/Input/PromptInput";
import { NewChatMessagesList } from "./components/NewChatMessagesList";
import Greeting from "./components/Greeting";

export default function NewChat() {
    const [messages, setMessages] = useState([])
    const isEmptyChat = messages.length <= 0;

    return (
        <div
            id="NewChat"
            className={`w-full rounded-[24px] flex flex-col z-20 ${isEmptyChat && style.NewEmptyChat}`}
        >
            {isEmptyChat ? <Greeting />
                : <NewChatMessagesList messages={messages} />
            }

            <PromptInput localMessages={messages} setLocalMessages={setMessages} />

            <div className="flex items-center justify-center py-2.5">
                <p className="font-light text-[12px] text-white">
                    Содержимое, созданное ИИ, может быть неточным.
                </p>
            </div>
        </div>
    )
}