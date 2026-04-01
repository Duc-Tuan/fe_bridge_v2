import React, { useEffect, useRef, useState, type Dispatch, type SetStateAction } from 'react';
import ButtonBack from '../../../../components/buttonBack';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useAppInfo } from '../../../../hooks/useAppInfo';
import { getNotificationId } from '../../../Settings/type';
import { PathName } from '../../../../routes/path';
import type { IBootComOne } from './type';
import { Button } from '../../../../components/button';
import Icon from '../../../../assets/icon';
import { Loading } from '../../../../components/loading';
import { SelectAccExness } from '../../components/SelectAccExness';
import { deleteBootComOne, getDetailBootComOne, updateBootComOne } from '../../../../api/boot';
import type { IOptions } from '../../../../types/global';
import CheckBox from '../../../../components/checkBox';
import Selected from '../../../../components/selected';
import { optionStartusBooBB } from '../../type';
import InputNumber from '../../../../components/input';
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react';
import toast from 'react-hot-toast';

const init: IBootComOne = {
  name: 'Boot cào com',
  acc_transaction: undefined,
  start: true,
  start_order: true,
  profit_close: 1,
  profit_close_max: 1000,
  volume_start: 0.01,
  volume_multiplier: 2,
  distance: 1,
  dd: 0,
  volume: 0,
  profit: 0,
  dataSelectAccMonitor: [],
};

