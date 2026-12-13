import style from "@/components/chat/Chat/Chat.module.scss"
import { ChatMessage } from "@/components/chat/Chat/ChatMessage"
import { SpinnerCustom } from "@/components/other/Spinner"
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker"
import { useEffect, useRef } from "react"

export function NewChatMessagesList({ messages }) {
    const messagesEndRef = useRef(null)

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'auto' })
    }

    useEffect(() => {
        scrollToBottom()
    }, [messages])

    const displayMessage = messages ? [...messages].reverse() : []

    return (
        <div className={style.Container}>
            <div className={style.MessagesList}>
                {displayMessage?.map(msg => (
                    <ChatMessage key={msg.id} msg={msg} />
                ))}

                <Marker role="status">
                    <MarkerIcon>
                        <SpinnerCustom />
                    </MarkerIcon>
                    <MarkerContent className="shimmer">Thinking...</MarkerContent>
                </Marker>

                <div ref={messagesEndRef}></div>
            </div>
        </div>
    )
}