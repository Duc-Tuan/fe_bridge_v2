import React, { useEffect, useRef, useState, type Dispatch, type SetStateAction } from 'react';
import { useTranslation } from 'react-i18next';
import { getAllBootBB } from '../../../api/boot';
import Icon from '../../../assets/icon';
import { Button } from '../../../components/button';
import { Loading } from '../../../components/loading';
import { LoadingOnly } from '../../../components/loading/indexOnly';
import Selected from '../../../components/selected';
import { useAppInfo } from '../../../hooks/useAppInfo';
import { useClickOutside } from '../../../hooks/useClickOutside';
import TooltipNavigate from '../../../layouts/TooltipNavigate';
import type { QueryLots } from '../../../types/global';
import type { IFilterAllLot } from '../../History/type';
import { optionStartusBooBB, pathBootStrategy, type IData } from '../type';
import dayjs from 'dayjs';
import { getNotificationId } from '../../Settings/type';
import { PathName } from '../../../routes/path';
import ViewDetaiBootBB from './ViewDetaiBootBB';
import { useNavigate } from 'react-router-dom';

const initFilter: IFilterAllLot = {
  accTransaction: null,
  accMonitor: null,
  status: null,
  statusBoot: undefined,
  toFrom: [undefined, undefined],
};

const initPara: QueryLots = {
  page: 1,
  limit: 10,
  accMonitor: undefined,
  accTransaction: undefined,
  statusBoot: undefined,
};

