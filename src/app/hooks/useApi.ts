import { useState, useEffect, useCallback } from "react";

interface UseApiResult<T> {
    data: T | null;
    loading: boolean;
    error: string | null;
    refetch: () => void;
}

export function useApi<T>(fetchFn: () => Promise<T>): UseApiResult<T> {
    const [data, setData] = useState<T | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const execute = useCallback(() => {
        setLoading(true);
        setError(null);
        fetchFn()
            .then((result) => {
                setData(result);
                setLoading(false);
            })
            .catch((err) => {
                setError(err instanceof Error ? err.message : "An error occurred");
                setLoading(false);
            });
    }, [fetchFn]);

    useEffect(() => {
        execute();
    }, [execute]);

    return { data, loading, error, refetch: execute };
}
