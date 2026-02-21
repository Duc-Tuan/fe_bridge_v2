import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react';
import React, { useEffect, useMemo, useRef, useState, type Dispatch, type SetStateAction } from 'react';
import toast from 'react-hot-toast';
import { useTranslation } from 'react-i18next';
import { createBootBB, type BootBBRequest } from '../../../api/boot';
import Icon from '../../../assets/icon';
import { Button } from '../../../components/button';
import InputNumber from '../../../components/input';
import Selected from '../../../components/selected';
import { useAppInfo } from '../../../hooks/useAppInfo';
import { useClickOutside } from '../../../hooks/useClickOutside';
import type { IServerTransaction } from '../../../types/global';
import { initData, optionStartusBooBB, optionTFBooBB } from '../type';

function SetupBootBB() {
  const { t } = useTranslation();
  const { dataServerTransaction } = useAppInfo();
  const [data, setData] = useState<BootBBRequest>(initData);
  const [open, setOpen] = useState<boolean>(false);


  const handleStatusBootBB = (data: any) => {
    setData((prev) => ({ ...prev, start: data.value === 1 }));
  };
  const handlevolumeMultiplierBootBB = (data: any) => {
    setData((prev) => ({ ...prev, status_PNLmax_candle: data.value === 1 }));
  };
  const handleSendLoBootBB = (data: any) => {
    setData((prev) => ({ ...prev, status_enter_in_turn: data.value === 1 }));
  };
  const handlestatusonewaylotBootBB = (data: any) => {
    setData((prev) => ({ ...prev, status_one_way_lot: data.value === 1 }));
  };
  const handleTFBootBB = (data: any) => {
    setData((prev) => ({ ...prev, TF: data.value }));
  };

  const isSend = useMemo(() => {
    return (
      data.TF !== '' &&
      data.acc_transaction &&
      data.bb1 !== 0 &&
      data.bb2 !== 0 &&
      data.entry_point !== 0 &&
      data.period !== 0 &&
      data.profit_close !== 0 &&
      data.rsi_low !== 0 &&
      data.rsi_period !== 0 &&
      data.rsi_upper !== 0 &&
      data.profit_close_max !== 0 &&
      data.volume_start !== 0 &&
      data.LN_percent_original_account !== 0 &&
      data.original_account !== 0 &&
      data.percent_decline_interest !== 0 &&
      data.LN_percent_hole_original_account !== 0 &&
      data.volume_multiplier !== 0 &&
      data.max_rounds !== 0 &&
      data.profit_close_max !== 0
    );
  }, [data]);

  const classInputBorder =
    'text-[12px] md:text-sm border border-gray-300 appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none p-1 rounded w-full h-10 pl-2 shadow-sm shadow-gray-200 focus:outline-none focus:border-[var(--color-background)]';

  return (
    <div className="pt-2 md:px-2">
      <div className="sticky top-2 flex justify-center items-cente z-100">
        <h1 className="text-center mb-2 font-bold text-base md:text-lg text-[var(--color-background)] bg-white inline-block px-2">
          {t('Tạo thông số boot bollinger bands')}
        </h1>
      </div>
      <div className="grid grid-cols-3 gap-2 w-full">
        <div className="col-span-3 flex justify-center items-start gap-1 px-2 md:px-1">
          <div className="w-full col-span-2 mx-auto">
            <label htmlFor="name" className="text-[15px] md:text-[16px] font-bold">
              {t('Tên chiến lược')}:
            </label>
            <div className="">
              <input
                id="name"
                placeholder={t('Tên chiến lược')}
                type="text"
                className={`${classInputBorder}`}
                value={data.name}
                onChange={(e) => setData((prev) => ({ ...prev, name: e.target.value }))}
              />
            </div>
          </div>
        </div>

        <div className="flex col-span-3 md:col-span-2 flex-col justify-center items-start gap-1 mb-2 px-2 md:px-1">
          <label htmlFor="exness-volume" className="text-[15px] md:text-[16px] font-bold">
            {t('Thông tin tài khoản áp dụng')}
          </label>

          <div className="w-full grid grid-cols-2 gap-2">
            <div className="w-full col-span-1">
              <label htmlFor="SMA" className="text-[14px] md:text-[15px]">
                {t('Tài khoản theo dõi')}:
              </label>
              <div className="font-bold text-[var(--color-background)] text-[12px] md:text-[15px]">
                {t('Áp dụng cho tất cả TKTD đang có.')}
              </div>
            </div>
            <div className="w-full col-span-1">
              <label htmlFor="SMA" className="text-[14px] md:text-[15px]">
                {t('Tài khoản giao dịch')}:
              </label>
              <div className="">
                <SelectAccExness
                  dataAccTransaction={dataServerTransaction.filter((i) => i.type_acc === 'BOOT_STRATEGY')}
                  setDataSubmit={setData}
                  dataSelect={data.acc_transaction}
                />
              </div>
            </div>
            <div className="w-full col-span-1">
              <label htmlFor="bb2" className="text-[14px] md:text-[15px]">
                {t('Khung thời gian')}:
              </label>
              <div className="">
                <Selected handle={handleTFBootBB} options={optionTFBooBB} className="z-30" />
              </div>
            </div>
            <div className="w-full col-span-1">
              <label htmlFor="bb1" className="text-[14px] md:text-[15px]">
                {t('Trạng thái')}:
              </label>
              <div className="">
                <Selected handle={handleStatusBootBB} options={optionStartusBooBB} className="z-20" />
              </div>
            </div>
          </div>
        </div>

        <div className="flex col-span-3 md:col-span-1 flex-col justify-center items-start gap-1 mb-2 px-2 md:px-1">
          <label htmlFor="exness-volume" className="text-[15px] md:text-[16px] font-bold">
            {t('Thông số chỉ báo BB')}
          </label>

          <div className="w-full grid grid-cols-2 gap-2">
            <div className="w-full col-span-2">
              <label htmlFor="SMA" className="text-[14px] md:text-[15px]">
                {t('Số kỳ tính trung bình (SMA)')}:
              </label>
              <div className="">
                <InputNumber
                  id="SMA"
                  type="number"
                  placeholder={t('Số kỳ')}
                  value={data.period ?? ''}
                  onChange={(e) => setData((prev) => ({ ...prev, period: Number(e.target.value) }))}
                  className={`${classInputBorder}`}
                />
              </div>
            </div>
            <div className="w-full">
              <label htmlFor="bb1" className="text-[14px] md:text-[15px]">
                {t('Độ trễ')} 1 :
              </label>
              <div className="">
                <InputNumber
                  id="bb1"
                  type="number"
                  placeholder={t('Độ trễ 1')}
                  value={data.bb1 ?? ''}
                  onChange={(e) => setData((prev) => ({ ...prev, bb1: Number(e.target.value) }))}
                  className={`${classInputBorder}`}
                />
              </div>
            </div>
            <div className="w-full">
              <label htmlFor="bb2" className="text-[14px] md:text-[15px]">
                {t('Độ trễ')} 2 :
              </label>
              <div className="">
                <InputNumber
                  id="bb2"
                  type="number"
                  placeholder={t('Độ trễ 2')}
                  value={data.bb2 ?? ''}
                  onChange={(e) => setData((prev) => ({ ...prev, bb2: Number(e.target.value) }))}
                  className={`${classInputBorder}`}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="col-span-3 grid grid-cols-2 gap-2">
          {/* Điều kiện khi mở lệnh */}
          <div className="col-span-3 md:col-span-3 flex flex-col justify-center items-start gap-1 mb-2 px-2 md:px-1">
            <label htmlFor="exness-volume" className="text-[15px] md:text-[16px] font-bold">
              {t('Trạng thái TKGD khi đạt lợi nhuận')}
            </label>

            <div className="w-full grid grid-cols-4 gap-2">
              <div className="w-full col-span-2 md:col-span-1">
                <label htmlFor="LN_percent_original_account" className="text-[14px] md:text-[15px]">
                  {t('Lợi nhuận so với tk gốc(%)')}:
                </label>
                <div className="">
                  <InputNumber
                    id="LN_percent_original_account"
                    type="number"
                    placeholder={t('Lợi nhuận')}
                    value={data.LN_percent_original_account ?? ''}
                    onChange={(e) =>
                      setData((prev) => ({ ...prev, LN_percent_original_account: Number(e.target.value) }))
                    }
                    className={`${classInputBorder}`}
                  />
                </div>
              </div>
              <div className="w-full col-span-2 md:col-span-1">
                <label htmlFor="original_account" className="text-[14px] md:text-[15px]">
                  {t('Vốn ban đầu cảu tài khoản')}:
                </label>
                <div className="">
                  <InputNumber
                    id="original_account"
                    type="number"
                    placeholder={t('Vốn')}
                    value={data.original_account ?? ''}
                    onChange={(e) => setData((prev) => ({ ...prev, original_account: Number(e.target.value) }))}
                    className={`${classInputBorder}`}
                  />
                </div>
              </div>
              <div className="w-full col-span-2 md:col-span-1">
                <label htmlFor="percent_decline_interest" className="text-[14px] md:text-[15px]">
                  {t('Sụt giảm so với lợi nhuận (%)')}:
                </label>
                <div className="">
                  <InputNumber
                    id="percent_decline_interest"
                    type="number"
                    placeholder={t('Sụt giảm')}
                    value={data.percent_decline_interest ?? ''}
                    onChange={(e) => setData((prev) => ({ ...prev, percent_decline_interest: Number(e.target.value) }))}
                    className={`${classInputBorder}`}
                  />
                </div>
              </div>
              <div className="w-full col-span-2 md:col-span-1">
                <label htmlFor="LN_percent_hole_original_account" className="text-[14px] md:text-[15px]">
                  {t('Lỗ so với tài khoản gốc (%)')}:
                </label>
                <div className="">
                  <InputNumber
                    id="LN_percent_hole_original_account"
                    type="number"
                    placeholder={t('Lỗ')}
                    value={data.LN_percent_hole_original_account ?? ''}
                    onChange={(e) =>
                      setData((prev) => ({ ...prev, LN_percent_hole_original_account: Number(e.target.value) }))
                    }
                    className={`${classInputBorder}`}
                  />
                </div>
              </div>

              <div className="w-full col-span-2 md:col-span-1">
                <label htmlFor="original_account_rsi_upper" className="text-[14px] md:text-[15px]">
                  {t('Rsi đường biên trên')}:
                </label>
                <div className="">
                  <InputNumber
                    id="original_account_rsi_upper"
                    type="number"
                    placeholder={t('Rsi đường biên trên')}
                    value={data.original_account_rsi_upper ?? ''}
                    onChange={(e) =>
                      setData((prev) => ({ ...prev, original_account_rsi_upper: Number(e.target.value) }))
                    }
                    className={`${classInputBorder}`}
                  />
                </div>
              </div>
              <div className="w-full col-span-2 md:col-span-1">
                <label htmlFor="original_account_rsi_low" className="text-[14px] md:text-[15px]">
                  {t('Rsi đường biên dưới')}:
                </label>
                <div className="">
                  <InputNumber
                    id="original_account_rsi_low"
                    type="number"
                    placeholder={t('Rsi đường biên trên')}
                    value={data.original_account_rsi_low ?? ''}
                    onChange={(e) => setData((prev) => ({ ...prev, original_account_rsi_low: Number(e.target.value) }))}
                    className={`${classInputBorder}`}
                  />
                </div>
              </div>
              <div className="w-full col-span-2 md:col-span-1">
                <label htmlFor="original_account_entry_point" className="text-[14px] md:text-[15px]">
                  {t('Số điểm tối thiểu để entry')}:
                </label>
                <div className="">
                  <InputNumber
                    id="original_account_entry_point"
                    type="number"
                    placeholder={t('Số điểm tối thiểu để entry')}
                    value={data.original_account_entry_point ?? ''}
                    onChange={(e) =>
                      setData((prev) => ({ ...prev, original_account_entry_point: Number(e.target.value) }))
                    }
                    className={`${classInputBorder}`}
                  />
                </div>
              </div>
              <div className="w-full col-span-2 md:col-span-1">
                <label htmlFor="original_account_lot_spacing" className="text-[14px] md:text-[15px]">
                  {t('K/c điểm vào giữa các lô')}:
                </label>
                <div className="">
                  <InputNumber
                    id="original_account_lot_spacing"
                    type="number"
                    placeholder={t('K/c điểm vào giữa các lô')}
                    value={data.original_account_lot_spacing ?? ''}
                    onChange={(e) =>
                      setData((prev) => ({ ...prev, original_account_lot_spacing: Number(e.target.value) }))
                    }
                    className={`${classInputBorder}`}
                  />
                </div>
              </div>

              <div className="w-full col-span-2 md:col-span-1">
                <label htmlFor="time_h_reset_trade" className="text-[14px] md:text-[15px]">
                  {t('Thời gian reset giao dịch - giờ')}:
                </label>
                <div className="">
                  <InputNumber
                    id="time_h_reset_trade"
                    type="number"
                    placeholder={t('Nhập giờ')}
                    value={data.time_h_reset_trade ?? ''}
                    onChange={(e) => setData((prev) => ({ ...prev, time_h_reset_trade: Number(e.target.value) }))}
                    className={`${classInputBorder}`}
                  />
                </div>
              </div>
              <div className="w-full col-span-2 md:col-span-1">
                <label htmlFor="time_s_reset_trade" className="text-[14px] md:text-[15px]">
                  {t('Thời gian reset giao dịch - phút')}:
                </label>
                <div className="">
                  <InputNumber
                    id="time_s_reset_trade"
                    type="number"
                    placeholder={t('Nhập phút')}
                    value={data.time_s_reset_trade ?? ''}
                    onChange={(e) => setData((prev) => ({ ...prev, time_s_reset_trade: Number(e.target.value) }))}
                    className={`${classInputBorder}`}
                  />
                </div>
              </div>
            </div>
          </div>
          <div className="col-span-3 md:col-span-3 flex flex-col justify-center items-start gap-1 mb-2 px-2 md:px-1">
            <label htmlFor="exness-volume" className="text-[15px] md:text-[16px] font-bold">
              {t('Điều kiện thêm khi mở lệnh')}
            </label>

            <div className="w-full grid grid-cols-2 gap-2">
              <div className="w-full col-span-2 md:col-span-1">
                <label htmlFor="profit_close_max" className="text-[14px] md:text-[15px]">
                  {t('PNL chênh lệnh giữa điểm vào lệnh và PNL (cao nhất/ thấp nhất) của cây nến trước')}:
                </label>
                <div className="">
                  <Selected handle={handlevolumeMultiplierBootBB} options={optionStartusBooBB} className="z-12" />
                </div>
              </div>
              <div className="w-full col-span-2 md:col-span-1">
                <label htmlFor="volume_multiplier" className="text-[14px] md:text-[15px]">
                  {t('Hệ số nhân cho volume các lệnh tiếp theo')}:
                </label>
                <div className="">
                  <InputNumber
                    id="volume_multiplier"
                    type="number"
                    placeholder={t('Hệ số nhân')}
                    value={data.volume_multiplier ?? ''}
                    onChange={(e) => setData((prev) => ({ ...prev, volume_multiplier: Number(e.target.value) }))}
                    className={`${classInputBorder}`}
                  />
                </div>
              </div>
              <div className="w-full col-span-2 md:col-span-1">
                <label htmlFor="max_lo" className="text-[14px] md:text-[15px]">
                  {t('Số lô tối đa cho từng thước')}:
                </label>
                <div className="">
                  <InputNumber
                    id="max_lo"
                    type="number"
                    placeholder={t('Số lô tối đa')}
                    value={data.max_lo ?? ''}
                    onChange={(e) => setData((prev) => ({ ...prev, max_lo: Number(e.target.value) }))}
                    className={`${classInputBorder}`}
                  />
                </div>
              </div>
              <div className="w-full col-span-2 md:col-span-1">
                <label htmlFor="lot_spacing" className="text-[14px] md:text-[15px]">
                  {t('Khoảng cách điểm vào lệnh giữa lô sau và lô mới vào lệnh')}:
                </label>
                <div className="">
                  <InputNumber
                    id="lot_spacing"
                    type="number"
                    placeholder={t('Khoảng cách điểm vào lệnh')}
                    value={data.lot_spacing ?? ''}
                    onChange={(e) =>
                      setData((prev) => ({
                        ...prev,
                        lot_spacing: Number(e.target.value),
                        lot_spacing_default: Number(e.target.value),
                      }))
                    }
                    className={`${classInputBorder}`}
                  />
                </div>
              </div>

              <div className="col-span-2 grid grid-cols-3 gap-1">
                <div className="col-span-3 md:col-span-2 grid grid-cols-2 gap-1">
                  <div className="w-full col-span-1">
                    <label htmlFor="profit_close_max" className="text-[14px] md:text-[15px]">
                      {t('Vào lô lần lượt TKTD')}:
                    </label>
                    <div className="">
                      <Selected handle={handleSendLoBootBB} options={optionStartusBooBB} />
                    </div>
                  </div>
                  <div className="w-full col-span-1">
                    <label htmlFor="profit_close_max" className="text-[14px] md:text-[15px]">
                      {t('Vào lô 1 chiều')}:
                    </label>
                    <div className="">
                      <Selected handle={handlestatusonewaylotBootBB} options={optionStartusBooBB} />
                    </div>
                  </div>
                </div>
                <div className="w-full col-span-3 md:col-span-1">
                  <label htmlFor="max_rounds" className="text-[14px] md:text-[15px]">
                    {t('Số vòng chạy')}:
                  </label>
                  <div className="">
                    <InputNumber
                      id="max_rounds"
                      type="number"
                      placeholder={t('Số lượt')}
                      value={data.max_rounds ?? ''}
                      onChange={(e) =>
                        setData((prev) => ({
                          ...prev,
                          max_rounds: Number(e.target.value),
                        }))
                      }
                      className={`${classInputBorder}`}
                    />
                  </div>
                </div>
              </div>
              <div className="col-span-2 grid md:grid-cols-3 grid-cols-2 gap-1 ">
                <div className="w-full col-span-1">
                  <label htmlFor="volumne" className="text-[14px] md:text-[15px]">
                    {t('Volume đầu tiên')}:
                  </label>
                  <div className="">
                    <InputNumber
                      id="volumne"
                      type="number"
                      placeholder={t('Volume')}
                      value={data.volume_start ?? ''}
                      onChange={(e) => setData((prev) => ({ ...prev, volume_start: Number(e.target.value) }))}
                      className={`${classInputBorder}`}
                    />
                  </div>
                </div>
                <div className="w-full">
                  <label htmlFor="point" className="text-[14px] md:text-[15px]">
                    {t('Số điểm tối thiểu để entry')}:
                  </label>
                  <div className="">
                    <InputNumber
                      id="point"
                      type="number"
                      placeholder={t('Số điểm tối thiểu')}
                      value={data.entry_point ?? ''}
                      onChange={(e) =>
                        setData((prev) => ({
                          ...prev,
                          entry_point: Number(e.target.value),
                          entry_point_default: Number(e.target.value),
                        }))
                      }
                      className={`${classInputBorder}`}
                    />
                  </div>
                </div>
                <div className="w-full md:col-span-1 col-span-2">
                  <label htmlFor="number_of_trades_open_orders" className="text-[14px] md:text-[15px]">
                    {t('Số nến áp dụng sau khi đã có lệnh(Lệnh cùng chiều)')}:
                  </label>
                  <div className="">
                    <InputNumber
                      id="number_of_trades_open_orders"
                      type="number"
                      placeholder={t('Số cây nến')}
                      value={data.number_of_trades_open_orders ?? ''}
                      onChange={(e) =>
                        setData((prev) => ({ ...prev, number_of_trades_open_orders: Number(e.target.value) }))
                      }
                      className={`${classInputBorder}`}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Số vòng chạy của boot */}
          <div className="col-span-3 md:col-span-3 flex flex-col justify-center items-start gap-1 mb-2 px-2 md:px-1">
            <label htmlFor="exness-volume" className="text-[15px] md:text-[16px] font-bold">
              {t('Thông số mỗi vòng')}
            </label>

            <div className="w-full">
              <label htmlFor="RSI" className="text-[14px] md:text-[15px] font-bold">
                {t('Vòng 1')}:
              </label>

              <div className="w-full grid grid-cols-3 gap-2">
                <div className="col-span-3 md:col-span-2 grid grid-cols-2 gap-2">
                  <div className="w-full col-span-1">
                    <label htmlFor="volume_start_rounds" className="text-[14px] md:text-[15px]">
                      {t('Thứ tự')}:
                    </label>
                    <div className="">
                      <InputNumber
                        disabled
                        id="volume_start_rounds"
                        type="number"
                        placeholder={t('Volume')}
                        value={1}
                        className={`${classInputBorder}`}
                      />
                    </div>
                  </div>
                  <div className="w-full col-span-1">
                    <label htmlFor="volume_start_rounds" className="text-[14px] md:text-[15px]">
                      {t('Volume đầu tiên')}:
                    </label>
                    <div className="">
                      <InputNumber
                        disabled
                        id="volume_start_rounds"
                        type="number"
                        placeholder={t('Volume')}
                        value={data.volume_start ?? ''}
                        className={`${classInputBorder}`}
                      />
                    </div>
                  </div>
                </div>
                <div className="w-full col-span-3 md:col-span-1">
                  <label htmlFor="volume_multiplier_rounds" className="text-[14px] md:text-[15px]">
                    {t('Hệ số nhân của từng lô')}:
                  </label>
                  <div className="">
                    <InputNumber
                      disabled
                      id="volume_multiplier_rounds"
                      type="number"
                      placeholder={t('Hệ số nhân')}
                      value={data.volume_multiplier ?? ''}
                      className={`${classInputBorder}`}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* RSI */}
          <div className="col-span-2 md:col-span-1 flex flex-col justify-center items-start gap-1 mb-2 pl-2 md:px-1">
            <label htmlFor="exness-volume" className="text-[15px] md:text-[16px] font-bold">
              {t('Thông số chỉ báo RSI')}
            </label>

            <div className="w-full grid grid-cols-2 gap-2">
              <div className="w-full col-span-2">
                <label htmlFor="RSI" className="text-[14px] md:text-[15px]">
                  {t('Số kỳ tính trung bình')}:
                </label>
                <div className="">
                  <InputNumber
                    id="RSI"
                    type="number"
                    placeholder={t('Số kỳ')}
                    value={data.rsi_period ?? ''}
                    onChange={(e) => setData((prev) => ({ ...prev, rsi_period: Number(e.target.value) }))}
                    className={`${classInputBorder}`}
                  />
                </div>
              </div>
              <div className="w-full">
                <label htmlFor="rsi_upper" className="text-[14px] md:text-[15px]">
                  {t('Đường biên trên')}:
                </label>
                <div className="">
                  <InputNumber
                    id="rsi_upper"
                    type="number"
                    placeholder={t('Đường biên trên')}
                    value={data.rsi_upper ?? ''}
                    onChange={(e) =>
                      setData((prev) => ({
                        ...prev,
                        rsi_upper: Number(e.target.value),
                        rsi_upper_default: Number(e.target.value),
                      }))
                    }
                    className={`${classInputBorder}`}
                  />
                </div>
              </div>
              <div className="w-full">
                <label htmlFor="rsi_low" className="text-[14px] md:text-[15px]">
                  {t('Đường biên trên')}:
                </label>
                <div className="">
                  <InputNumber
                    id="rsi_low"
                    type="number"
                    placeholder={t('Đường biên trên')}
                    value={data.rsi_low ?? ''}
                    onChange={(e) =>
                      setData((prev) => ({
                        ...prev,
                        rsi_low: Number(e.target.value),
                        rsi_low_default: Number(e.target.value),
                      }))
                    }
                    className={`${classInputBorder}`}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Điều kiện khi đóng lệnh */}
          <div className="col-span-2 md:col-span-1 flex flex-col justify-start items-start gap-1 mb-2 pl-2 md:px-1">
            <label htmlFor="exness-volume" className="text-[15px] md:text-[16px] font-bold">
              {t('Điều kiện thêm khi đóng lệnh')}
            </label>

            <div className="w-full grid grid-cols-2 gap-2">
              <div className="w-full col-span-2">
                <label htmlFor="profit_close_max" className="text-[14px] md:text-[15px]">
                  {t('LN chốt full lệnh')}:
                </label>
                <div className="">
                  <InputNumber
                    id="profit_close_max"
                    type="number"
                    placeholder={t('LN chốt full lệnh')}
                    value={data.profit_close_max ?? ''}
                    onChange={(e) => setData((prev) => ({ ...prev, profit_close_max: Number(e.target.value) }))}
                    className={`${classInputBorder}`}
                  />
                </div>
              </div>
              <div className="w-full col-span-2">
                <label htmlFor="profit_close" className="text-[14px] md:text-[15px]">
                  {t('LN chốt lệnh theo TKTD')}:
                </label>
                <div className="">
                  <InputNumber
                    id="profit_close"
                    type="number"
                    placeholder={t('LN chốt full lệnh')}
                    value={data.profit_close ?? ''}
                    onChange={(e) => setData((prev) => ({ ...prev, profit_close: Number(e.target.value) }))}
                    className={`${classInputBorder}`}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Các phiên giao dịch */}
          <div className="col-span-3 md:col-span-3 flex flex-col justify-start items-start gap-1 mb-2 px-2 md:px-1">
            <label htmlFor="exness-volume" className="text-[15px] md:text-[16px] font-bold">
              {t('Các phiên giao dịch')}
            </label>

            <div className="w-full">
              <label htmlFor="exness-volume" className="text-[15px] md:text-[16px] font-semibold">
                {t('Phiên Á')}
              </label>
              <div className="w-full grid grid-cols-4 md:grid-cols-8 gap-2">
                <div className="md:col-span-2 col-span-2">
                  <label htmlFor="Asian_Session_time_h_status" className="text-[14px] md:text-[15px]">
                    {t('Thời gian bắt đầu - giờ')}:
                  </label>
                  <div className="">
                    <InputNumber
                      id="Asian_Session_time_h_status"
                      type="number"
                      placeholder={t('Thời gian - giờ')}
                      value={data.Asian_Session_time_h_status ?? ''}
                      onChange={(e) =>
                        setData((prev) => ({ ...prev, Asian_Session_time_h_status: Number(e.target.value) }))
                      }
                      className={`${classInputBorder}`}
                    />
                  </div>
                </div>
                <div className="md:col-span-2 col-span-2">
                  <label htmlFor="Asian_Session_time_s_status" className="text-[14px] md:text-[15px]">
                    {t('Thời gian bắt đầu - phút')}:
                  </label>
                  <div className="">
                    <InputNumber
                      id="Asian_Session_time_s_status"
                      type="number"
                      placeholder={t('Thời gian bắt đầu')}
                      value={data.Asian_Session_time_s_status ?? ''}
                      onChange={(e) =>
                        setData((prev) => ({ ...prev, Asian_Session_time_s_status: Number(e.target.value) }))
                      }
                      className={`${classInputBorder}`}
                    />
                  </div>
                </div>
                <div className="md:col-span-4 col-span-2 grid grid-cols-2 gap-1">
                  <div className="md:col-span-1 col-span-2">
                    <label htmlFor="Asian_Session_time_h_end" className="text-[14px] md:text-[15px]">
                      {t('Thời gian kết thúc - giờ')}:
                    </label>
                    <div className="">
                      <InputNumber
                        id="Asian_Session_time_h_end"
                        type="number"
                        placeholder={t('Thời gian kết thúc - giờ')}
                        value={data.Asian_Session_time_h_end ?? ''}
                        onChange={(e) =>
                          setData((prev) => ({ ...prev, Asian_Session_time_h_end: Number(e.target.value) }))
                        }
                        className={`${classInputBorder}`}
                      />
                    </div>
                  </div>
                  <div className="md:col-span-1 col-span-2">
                    <label htmlFor="Asian_Session_time_s_end" className="text-[14px] md:text-[15px]">
                      {t('Thời gian kết thúc - phút')}:
                    </label>
                    <div className="">
                      <InputNumber
                        id="Asian_Session_time_s_end"
                        type="number"
                        placeholder={t('Thời gian kết thúc - phút')}
                        value={data.Asian_Session_time_s_end ?? ''}
                        onChange={(e) =>
                          setData((prev) => ({ ...prev, Asian_Session_time_s_end: Number(e.target.value) }))
                        }
                        className={`${classInputBorder}`}
                      />
                    </div>
                  </div>
                </div>
                <div className="md:col-span-2 col-span-2">
                  <label htmlFor="Asian_Session_entry_point" className="text-[14px] md:text-[15px]">
                    {t('Số điểm tối thiệu entry')}:
                  </label>
                  <div className="">
                    <InputNumber
                      id="Asian_Session_entry_point"
                      type="number"
                      placeholder={t('Số điểm tối thiệu entry')}
                      value={data.Asian_Session_entry_point ?? ''}
                      onChange={(e) =>
                        setData((prev) => ({ ...prev, Asian_Session_entry_point: Number(e.target.value) }))
                      }
                      className={`${classInputBorder}`}
                    />
                  </div>
                </div>
                <div className="md:col-span-2 col-span-2">
                  <label htmlFor="Asian_Session_lot_spacing" className="text-[14px] md:text-[15px]">
                    {t('K/C điểm vào giữa các lô')}:
                  </label>
                  <div className="">
                    <InputNumber
                      id="Asian_Session_lot_spacing"
                      type="number"
                      placeholder={t('Khoảng cách điểm vào giữa các lô')}
                      value={data.Asian_Session_lot_spacing ?? ''}
                      onChange={(e) =>
                        setData((prev) => ({ ...prev, Asian_Session_lot_spacing: Number(e.target.value) }))
                      }
                      className={`${classInputBorder}`}
                    />
                  </div>
                </div>
                <div className="md:col-span-2 col-span-2">
                  <label htmlFor="Asian_Session_rsi_upper" className="text-[14px] md:text-[15px]">
                    {t('rsi đường biên trên')}:
                  </label>
                  <div className="">
                    <InputNumber
                      id="Asian_Session_rsi_upper"
                      type="number"
                      placeholder={t('rsi đường biên trên')}
                      value={data.Asian_Session_rsi_upper ?? ''}
                      onChange={(e) =>
                        setData((prev) => ({ ...prev, Asian_Session_rsi_upper: Number(e.target.value) }))
                      }
                      className={`${classInputBorder}`}
                    />
                  </div>
                </div>
                <div className="md:col-span-2 col-span-2">
                  <label htmlFor="Asian_Session_rsi_low" className="text-[14px] md:text-[15px]">
                    {t('rsi đường biên dưới')}:
                  </label>
                  <div className="">
                    <InputNumber
                      id="Asian_Session_rsi_low"
                      type="number"
                      placeholder={t('rsi đường biên dưới')}
                      value={data.Asian_Session_rsi_low ?? ''}
                      onChange={(e) => setData((prev) => ({ ...prev, Asian_Session_rsi_low: Number(e.target.value) }))}
                      className={`${classInputBorder}`}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full">
              <label htmlFor="exness-volume" className="text-[15px] md:text-[16px] font-semibold">
                {t('Phiên Âu')}
              </label>
              <div className="w-full grid grid-cols-4 md:grid-cols-8 gap-2">
                <div className="md:col-span-2 col-span-2">
                  <label htmlFor="European_Session_time_h_status" className="text-[14px] md:text-[15px]">
                    {t('Thời gian bắt đầu - giờ')}:
                  </label>
                  <div className="">
                    <InputNumber
                      id="European_Session_time_h_status"
                      type="number"
                      placeholder={t('Thời gian bắt đầu')}
                      value={data.European_Session_time_h_status ?? ''}
                      onChange={(e) =>
                        setData((prev) => ({ ...prev, European_Session_time_h_status: Number(e.target.value) }))
                      }
                      className={`${classInputBorder}`}
                    />
                  </div>
                </div>
                <div className="md:col-span-2 col-span-2">
                  <label htmlFor="European_Session_time_s_status" className="text-[14px] md:text-[15px]">
                    {t('Thời gian bắt đầu - phút')}:
                  </label>
                  <div className="">
                    <InputNumber
                      id="European_Session_time_s_status"
                      type="number"
                      placeholder={t('Thời gian bắt đầu')}
                      value={data.European_Session_time_s_status ?? ''}
                      onChange={(e) =>
                        setData((prev) => ({ ...prev, European_Session_time_s_status: Number(e.target.value) }))
                      }
                      className={`${classInputBorder}`}
                    />
                  </div>
                </div>
                <div className="md:col-span-4 col-span-2 grid grid-cols-2 gap-1">
                  <div className="md:col-span-1 col-span-2">
                    <label htmlFor="European_Session_time_h_end" className="text-[14px] md:text-[15px]">
                      {t('Thời gian kết thúc - giờ')}:
                    </label>
                    <div className="">
                      <InputNumber
                        id="European_Session_time_h_end"
                        type="number"
                        placeholder={t('Thời gian kết thúc - giờ')}
                        value={data.European_Session_time_h_end ?? ''}
                        onChange={(e) =>
                          setData((prev) => ({ ...prev, European_Session_time_h_end: Number(e.target.value) }))
                        }
                        className={`${classInputBorder}`}
                      />
                    </div>
                  </div>
                  <div className="md:col-span-1 col-span-2">
                    <label htmlFor="European_Session_time_s_end" className="text-[14px] md:text-[15px]">
                      {t('Thời gian kết thúc - phút')}:
                    </label>
                    <div className="">
                      <InputNumber
                        id="European_Session_time_s_end"
                        type="number"
                        placeholder={t('Thời gian kết thúc - phút')}
                        value={data.European_Session_time_s_end ?? ''}
                        onChange={(e) =>
                          setData((prev) => ({ ...prev, European_Session_time_s_end: Number(e.target.value) }))
                        }
                        className={`${classInputBorder}`}
                      />
                    </div>
                  </div>
                </div>
                <div className="md:col-span-2 col-span-2">
                  <label htmlFor="European_Session_entry_point" className="text-[14px] md:text-[15px]">
                    {t('Số điểm tối thiệu entry')}:
                  </label>
                  <div className="">
                    <InputNumber
                      id="European_Session_entry_point"
                      type="number"
                      placeholder={t('Số điểm tối thiệu entry')}
                      value={data.European_Session_entry_point ?? ''}
                      onChange={(e) =>
                        setData((prev) => ({ ...prev, European_Session_entry_point: Number(e.target.value) }))
                      }
                      className={`${classInputBorder}`}
                    />
                  </div>
                </div>
                <div className="md:col-span-2 col-span-2">
                  <label htmlFor="European_Session_lot_spacing" className="text-[14px] md:text-[15px]">
                    {t('K/C điểm vào giữa các lô')}:
                  </label>
                  <div className="">
                    <InputNumber
                      id="European_Session_lot_spacing"
                      type="number"
                      placeholder={t('Khoảng cách điểm vào giữa các lô')}
                      value={data.European_Session_lot_spacing ?? ''}
                      onChange={(e) =>
                        setData((prev) => ({ ...prev, European_Session_lot_spacing: Number(e.target.value) }))
                      }
                      className={`${classInputBorder}`}
                    />
                  </div>
                </div>
                <div className="md:col-span-2 col-span-2">
                  <label htmlFor="European_Session_rsi_upper" className="text-[14px] md:text-[15px]">
                    {t('rsi đường biên trên')}:
                  </label>
                  <div className="">
                    <InputNumber
                      id="European_Session_rsi_upper"
                      type="number"
                      placeholder={t('rsi đường biên trên')}
                      value={data.European_Session_rsi_upper ?? ''}
                      onChange={(e) =>
                        setData((prev) => ({ ...prev, European_Session_rsi_upper: Number(e.target.value) }))
                      }
                      className={`${classInputBorder}`}
                    />
                  </div>
                </div>
                <div className="md:col-span-2 col-span-2">
                  <label htmlFor="European_Session_rsi_low" className="text-[14px] md:text-[15px]">
                    {t('rsi đường biên dưới')}:
                  </label>
                  <div className="">
                    <InputNumber
                      id="European_Session_rsi_low"
                      type="number"
                      placeholder={t('rsi đường biên dưới')}
                      value={data.European_Session_rsi_low ?? ''}
                      onChange={(e) =>
                        setData((prev) => ({ ...prev, European_Session_rsi_low: Number(e.target.value) }))
                      }
                      className={`${classInputBorder}`}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full">
              <label htmlFor="exness-volume" className="text-[15px] md:text-[16px] font-semibold">
                {t('Phiên Mỹ')}
              </label>
              <div className="w-full grid grid-cols-4 md:grid-cols-8 gap-2">
                <div className="md:col-span-2 col-span-2">
                  <label htmlFor="American_Session_time_h_status" className="text-[14px] md:text-[15px]">
                    {t('Thời gian bắt đầu - giờ')}:
                  </label>
                  <div className="">
                    <InputNumber
                      id="American_Session_time_h_status"
                      type="number"
                      placeholder={t('Thời gian bắt đầu')}
                      value={data.American_Session_time_h_status ?? ''}
                      onChange={(e) =>
                        setData((prev) => ({ ...prev, American_Session_time_h_status: Number(e.target.value) }))
                      }
                      className={`${classInputBorder}`}
                    />
                  </div>
                </div>
                <div className="md:col-span-2 col-span-2">
                  <label htmlFor="American_Session_time_s_status" className="text-[14px] md:text-[15px]">
                    {t('Thời gian bắt đầu - phút')}:
                  </label>
                  <div className="">
                    <InputNumber
                      id="American_Session_time_s_status"
                      type="number"
                      placeholder={t('Thời gian bắt đầu')}
                      value={data.American_Session_time_s_status ?? ''}
                      onChange={(e) =>
                        setData((prev) => ({ ...prev, American_Session_time_s_status: Number(e.target.value) }))
                      }
                      className={`${classInputBorder}`}
                    />
                  </div>
                </div>
                <div className="md:col-span-4 col-span-2 grid grid-cols-2 gap-1">
                  <div className="md:col-span-1 col-span-2">
                    <label htmlFor="American_Session_time_h_end" className="text-[14px] md:text-[15px]">
                      {t('Thời gian kết thúc - giờ')}:
                    </label>
                    <div className="">
                      <InputNumber
                        id="American_Session_time_h_end"
                        type="number"
                        placeholder={t('Thời gian kết thúc - giờ')}
                        value={data.American_Session_time_h_end ?? ''}
                        onChange={(e) =>
                          setData((prev) => ({ ...prev, American_Session_time_h_end: Number(e.target.value) }))
                        }
                        className={`${classInputBorder}`}
                      />
                    </div>
                  </div>
                  <div className="md:col-span-1 col-span-2">
                    <label htmlFor="American_Session_time_s_end" className="text-[14px] md:text-[15px]">
                      {t('Thời gian kết thúc - phút')}:
                    </label>
                    <div className="">
                      <InputNumber
                        id="American_Session_time_s_end"
                        type="number"
                        placeholder={t('Thời gian kết thúc - phút')}
                        value={data.American_Session_time_s_end ?? ''}
                        onChange={(e) =>
                          setData((prev) => ({ ...prev, American_Session_time_s_end: Number(e.target.value) }))
                        }
                        className={`${classInputBorder}`}
                      />
                    </div>
                  </div>
                </div>
                <div className="md:col-span-2 col-span-2">
                  <label htmlFor="American_Session_entry_point" className="text-[14px] md:text-[15px]">
                    {t('Số điểm tối thiệu entry')}:
                  </label>
                  <div className="">
                    <InputNumber
                      id="American_Session_entry_point"
                      type="number"
                      placeholder={t('Số điểm tối thiệu entry')}
                      value={data.American_Session_entry_point ?? ''}
                      onChange={(e) =>
                        setData((prev) => ({ ...prev, American_Session_entry_point: Number(e.target.value) }))
                      }
                      className={`${classInputBorder}`}
                    />
                  </div>
                </div>
                <div className="md:col-span-2 col-span-2">
                  <label htmlFor="American_Session_lot_spacing" className="text-[14px] md:text-[15px]">
                    {t('K/C điểm vào giữa các lô')}:
                  </label>
                  <div className="">
                    <InputNumber
                      id="American_Session_lot_spacing"
                      type="number"
                      placeholder={t('Khoảng cách điểm vào giữa các lô')}
                      value={data.American_Session_lot_spacing ?? ''}
                      onChange={(e) =>
                        setData((prev) => ({ ...prev, American_Session_lot_spacing: Number(e.target.value) }))
                      }
                      className={`${classInputBorder}`}
                    />
                  </div>
                </div>
                <div className="md:col-span-2 col-span-2">
                  <label htmlFor="American_Session_rsi_upper" className="text-[14px] md:text-[15px]">
                    {t('rsi đường biên trên')}:
                  </label>
                  <div className="">
                    <InputNumber
                      id="American_Session_rsi_upper"
                      type="number"
                      placeholder={t('rsi đường biên trên')}
                      value={data.American_Session_rsi_upper ?? ''}
                      onChange={(e) =>
                        setData((prev) => ({ ...prev, American_Session_rsi_upper: Number(e.target.value) }))
                      }
                      className={`${classInputBorder}`}
                    />
                  </div>
                </div>
                <div className="md:col-span-2 col-span-2">
                  <label htmlFor="American_Session_rsi_low" className="text-[14px] md:text-[15px]">
                    {t('rsi đường biên dưới')}:
                  </label>
                  <div className="">
                    <InputNumber
                      id="American_Session_rsi_low"
                      type="number"
                      placeholder={t('rsi đường biên dưới')}
                      value={data.American_Session_rsi_low ?? ''}
                      onChange={(e) =>
                        setData((prev) => ({ ...prev, American_Session_rsi_low: Number(e.target.value) }))
                      }
                      className={`${classInputBorder}`}
                    />
                  </div>
                </div>
              </div>
            </div>
            <div className="w-full">
              <label htmlFor="exness-volume" className="text-[15px] md:text-[16px] font-semibold">
                {t('Phiên dự phòng')}
              </label>
              <div className="w-full grid grid-cols-4 md:grid-cols-8 gap-2">
                <div className="md:col-span-2 col-span-2">
                  <label htmlFor="Backup_Session_time_h_status" className="text-[14px] md:text-[15px]">
                    {t('Thời gian bắt đầu - giờ')}:
                  </label>
                  <div className="">
                    <InputNumber
                      id="Backup_Session_time_h_status"
                      type="number"
                      placeholder={t('Thời gian bắt đầu')}
                      value={data.Backup_Session_time_h_status ?? ''}
                      onChange={(e) =>
                        setData((prev) => ({ ...prev, Backup_Session_time_h_status: Number(e.target.value) }))
                      }
                      className={`${classInputBorder}`}
                    />
                  </div>
                </div>
                <div className="md:col-span-2 col-span-2">
                  <label htmlFor="Backup_Session_time_s_status" className="text-[14px] md:text-[15px]">
                    {t('Thời gian bắt đầu - phút')}:
                  </label>
                  <div className="">
                    <InputNumber
                      id="Backup_Session_time_s_status"
                      type="number"
                      placeholder={t('Thời gian bắt đầu')}
                      value={data.Backup_Session_time_s_status ?? ''}
                      onChange={(e) =>
                        setData((prev) => ({ ...prev, Backup_Session_time_s_status: Number(e.target.value) }))
                      }
                      className={`${classInputBorder}`}
                    />
                  </div>
                </div>
                <div className="md:col-span-4 col-span-2 grid grid-cols-2 gap-1">
                  <div className="md:col-span-1 col-span-2">
                    <label htmlFor="Backup_Session_time_h_end" className="text-[14px] md:text-[15px]">
                      {t('Thời gian kết thúc - giờ')}:
                    </label>
                    <div className="">
                      <InputNumber
                        id="Backup_Session_time_h_end"
                        type="number"
                        placeholder={t('Thời gian kết thúc - giờ')}
                        value={data.Backup_Session_time_h_end ?? ''}
                        onChange={(e) =>
                          setData((prev) => ({ ...prev, Backup_Session_time_h_end: Number(e.target.value) }))
                        }
                        className={`${classInputBorder}`}
                      />
                    </div>
                  </div>
                  <div className="md:col-span-1 col-span-2">
                    <label htmlFor="Backup_Session_time_s_end" className="text-[14px] md:text-[15px]">
                      {t('Thời gian kết thúc - phút')}:
                    </label>
                    <div className="">
                      <InputNumber
                        id="Backup_Session_time_s_end"
                        type="number"
                        placeholder={t('Thời gian kết thúc - phút')}
                        value={data.Backup_Session_time_s_end ?? ''}
                        onChange={(e) =>
                          setData((prev) => ({ ...prev, Backup_Session_time_s_end: Number(e.target.value) }))
                        }
                        className={`${classInputBorder}`}
                      />
                    </div>
                  </div>
                </div>
                <div className="md:col-span-2 col-span-2">
                  <label htmlFor="Backup_Session_entry_point" className="text-[14px] md:text-[15px]">
                    {t('Số điểm tối thiệu entry')}:
                  </label>
                  <div className="">
                    <InputNumber
                      id="Backup_Session_entry_point"
                      type="number"
                      placeholder={t('Số điểm tối thiệu entry')}
                      value={data.Backup_Session_entry_point ?? ''}
                      onChange={(e) =>
                        setData((prev) => ({ ...prev, Backup_Session_entry_point: Number(e.target.value) }))
                      }
                      className={`${classInputBorder}`}
                    />
                  </div>
                </div>
                <div className="md:col-span-2 col-span-2">
                  <label htmlFor="Backup_Session_lot_spacing" className="text-[14px] md:text-[15px]">
                    {t('K/C điểm vào giữa các lô')}:
                  </label>
                  <div className="">
                    <InputNumber
                      id="Backup_Session_lot_spacing"
                      type="number"
                      placeholder={t('Khoảng cách điểm vào giữa các lô')}
                      value={data.Backup_Session_lot_spacing ?? ''}
                      onChange={(e) =>
                        setData((prev) => ({ ...prev, Backup_Session_lot_spacing: Number(e.target.value) }))
                      }
                      className={`${classInputBorder}`}
                    />
                  </div>
                </div>
                <div className="md:col-span-2 col-span-2">
                  <label htmlFor="Backup_Session_rsi_upper" className="text-[14px] md:text-[15px]">
                    {t('rsi đường biên trên')}:
                  </label>
                  <div className="">
                    <InputNumber
                      id="Backup_Session_rsi_upper"
                      type="number"
                      placeholder={t('rsi đường biên trên')}
                      value={data.Backup_Session_rsi_upper ?? ''}
                      onChange={(e) =>
                        setData((prev) => ({ ...prev, Backup_Session_rsi_upper: Number(e.target.value) }))
                      }
                      className={`${classInputBorder}`}
                    />
                  </div>
                </div>
                <div className="md:col-span-2 col-span-2">
                  <label htmlFor="Backup_Session_rsi_low" className="text-[14px] md:text-[15px]">
                    {t('rsi đường biên dưới')}:
                  </label>
                  <div className="">
                    <InputNumber
                      id="Backup_Session_rsi_low"
                      type="number"
                      placeholder={t('rsi đường biên dưới')}
                      value={data.Backup_Session_rsi_low ?? ''}
                      onChange={(e) => setData((prev) => ({ ...prev, Backup_Session_rsi_low: Number(e.target.value) }))}
                      className={`${classInputBorder}`}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-end items-center">
        <Button
          className={`${
            isSend ? 'bg-[var(--color-background)]' : 'bg-gray-300'
          } px-10 py-2 rounded cursor-pointer mt-2 md:mt-4 mr-2 text-[12px] md:text-[16px] my-2`}
          onClick={() => {
            isSend && setOpen(true);
          }}
        >
          {t('Tạo boot')}
        </Button>
      </div>

      <Modal open={open} setOpen={setOpen} dataCurrent={data} />
    </div>
  );
}

