export interface IBootComOne {
    name: string
    id?: number
    acc_transaction?: number
    max_lo?: number
    start: boolean
    start_order: boolean
    profit_close: number
    profit_close_max: number
    volume_start: number
    volume_multiplier: number
    distance: number
    dd: number
    volume: number
    profit: number
    dataSelectAccMonitor: IDataAccMonitor[]
    totalSelectAccMonitor?: number
    time?: string
}

export interface IDataAccMonitor {
    id: number
    acc_name: number
}