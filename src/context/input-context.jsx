import { createContext, useContext, useRef, useState } from "react";
import { useAppContext } from "./app-context";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { aiService } from "@/services/ai.service";
import { toast } from "sonner";
import { userService } from "@/services/user.service";
import { useMatch, useNavigate, useParams } from "react-router-dom";
import { generateId } from "@/lib/generatedId";

const InputContext = createContext({
    inputText: ''
})

export function InputContextProvider({ children }) {
    const [inputText, setInputText] = useState('')
    const inputRef = useRef(null)
    const [isPromptProcessing, setIsPromptProcessing] = useState(false)
    const [currentModel, setCurrentModel] = useState({})

    const [isError, setIsError] = useState(false)
    const [error, setError] = useState(null)

    const chatMatch = useMatch("/chat/:id");
    const chatId = chatMatch ? Number(chatMatch.params.id) : null;
    const hasChat = Number.isInteger(chatId) && chatId > 0;

    const navigate = useNavigate()
    const queryClient = useQueryClient()

    // const {
    //     data: user,
    //     isLoading: isLoadingUser,
    //     isError: isErrorUser,
    //     error: errorUser,
    //     refetch: refetchUser
    // } = useQuery({
    //     queryKey: ['user'],
    //     queryFn: () => userService.getUser(),
    //     staleTime: 5 * 60 * 1000,
    //     gcTime: 10 * 60 * 1000,
    //     refetchOnWindowFocus: false,
    //     refetchOnMount: false,
    //     enabled: true
    // });

    const { mutate, isPending } = useMutation({
        mutationFn: (params) => aiService.generate(params),
        onSuccess: (data) => {
            queryClient.setQueryData(
                ['messages', data?.chatId],
                (oldMessages) => [
                    data,
                    ...(oldMessages ?? [])
                ]
            )

            navigate('/chat/' + data.chatId)

            queryClient.invalidateQueries({
                queryKey: ['messages', data?.chatId]
            })

            queryClient.invalidateQueries({
                queryKey: ['chats']
            })
        },
        onError: (error) => {
            console.log("Ошибка запроса:")
            console.log(error)

            queryClient.setQueryData(
                ['messages', chatId],
                (oldMessages) => [
                    {
                        id: `temp-${Date.now()}`,
                        chatId: chatId,
                        from: 'assistant',
                        text: error.message,
                        type: 'ERROR',
                        createdAt: new Date().toISOString(),
                    },
                    ...(oldMessages ?? [])
                ]
            )

            setIsError(true)
            setError(error)
        }
    })

    const changeModel = (model) => {
        console.log("changeModel: ", model);

        setCurrentModel(model)
    }

    const onSubmit = async (data) => {
        setIsPromptProcessing(true)
        setIsError(false)
        setError(null)

        if (!inputText.trim()) {
            toast.error("Некорректный текст запроса");
            setIsPromptProcessing(false)
            return;
        }

        if (!currentModel?.modelName) {
            toast.error("Не выбрана модель")
            setIsPromptProcessing(false)
            return;
        }

        setIsPromptProcessing(false)

        const params = {
            "model": currentModel.modelName,
            "chat_id": chatId,
            "text": inputText
        }

        setInputText('')

        queryClient.setQueryData(
            ['messages', chatId],
            (oldMessages) => [
                {
                    id: generateId(),
                    chatId: chatId,
                    from: 'user',
                    text: inputText,
                    createdAt: new Date().toISOString(),
                },
                ...(oldMessages ?? [])
            ]
        )

        console.log("Чат: ", chatId);
        console.log("Новый запрос: ", params);

        mutate(params)
        return true;
    }

    const value = {
        inputText,
        inputRef,
        changeInputText: setInputText,
        currentModel,
        changeModel,
        isPromptProcessing,
        onSubmit,
        isPending,
        isError,
        error
    }

    return (
        <InputContext.Provider value={ value }>
            { children }
        </InputContext.Provider>
    )
}

export default InputContext

export function useInputContext() {
    return useContext(InputContext)
}