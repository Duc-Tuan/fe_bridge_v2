import type { IBootComOne } from "../pages/BootStrategy/screen/BootComOne/type";
import type { OrderType } from "../pages/BootSymmetricalOrder/type";
import axiosClient from "../services/axiosClient";
import axiosClientSymbol from "../services/axiosClient copy";
import type { QueryLots } from "../types/global";

interface OpenOrderBootRequest {
    type: "EXNESS" | "FUND";
    username: number | undefined;
    data: {
        symbol: "EURUSD" | "GBPUSD" | "XAUUSD" | "USDJPY" | undefined;
        volume: number | undefined;
        price: number | undefined;
        tp: number | undefined;
        sl: number | undefined;
        type: OrderType | undefined;
    }
}

export const postOpenOrderBoot = async (body: OpenOrderBootRequest[]) => {
    const data = await axiosClient.post('/boot_order', body, {
        headers: {
            'Content-Type': 'application/json',
        },
    })

    return {
        data: data.data
    }
}

export const postCloseOrderBoot = async (body: { id: number }) => {
    const data = await axiosClient.post('/boot_close_order', body, {
        headers: {
            'Content-Type': 'application/json',
        },
    })

    return {
        data: data.data
    }
}

export const getCloseOrderBoot = async (query: QueryLots) => {
    const data = await axiosClient.get('/boot_close_order', {
        params: {
            page: query.page,
            limit: query.limit,
            start_time: query.start_time,
            end_time: query.end_time,
            status: query.status,
            acc_transaction: query.acc_transaction
        },
    })

    return data.data
}

export const getDetailOrderBoot = async (id: number) => {
    const data = await axiosClient.get(`/boot_detail_order/${id}`)
    return data.data
}

export const postOpenOrderMonitorBoot = async (body: any[]) => {
    const data = await axiosClient.post('/lot-monitor-boot', body, {
        headers: {
            'Content-Type': 'application/json',
        },
    })

    return {
        data: data.data
    }
}

export const getOrderMonitorBoot = async (query: QueryLots) => {
    const data = await axiosClient.get('/boot_monitor_order', {
        params: {
            page: query.page,
            limit: query.limit,
            start_time: query.start_time,
            end_time: query.end_time,
            status: query.status,
            acc_transaction: query.acc_transaction
        },
    })

    return data.data
}

export const getDetailOrderMonitorBoot = async (id: number) => {
    const data = await axiosClient.get(`/boot_monitor_detail_order/${id}`)
    return data.data
}

export const getCloseOrderMonitorBoot = async (body: any) => {
    const data = await axiosClient.post('/close-monitor-boot', body, {
        headers: {
            'Content-Type': 'application/json',
        },
    })
    return data.data
}

// BOOT BB
export interface BootBBRequest {
    name: string,
    id?: number,
    bb1: number,
    bb2: number,
    period: number,
    acc_transaction: number | undefined,
    volume_start: number,
    entry_point: number,
    rsi_upper: number,
    rsi_low: number,
    rsi_period: number,
    start: boolean,
    profit_close: number,
    profit_close_max: number,
    TF: string,

    dd: number,
    volume: number,
    profit: number,

    dataRounds: RoundsBootBB[],

    rsi_upper_default: number,
    rsi_low_default: number,
    entry_point_default: number,
    lot_spacing_default: number,

    max_rounds: number,

    lot_spacing: number,
    volume_multiplier: number,
    status_PNLmax_candle: boolean,
    number_of_trades_open_orders: number,
    max_lo: number,
    status_enter_in_turn: boolean,
    status_one_way_lot: boolean,

    LN_percent_original_account: number,
    original_account: number,
    percent_decline_interest: number,
    time_h_reset_trade: number,
    time_s_reset_trade: number,
    LN_percent_hole_original_account: number,
    status_stop_send_order: boolean,

    original_account_rsi_upper: number,
    original_account_rsi_low: number,
    original_account_lot_spacing: number,
    original_account_entry_point: number,

    Asian_Session_time_h_status: number,
    Asian_Session_time_s_status: number,
    Asian_Session_time_h_end: number,
    Asian_Session_time_s_end: number,
    Asian_Session_lot_spacing: number,
    Asian_Session_rsi_upper: number,
    Asian_Session_rsi_low: number,
    Asian_Session_entry_point: number,

