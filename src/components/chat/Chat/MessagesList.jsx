import style from "./Chat.module.scss"
import { msgService } from "@/services/message.service"
import { useQuery } from "@tanstack/react-query"
import { useEffect, useRef, useState } from "react"
import { useInputContext } from "@/context/input-context"
import { ChatMessage } from "./ChatMessage"
import { useNavigate, useParams } from "react-router-dom"
import { Marker, MarkerContent, MarkerIcon } from "@/components/ui/marker"
import { SpinnerCustom } from "@/components/other/Spinner"

export function MessagesList() {
    const navigate = useNavigate()

    const { id } = useParams()
    const chatId = Number(id)

    if (!Number.isInteger(chatId) || chatId <= 0) {
        return navigate('/404', { replace: true })
    }

    const messagesEndRef = useRef(null)
    const { isPending: isPromptPending, isError: isInputError, error: inputError } = useInputContext()

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'auto' })
    }

    const {
        data: messages,
        isLoading,
        isError,
        error,
        isSuccess,
        refetch
    } = useQuery({
        queryKey: ['messages', chatId],
        queryFn: () => msgService.getMessages(chatId),
        staleTime: 5 * 60 * 1000,
        gcTime: 10 * 60 * 1000,
        enabled: !!chatId
    })

    useEffect(() => {
        scrollToBottom()
    }, [messages])

    if (isLoading) {
        return (
            <p>Загрузка...</p>
        )
    }

    if (isError) {
        console.log(JSON.stringify(error));
        console.log(error);
        return (
            <p>Ошибка</p>
        )
    }

    const displayMessage = messages ? [...messages].reverse() : []

    return (
        <div className={style.Container}>
            <div className={style.MessagesList}>
                {displayMessage?.map(msg => (
                    <ChatMessage key={msg.id} msg={msg} />
                ))}

                {isPromptPending && (
                    <Marker role="status">
                        <MarkerIcon>
                            <SpinnerCustom />
                        </MarkerIcon>
                        <MarkerContent className="shimmer">Thinking...</MarkerContent>
                    </Marker>
                )}

                <div ref={messagesEndRef}></div>
            </div>
        </div>
    )
}