export default SetupBootBB;

interface IData extends IServerTransaction {
  active: boolean;
}
export const SelectAccExness = ({
  dataSelect,
  setDataSubmit,
  dataAccTransaction,
}: {
  dataSelect?: number;
  setDataSubmit: React.Dispatch<React.SetStateAction<BootBBRequest>>;
  dataAccTransaction: IServerTransaction[];
}) => {
  const popupRef: any = useRef(null);
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false); // để delay unmount
  const [data, setData] = useState<IData[]>([]);

  const handleToggle = () => {
    if (open) {
      // Đóng có delay để chạy animation
      setOpen(false);
      setTimeout(() => setVisible(false), 200); // khớp với duration
    } else {
      setVisible(true);
      setTimeout(() => setOpen(true), 10); // delay nhẹ để Tailwind áp transition
    }
  };

  useEffect(() => {
    const dataNew = [...dataAccTransaction].map((a) => ({
      ...a,
      active: a.username === dataSelect,
    }));

    setData(dataNew);
  }, [dataSelect, dataAccTransaction]);

  useClickOutside(
    popupRef,
    () => {
      setOpen(false);
      setTimeout(() => setVisible(false), 200);
    },
    open,
  );

  const handleClick = (d: IServerTransaction) => {
    setDataSubmit((prev) => ({ ...prev, acc_transaction: Number(d.username) }));
    handleToggle();
  };

  return (
    <div ref={popupRef} className="z-50 h-10 w-full rounded relative border border-gray-300">
      <Button
        onClick={handleToggle}
        className="flex justify-between items-center gap-4 text-black p-1 rounded-none w-full cursor-pointer h-full shadow-sm shadow-gray-200 pl-2"
      >
        <div className="text-[12px] md:text-sm font-semibold">{dataSelect ?? t('Chọn')}</div>
        <div className="">
          <Icon
            name="icon-up"
            width={14}
            height={14}
            className={`transition-transform duration-200 ${open ? 'rotate-180' : 'rotate-0'}`}
          />
        </div>
      </Button>

      {visible && (
        <div
          className={`transition-all duration-200 absolute top-full w-full max-h-[40vh] my-scroll mt-1 z-50 bg-white shadow-sm rounded-lg border border-gray-300 p-2 pt-1 ${
            open ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          }`}
        >
          {data.length === 0 ? (
            <div className="text-gray-400 min-h-20 flex justify-center items-center w-full text-center">
              {t('Không có tài khoản giao dịch')}
            </div>
          ) : (
            data?.map((a, i) => (
              <Button
                key={i}
                onClick={() => handleClick(a)}
                className={`rounded-sm mt-1 ${
                  a.active ? 'text-[var(--color-background)] bg-[var(--color-background-opacity-2)]' : 'text-black'
                } cursor-pointer w-full text-start shadow-none py-2 pl-2 hover:bg-[var(--color-background-opacity-2)] transition text-[12px] md:text-sm`}
              >
                {a.username}
              </Button>
            ))
          )}
        </div>
      )}
    </div>
  );
};

