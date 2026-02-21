import ButtonBack from '../../../components/buttonBack';
import { useNavigate } from 'react-router-dom';
import { PathName } from '../../../routes/path';
import { useTranslation } from 'react-i18next';
import { getNotificationId } from '../../Settings/type';
import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from 'react';
import {
  createRoundsBootBB,
  deleteBootBB,
  deleteRoundsBootBB,
  getDetailBootBB,
  updateBootBB,
  updateRoundsBootBB,
  type BootBBRequest,
  type RoundsBootBB,
} from '../../../api/boot';
import { initData, optionStartusBooBB, optionTFBooBB, type IData } from '../type';
import { Button } from '../../../components/button';
import Icon from '../../../assets/icon';
import { SelectAccExness } from './SetupBootBB';
import { useAppInfo } from '../../../hooks/useAppInfo';
import Selected from '../../../components/selected';
import InputNumber from '../../../components/input';
import { Loading } from '../../../components/loading';
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react';
import toast from 'react-hot-toast';
import TooltipNavigate from '../../../layouts/TooltipNavigate';

function ViewDetaiBootBB({
  setDataAll,
  setIsDetail,
}: {
  setDataAll: React.Dispatch<React.SetStateAction<IData[]>>;
  setIsDetail: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { dataServerTransaction } = useAppInfo();
  const href = window.location.pathname;
  const id = getNotificationId(href, PathName.BOOT_BB_DETAIL());
  const [data, setData] = useState<BootBBRequest>(initData);
  const [loading, setLoading] = useState<boolean>(false);
  const [edit, setEdit] = useState<boolean>(false);
  const dataInit = useRef<any>(null);
  const [open, setOpen] = useState<boolean>(false);
  const [openDelete, setOpenDelete] = useState<boolean>(false);
  const [openRounds, setOpenRounds] = useState<boolean>(false);

  const handleClickBack = () => navigate(PathName.BOOT_BB);

  const [roundsBoot, setRoundsBoot] = useState<RoundsBootBB[]>([]);

  useEffect(() => {
    (async () => {
      if (id !== ':id') {
        setLoading(true);
        await getDetailBootBB(Number(id))
          .then((res) => {
            setData(res);
            const dataNew = res.dataRounds.map((i: any) => ({...i, boot_id_bb: Number(id)}))
            setRoundsBoot(dataNew);
            dataInit.current = res;
          })
          .finally(() => setLoading(false));
      }
    })();

    return () => {
      dataInit.current = null;
    };
  }, [id]);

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

  const classInputBorder =
    'text-[12px] md:text-sm border border-gray-300 appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none p-1 rounded w-full h-10 pl-2 shadow-sm shadow-gray-200 focus:outline-none focus:border-[var(--color-background)]';

  return (
    <div className="relative">
      <ButtonBack
        handleClick={handleClickBack}
        componentSp={
          <>
            <div className="flex justify-start items-center gap-1 bg-white p-1 shadow">
              <div className="text-[12px] md:text-[16px]">{t('Mã')}:</div>
              <div className="text-[12px] md:text-[16px] font-bold">{id !== ':id' ? id : '...'}</div>
            </div>
            {id !== ':id' && (
              <div className="flex justify-between items-center gap-2">
                <Button
                  onClick={() => {
                    setOpenDelete(true);
                  }}
                  className={`bg-red-500 ml-1 p-0.5 py-1.5 px-2 md:text-[16px] text-[12px] cursor-pointer shadow-sm shadow-gray-400 rounded-sm flex justify-start items-center gap-1 font-semibold`}
                >
                  <Icon name="icon-delete" className="w-4 h-4" />
                  <span>{t('Xóa thông số')}</span>
                </Button>
                <Button
                  onClick={() => {
                    if (edit) {
                      setData(dataInit.current);
                    }
                    setEdit(!edit);
                  }}
                  className={`bg-[var(--color-background)] ml-1 p-0.5 py-1.5 px-2 md:text-[16px] text-[12px] cursor-pointer shadow-sm shadow-gray-400 rounded-sm flex justify-start items-center gap-1 font-semibold`}
                >
                  {!edit ? (
                    <>
                      <Icon name="icon-edit-v2" className="w-4 h-4" />
                      <span>{t('Cập nhập thông tin')}</span>
                    </>
                  ) : (
                    <>
                      <Icon name="icon-eye" className="w-4 h-4" />
                      <span>{t('Xem thông tin')}</span>
                    </>
                  )}
                </Button>
              </div>
            )}
          </>
        }
      />
      <section className="mt-5">
        {loading ? (
          <Loading />
        ) : (
          <div className="">
            <div className="grid grid-cols-3 gap-2 w-full">
              <div className="col-span-3 flex justify-center items-start gap-1 px-2 md:px-1">
                <div className="w-full col-span-2 mx-auto">
                  <label htmlFor="name" className="text-[15px] md:text-[16px] font-bold">
                    {t('Tên chiến lược')}:
                  </label>
                  <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                    {data.name}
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
                      {!edit ? (
                        <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                          {data.acc_transaction}
                        </div>
                      ) : (
                        <SelectAccExness
                          dataAccTransaction={dataServerTransaction.filter((i) => i.type_acc === 'BOOT_STRATEGY')}
                          setDataSubmit={setData}
                          dataSelect={data.acc_transaction}
                        />
                      )}
                    </div>
                  </div>
                  <div className="w-full col-span-1">
                    <label htmlFor="bb2" className="text-[14px] md:text-[15px]">
                      {t('Khung thời gian')}:
                    </label>
                    <div className="">
                      {!edit ? (
                        <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                          {data.TF}
                        </div>
                      ) : (
                        <Selected handle={handleTFBootBB} options={optionTFBooBB} className="z-30" init={data.TF} />
                      )}
                    </div>
                  </div>
                  <div className="w-full col-span-1">
                    <label htmlFor="bb1" className="text-[14px] md:text-[15px]">
                      {t('Trạng thái')}:
                    </label>
                    <div className="">
                      {!edit ? (
                        <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                          {data.start ? t('Hoạt động') : t('Ngừng hoạt động')}
                        </div>
                      ) : (
                        <Selected
                          handle={handleStatusBootBB}
                          options={optionStartusBooBB}
                          className="z-20"
                          init={data.start ? 1 : 0}
                        />
                      )}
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
                      {!edit ? (
                        <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                          {data.period}
                        </div>
                      ) : (
                        <InputNumber
                          id="SMA"
                          type="number"
                          placeholder={t('Số kỳ')}
                          value={data.period ?? ''}
                          onChange={(e) => setData((prev) => ({ ...prev, period: Number(e.target.value) }))}
                          className={`${classInputBorder}`}
                        />
                      )}
                    </div>
                  </div>
                  <div className="w-full">
                    <label htmlFor="bb1" className="text-[14px] md:text-[15px]">
                      {t('Độ trễ')} 1 :
                    </label>
                    <div className="">
                      {!edit ? (
                        <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                          {data.bb1}
                        </div>
                      ) : (
                        <InputNumber
                          id="bb1"
                          type="number"
                          placeholder={t('Độ trễ 1')}
                          value={data.bb1 ?? ''}
                          onChange={(e) => setData((prev) => ({ ...prev, bb1: Number(e.target.value) }))}
                          className={`${classInputBorder}`}
                        />
                      )}
                    </div>
                  </div>
                  <div className="w-full">
                    <label htmlFor="bb2" className="text-[14px] md:text-[15px]">
                      {t('Độ trễ')} 2 :
                    </label>
                    <div className="">
                      {!edit ? (
                        <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                          {data.bb2}
                        </div>
                      ) : (
                        <InputNumber
                          id="bb2"
                          type="number"
                          placeholder={t('Độ trễ 2')}
                          value={data.bb2 ?? ''}
                          onChange={(e) => setData((prev) => ({ ...prev, bb2: Number(e.target.value) }))}
                          className={`${classInputBorder}`}
                        />
                      )}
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
                        {!edit ? (
                          <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                            {data.LN_percent_hole_original_account}
                          </div>
                        ) : (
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
                        )}
                      </div>
                    </div>
                    <div className="w-full col-span-2 md:col-span-1">
                      <label htmlFor="original_account" className="text-[14px] md:text-[15px]">
                        {t('Vốn ban đầu cảu tài khoản')}:
                      </label>
                      <div className="">
                        {!edit ? (
                          <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                            {data.original_account}
                          </div>
                        ) : (
                          <InputNumber
                            id="original_account"
                            type="number"
                            placeholder={t('Vốn')}
                            value={data.original_account ?? ''}
                            onChange={(e) => setData((prev) => ({ ...prev, original_account: Number(e.target.value) }))}
                            className={`${classInputBorder}`}
                          />
                        )}
                      </div>
                    </div>
                    <div className="w-full col-span-2 md:col-span-1">
                      <label htmlFor="percent_decline_interest" className="text-[14px] md:text-[15px]">
                        {t('Sụt giảm so với lợi nhuận (%)')}:
                      </label>
                      <div className="">
                        {!edit ? (
                          <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                            {data.percent_decline_interest}
                          </div>
                        ) : (
                          <InputNumber
                            id="percent_decline_interest"
                            type="number"
                            placeholder={t('Sụt giảm')}
                            value={data.percent_decline_interest ?? ''}
                            onChange={(e) =>
                              setData((prev) => ({ ...prev, percent_decline_interest: Number(e.target.value) }))
                            }
                            className={`${classInputBorder}`}
                          />
                        )}
                      </div>
                    </div>
                    <div className="w-full col-span-2 md:col-span-1">
                      <label htmlFor="LN_percent_hole_original_account" className="text-[14px] md:text-[15px]">
                        {t('Lỗ so với tài khoản gốc (%)')}:
                      </label>
                      <div className="">
                        {!edit ? (
                          <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                            {data.LN_percent_hole_original_account}
                          </div>
                        ) : (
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
                        )}
                      </div>
                    </div>

                    <div className="w-full col-span-2 md:col-span-1">
                      <label htmlFor="original_account_rsi_upper" className="text-[14px] md:text-[15px]">
                        {t('Rsi đường biên trên')}:
                      </label>
                      <div className="">
                        {!edit ? (
                          <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                            {data.original_account_rsi_upper}
                          </div>
                        ) : (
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
                        )}
                      </div>
                    </div>
                    <div className="w-full col-span-2 md:col-span-1">
                      <label htmlFor="original_account_rsi_low" className="text-[14px] md:text-[15px]">
                        {t('Rsi đường biên dưới')}:
                      </label>
                      <div className="">
                        {!edit ? (
                          <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                            {data.original_account_rsi_low}
                          </div>
                        ) : (
                          <InputNumber
                            id="original_account_rsi_low"
                            type="number"
                            placeholder={t('Rsi đường biên trên')}
                            value={data.original_account_rsi_low ?? ''}
                            onChange={(e) =>
                              setData((prev) => ({ ...prev, original_account_rsi_low: Number(e.target.value) }))
                            }
                            className={`${classInputBorder}`}
                          />
                        )}
                      </div>
                    </div>
                    <div className="w-full col-span-2 md:col-span-1">
                      <label htmlFor="original_account_entry_point" className="text-[14px] md:text-[15px]">
                        {t('Số điểm tối thiểu để entry')}:
                      </label>
                      <div className="">
                        {!edit ? (
                          <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                            {data.original_account_entry_point}
                          </div>
                        ) : (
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
                        )}
                      </div>
                    </div>
                    <div className="w-full col-span-2 md:col-span-1">
                      <label htmlFor="original_account_lot_spacing" className="text-[14px] md:text-[15px]">
                        {t('K/c điểm vào giữa các lô')}:
                      </label>
                      <div className="">
                        {!edit ? (
                          <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                            {data.original_account_lot_spacing}
                          </div>
                        ) : (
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
                        )}
                      </div>
                    </div>

                    <div className="w-full col-span-2 md:col-span-1">
                      <label htmlFor="time_h_reset_trade" className="text-[14px] md:text-[15px]">
                        {t('Thời gian reset giao dịch - giờ')}:
                      </label>
                      <div className="">
                        {!edit ? (
                          <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                            {data.time_h_reset_trade}
                          </div>
                        ) : (
                          <InputNumber
                            id="time_h_reset_trade"
                            type="number"
                            placeholder={t('Nhập giờ')}
                            value={data.time_h_reset_trade ?? ''}
                            onChange={(e) =>
                              setData((prev) => ({ ...prev, time_h_reset_trade: Number(e.target.value) }))
                            }
                            className={`${classInputBorder}`}
                          />
                        )}
                      </div>
                    </div>
                    <div className="w-full col-span-2 md:col-span-1">
                      <label htmlFor="time_s_reset_trade" className="text-[14px] md:text-[15px]">
                        {t('Thời gian reset giao dịch - phút')}:
                      </label>
                      <div className="">
                        {!edit ? (
                          <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                            {data.time_s_reset_trade}
                          </div>
                        ) : (
                          <InputNumber
                            id="time_s_reset_trade"
                            type="number"
                            placeholder={t('Nhập phút')}
                            value={data.time_s_reset_trade ?? ''}
                            onChange={(e) =>
                              setData((prev) => ({ ...prev, time_s_reset_trade: Number(e.target.value) }))
                            }
                            className={`${classInputBorder}`}
                          />
                        )}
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
                        {!edit ? (
                          <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                            {data.status_PNLmax_candle ? t('Hoạt động') : t('Ngưng hoạt động')}
                          </div>
                        ) : (
                          <Selected
                            handle={handlevolumeMultiplierBootBB}
                            options={optionStartusBooBB}
                            className="z-12"
                            init={data.status_PNLmax_candle ? 1 : 0}
                          />
                        )}
                      </div>
                    </div>
                    <div className="w-full col-span-2 md:col-span-1">
                      <label htmlFor="volume_multiplier" className="text-[14px] md:text-[15px]">
                        {t('Hệ số nhân cho volume các lệnh tiếp theo')}:
                      </label>
                      <div className="">
                        {!edit ? (
                          <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                            {data.volume_multiplier}
                          </div>
                        ) : (
                          <InputNumber
                            id="volume_multiplier"
                            type="number"
                            placeholder={t('Hệ số nhân')}
                            value={data.volume_multiplier ?? ''}
                            onChange={(e) =>
                              setData((prev) => ({ ...prev, volume_multiplier: Number(e.target.value) }))
                            }
                            className={`${classInputBorder}`}
                          />
                        )}
                      </div>
                    </div>
                    <div className="w-full col-span-2 md:col-span-1">
                      <label htmlFor="max_lo" className="text-[14px] md:text-[15px]">
                        {t('Số lô tối đa cho từng thước')}:
                      </label>
                      <div className="">
                        {!edit ? (
                          <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                            {data.max_lo}
                          </div>
                        ) : (
                          <InputNumber
                            id="max_lo"
                            type="number"
                            placeholder={t('Số lô tối đa')}
                            value={data.max_lo ?? ''}
                            onChange={(e) => setData((prev) => ({ ...prev, max_lo: Number(e.target.value) }))}
                            className={`${classInputBorder}`}
                          />
                        )}
                      </div>
                    </div>
                    <div className="w-full col-span-2 md:col-span-1">
                      <label htmlFor="lot_spacing" className="text-[14px] md:text-[15px]">
                        {t('Khoảng cách điểm vào lệnh giữa lô sau và lô mới vào lệnh')}:
                      </label>
                      <div className="">
                        {!edit ? (
                          <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                            {data.lot_spacing}
                          </div>
                        ) : (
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
                        )}
                      </div>
                    </div>

                    <div className="col-span-2 grid grid-cols-3 gap-1">
                      <div className="col-span-3 md:col-span-2 grid grid-cols-2 gap-1">
                        <div className="w-full col-span-1">
                          <label htmlFor="profit_close_max" className="text-[14px] md:text-[15px]">
                            {t('Vào lô lần lượt TKTD')}:
                          </label>
                          <div className="">
                            {!edit ? (
                              <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                                {data.status_enter_in_turn ? t('Hoạt động') : t('Ngưng hoạt động')}
                              </div>
                            ) : (
                              <Selected
                                handle={handleSendLoBootBB}
                                options={optionStartusBooBB}
                                init={data.status_enter_in_turn ? 1 : 0}
                              />
                            )}
                          </div>
                        </div>
                        <div className="w-full col-span-1">
                          <label htmlFor="profit_close_max" className="text-[14px] md:text-[15px]">
                            {t('Vào lô 1 chiều')}:
                          </label>
                          <div className="">
                            {!edit ? (
                              <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                                {data.status_one_way_lot ? t('Hoạt động') : t('Ngưng hoạt động')}
                              </div>
                            ) : (
                              <Selected
                                handle={handlestatusonewaylotBootBB}
                                options={optionStartusBooBB}
                                init={data.status_one_way_lot ? 1 : 0}
                              />
                            )}
                          </div>
                        </div>
                      </div>
                      <div className="w-full col-span-3 md:col-span-1">
                        <label htmlFor="max_rounds" className="text-[14px] md:text-[15px]">
                          {t('Số vòng chạy')}:
                        </label>
                        <div className="">
                          {!edit ? (
                            <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                              {data.max_rounds}
                            </div>
                          ) : (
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
                          )}
                        </div>
                      </div>
                    </div>

                    {/* <div className="col-span-2 grid grid-cols-2 gap-1 ">
                      <div className="w-full col-span-1">
                        <label htmlFor="profit_close_max" className="text-[14px] md:text-[15px]">
                          {t('Vào lô lần lượt TKTD')}:
                        </label>
                        <div className="">
                          {!edit ? (
                            <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                              {data.status_enter_in_turn ? t('Hoạt động') : t('Ngưng hoạt động')}
                            </div>
                          ) : (
                            <Selected
                              handle={handleSendLoBootBB}
                              options={optionStartusBooBB}
                              init={data.status_enter_in_turn ? 1 : 0}
                            />
                          )}
                        </div>
                      </div>
                      <div className="w-full col-span-1">
                        <label htmlFor="profit_close_max" className="text-[14px] md:text-[15px]">
                          {t('Vào lô 1 chiều')}:
                        </label>
                        <div className="">
                          {!edit ? (
                            <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                              {data.status_one_way_lot ? t('Hoạt động') : t('Ngưng hoạt động')}
                            </div>
                          ) : (
                            <Selected
                              handle={handlestatusonewaylotBootBB}
                              options={optionStartusBooBB}
                              init={data.status_one_way_lot ? 1 : 0}
                            />
                          )}
                        </div>
                      </div>
                    </div> */}
                    <div className="col-span-2 grid md:grid-cols-3 grid-cols-2 gap-1 ">
                      <div className="w-full col-span-1">
                        <label htmlFor="volumne" className="text-[14px] md:text-[15px]">
                          {t('Volume đầu tiên')}:
                        </label>
                        <div className="">
                          {!edit ? (
                            <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                              {data.volume_start}
                            </div>
                          ) : (
                            <InputNumber
                              id="volumne"
                              type="number"
                              placeholder={t('Volume')}
                              value={data.volume_start ?? ''}
                              onChange={(e) => setData((prev) => ({ ...prev, volume_start: Number(e.target.value) }))}
                              className={`${classInputBorder}`}
                            />
                          )}
                        </div>
                      </div>
                      <div className="w-full">
                        <label htmlFor="point" className="text-[14px] md:text-[15px]">
                          {t('Số điểm tối thiểu để entry')}:
                        </label>
                        <div className="">
                          {!edit ? (
                            <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                              {data.entry_point}
                            </div>
                          ) : (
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
                          )}
                        </div>
                      </div>
                      <div className="w-full md:col-span-1 col-span-2">
                        <label htmlFor="number_of_trades_open_orders" className="text-[14px] md:text-[15px]">
                          {t('Số nến áp dụng sau khi đã có lệnh(Lệnh cùng chiều)')}:
                        </label>
                        <div className="">
                          {!edit ? (
                            <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                              {data.number_of_trades_open_orders}
                            </div>
                          ) : (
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
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-span-3 md:col-span-3 flex flex-col justify-center items-start gap-1 mb-2 px-2 md:px-1">
                  <div className="flex justify-start items-center gap-2">
                    <label htmlFor="exness-volume" className="text-[15px] md:text-[16px] font-bold">
                      {t('Thông số mỗi vòng')}
                    </label>
                    {edit && (
                      <TooltipNavigate
                        handle={() => setOpenRounds(true)}
                        iconName="icon-more-v2"
                        path="#"
                        title="Bộ lọc"
                        className="w-[28px] md:w-[30px] h-[22px] md:h-[24px] flex justify-center items-center"
                      />
                    )}
                  </div>

                  <div className="w-full">
                    <div className="">
                      <label htmlFor="RSI" className="text-[14px] md:text-[15px] font-bold">
                        {t('Vòng 1')}:
                      </label>

                      <div className="w-full grid grid-cols-3 gap-2">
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
                        <div className="w-full col-span-2 md:col-span-1">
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
                        <div className="w-full col-span-3 md:col-span-1">
                          <label htmlFor="max_lo_v1" className="text-[14px] md:text-[15px]">
                            {t('Max lô')}:
                          </label>
                          <div className="">
                            <InputNumber
                              id="max_lo_v1"
                              type="number"
                              placeholder={t('Max lo')}
                              value={data.max_lo}
                              disabled
                              className={`${classInputBorder}`}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                    {roundsBoot.map((i, idx) => (
                      <div className="" key={idx}>
                        <label htmlFor="RSI" className="text-[14px] md:text-[15px] font-bold">
                          {t('Vòng')} {idx + 2}:
                        </label>

                        <div className="w-full grid grid-cols-3 gap-2">
                          <div className="w-full col-span-1">
                            <label htmlFor="volume_start_rounds" className="text-[14px] md:text-[15px]">
                              {t('Volume đầu tiên')}:
                            </label>
                            <div className="">
                              <InputNumber
                                id="volume_start_rounds"
                                type="number"
                                placeholder={t('Volume')}
                                value={i.volume_start_rounds ?? ''}
                                disabled
                                className={`${classInputBorder}`}
                              />
                            </div>
                          </div>
                          <div className="w-full col-span-2 md:col-span-1">
                            <label htmlFor="volume_multiplier_rounds" className="text-[14px] md:text-[15px]">
                              {t('Hệ số nhân của từng lô')}:
                            </label>
                            <div className="">
                              <InputNumber
                                id="volume_multiplier_rounds"
                                type="number"
                                placeholder={t('Hệ số nhân')}
                                value={i.volume_multiplier_rounds ?? ''}
                                disabled
                                className={`${classInputBorder}`}
                              />
                            </div>
                          </div>
                          <div className="w-full col-span-3 md:col-span-1">
                            <label htmlFor="max_lo_v1" className="text-[14px] md:text-[15px]">
                              {t('Max lô')}:
                            </label>
                            <div className="">
                              <InputNumber
                                id="max_lo_v1"
                                type="number"
                                placeholder={t('Max lo')}
                                value={i.max_lo}
                                disabled
                                className={`${classInputBorder}`}
                              />
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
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
                        {!edit ? (
                          <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                            {data.rsi_period}
                          </div>
                        ) : (
                          <InputNumber
                            id="RSI"
                            type="number"
                            placeholder={t('Số kỳ')}
                            value={data.rsi_period ?? ''}
                            onChange={(e) => setData((prev) => ({ ...prev, rsi_period: Number(e.target.value) }))}
                            className={`${classInputBorder}`}
                          />
                        )}
                      </div>
                    </div>
                    <div className="w-full">
                      <label htmlFor="rsi_upper" className="text-[14px] md:text-[15px]">
                        {t('Đường biên trên')}:
                      </label>
                      <div className="">
                        {!edit ? (
                          <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                            {data.rsi_upper}
                          </div>
                        ) : (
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
                        )}
                      </div>
                    </div>
                    <div className="w-full">
                      <label htmlFor="rsi_low" className="text-[14px] md:text-[15px]">
                        {t('Đường biên trên')}:
                      </label>
                      <div className="">
                        {!edit ? (
                          <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                            {data.rsi_low}
                          </div>
                        ) : (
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
                        )}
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
                        {!edit ? (
                          <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                            {data.profit_close_max}
                          </div>
                        ) : (
                          <InputNumber
                            id="profit_close_max"
                            type="number"
                            placeholder={t('LN chốt full lệnh')}
                            value={data.profit_close_max ?? ''}
                            onChange={(e) => setData((prev) => ({ ...prev, profit_close_max: Number(e.target.value) }))}
                            className={`${classInputBorder}`}
                          />
                        )}
                      </div>
                    </div>

                    <div className="w-full col-span-2">
                      <label htmlFor="profit_close" className="text-[14px] md:text-[15px]">
                        {t('LN chốt lệnh theo TKTD')}:
                      </label>
                      <div className="">
                        {!edit ? (
                          <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                            {data.profit_close}
                          </div>
                        ) : (
                          <InputNumber
                            id="profit_close"
                            type="number"
                            placeholder={t('LN chốt full lệnh')}
                            value={data.profit_close ?? ''}
                            onChange={(e) => setData((prev) => ({ ...prev, profit_close: Number(e.target.value) }))}
                            className={`${classInputBorder}`}
                          />
                        )}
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
                      <div className="col-span-2">
                        <label htmlFor="Asian_Session_time_h_status" className="text-[14px] md:text-[15px]">
                          {t('Thời gian bắt đầu - giờ')}:
                        </label>
                        <div className="">
                          {!edit ? (
                            <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                              {data.Asian_Session_time_h_status}
                            </div>
                          ) : (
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
                          )}
                        </div>
                      </div>
                      <div className="col-span-2">
                        <label htmlFor="Asian_Session_time_s_status" className="text-[14px] md:text-[15px]">
                          {t('Thời gian bắt đầu - phút')}:
                        </label>
                        <div className="">
                          {!edit ? (
                            <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                              {data.Asian_Session_time_s_status}
                            </div>
                          ) : (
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
                          )}
                        </div>
                      </div>
                      <div className="col-span-2">
                        <label htmlFor="Asian_Session_time_h_end" className="text-[14px] md:text-[15px]">
                          {t('Thời gian kết thúc - giờ')}:
                        </label>
                        <div className="">
                          {!edit ? (
                            <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                              {data.Asian_Session_time_h_end}
                            </div>
                          ) : (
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
                          )}
                        </div>
                      </div>
                      <div className="col-span-2">
                        <label htmlFor="Asian_Session_time_s_end" className="text-[14px] md:text-[15px]">
                          {t('Thời gian kết thúc - phút')}:
                        </label>
                        <div className="">
                          {!edit ? (
                            <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                              {data.Asian_Session_time_s_end}
                            </div>
                          ) : (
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
                          )}
                        </div>
                      </div>
                      <div className="col-span-2">
                        <label htmlFor="Asian_Session_entry_point" className="text-[14px] md:text-[15px]">
                          {t('Số điểm tối thiệu entry')}:
                        </label>
                        <div className="">
                          {!edit ? (
                            <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                              {data.Asian_Session_entry_point}
                            </div>
                          ) : (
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
                          )}
                        </div>
                      </div>
                      <div className="col-span-2">
                        <label htmlFor="Asian_Session_lot_spacing" className="text-[14px] md:text-[15px]">
                          {t('K/C điểm vào giữa các lô')}:
                        </label>
                        <div className="">
                          {!edit ? (
                            <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                              {data.Asian_Session_lot_spacing}
                            </div>
                          ) : (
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
                          )}
                        </div>
                      </div>
                      <div className="col-span-2">
                        <label htmlFor="Asian_Session_rsi_upper" className="text-[14px] md:text-[15px]">
                          {t('rsi đường biên trên')}:
                        </label>
                        <div className="">
                          {!edit ? (
                            <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                              {data.Asian_Session_rsi_upper}
                            </div>
                          ) : (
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
                          )}
                        </div>
                      </div>
                      <div className="col-span-2">
                        <label htmlFor="Asian_Session_rsi_low" className="text-[14px] md:text-[15px]">
                          {t('rsi đường biên dưới')}:
                        </label>
                        <div className="">
                          {!edit ? (
                            <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                              {data.Asian_Session_rsi_low}
                            </div>
                          ) : (
                            <InputNumber
                              id="Asian_Session_rsi_low"
                              type="number"
                              placeholder={t('rsi đường biên dưới')}
                              value={data.Asian_Session_rsi_low ?? ''}
                              onChange={(e) =>
                                setData((prev) => ({ ...prev, Asian_Session_rsi_low: Number(e.target.value) }))
                              }
                              className={`${classInputBorder}`}
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="w-full">
                    <label htmlFor="exness-volume" className="text-[15px] md:text-[16px] font-semibold">
                      {t('Phiên Âu')}
                    </label>
                    <div className="w-full grid grid-cols-4 md:grid-cols-8 gap-2">
                      <div className="col-span-2">
                        <label htmlFor="European_Session_time_h_status" className="text-[14px] md:text-[15px]">
                          {t('Thời gian bắt đầu - giờ')}:
                        </label>
                        <div className="">
                          {!edit ? (
                            <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                              {data.European_Session_time_h_status}
                            </div>
                          ) : (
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
                          )}
                        </div>
                      </div>
                      <div className="col-span-2">
                        <label htmlFor="European_Session_time_s_status" className="text-[14px] md:text-[15px]">
                          {t('Thời gian bắt đầu - phút')}:
                        </label>
                        <div className="">
                          {!edit ? (
                            <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                              {data.European_Session_time_s_status}
                            </div>
                          ) : (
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
                          )}
                        </div>
                      </div>
                      <div className="col-span-2">
                        <label htmlFor="European_Session_time_h_end" className="text-[14px] md:text-[15px]">
                          {t('Thời gian kết thúc - giờ')}:
                        </label>
                        <div className="">
                          {!edit ? (
                            <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                              {data.European_Session_time_h_end}
                            </div>
                          ) : (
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
                          )}
                        </div>
                      </div>
                      <div className="col-span-2">
                        <label htmlFor="European_Session_time_s_end" className="text-[14px] md:text-[15px]">
                          {t('Thời gian kết thúc - phút')}:
                        </label>
                        <div className="">
                          {!edit ? (
                            <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                              {data.European_Session_time_s_end}
                            </div>
                          ) : (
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
                          )}
                        </div>
                      </div>
                      <div className="col-span-2">
                        <label htmlFor="European_Session_entry_point" className="text-[14px] md:text-[15px]">
                          {t('Số điểm tối thiệu entry')}:
                        </label>
                        <div className="">
                          {!edit ? (
                            <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                              {data.European_Session_entry_point}
                            </div>
                          ) : (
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
                          )}
                        </div>
                      </div>
                      <div className="col-span-2">
                        <label htmlFor="European_Session_lot_spacing" className="text-[14px] md:text-[15px]">
                          {t('K/C điểm vào giữa các lô')}:
                        </label>
                        <div className="">
                          {!edit ? (
                            <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                              {data.European_Session_lot_spacing}
                            </div>
                          ) : (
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
                          )}
                        </div>
                      </div>
                      <div className="col-span-2">
                        <label htmlFor="European_Session_rsi_upper" className="text-[14px] md:text-[15px]">
                          {t('rsi đường biên trên')}:
                        </label>
                        <div className="">
                          {!edit ? (
                            <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                              {data.European_Session_rsi_upper}
                            </div>
                          ) : (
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
                          )}
                        </div>
                      </div>
                      <div className="col-span-2">
                        <label htmlFor="European_Session_rsi_low" className="text-[14px] md:text-[15px]">
                          {t('rsi đường biên dưới')}:
                        </label>
                        <div className="">
                          {!edit ? (
                            <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                              {data.European_Session_rsi_low}
                            </div>
                          ) : (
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
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="w-full">
                    <label htmlFor="exness-volume" className="text-[15px] md:text-[16px] font-semibold">
                      {t('Phiên Mỹ')}
                    </label>
                    <div className="w-full grid grid-cols-4 md:grid-cols-8 gap-2">
                      <div className="col-span-2">
                        <label htmlFor="American_Session_time_h_status" className="text-[14px] md:text-[15px]">
                          {t('Thời gian bắt đầu - giờ')}:
                        </label>
                        <div className="">
                          {!edit ? (
                            <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                              {data.American_Session_time_h_status}
                            </div>
                          ) : (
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
                          )}
                        </div>
                      </div>
                      <div className="col-span-2">
                        <label htmlFor="American_Session_time_s_status" className="text-[14px] md:text-[15px]">
                          {t('Thời gian bắt đầu - phút')}:
                        </label>
                        <div className="">
                          {!edit ? (
                            <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                              {data.American_Session_time_s_status}
                            </div>
                          ) : (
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
                          )}
                        </div>
                      </div>
                      <div className="col-span-2">
                        <label htmlFor="American_Session_time_h_end" className="text-[14px] md:text-[15px]">
                          {t('Thời gian kết thúc - giờ')}:
                        </label>
                        <div className="">
                          {!edit ? (
                            <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                              {data.American_Session_time_h_end}
                            </div>
                          ) : (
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
                          )}
                        </div>
                      </div>
                      <div className="col-span-2">
                        <label htmlFor="American_Session_time_s_end" className="text-[14px] md:text-[15px]">
                          {t('Thời gian kết thúc - phút')}:
                        </label>
                        <div className="">
                          {!edit ? (
                            <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                              {data.American_Session_time_s_end}
                            </div>
                          ) : (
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
                          )}
                        </div>
                      </div>
                      <div className="col-span-2">
                        <label htmlFor="American_Session_entry_point" className="text-[14px] md:text-[15px]">
                          {t('Số điểm tối thiệu entry')}:
                        </label>
                        <div className="">
                          {!edit ? (
                            <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                              {data.American_Session_entry_point}
                            </div>
                          ) : (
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
                          )}
                        </div>
                      </div>
                      <div className="col-span-2">
                        <label htmlFor="American_Session_lot_spacing" className="text-[14px] md:text-[15px]">
                          {t('K/C điểm vào giữa các lô')}:
                        </label>
                        <div className="">
                          {!edit ? (
                            <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                              {data.American_Session_lot_spacing}
                            </div>
                          ) : (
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
                          )}
                        </div>
                      </div>
                      <div className="col-span-2">
                        <label htmlFor="American_Session_rsi_upper" className="text-[14px] md:text-[15px]">
                          {t('rsi đường biên trên')}:
                        </label>
                        <div className="">
                          {!edit ? (
                            <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                              {data.American_Session_rsi_upper}
                            </div>
                          ) : (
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
                          )}
                        </div>
                      </div>
                      <div className="col-span-2">
                        <label htmlFor="American_Session_rsi_low" className="text-[14px] md:text-[15px]">
                          {t('rsi đường biên dưới')}:
                        </label>
                        <div className="">
                          {!edit ? (
                            <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                              {data.American_Session_rsi_low}
                            </div>
                          ) : (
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
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="w-full">
                    <label htmlFor="exness-volume" className="text-[15px] md:text-[16px] font-semibold">
                      {t('Phiên dự phòng')}
                    </label>
                    <div className="w-full grid grid-cols-4 md:grid-cols-8 gap-2">
                      <div className="col-span-2">
                        <label htmlFor="Backup_Session_time_h_status" className="text-[14px] md:text-[15px]">
                          {t('Thời gian bắt đầu - giờ')}:
                        </label>
                        <div className="">
                          {!edit ? (
                            <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                              {data.Backup_Session_time_h_status}
                            </div>
                          ) : (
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
                          )}
                        </div>
                      </div>
                      <div className="col-span-2">
                        <label htmlFor="Backup_Session_time_s_status" className="text-[14px] md:text-[15px]">
                          {t('Thời gian bắt đầu - phút')}:
                        </label>
                        <div className="">
                          {!edit ? (
                            <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                              {data.Backup_Session_time_s_status}
                            </div>
                          ) : (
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
                          )}
                        </div>
                      </div>
                      <div className="col-span-2">
                        <label htmlFor="Backup_Session_time_h_end" className="text-[14px] md:text-[15px]">
                          {t('Thời gian kết thúc - giờ')}:
                        </label>
                        <div className="">
                          {!edit ? (
                            <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                              {data.Backup_Session_time_h_end}
                            </div>
                          ) : (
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
                          )}
                        </div>
                      </div>
                      <div className="col-span-2">
                        <label htmlFor="Backup_Session_time_s_end" className="text-[14px] md:text-[15px]">
                          {t('Thời gian kết thúc - phút')}:
                        </label>
                        <div className="">
                          {!edit ? (
                            <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                              {data.Backup_Session_time_s_end}
                            </div>
                          ) : (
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
                          )}
                        </div>
                      </div>
                      <div className="col-span-2">
                        <label htmlFor="Backup_Session_entry_point" className="text-[14px] md:text-[15px]">
                          {t('Số điểm tối thiệu entry')}:
                        </label>
                        <div className="">
                          {!edit ? (
                            <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                              {data.Backup_Session_entry_point}
                            </div>
                          ) : (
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
                          )}
                        </div>
                      </div>
                      <div className="col-span-2">
                        <label htmlFor="Backup_Session_lot_spacing" className="text-[14px] md:text-[15px]">
                          {t('K/C điểm vào giữa các lô')}:
                        </label>
                        <div className="">
                          {!edit ? (
                            <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                              {data.Backup_Session_lot_spacing}
                            </div>
                          ) : (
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
                          )}
                        </div>
                      </div>
                      <div className="col-span-2">
                        <label htmlFor="Backup_Session_rsi_upper" className="text-[14px] md:text-[15px]">
                          {t('rsi đường biên trên')}:
                        </label>
                        <div className="">
                          {!edit ? (
                            <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                              {data.Backup_Session_rsi_upper}
                            </div>
                          ) : (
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
                          )}
                        </div>
                      </div>
                      <div className="col-span-2">
                        <label htmlFor="Backup_Session_rsi_low" className="text-[14px] md:text-[15px]">
                          {t('rsi đường biên dưới')}:
                        </label>
                        <div className="">
                          {!edit ? (
                            <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                              {data.Backup_Session_rsi_low}
                            </div>
                          ) : (
                            <InputNumber
                              id="Backup_Session_rsi_low"
                              type="number"
                              placeholder={t('rsi đường biên dưới')}
                              value={data.Backup_Session_rsi_low ?? ''}
                              onChange={(e) =>
                                setData((prev) => ({ ...prev, Backup_Session_rsi_low: Number(e.target.value) }))
                              }
                              className={`${classInputBorder}`}
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {edit && (
              <div className="col-span-3 flex justify-end items-center p-2">
                <Button
                  onClick={() => {
                    setOpen(true);
                  }}
                  className={`bg-[var(--color-background)] ml-1 p-0.5 py-1.5 px-4 md:text-[16px] text-[12px] cursor-pointer shadow-sm shadow-gray-400 rounded-sm flex justify-start items-center gap-1 font-semibold`}
                >
                  {t('Cập nhật')}
                </Button>
              </div>
            )}
          </div>
        )}
      </section>

      <Modal
        open={open}
        setOpen={setOpen}
        dataCurrent={data}
        // dataInit={dataInit.current}
        setDataAll={setDataAll}
      />
      <ModalDelete
        open={openDelete}
        setOpen={setOpenDelete}
        dataCurrent={data}
        setDataAll={setDataAll}
        setIsDetail={setIsDetail}
      />

      <ModalAddRounds
        id={Number(id)}
        dataCurrent={roundsBoot}
        open={openRounds}
        setDataAll={setRoundsBoot}
        setOpen={setOpenRounds}
      />
    </div>
  );
}

export default ViewDetaiBootBB;

const Modal = ({
  open,
  setOpen,
  dataCurrent,
  setDataAll,
}: {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  dataCurrent: BootBBRequest;
  setDataAll: React.Dispatch<React.SetStateAction<IData[]>>;
}) => {
  const { t } = useTranslation();
  const [loading, setLoading] = useState<boolean>(false);

  const handleClick = async () => {
    setLoading(true);
    await updateBootBB(dataCurrent)
      .then((res) => {
        setOpen(false);
        setDataAll((prev) =>
          prev.map((i) => {
            if (i.id === dataCurrent.id) {
              return {
                ...i,
                acc_transaction: dataCurrent.acc_transaction,
                start: dataCurrent.start,
                TF: dataCurrent.TF,
              } as any;
            }
            return i;
          }),
        );
        // dataInit = dataCurrent;
        toast.success(res.mess);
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
                  {t('Bạn xác nhận muốn cập nhật boot bollinger bands với thông số')}
                </DialogTitle>
                <div className="mt-4 grid grid-cols-2 text-[12px] md:text-[16px]">
                  <div className="">
                    <div className="">{t('Tài khoản theo dõi')}:</div>
                    <div className="font-semibold">{t('Áp dụng cho tất cả các TKTD')}</div>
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

const ModalDelete = ({
  open,
  setOpen,
  dataCurrent,
  setDataAll,
  setIsDetail,
}: {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  dataCurrent: BootBBRequest;
  setDataAll: React.Dispatch<React.SetStateAction<IData[]>>;
  setIsDetail: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const { t } = useTranslation();
  const [loading, setLoading] = useState<boolean>(false);

  const handleClick = async () => {
    setLoading(true);
    await deleteBootBB({ id: Number(dataCurrent.id) })
      .then((res) => {
        setOpen(false);
        setDataAll((prev) => {
          const dataNew = prev.filter((i) => Number(i.id) !== Number(dataCurrent.id));
          return dataNew;
        });
        setIsDetail(false);
        toast.success(res.mess);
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
                  {t('Xóa boot bollinger bands')}
                </DialogTitle>
                <div className="mt-4 text-[12px] md:text-[16px]">
                  {t('Bạn xác nhận muốn xóa boot bollinger bands có mã')} {dataCurrent.id}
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

const ModalAddRounds = ({
  open,
  setOpen,
  id,
  dataCurrent,
  setDataAll,
}: {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  dataCurrent: RoundsBootBB[];
  id: number;
  setDataAll: Dispatch<SetStateAction<RoundsBootBB[]>>;
}) => {
  const { t } = useTranslation();
  const [loading, setLoading] = useState<boolean>(false);
  const [roundsBoot, setRoundsBoot] = useState<RoundsBootBB[]>([]);

  useEffect(() => {
    setRoundsBoot(dataCurrent)
  }, [dataCurrent])

  useEffect(() => {
    setDataAll(roundsBoot)
  }, [roundsBoot.length])

  useEffect(() => {
    if (!open) {
      setRoundsBoot(dataCurrent)
    }
  }, [open])

  const handleAddRounds = async () => {
    setLoading(true);
    const dataNew = {
      volume_multiplier_rounds: 1,
      volume_start_rounds: 0.01,
      boot_id_bb: Number(id),
      max_lo: 2,
    };

    await createRoundsBootBB(dataNew)
      .then((res) => {
        setRoundsBoot((prev) => [
          ...prev,
          {
            id: res.id,
            ...dataNew,
          },
        ]);
      })
      .catch((e) => {
        console.log(e);
      })
      .finally(() => setLoading(false));
  };

  const handleDeleteRounds = async (id: number) => {
    setLoading(true);

    await deleteRoundsBootBB({ id })
      .then(() => {
        const dataNew = dataCurrent.filter((i) => i.id !== id);
        // setDataAll(dataNew);
        setRoundsBoot(dataNew);
      })
      .catch((e) => {
        console.log(e);
      })
      .finally(() => setLoading(false));
  };

  const handleClick = async () => {
    if (roundsBoot.length === 0) return; 
    setLoading(true)
    await updateRoundsBootBB(roundsBoot).then(() => {
      setDataAll(roundsBoot)
      setOpen(false)
      return toast.success(t("Cặp nhật vòng cho boot bb thành công!"))
    }).catch(e => {
      console.log(e);
    }).finally(() => setLoading(false))
  }

  const classInputBorder =
    'text-[12px] md:text-sm border border-gray-300 appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none p-1 rounded w-full h-10 pl-2 shadow-sm shadow-gray-200 focus:outline-none focus:border-[var(--color-background)]';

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
                <DialogTitle as="h1" className="text-lg font-bold text-gray-900 text-center">
                  {t('Tạo vòng cho boot')}
                </DialogTitle>
                <div className="mt-4">
                  <div className="flex justify-start items-center gap-2">
                    <label htmlFor="exness-volume" className="text-[15px] md:text-[16px] font-bold">
                      {t('Thông số mỗi vòng')}
                    </label>

                    <Button
                      isLoading={loading}
                      onClick={() => {
                        !loading && handleAddRounds();
                      }}
                      type="button"
                      className="shadow-gray-400 cursor-pointer bg-[var(--color-background)] shadow-md w-[28px] md:w-[30px] h-[28px] md:h-[30px] flex justify-center items-center"
                    >
                      <Icon name="icon-add-circle" width={18} height={18} />
                    </Button>
                  </div>
                  <div className="max-h-[40vh] h-[40vh] my-scroll mt-2">
                    {roundsBoot.length === 0 ? (
                      <div className="min-w-[340px] min-h-[30vh] text-gray-400 flex justify-center items-center">
                        {t('Hiện chưa thêm vòng nào')}
                      </div>
                    ) : (
                      roundsBoot.map((i, idx) => (
                        <div className="mt-1" key={idx}>
                          <label htmlFor="RSI" className="text-[14px] md:text-[15px] font-bold block text-left">
                            {t('Vòng')} {idx + 2}:
                          </label>

                          <div className="flex justify-start items-end gap-2 flex-nowrap">
                            <div className="w-full grid grid-cols-3 gap-2">
                              <div className="w-full col-span-1">
                                <label
                                  htmlFor="volume_start_rounds"
                                  className="text-[14px] md:text-[15px] block text-left"
                                >
                                  {t('Volume')}:
                                </label>
                                <div className="">
                                  <InputNumber
                                    id="volume_start_rounds"
                                    type="number"
                                    placeholder={t('Volume')}
                                    value={i.volume_start_rounds ?? ''}
                                    onChange={(e) => {
                                      setRoundsBoot((prev) => {
                                        return prev.map((a) => {
                                          if (a.id === i.id) {
                                            return {
                                              ...a,
                                              volume_start_rounds: Number(e.target.value),
                                            };
                                          }
                                          return a;
                                        });
                                      });
                                    }}
                                    className={`${classInputBorder}`}
                                  />
                                </div>
                              </div>
                              <div className="w-full col-span-1">
                                <label
                                  htmlFor="volume_multiplier_rounds"
                                  className="text-[14px] md:text-[15px] block text-left"
                                >
                                  {t('Hệ số nhân')}:
                                </label>
                                <div className="">
                                  <InputNumber
                                    id="volume_multiplier_rounds"
                                    type="number"
                                    placeholder={t('Hệ số nhân')}
                                    value={i.volume_multiplier_rounds ?? ''}
                                    onChange={(e) => {
                                      setRoundsBoot((prev) => {
                                        return prev.map((a) => {
                                          if (a.id === i.id) {
                                            return {
                                              ...a,
                                              volume_multiplier_rounds: Number(e.target.value),
                                            };
                                          }
                                          return a;
                                        });
                                      });
                                    }}
                                    className={`${classInputBorder}`}
                                  />
                                </div>
                              </div>
                              <div className="w-full col-span-1">
                                <label htmlFor="max_lo_v1" className="text-[14px] md:text-[15px] block text-left">
                                  {t('Max lô')}:
                                </label>
                                <div className="">
                                  <InputNumber
                                    id="max_lo_v1"
                                    type="number"
                                    placeholder={t('Max lô')}
                                    value={i.max_lo ?? ''}
                                    onChange={(e) => {
                                      setRoundsBoot((prev) => {
                                        return prev.map((a) => {
                                          if (a.id === i.id) {
                                            return {
                                              ...a,
                                              max_lo: Number(e.target.value),
                                            };
                                          }
                                          return a;
                                        });
                                      });
                                    }}
                                    className={`${classInputBorder}`}
                                  />
                                </div>
                              </div>
                            </div>
                            <div className="w-10 flex justify-center items-center">
                              <TooltipNavigate
                                handle={() => handleDeleteRounds(i.id ?? idx)}
                                iconName="icon-trash"
                                path="#"
                                title="Xóa vòng"
                                className="w-[28px] md:w-[30px] h-[28px] md:h-[30px] mb-2"
                              />
                            </div>
                          </div>
                        </div>
                      ))
                    )}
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
