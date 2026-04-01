import type { BootBBRequest } from "../../api/boot";
import { PathName } from "../../routes/path";
import type { Option } from "../History/type";

export interface IDatafunction {
    title: string;
    type: "boot_bb" | "create_boot_bb" | "boot_bb_statistical" | "boot_com_one" | "create_boot_com_one"
}

export interface IOptionDatafunction extends IDatafunction {
    active: boolean,
    path: string
}

export const pathBootStrategy = (path: string) => `/${PathName.BOOT_STRATEGY}/${path}`;

export const datafunction: IOptionDatafunction[] = [
    {
        active: true,
        title: "Boot bollinger bands",
        type: "create_boot_bb",
        path: PathName.CREATE_BOOT_BB
    },
    {
        active: false,
        title: "Thông số boot bollinger bands",
        type: "boot_bb",
        path: PathName.BOOT_BB
    },
    {
        active: false,
        title: "Boot cào com mã 01",
        type: "create_boot_com_one",
        path: PathName.CREATE_BOOT_COM_ONE
    },
    {
        active: false,
        title: "Thông số boot cào com mã 01",
        type: "boot_com_one",
        path: PathName.BOOT_COM_ONE
    }
]

interface IOption extends Option<number> {
    active: boolean;
}

interface IOptionString extends Option<string> {
    active: boolean;
}

export const optionStartusBooBB: IOption[] = [
    {
        active: true,
        label: "Hoạt động",
        value: 1
    },
    {
        active: false,
        label: "Dừng hoạt động",
        value: 0
    },
]

export const optionTFBooBB: IOptionString[] = [
    {
        active: true,
        label: "M1",
        value: "M1"
    },
    {
        active: false,
        label: "M5",
        value: "M5"
    },
    {
        active: false,
        label: "M10",
        value: "M10"
    },
    {
        active: false,
        label: "M15",
        value: "M15"
    },
    {
        active: false,
        label: "M30",
        value: "M30"
    },
    {
        active: false,
        label: "H1",
        value: "H1"
    },
    {
        active: false,
        label: "H2",
        value: "H2"
    },
    {
        active: false,
        label: "H4",
        value: "H4"
    },
    {
        active: false,
        label: "H6",
        value: "H6"
    },
    {
        active: false,
        label: "H8",
        value: "H8"
    },
    {
        active: false,
        label: "H12",
        value: "H12"
    }
]

export interface IData {
    acc_monitor: number
    name: string
    acc_transaction: number
    bb1: number
    bb2: number
    entry_point: number
    id: number
    period: number
    profit_close: number
    rsi_low: number
    rsi_upper: number
    start: boolean
    TF: string
    time: string
    volume_start: number
    dd: number
    volume: number
    profit: number
}

export const initData: BootBBRequest = {
    name: 'Chiến lược DCA',
    bb1: 2,
    bb2: 3,
    period: 14,
    acc_transaction: undefined,
    volume_start: 0.01,
    entry_point: 1,
    rsi_upper: 70,
    rsi_low: 30,
    rsi_period: 14,
    start: true,
    profit_close: 1,
    profit_close_max: 1000,
    TF: 'M1',

    dd: 0,
    volume: 0,
    profit: 0,
    
    max_rounds: 1,
    dataRounds: [],

    rsi_upper_default: 70,
    rsi_low_default: 30,
    entry_point_default: 1,
    lot_spacing_default: 0,

    lot_spacing: 0,
    volume_multiplier: 2,
    status_PNLmax_candle: true,
    number_of_trades_open_orders: 0,
    max_lo: 5,
    status_enter_in_turn: true,

    LN_percent_original_account: 20,
    original_account: 20000,
    percent_decline_interest: 10,
    time_h_reset_trade: 0,
    time_s_reset_trade: 0,
    LN_percent_hole_original_account: 20,
    status_stop_send_order: true,
    status_one_way_lot: true,

    original_account_rsi_upper: 88,
    original_account_rsi_low: 66,
    original_account_lot_spacing: 10,
    original_account_entry_point: 3,

    Asian_Session_time_h_status: 4,
    Asian_Session_time_s_status: 0,
    Asian_Session_time_h_end: 14,
    Asian_Session_time_s_end: 30,
    Asian_Session_lot_spacing: 0,
    Asian_Session_rsi_upper: 70,
    Asian_Session_rsi_low: 30,
    Asian_Session_entry_point: 0.5,

    European_Session_time_h_status: 14,
    European_Session_time_s_status: 30,
    European_Session_time_h_end: 19,
    European_Session_time_s_end: 0,
    European_Session_lot_spacing: 0,
    European_Session_rsi_upper: 70,
    European_Session_rsi_low: 30,
    European_Session_entry_point: 0.5,

    American_Session_time_h_status: 19,
    American_Session_time_s_status: 0,
    American_Session_time_h_end: 23,
    American_Session_time_s_end: 0,
    American_Session_lot_spacing: 0,
    American_Session_rsi_upper: 70,
    American_Session_rsi_low: 30,
    American_Session_entry_point: 0.5,

    Backup_Session_time_h_status: 0,
    Backup_Session_time_s_status: 0,
    Backup_Session_time_h_end: 5,
    Backup_Session_time_s_end: 0,
    Backup_Session_lot_spacing: 0,
    Backup_Session_rsi_upper: 70,
    Backup_Session_rsi_low: 30,
    Backup_Session_entry_point: 0.5,
};