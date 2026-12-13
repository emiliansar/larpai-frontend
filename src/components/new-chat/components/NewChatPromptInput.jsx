// import { useRef } from "react";
// import z from "zod";

// const formSchema = z.object({
//     text: z
//         .string()
//         .min(1, { message: "Введите запрос" })
// });

// export default function NewChatPromptInput() {
//     const formRef = useRef(null)

//     const {
//         inputText,
//         inputRef,
//         changeInputText,
//         isPromptProcessing,
//         onSubmit,
//         isPending
//     } = useInputContext()

//     const form = useForm({
//         resolver: zodResolver(formSchema),
//         defaultValues: {
//             'text': ''
//         },
//         disabled: isPromptProcessing
//     });

//     const handleSubmit = async (data) => {
//         if (isPromptProcessing || isPending) return;

//         const ok = await onSubmit(data)

//         if (ok) {
//             form.reset()
//         }
//     }

//     // const isDisabled = isPromptProcessing || isPending;

//     return (
//         <div className={style.PromptInput}>
//             <div className={style.PromptInput__Container}>
//                 <Form {...form}>
//                     <form
//                         ref={formRef}
//                         onSubmit={form.handleSubmit(handleSubmit)}
//                         className={style.PromptInput__Form}
//                         disabled={isPromptProcessing}
//                     >
//                         <FormField
//                             control={form.control}
//                             name="text"
//                             render={({ field }) => (
//                                 <FormItem className={style.PromptInput__Form__Item}>
//                                     <FormControl>
//                                         <InputGroup
//                                             className={style.PromptInput__Form__Item__InputGroup}
//                                         >
//                                             <InputGroupTextarea
//                                                 {...field}
//                                                 ref={inputRef}
//                                                 value={inputText}
//                                                 placeholder="Спросить LarpAI"
//                                                 onChange={(e) => {
//                                                     field.onChange(e);
//                                                     if (changeInputText) {
//                                                         changeInputText(e.target.value);
//                                                     }
//                                                 }}
//                                                 onKeyDown={(event) => {
//                                                     if (event.key === "Enter" && !event.shiftKey) {
//                                                         event.preventDefault()
//                                                         formRef.current?.requestSubmit()
//                                                     }
//                                                 }}
//                                                 className={style.PromptInput__Form__Item__InputGroup__Input}
//                                             />

//                                             <InputGroupAddon align="block-end">
//                                                 <Button
//                                                     variant="outline"
//                                                     size="icon"
//                                                     disabled={isPromptProcessing}
//                                                     className={style.PromptInput__Form__Item__InputGroup__ButtonAttach}
//                                                 >
//                                                     <InputAttachButton />
//                                                 </Button>
//                                                 <DropdownModels />
//                                             </InputGroupAddon>
//                                         </InputGroup>
//                                     </FormControl>
//                                 </FormItem>
//                             )}
//                         />

//                         <Button
//                             className={`${style.PromptInput__Form__SendButton} ${isPromptProcessing && style.PromptInput__Form__SendButtonDisabled}`}
//                             type="submit"
//                             disabled={isPromptProcessing}
//                             size="icon-xs"
//                         >
//                             {isPromptProcessing ? <Spinner/> : <SendButton />}
//                         </Button>

//                         {/* Выключение кнопки в ручную с помощью disabled={isPromptProcessing} */}
//                         {/* <Button disabled={isPromptProcessing}>
//                             <Plus /> Как выглядит стоковый disabled
//                         </Button> */}

//                         {/* Графический индикатор isPromptProcessing */}
//                         {/* <Button disabled={!isPromptProcessing}>
//                             {isPromptProcessing ? "Отсчёт пошёл" : "Отсчёт закончился"}
//                             {isPromptProcessing && <Spinner />}
//                         </Button> */}
//                     </form>
//                 </Form>
//             </div>
//         </div>
//     )
// }