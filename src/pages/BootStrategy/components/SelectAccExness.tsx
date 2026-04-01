import { useEffect, useRef, useState } from "react";
import type { IServerTransaction } from "../../../types/global";
import { useTranslation } from "react-i18next";
import { useClickOutside } from "../../../hooks/useClickOutside";
import { Button } from "../../../components/button";
import Icon from "../../../assets/icon";

interface IData extends IServerTransaction {
  active: boolean;
}
export const SelectAccExness = ({
  dataSelect,
  setDataSubmit,
  dataAccTransaction,
}: {
  dataSelect?: number;
  setDataSubmit: React.Dispatch<React.SetStateAction<any>>;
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
    setDataSubmit((prev: any) => ({ ...prev, acc_transaction: Number(d.username) }));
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