import { useMemo, useState, type Dispatch, type SetStateAction } from 'react';
import { useTranslation } from 'react-i18next';
import Selected from '../../../../components/selected';
import { useAppInfo } from '../../../../hooks/useAppInfo';
import { SelectAccExness } from '../../components/SelectAccExness';
import { optionStartusBooBB } from '../../type';
import type { IBootComOne } from './type';
import { Loading } from '../../../../components/loading';
import type { IOptions } from '../../../../types/global';
import CheckBox from '../../../../components/checkBox';
import InputNumber from '../../../../components/input';
import { Button } from '../../../../components/button';
import { Dialog, DialogBackdrop, DialogPanel, DialogTitle } from '@headlessui/react';
import { createBootComOne } from '../../../../api/boot';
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
  max_lo: 10,
  dataSelectAccMonitor: [],
};

function SetupBoot() {
  const { t } = useTranslation();
  const { dataServerTransaction, loadingServerMonitor, serverMonitor } = useAppInfo();
  const [data, setData] = useState<IBootComOne>(init);
  const [open, setOpen] = useState<boolean>(false);

  const handleStatusBootBB = (data: any) => {
    setData((prev) => ({ ...prev, start: data.value === 1 }));
  };

  const groupedOptions = serverMonitor.reduce(
    (acc, item) => {
      const len = item.data?.length || 0;
      if (!acc[len]) acc[len] = [];
      acc[len].push(item);
      return acc;
    },
    {} as Record<number, IOptions[]>,
  );

  const handleClickAccMonitor = (isCheck: boolean, id_acc_monitor: number) => {
    if (isCheck) {
      setData((prev) => ({
        ...prev,
        dataSelectAccMonitor: [
          ...prev?.dataSelectAccMonitor,
          { id: Number(data?.dataSelectAccMonitor?.length) + 1, acc_name: Number(id_acc_monitor) },
        ],
      }));
    } else {
      setData((prev) => ({
        ...prev,
        dataSelectAccMonitor: prev?.dataSelectAccMonitor.filter((i: any) => Number(i?.acc_name) !== Number(id_acc_monitor)),
      }));
    }
  };

  const isSend = useMemo(() => {
    return (
      data.name !== '' &&
      data.acc_transaction !== undefined &&
      data.profit_close_max !== 0 &&
      data.volume_start !== 0 &&
      data.volume_multiplier !== 0 &&
      data.dataSelectAccMonitor.length !== 0
    );
  }, [data]);

  const classInputBorder =
    'text-[12px] md:text-sm border border-gray-300 appearance-none [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none p-1 rounded w-full h-10 pl-2 shadow-sm shadow-gray-200 focus:outline-none focus:border-[var(--color-background)]';

  return (
    <div className="py-2 md:px-2">
      <div className="sticky top-2 flex justify-center items-cente z-100">
        <h1 className="text-center mb-2 font-bold text-base md:text-lg text-[var(--color-background)] bg-white inline-block px-2">
          {t('Tạo thông số boot cào com')}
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
      </div>

      <div className="flex col-span-3 md:col-span-2 flex-col justify-center items-start gap-1 mb-2 px-2 md:px-1">
        <label htmlFor="exness-volume" className="text-[15px] md:text-[16px] font-bold">
          {t('Thông tin tài khoản áp dụng')}
        </label>

        <div className="w-full grid grid-cols-2 gap-2">
          <div className="w-full col-span-1">
            <label htmlFor="SMA" className="text-[14px] md:text-[15px]">
              {t('Tài khoản giao dịch')}:
            </label>
            <div className="">
              <SelectAccExness
                dataAccTransaction={dataServerTransaction.filter((i) => i.type_acc === 'COM')}
                setDataSubmit={setData}
                dataSelect={data.acc_transaction}
              />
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
          <div className="w-full col-span-2">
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
                                {items.map((item: IOptions, idx: number) => (
                                  <CheckBox
                                    handle={handleClickAccMonitor}
                                    id={Number(item.value)}
                                    title={item?.value}
                                    key={idx}
                                    init={data?.dataSelectAccMonitor.some((i) => Number(i.acc_name) === Number(item?.value))}
                                  />
                                ))}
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
      </div>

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
          <div className="col-span-2 grid grid-cols-2 gap-1 ">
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
                  value={data.distance ?? ''}
                  onChange={(e) =>
                    setData((prev) => ({
                      ...prev,
                      distance: Number(e.target.value),
                    }))
                  }
                  className={`${classInputBorder}`}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-start items-start gap-1 mb-2 px-2 md:px-1">
        <label htmlFor="exness-volume" className="text-[15px] md:text-[16px] font-bold">
          {t('Điều kiện thêm khi đóng lệnh')}
        </label>

        <div className="w-full grid grid-cols-3 gap-2">
          <div className="w-full col-span-1">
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
          <div className="w-full col-span-1">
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
          <div className="w-full col-span-1">
            <label htmlFor="max_lo" className="text-[14px] md:text-[15px]">
              {t('Số lô tối đa được phép GD')}:
            </label>
            <div className="">
              <InputNumber
                id="max_lo"
                type="number"
                placeholder={t('Số lô tối đa được phép GD')}
                value={data.max_lo ?? ''}
                onChange={(e) => setData((prev) => ({ ...prev, max_lo: Number(e.target.value) }))}
                className={`${classInputBorder}`}
              />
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

      <Modal open={open} setOpen={setOpen} dataCurrent={data} serverMonitor={serverMonitor}/>
    </div>
  );
}

export default SetupBoot;

const Modal = ({
  open,
  setOpen,
  dataCurrent,
  serverMonitor
}: {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  dataCurrent: IBootComOne;
  serverMonitor: any
}) => {
  const { t } = useTranslation();
  const [loading, setLoading] = useState<boolean>(false);

  const handleClick = async () => {
    setLoading(true);
    await createBootComOne(dataCurrent)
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
                  {t('Bạn xác nhận muốn tạo boot cafo com với thông số')}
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