    European_Session_time_h_status: number,
    European_Session_time_s_status: number,
    European_Session_time_h_end: number,
    European_Session_time_s_end: number,
    European_Session_lot_spacing: number,
    European_Session_rsi_upper: number,
    European_Session_rsi_low: number,
    European_Session_entry_point: number,

    American_Session_time_h_status: number,
    American_Session_time_s_status: number,
    American_Session_time_h_end: number,
    American_Session_time_s_end: number,
    American_Session_lot_spacing: number,
    American_Session_rsi_upper: number,
    American_Session_rsi_low: number,
    American_Session_entry_point: number,

    Backup_Session_time_h_status: number,
    Backup_Session_time_s_status: number,
    Backup_Session_time_h_end: number,
    Backup_Session_time_s_end: number,
    Backup_Session_lot_spacing: number,
    Backup_Session_rsi_upper: number,
    Backup_Session_rsi_low: number,
    Backup_Session_entry_point: number,
}

export interface RoundsBootBB {
    volume_multiplier_rounds: number
    volume_start_rounds: number
    id?: number
    boot_id_bb: number
    max_lo: number
}

export const getAllBootBB = async (query: QueryLots) => {
    const data = await axiosClientSymbol.get('/boot_bb', {
        params: {
            page: query.page,
            limit: query.limit,
            accTransaction: query.accTransaction,
            accMonitor: query.accMonitor,
            status: query.statusBoot
        },
    })

    return data.data
}

export const getDetailBootBB = async (id: number) => {
    const data = await axiosClientSymbol.get(`/boot_bb/${id}`)

    return data.data
}

export const createBootBB = async (body: BootBBRequest) => {
    const data = await axiosClientSymbol.post('/boot_bb', body, {
        headers: {
            'Content-Type': 'application/json',
        },
    })

    return data.data
}

export const updateBootBB = async (body: BootBBRequest) => {
    const data = await axiosClientSymbol.patch('/boot_bb', body, {
        headers: {
            'Content-Type': 'application/json',
        },
    })

    return data.data
}

export const deleteBootBB = async ({ id }: { id: number }) => {
    const data = await axiosClientSymbol.delete('/boot_bb', {
        headers: {
            'Content-Type': 'application/json',
        },
        data: {
            id
        }
    })

    return data.data
}
export const deleteBootBBAll = async ({ id }: { id: number }) => {
    const data = await axiosClientSymbol.delete('/boot_bb_all', {
        headers: {
            'Content-Type': 'application/json',
        },
        data: {
            id
        }
    })

    return data.data
}


// Vòng
export const createRoundsBootBB = async (body: RoundsBootBB) => {
    const data = await axiosClientSymbol.post('/rounds_boot_bb', body, {
        headers: {
            'Content-Type': 'application/json',
        },
    })

    return data.data
}

export const updateRoundsBootBB = async (body: RoundsBootBB[]) => {
    const data = await axiosClientSymbol.patch('/rounds_boot_bb', body, {
        headers: {
            'Content-Type': 'application/json',
        },
    })

    return data.data
}

export const deleteRoundsBootBB = async ({ id }: { id: number }) => {
    const data = await axiosClientSymbol.delete('/rounds_boot_bb', {
        headers: {
            'Content-Type': 'application/json',
        },
        data: {
            id
        }
    })

    return data.data
}

// BOOT COM ONE
export const getAllBootComOne = async (query: QueryLots) => {
    const data = await axiosClientSymbol.get('/boot_com_one', {
        params: {
            page: query.page,
            limit: query.limit,
            accTransaction: query.accTransaction,
            status: query.statusBoot
        },
    })

    return data.data
}

export const getDetailBootComOne = async (id: number) => {
    const data = await axiosClientSymbol.get(`/boot_com_one/${id}`)

    return data.data
}

export const createBootComOne = async (body: IBootComOne) => {
    const data = await axiosClientSymbol.post('/boot_com_one', body, {
        headers: {
            'Content-Type': 'application/json',
        },
    })

    return data.data
}

export const updateBootComOne = async (body: IBootComOne) => {
    console.log(body);
    
    const data = await axiosClientSymbol.patch('/boot_com_one', body, {
        headers: {
            'Content-Type': 'application/json',
        },
    })

    return data.data
}

export const deleteBootComOne = async ({ id }: { id: number }) => {
    const data = await axiosClientSymbol.delete('/boot_com_one', {
        headers: {
            'Content-Type': 'application/json',
        },
        data: {
            id
        }
    })

    return data.data
}