function InfoBoot() {
  const { t } = useTranslation();
  const [query, setQuery] = useState<QueryLots>(initPara);
  const [filter, setFilter] = useState<IFilterAllLot>(initFilter);
  const [data, setData] = useState<IData[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [isDetail, setIsDetail] = useState<boolean>(false);
  const navigate = useNavigate();
  const href = window.location.pathname;

  useEffect(() => {
    (async () => {
      setLoading(true);
      await getAllBootBB(query)
        .then((res) => {
          setQuery((prev) => ({ ...prev, total: res.total, totalPage: Math.ceil(res.total / prev.limit) }));
          setData(res.data);
        })
        .finally(() => setLoading(false));
    })();
  }, [query.page, query.accMonitor, query.accTransaction, query.statusBoot]);

  const handleFilter = (value: any) => {
    setQuery((i) => ({
      ...i,
      accMonitor: value.accMonitor,
      accTransaction: value.accTransaction,
      statusBoot: value.statusBoot,
    }));
  };

  useEffect(() => {
    const id = getNotificationId(href, PathName.BOOT_BB_DETAIL());
    switch (href) {
      case PathName.BOOT_BB_DETAIL(Number(id)):
        setIsDetail(true);
        break;
      case pathBootStrategy(PathName.BOOT_BB):
        setIsDetail(false);
        break;
    }
  }, [href]);

  return (
    <>
      {isDetail ? (
        <ViewDetaiBootBB setDataAll={setData} setIsDetail={setIsDetail} />
      ) : (
        <>
          <Filter filter={filter} setFilter={setFilter} query={query} setQuery={setQuery} handleFilter={handleFilter} />

          <section>
            {loading ? (
              <Loading />
            ) : (
              <div className="p-2 grid grid-cols-2 gap-1">
                {data.length === 0 ? (
                  <div className="col-span-2 flex justify-center items-center min-h-[70vh] text-gray-300">
                    {t('Hiện đang không có dữ liệu')}
                  </div>
                ) : (
                  data.map((item, idx) => {
                    return (
                      <div
                        className="md:col-span-1 col-span-2 bg-white border-gray-200 border p-2 rounded-sm shadow"
                        key={idx}
                      >
                        <div className="flex justify-start items-center gap-2">
                          <div className="flex justify-start items-center gap-1">
                            <div className="">{t('Mã boot')}:</div>
                            <div className="font-semibold">{item.id}</div>
                          </div>
                          <div className="flex justify-between items-center gap-1 flex-1">
                            <div
                              className={`text-[12px] ${
                                item.start ? 'bg-green-500' : 'bg-red-500'
                              } px-1 py-0.5 rounded-sm text-white font-semibold`}
                            >
                              <div className="">{item.start ? 'Đang hoạt động' : 'Ngừng hoạt động'}</div>
                            </div>

                            <div className="text-[14px]">{dayjs.utc(item.time).format('YYYY-MM-DD HH:mm:ss')}</div>
                          </div>
                        </div>
                        <div className="flex justify-start items-center gap-2 mt-2 text-[14px] md:text-[16px]">
                          <div className="">{t('Tên boot')}:</div>
                          <div className="font-bold text-[var(--color-background)]">{t(item.name)}</div>
                        </div>
                        <div className="flex justify-start items-center gap-2 text-[14px] md:text-[16px]">
                          <div className="">{t('TKTD áp dụng')}:</div>
                          <div className="font-semibold">{t('Áp dụng cho tất cả TKTD')}</div>
                        </div>
                        <div className="flex justify-start items-center gap-2 text-[14px] md:text-[16px]">
                          <div className="">{t('TKGD áp dụng')}:</div>
                          <div className="font-semibold">{item.acc_transaction}</div>
                        </div>
                        <div className="flex justify-start items-center gap-2 text-[14px] md:text-[16px]">
                          <div className="">{t('Khung thời gian áp dụng')}:</div>
                          <div className="font-semibold">{item.TF}</div>
                        </div>
                        <div className="grid grid-cols-3 gap-2 text-[14px] md:text-[16px]">
                          <div className="flex justify-start items-center gap-1">
                            <div className="">{t('DD')}:</div>
                            <div className="font-semibold">{item.dd?.toFixed(2)}</div>
                          </div>
                          <div className="flex justify-start items-center gap-1">
                            <div className="">{t('Tổng volume')}:</div>
                            <div className="font-semibold">{item.volume?.toFixed(2)}</div>
                          </div>
                          <div className="flex justify-start items-center gap-1">
                            <div className="">{t('Tổng profit')}:</div>
                            <div className="font-semibold">{item.profit?.toFixed(2)}</div>
                          </div>
                        </div>

                        <div className="flex justify-end items-center gap-2 mt-1 text-[14px] md:text-[16px]">
                          <Button
                            onClick={() => {
                              navigate(PathName.BOOT_BB_DETAIL(item.id));
                            }}
                            className="text-[var(--color-background)] px-2 py-1 cursor-pointer shadow-sm shadow-gray-400 rounded-sm bg-white hover:bg-[var(--color-background-opacity-2)]"
                          >
                            {t('Xem chi tiết')}
                          </Button>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>
            )}
          </section>
        </>
      )}
    </>
  );
}

export default InfoBoot;

interface IProps {
  query: QueryLots;
  setQuery: Dispatch<SetStateAction<QueryLots>>;
  setFilter: React.Dispatch<React.SetStateAction<IFilterAllLot>>;
  filter: IFilterAllLot;
  handleFilter: any;
}

function Filter({ query, setQuery, setFilter, filter, handleFilter }: IProps) {
  const { t } = useTranslation();
  const popupRef: any = useRef(null);
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false); // để delay unmount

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

  const handleStatusBootBB = (d: any) => {
    setFilter((prev) => ({ ...prev, statusBoot: d.value }));
  };

  return (
    <div className="sticky top-0 flex justify-between items-center bg-white shadow-lg shadow-gray-100 z-10">
      <div ref={popupRef} className="w-fit z-10 col-span-2 font-semibold rounded-md text-sm p-2">
        <div className="flex justify-start items-center">
          <TooltipNavigate
            handle={handleToggle}
            iconName="icon-filter"
            path="#"
            title="Bộ lọc"
            className="w-[30px] md:w-[36px] h-[30px] md:h-[36px] flex justify-center items-center"
          />
        </div>

        {visible && (
          <div
            className={`flex flex-col justify-between items-center h-60 transition-all duration-200 absolute top-full bg-white shadow-lg shadow-gray-300 rounded-lg border border-gray-300 p-2 ${
              open ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
            } pt-0`}
          >
            <div className="grid grid-cols-2 gap-1 w-full min-w-[350px]">
              <FilterAccTransaction setFilter={setFilter} filter={filter} />
              <div className="font-semibold text-sm w-full pt-2">
                <div className="text-[12px] md:text-sm mb-1">{t('Trạng thái')}:</div>
                <Selected handle={handleStatusBootBB} options={optionStartusBooBB} init={filter.statusBoot} />
              </div>
            </div>

            <div className="flex justify-end items-center gap-2 w-full">
              <Button
                onClick={handleToggle}
                className="rounded-sm cursor-pointer md:h-[36px] h-[30px] flex justify-center items-center text-[var(--color-background)] px-3 py-2 border border-gray-300 border-solid shadow-md shadow-gray-300"
              >
                {t('Hủy')}
              </Button>
              <Button
                onClick={() => {
                  setFilter(initFilter);
                  handleFilter && handleFilter(initFilter);
                }}
                className="rounded-sm cursor-pointer md:h-[36px] h-[30px] flex justify-center items-center bg-[var(--color-background)] px-3 py-2 shadow-md shadow-gray-300"
              >
                {t('Làm mới')}
              </Button>
              <Button
                onClick={() => {
                  handleFilter && handleFilter(filter);
                  handleToggle();
                }}
                className="rounded-sm cursor-pointer md:h-[36px] h-[30px] flex justify-center items-center bg-[var(--color-background)] px-3 py-2 shadow-md shadow-gray-300"
              >
                {t('Lọc')}
              </Button>
            </div>
          </div>
        )}
      </div>

      <div className="flex justify-between items-center gap-2 mr-2 text-[12px] md:text-sm">
        <TooltipNavigate
          disabled={query?.page === 1}
          handle={() => {
            setQuery && setQuery((prev) => ({ ...prev, page: query?.page === 1 ? 1 : (prev.page ?? 0) - 1 }));
          }}
          iconName="icon-left"
          path="#"
          title="Trang trước"
          className="w-[30px] md:w-[36px] h-[30px] md:h-[36px] p-0 flex justify-center items-center"
        />
        <div className="flex justify-between items-center gap-1">
          <div className="font-semibold w-[30px] md:w-[36px] h-[30px] md:h-[36px] shadow-md shadow-gray-500 flex justify-center items-center rounded-lg">
            {query?.page}
          </div>
          <div className="">/</div>
          <div className="font-semibold w-[30px] md:w-[36px] h-[30px] md:h-[36px] shadow-md shadow-gray-500 flex justify-center items-center rounded-lg">
            {query?.totalPage ?? 0}
          </div>
        </div>
        <TooltipNavigate
          disabled={query?.page === query?.totalPage || query?.totalPage === 0}
          handle={() => {
            setQuery &&
              setQuery((prev) => ({
                ...prev,
                page: query?.page === query?.totalPage ? prev.page : (prev.page ?? 0) + 1,
              }));
          }}
          iconName="icon-right"
          path="#"
          title="Trang sau"
          className="w-[30px] md:w-[36px] h-[30px] md:h-[36px] p-0 flex justify-center items-center"
        />
        <div className="h-[36px] px-2 ml-2 shadow-md shadow-gray-500 flex justify-center items-center rounded-lg font-semibold">
          {t('Tổng số bản')}: {query?.total ?? 0}
        </div>
      </div>
    </div>
  );
}

const FilterAccTransaction = ({
  setFilter,
  filter,
}: {
  setFilter: Dispatch<SetStateAction<IFilterAllLot>>;
  filter: IFilterAllLot;
}) => {
  const { t } = useTranslation();
  const { dataServerTransaction, loadingserverTransaction } = useAppInfo();
  const popupFilterStatusRef: any = useRef(null);
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false); // để delay unmount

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

  useClickOutside(
    popupFilterStatusRef,
    () => {
      setOpen(false);
      setTimeout(() => setVisible(false), 200);
    },
    visible,
  );

  return (
    <div ref={popupFilterStatusRef} className="col-span-1 font-semibold text-sm py-2 z-50 relative w-full">
      <div className="text-[12px] md:text-sm">{t('Tài khoản giao dịch')}:</div>
      <Button
        onClick={handleToggle}
        className="flex justify-between items-center gap-4 text-black px-2 cursor-pointer z-50 w-full rounded-sm"
      >
        <div className="text-[12px] md:text-sm">
          {dataServerTransaction.find((a) => Number(a.username) === filter.accTransaction)?.username ?? t('Chọn')}
        </div>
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
          className={`transition-all -mt-2 duration-200 absolute top-full max-h-[15vh] my-scroll bg-white shadow-lg shadow-gray-300 rounded-lg border border-gray-300 p-2 ${
            open ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          }`}
        >
          {!loadingserverTransaction ? (
            dataServerTransaction.map((item) => {
              return (
                <Button
                  onClick={() => {
                    handleToggle();
                    setFilter((prev) => ({ ...prev, accTransaction: Number(item.username) }));
                  }}
                  className={`${
                    Number(item.username) === filter.accTransaction ? 'text-[var(--color-background)]' : 'text-black'
                  }  shadow-none p-1 hover:bg-[var(--color-background-opacity-2)] w-full cursor-pointer hover:text-[var(--color-background)] rounded-none text-left font-semibold`}
                  key={item.name}
                >
                  {t(item.name)}
                </Button>
              );
            })
          ) : (
            <div className="min-h-20 flex justify-center items-center">
              <LoadingOnly />
            </div>
          )}
        </div>
      )}
    </div>
  );
};