const Modal = ({
  open,
  setOpen,
  dataCurrent,
}: {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  dataCurrent: BootBBRequest;
}) => {
  const { t } = useTranslation();
  const [loading, setLoading] = useState<boolean>(false);

  const handleClick = async () => {
    setLoading(true);
    await createBootBB(dataCurrent)
      .then((data) => {
        setOpen(false);
        toast.success(data.mess);
      })
      .catch((e) => toast.error(e?.response?.data?.detail))
      .finally(() => setLoading(false));
  };

  return (
    <Dialog open={open} onClose={setOpen} className="relative z-100">
      <DialogBackdrop
        transition
        className="fixed inset-0 bg-gray-500/75 transition-opacity data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in"
      />

      <div className="fixed inset-0 z-10 w-screen overflow-y-auto">
        <div className="flex min-h-full items-end justify-center p-4 text-center sm:items-center sm:p-0">
          <DialogPanel
            transition
            className="relative transform overflow-hidden rounded-lg bg-white text-left shadow-xl transition-all data-closed:translate-y-4 data-closed:opacity-0 data-enter:duration-300 data-enter:ease-out data-leave:duration-200 data-leave:ease-in sm:my-8 sm:w-full sm:max-w-2xl data-closed:sm:translate-y-0 data-closed:sm:scale-95"
          >
            <div className="bg-white p-3">
              <div className="mt-3 text-center sm:mt-0 sm:text-left">
                <DialogTitle as="h1" className="text-lg font-semibold text-gray-900 text-center text-[16px]">
                  {t('Bạn xác nhận muốn tạo boot bollinger bands với thông số')}
                </DialogTitle>
                <div className="mt-4 grid grid-cols-2 text-[12px] md:text-[16px]">
                  <div className="">
                    <div className="">{t('Tài khoản theo dõi')}:</div>
                    <div className="font-semibold">{t('Áp dụng cho tất cả TKTD đang có')}</div>
                  </div>
                  <div className="">
                    <div className="">{t('Tài khoản giao dịch')}:</div>
                    <div className="font-semibold">{dataCurrent.acc_transaction}</div>
                  </div>
                  <div className="">
                    <div className="">{t('Trạng thái')}:</div>
                    <div className="font-bold text-[var(--color-background)]">
                      {dataCurrent.start ? t('Hoạt động') : t('Ngừng hoạt động')}
                    </div>
                  </div>
                  <div className="">
                    <div className="">{t('Khung thời gian áp dụng')}:</div>
                    <div className="font-semibold">{dataCurrent.TF}</div>
                  </div>
                  <div className="col-span-2 mt-2">
                    <div className="font-bold">{t('Chỉ báo bollinger bands')}:</div>
                    <div className="grid grid-cols-3">
                      <div className="">
                        <div className="">{t('Số kỳ tính trung bình')}:</div>
                        <div className="font-semibold">{dataCurrent.period}</div>
                      </div>
                      <div className="">
                        <div className="">{t('Độ trễ')} 1:</div>
                        <div className="font-semibold">{dataCurrent.bb1}</div>
                      </div>
                      <div className="">
                        <div className="">{t('Độ trễ')} 2:</div>
                        <div className="font-semibold">{dataCurrent.bb2}</div>
                      </div>
                    </div>
                  </div>
                  <div className="col-span-2 mt-2">
                    <div className="font-bold">{t('Chỉ báo rsi')}:</div>
                    <div className="grid grid-cols-3">
                      <div className="">
                        <div className="">{t('Số kỳ tính trung bình')}:</div>
                        <div className="font-semibold">{dataCurrent.rsi_period}</div>
                      </div>
                      <div className="">
                        <div className="">{t('Đường biên trên')}:</div>
                        <div className="font-semibold">{dataCurrent.rsi_upper}</div>
                      </div>
                      <div className="">
                        <div className="">{t('Đường biên dưới')}:</div>
                        <div className="font-semibold">{dataCurrent.rsi_low}</div>
                      </div>
                    </div>
                  </div>
                  <div className="col-span-2 mt-2">
                    <div className="font-bold">{t('Điều kiện entry thêm')}:</div>
                    <div className="grid grid-cols-3">
                      <div className="">
                        <div className="">{t('Volume cho lệnh đầu tiên')}:</div>
                        <div className="font-semibold">{dataCurrent.volume_start}</div>
                      </div>
                      <div className="">
                        <div className="">{t('Số điểm tối thiểu để entry')}:</div>
                        <div className="font-semibold">{dataCurrent.entry_point}</div>
                      </div>
                      <div className="">
                        <div className="">{t('LN tối thiểu để đóng lệnh')}:</div>
                        <div className="font-semibold">{dataCurrent.profit_close}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-gray-50 p-3 flex flex-row-reverse justify-start items-center gap-2">
              <Button
                isLoading={loading}
                onClick={() => {
                  !loading && handleClick();
                }}
                type="button"
                className="shadow-gray-400 cursor-pointer inline-flex w-full justify-center rounded-sm bg-[var(--color-background)] px-3 py-2 text-sm font-semibold text-white shadow-md sm:w-auto"
              >
                {t('Xác nhận')}
              </Button>
              <Button
                type="button"
                data-autofocus
                onClick={() => setOpen(false)}
                className="shadow-gray-400 cursor-pointer inline-flex w-full justify-center rounded-sm bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-md inset-ring inset-ring-gray-300 hover:bg-gray-50 sm:mt-0 sm:w-auto"
              >
                {t('Hủy')}
              </Button>
            </div>
          </DialogPanel>
        </div>
      </div>
    </Dialog>
  );
};
