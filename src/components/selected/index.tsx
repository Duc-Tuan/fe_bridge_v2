import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import Icon from '../../assets/icon';
import { useClickOutside } from '../../hooks/useClickOutside';
import type { Option } from '../../pages/History/type';
import { Button } from '../button';

interface IOption extends Option<any> {
  active: boolean;
}
const Selected = ({ options, handle, init, className = 'z-10' }: { options: IOption[]; handle: (data: IOption) => void, init?: any, className?: string }) => {
  const popupRef: any = useRef(null);
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [visible, setVisible] = useState(false); // để delay unmount
  const [data, setData] = useState<IOption[]>([]);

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
    const dataNew = init !== undefined ? options.map((i) => ({...i, active: i.value === init})) : options
    setData(dataNew);
  }, [options, init]);

  useClickOutside(
    popupRef,
    () => {
      setOpen(false);
      setTimeout(() => setVisible(false), 200);
    },
    open,
  );

  const handleClick = (d: IOption) => {
    handle(d);
    setData((prev) =>
      prev.map((i) => {
        return { ...i, active: i.value === d.value };
      }),
    );
    handleToggle();
  };

  return (
    <div ref={popupRef} className={`${className} h-10 w-full rounded relative border border-gray-300`}>
      <Button
        onClick={handleToggle}
        className="flex justify-between items-center gap-4 text-black p-1 rounded-none w-full cursor-pointer h-full shadow-sm shadow-gray-200 pl-2"
      >
        <div className="text-[12px] md:text-sm font-semibold">{data.find((i) => i.active)?.label ?? t('Chọn')}</div>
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
          className={`gap-1 transition-all duration-200 absolute top-full w-full max-h-[40vh] overflow-y-scroll my-scroll mt-1 bg-white shadow-sm rounded-lg border border-gray-300 p-2 pt-1 ${
            open ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
          }`}
        >
          {options.length === 0 ? (
            <div className="text-gray-400 min-h-20 flex justify-center items-center w-full text-center">
              {t('Không có dữ liệu')}
            </div>
          ) : (
            options?.map((a, i) => (
              <Button
                key={i}
                onClick={() => handleClick(a)}
                className={`rounded-sm mt-1 ${
                  a.value === data.find((i) => i.active)?.value
                    ? 'text-[var(--color-background)] bg-[var(--color-background-opacity-2)]'
                    : 'text-black'
                } cursor-pointer w-full text-start shadow-none py-1 pl-2 hover:bg-[var(--color-background-opacity-2)] transition text-[12px] md:text-[14px]`}
              >
                {a.label}
              </Button>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default Selected;
