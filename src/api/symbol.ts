import axiosClient from "../services/axiosClient";
import axiosClientSymbol from "../services/axiosClient copy";
import type { IPagination, QueryLots } from "../types/global";

export const symbolApi = async (pagination: IPagination, id_symbol: number) => {
    const data = await axiosClientSymbol.get('/symbols', {
        params: {
            page: pagination.page,
            limit: pagination.limit,
            id_symbol,
            timeframe: pagination.timeframe
        },
    })

    return {
        data: data.data,
        status: data.status
    }
}

export const getSwapApi = async () => {
    const data = await axiosClient.get('/swaps')
    return data
}

export const getStatistical = async (login_id: number) => {
    const data = await axiosClientSymbol.get('/statistical', {
        params: {
            login_id,
        },
    })
    return data
}


export const getMutationStatistics = async (query: QueryLots) => {
    const data = await axiosClientSymbol.get('/mutation_statistics', {
        params: {
            page: query.page,
            limit: query.limit,
            start_time: query.start_time,
            end_time: query.end_time,
            acc_monitor: query.acc_transaction,
        },
    })

    return {
        data: data.data
    }
}

export const exportMutationStatistics = async () => {
    const data = await axiosClientSymbol.get('/export-file-mutation-statistics',
        {
            responseType: 'blob'
        })
    return data
}

