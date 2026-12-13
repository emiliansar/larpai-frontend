import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

// Один клиент на всё приложение.
// Вынесен в модульную область: при ре-рендере Provider (в том числе
// двойном в StrictMode) экземпляр не пересоздаётся и кэш не теряется.
const queryClient = new QueryClient({
    defaultOptions: {
        queries: {
            retry: (failureCount, error) => {
                const status = error?.statusCode ?? error?.response?.status;

                // 401 — сессия мертва, интерцептор уже сделал всё что мог.
                // Ретраи только множат запросы и тосты перед редиректом.
                if (status === 401) return false;

                // Остальные клиентские ошибки (400/403/404/422) повторять
                // бессмысленно — запрос детерминированно неверный.
                if (status >= 400 && status < 500) return false;

                // Сеть и 5xx — две дополнительные попытки.
                return failureCount < 2;
            },
            retryDelay: (attempt) => Math.min(1000 * 2 ** attempt, 8000),
            staleTime: 60 * 1000,
            gcTime: 5 * 60 * 1000,
            refetchOnWindowFocus: false,
        },
        mutations: {
            retry: 0,
        },
    },
});

export function Provider({ children }) {
    return (
        <QueryClientProvider client={queryClient}>
            {children}
        </QueryClientProvider>
    );
}

// Нужен для queryClient.clear() при login/logout вне React-дерева
export { queryClient };