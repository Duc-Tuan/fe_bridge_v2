import { useEffect, useState } from 'react';
import type { QueryLots } from '../../../types/global';
import { initFilter, type IFilterAllLot } from '../../History/type';
import { getTime } from '../../../utils/timeRange';
import Filter from '../../History/components/Filter';
import { Loading } from '../../../components/loading';
import { columns, type IDataMutationStatistics } from '../type';
import { ConfigProvider, Table } from 'antd';
import { createStyles } from 'antd-style';
import { t } from 'i18next';
import { Button } from '../../../components/button';
import { LoadingOnly } from '../../../components/loading/indexOnly';
import { useAppInfo } from '../../../hooks/useAppInfo';
import { exportMutationStatistics, getMutationStatistics } from '../../../api/symbol';
import dayjs from 'dayjs';

const initPara: QueryLots = {
  page: 1,
  limit: 10,
  acc_transaction: undefined,
  end_time: undefined,
  start_time: undefined,
  symbol: undefined,
};

const useStyle = createStyles(({ css, token }: any) => {
  const { antCls } = token;
  return {
    customTable: css`
      ${antCls}-table {
        ${antCls}-table-container {
          ${antCls}-table-body,
          ${antCls}-table-content {
            scrollbar-width: thin;
            scrollbar-color: #eaeaea transparent;
          }
        }
      }
    `,
  };
});

function MutationStatistics() {
  const { serverMonitor } = useAppInfo();
  const [filter, setFilter] = useState<IFilterAllLot>(initFilter);
  const [query, setQuery] = useState<QueryLots>(initPara);
  const [loading, setLoading] = useState<boolean>(false);
  const [data, setData] = useState<IDataMutationStatistics[]>([]);
  const { styles } = useStyle();

  const handleFilter = (data: IFilterAllLot) => {
    if (!data.accTransaction) {
      setFilter((prev) => ({ ...prev, accTransaction: Number(serverMonitor[0].value) }));
    }

    setQuery((prev) => {
      return {
        ...prev,
        acc_transaction: data.accTransaction ?? Number(serverMonitor[0].value),
        end_time: getTime(data.toFrom[1]),
        start_time: getTime(data.toFrom[0]),
        page: 1,
      };
    });
  };

  useEffect(() => {
    if (serverMonitor.length !== 0) {
      setQuery((prev) => ({
        ...prev,
        acc_transaction: Number(serverMonitor[0].value),
      }));
      setFilter((prev) => ({ ...prev, accTransaction: Number(serverMonitor[0].value) }));
    }
  }, [serverMonitor]);

  useEffect(() => {
    const fetchApi = async () => {
      if (query.acc_transaction) {
        setLoading(true);
        const res = await getMutationStatistics(query);
        setData(
          res.data.data.map((i: any) => ({ ...i, key: i.id, time: dayjs(i.time).format('HH:mm:ss DD/MM/YYYY') })),
        );
        setLoading(false);
        setQuery((prev) => ({ ...prev, total: res.data.total, totalPage: Math.ceil(res.data.total / res.data.limit) }));
      }
    };
    fetchApi();
  }, [query.acc_transaction, query.end_time, query.start_time, query.page]);

  return (
    <div>
      <Filter
        setFilter={setFilter}
        isFiterAccMonitor={true}
        isFiterAccTransaction={false}
        filter={filter}
        isStatus
        query={query}
        setQuery={setQuery}
        handleFilter={handleFilter}
        subButton={<ButtonExportFile tile={t('Xuất file')} />}
      />

      <div className="py-2 mt-1">
        {loading ? (
          <Loading />
        ) : (
          <div className="">
            <ConfigProvider
              theme={{
                components: {
                  Table: {
                    headerBg: 'var(--color-background-opacity-2)',
                    headerColor: 'var(--color-background)',
                    fontWeightStrong: 700,
                    headerBorderRadius: 0,
                    rowHoverBg: 'var(--color-background-opacity-1)',
                    rowExpandedBg: 'var(--color-background-opacity-1)',
                  },
                },
              }}
            >
              <Table<IDataMutationStatistics>
                className={styles.customTable}
                columns={columns}
                expandable={{
                  expandedRowRender: (record) => (
                    <div style={{ margin: 0 }}>
                      <div className="">
                        {t('Khoảng cách thời gian đột biến của chu kỳ trước')}:{' '}
                        <strong style={{ color: 'var(--color-background)' }}>
                          {record.distance} {t('ngày')}
                        </strong>
                      </div>
                      <div className="flex gap-2 justify-start items-center">
                        <div className="flex">
                          <div className="">
                            {t('Giá cao nhất')}:{' '}
                            <strong style={{ color: 'var(--color-background)' }}>{record.high}</strong>
                          </div>
                        </div>
                        <div className="flex">
                          <div className="">
                            {t('Giá thấp nhất')}:{' '}
                            <strong style={{ color: 'var(--color-background)' }}>{record.low}</strong>
                          </div>
                        </div>
                        <div className="flex">
                          <div className="">
                            {t('Giá đóng cửa')}:{' '}
                            <strong style={{ color: 'var(--color-background)' }}>{record.close}</strong>
                          </div>
                        </div>
                        <div className="flex">
                          <div className="">
                            {t('Giá mở cửa')}:{' '}
                            <strong style={{ color: 'var(--color-background)' }}>{record.open}</strong>
                          </div>
                        </div>
                      </div>
                    </div>
                  ),
                  //   rowExpandable: (record) => record.name !== 'Not Expandable',
                }}
                dataSource={data}
                pagination={false}
                scroll={{ y: 56 * 10 }}
              />
            </ConfigProvider>
          </div>
        )}
      </div>
    </div>
  );
}

export default MutationStatistics;

const ButtonExportFile = ({ tile }: any) => {
  const [loading, setLoading] = useState(false);
  const handleExport = async () => {
    setLoading(true);
    const res = await exportMutationStatistics();

    const url = window.URL.createObjectURL(new Blob([res.data]));

    const link = document.createElement('a');
    link.href = url;
    link.download = 'mutation_statistics.xlsx';
    link.click();

    window.URL.revokeObjectURL(url);
    setLoading(false);
  };

  return (
    <Button
      onClick={handleExport}
      loading={loading}
      className="ml-2 cursor-pointer md:h-[36px] h-[30px] flex justify-center items-center bg-[var(--color-background)] px-3 py-2 shadow-md shadow-gray-500"
    >
      {tile}
      {/* <LoadingOnly /> */}
    </Button>
  );
};