function ViewBootDetail({
  setDataAll,
  setIsDetail,
}: {
  setDataAll: React.Dispatch<React.SetStateAction<IBootComOne[]>>;
  setIsDetail: React.Dispatch<React.SetStateAction<boolean>>;
}) {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { dataServerTransaction, serverMonitor, loadingServerMonitor } = useAppInfo();
  const href = window.location.pathname;
  const id = getNotificationId(href, PathName.BOOT_COM_ONE_DETAIL());
  const [data, setData] = useState<IBootComOne>(init);
  const [dataCover, setDataCover] = useState<IBootComOne>(init);
  const [loading, setLoading] = useState<boolean>(false);
  const [edit, setEdit] = useState<boolean>(false);
  const dataInit = useRef<any>(null);
  const [open, setOpen] = useState<boolean>(false);
  const [openDelete, setOpenDelete] = useState<boolean>(false);

  const handleClickBack = () => navigate(PathName.BOOT_COM_ONE);

  useEffect(() => {
    (async () => {
      if (id !== ':id') {
        setLoading(true);
        await getDetailBootComOne(Number(id))
          .then((res) => {
            setData(res);
            setDataCover(res);
            dataInit.current = res;
          })
          .finally(() => setLoading(false));
      }
    })();

    return () => {
      dataInit.current = null;
    };
  }, [id]);

  const groupedOptions = serverMonitor.reduce(
    (acc, item) => {
      const len = item.data?.length || 0;
      if (!acc[len]) acc[len] = [];
      acc[len].push(item);
      return acc;
    },
    {} as Record<number, IOptions[]>,
  );

  const handleStatusBootBB = (data: any) => {
    setDataCover((prev) => ({ ...prev, start: data.value === 1 }));
  };

  const handleClickAccMonitor = (isCheck: boolean, id_acc_monitor: number) => {
    if (isCheck) {
      setDataCover((prev) => ({
        ...prev,
        dataSelectAccMonitor: [
          ...prev?.dataSelectAccMonitor,
          { id: Number(data?.dataSelectAccMonitor?.length) + 1, acc_name: Number(id_acc_monitor) },
        ],
      }));
    } else {
      setDataCover((prev) => ({
        ...prev,
        dataSelectAccMonitor: prev?.dataSelectAccMonitor.filter(
          (i: any) => Number(i?.acc_name) !== Number(id_acc_monitor),
        ),
      }));
    }
  };

  const classInputBorder =
    'text-[12px] md:text-sm border border-gray-300 appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none p-1 rounded w-full h-10 pl-2 shadow-sm shadow-gray-200 focus:outline-none focus:border-[var(--color-background)]';

  return (
    <div className="relative">
      <div className="sticky top-2 left-0 z-60">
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
      </div>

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
                    {dataCover.name}
                  </div>
                </div>
              </div>

              <div className="col-span-3 gap-1 mb-2 px-2 md:px-1">
                <label htmlFor="exness-volume" className="text-[15px] md:text-[16px] font-bold">
                  {t('Thông tin tài khoản áp dụng')}
                </label>

                <div className="w-full grid grid-cols-3 gap-2">
                  <div className="grid grid-cols-2 gap-2 col-span-3">
                    <div className="w-full col-span-1">
                      <label htmlFor="SMA" className="text-[14px] md:text-[15px]">
                        {t('Tài khoản giao dịch')}:
                      </label>
                      <div className="">
                        {!edit ? (
                          <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                            {dataCover.acc_transaction}
                          </div>
                        ) : (
                          <SelectAccExness
                            dataAccTransaction={dataServerTransaction.filter((i) => i.type_acc === 'QUY')}
                            setDataSubmit={setDataCover}
                            dataSelect={dataCover.acc_transaction}
                          />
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
                            {dataCover.start ? t('Hoạt động') : t('Ngừng hoạt động')}
                          </div>
                        ) : (
                          <Selected
                            handle={handleStatusBootBB}
                            options={optionStartusBooBB}
                            className="z-20"
                            init={dataCover.start ? 1 : 0}
                          />
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="w-full col-span-3">
                    <label htmlFor="SMA" className="text-[14px] md:text-[15px]">
                      {t('Tài khoản theo dõi')}:
                    </label>
                    <div className="font-bold text-[var(--color-background)] text-[12px] md:text-[15px]">
                      {loadingServerMonitor ? (
                        <Loading className="min-h-[30vh]" />
                      ) : (
                        <div className="">
                          <div className="shadow-sm shadow-gray-200 rounded-sm p-2 pt-0 border border-gray-200">
                            <div className="grid grid-cols-2 gap-1 mt-2">
                              {Object.entries(groupedOptions)
                                .sort(([a], [b]) => Number(a) - Number(b))
                                .map(([length, items]) => {
                                  return (
                                    <div key={length} className="bg-white p-1">
                                      <div className="font-semibold mb-2 text-sm md:text-base border-b pb-2 border-gray-200">
                                        {t('Các dãy')} {length}
                                      </div>
                                      <div className="grid xl:grid-cols-2 grid-cols-1 gap-1">
                                        {items.map((item: IOptions, idx: number) => {
                                          return (
                                            <CheckBox
                                              disabled={!edit}
                                              handle={handleClickAccMonitor}
                                              id={Number(item.value)}
                                              title={item?.value}
                                              key={idx}
                                              init={dataCover?.dataSelectAccMonitor.some(
                                                (i) => Number(i.acc_name) === Number(item.value),
                                              )}
                                            />
                                          );
                                        })}
                                      </div>
                                    </div>
                                  );
                                })}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div className="col-span-3 md:col-span-3 flex flex-col justify-center items-start gap-1 mb-2 px-2 md:px-1">
                    <label htmlFor="exness-volume" className="text-[15px] md:text-[16px] font-bold">
                      {t('Điều kiện thêm khi mở lệnh')}
                    </label>

                    <div className="w-full grid md:grid-cols-3 grid-cols-2 gap-2">
                      <div className="w-full col-span-2 md:col-span-1">
                        <label htmlFor="volume_multiplier" className="text-[14px] md:text-[15px]">
                          {t('Hệ số nhân cho volume các lệnh tiếp theo')}:
                        </label>
                        <div className="">
                          {!edit ? (
                            <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                              {dataCover.volume_multiplier}
                            </div>
                          ) : (
                            <InputNumber
                              id="volume_multiplier"
                              type="number"
                              placeholder={t('Hệ số nhân')}
                              value={dataCover.volume_multiplier ?? ''}
                              onChange={(e) =>
                                setDataCover((prev) => ({ ...prev, volume_multiplier: Number(e.target.value) }))
                              }
                              className={`${classInputBorder}`}
                            />
                          )}
                        </div>
                      </div>
                      <div className="col-span-2 grid grid-cols-2 gap-1 ">
                        <div className="w-full col-span-1">
                          <label htmlFor="volumne" className="text-[14px] md:text-[15px]">
                            {t('Volume đầu tiên')}:
                          </label>
                          <div className="">
                            {!edit ? (
                              <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                                {dataCover.volume_start}
                              </div>
                            ) : (
                              <InputNumber
                                id="volumne"
                                type="number"
                                placeholder={t('Volume')}
                                value={dataCover.volume_start ?? ''}
                                onChange={(e) =>
                                  setDataCover((prev) => ({ ...prev, volume_start: Number(e.target.value) }))
                                }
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
                                {dataCover.distance}
                              </div>
                            ) : (
                              <InputNumber
                                id="point"
                                type="number"
                                placeholder={t('Số điểm tối thiểu')}
                                value={dataCover.distance ?? ''}
                                onChange={(e) =>
                                  setDataCover((prev) => ({
                                    ...prev,
                                    distance: Number(e.target.value),
                                  }))
                                }
                                className={`${classInputBorder}`}
                              />
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="col-span-3 flex flex-col justify-start items-start gap-1 mb-2 px-2 md:px-1">
                    <label htmlFor="exness-volume" className="text-[15px] md:text-[16px] font-bold">
                      {t('Điều kiện thêm khi đóng lệnh')}
                    </label>

                    <div className="w-full grid grid-cols-3 gap-2">
                      <div className="w-full col-span-1">
                        <label htmlFor="profit_close_max" className="text-[14px] md:text-[15px]">
                          {t('LN chốt full lệnh')}:
                        </label>
                        <div className="">
                          {!edit ? (
                            <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                              {dataCover.profit_close_max}
                            </div>
                          ) : (
                            <InputNumber
                              id="profit_close_max"
                              type="number"
                              placeholder={t('LN chốt full lệnh')}
                              value={dataCover.profit_close_max ?? ''}
                              onChange={(e) =>
                                setDataCover((prev) => ({ ...prev, profit_close_max: Number(e.target.value) }))
                              }
                              className={`${classInputBorder}`}
                            />
                          )}
                        </div>
                      </div>
                      <div className="w-full col-span-1">
                        <label htmlFor="profit_close" className="text-[14px] md:text-[15px]">
                          {t('LN chốt lệnh theo TKTD')}:
                        </label>
                        <div className="">
                          {!edit ? (
                            <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                              {dataCover.profit_close}
                            </div>
                          ) : (
                            <InputNumber
                              id="profit_close"
                              type="number"
                              placeholder={t('LN chốt full lệnh')}
                              value={dataCover.profit_close ?? ''}
                              onChange={(e) =>
                                setDataCover((prev) => ({ ...prev, profit_close: Number(e.target.value) }))
                              }
                              className={`${classInputBorder}`}
                            />
                          )}
                        </div>
                      </div>
                      <div className="w-full col-span-1">
                        <label htmlFor="max_lo" className="text-[14px] md:text-[15px]">
                          {t('Số lô tối đa được phép GD')}:
                        </label>
                        <div className="">
                          {!edit ? (
                            <div className="h-10 flex justify-between items-center gap-4 text-black p-1 rounded-none w-full font-semibold border border-gray-200 pl-2">
                              {dataCover.max_lo}
                            </div>
                          ) : (
                            <InputNumber
                              id="max_lo"
                              type="number"
                              placeholder={t('Số lô tối đa được phép GD')}
                              value={dataCover.max_lo ?? ''}
                              onChange={(e) => setDataCover((prev) => ({ ...prev, max_lo: Number(e.target.value) }))}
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
        dataSend={dataCover}
        setDataInit={setData}
        setDataAll={setDataAll}
        setData={setDataCover}
      />

      <ModalDelete
        open={openDelete}
        setOpen={setOpenDelete}
        dataCurrent={data}
        setDataAll={setDataAll}
        setIsDetail={setIsDetail}
      />
    </div>
  );
}

export default ViewBootDetail;

const Modal = ({
  open,
  setOpen,
  dataCurrent,
  dataSend,
  setDataAll,
  setData,
  setDataInit,
}: {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  dataCurrent: IBootComOne;
  dataSend: IBootComOne;
  setDataAll: React.Dispatch<React.SetStateAction<IBootComOne[]>>;
  setData: React.Dispatch<React.SetStateAction<IBootComOne>>;
  setDataInit: React.Dispatch<React.SetStateAction<IBootComOne>>;
}) => {
  const { t } = useTranslation();
  const [loading, setLoading] = useState<boolean>(false);

  const handleClick = async () => {
    setLoading(true);
    await updateBootComOne(dataSend)
      .then((res) => {
        setOpen(false);
        setDataAll((prev) =>
          prev.map((i) => {
            if (i.id === dataCurrent.id) {
              return {
                ...i,
                totalSelectAccMonitor: dataSend.dataSelectAccMonitor.length,
                start: dataSend.start,
                acc_transaction: dataSend.acc_transaction,
              } as any;
            }
            return i;
          }),
        );
        setDataInit(dataSend);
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
                    <div className="font-semibold">
                      {dataCurrent.dataSelectAccMonitor.length} {t('tài khoản')}
                    </div>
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

                  <div className="col-span-2 mt-2">
                    <div className="font-bold">{t('Điều kiện khi mở lệnh')}:</div>
                    <div className="grid grid-cols-3">
                      <div className="">
                        <div className="">{t('Volume cho lệnh đầu tiên')}:</div>
                        <div className="font-semibold">{dataCurrent.volume_start}</div>
                      </div>
                      <div className="">
                        <div className="">{t('Hệ số nhân volumne')}:</div>
                        <div className="font-semibold">{dataCurrent.volume_multiplier}</div>
                      </div>
                      <div className="">
                        <div className="">{t('Số điểm entry')}:</div>
                        <div className="font-semibold">{dataCurrent.distance}</div>
                      </div>
                    </div>
                  </div>

                  <div className="col-span-2 mt-2">
                    <div className="font-bold">{t('Điều kiện khi đóng lệnh')}:</div>
                    <div className="grid grid-cols-3">
                      <div className="">
                        <div className="">{t('Chốt full theo tài khoản')}:</div>
                        <div className="font-semibold">{dataCurrent.profit_close_max}</div>
                      </div>
                      <div className="">
                        <div className="">{t('Chốt theo TKTD')}:</div>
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
                onClick={() => {
                  setOpen(false);
                  setData(dataCurrent);
                }}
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
  dataCurrent: IBootComOne;
  setDataAll: React.Dispatch<React.SetStateAction<IBootComOne[]>>;
  setIsDetail: React.Dispatch<React.SetStateAction<boolean>>;
}) => {
  const { t } = useTranslation();
  const [loading, setLoading] = useState<boolean>(false);

  const handleClick = async () => {
    setLoading(true);
    await deleteBootComOne({ id: Number(dataCurrent.id) })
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
                  {t('Xóa boot cào com')}
                </DialogTitle>
                <div className="mt-4 text-[12px] md:text-[16px]">
                  {t('Bạn xác nhận muốn xóa boot cào com có mã')} {dataCurrent.id}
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
