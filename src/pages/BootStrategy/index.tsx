import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { datafunction, pathBootStrategy, type IOptionDatafunction } from './type';
import { Button } from '../../components/button';
import SetupBootBB from './screen/SetupBootBB';
import InfoBoot from './screen/InfoBoot';
import { useNavigate } from 'react-router-dom';
import { PathName } from '../../routes/path';
import Statistical from './screen/Statistical';
import SetupBoot from './screen/BootComOne/SetupBoot';
import ViewBoot from './screen/BootComOne/ViewBoot';

function BootStrategy() {
  const { t } = useTranslation();
  const [data, setData] = useState<IOptionDatafunction[]>(datafunction);
  const [highlightStyle, setHighlightStyle] = useState({ top: 0, height: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const href = window.location.pathname;

  const moveHighlight = (index: number) => {
    if (!containerRef.current) return;
    const btn = containerRef.current.querySelectorAll<HTMLButtonElement>('#button-history')[index];
    if (btn) {
      setHighlightStyle({
        top: btn.offsetTop,
        height: btn.offsetHeight,
      });
    }
  };

  useEffect(() => {
    const activeIndex = data.findIndex((d) => d.active);
    moveHighlight(activeIndex);
  }, []);

  const handlelick = (d: IOptionDatafunction, index: number, active: boolean, path?: string) => {
    if (active) return;
    const dataNew = [...data].map((i) => ({
      ...i,
      active: i.type === d.type,
    }));
    setData(dataNew);
    moveHighlight(index);
    path && navigate(path);
  };

  const activeType = data.find((d) => d.active);

  const screen = useMemo(() => {
    let content: React.ReactNode;
    switch (activeType?.type) {
      case 'create_boot_bb':
        content = <SetupBootBB />;
        break;
      case 'boot_bb_statistical':
        content = <Statistical />;
        break;
      case 'boot_bb':
        content = <InfoBoot />;
        break;
      case 'create_boot_com_one':
        content = <SetupBoot />;
        break;
      case 'boot_com_one':
        content = <ViewBoot />;
        break;
      default:
        null;
    }
    return (
      <div key={activeType?.type} className="animate-fade-in h-full">
        {content}
      </div>
    );
  }, [activeType]);

  useEffect(() => {
    const bootBBBase = PathName.BOOT_BB_DETAIL().replace('/:id', '');
    const bootComOneBase = PathName.BOOT_COM_ONE_DETAIL().replace('/:id', '');

    switch (true) {
      case href.startsWith(bootComOneBase):
      case href === pathBootStrategy(PathName.BOOT_COM_ONE):
        handlelick(data[3], 3, false);
        break;
      case href === pathBootStrategy(PathName.CREATE_BOOT_COM_ONE):
        handlelick(data[2], 2, false);
        break;
      case href.startsWith(bootBBBase):
      case href === pathBootStrategy(PathName.BOOT_BB):
        handlelick(data[1], 1, false);
        break;
      case href === `/${PathName.BOOT_STRATEGY}`:
      case href === pathBootStrategy(PathName.CREATE_BOOT_BB):
        handlelick(data[0], 0, false);
        break;
      default:
        break;
    }
  }, [href]);

  return (
    <div className="grid grid-cols-5 gap-2 h-[calc(100vh-65px)] md:h-[calc(100vh-80px)]">
      <div className="col-span-5 lg:col-span-1 shadow-md shadow-gray-500 rounded-lg p-2 relative" ref={containerRef}>
        <div
          className="animate absolute left-2 w-[calc(100%-16px)] text-[var(--color-text)] bg-[var(--color-background)] rounded-md transition-all duration-300 -z-10 shadow-md shadow-gray-300"
          style={{
            top: highlightStyle.top,
            height: highlightStyle.height,
          }}
        />
        {data.map((d, idx) => {
          return (
            <Button
              id="button-history"
              onClick={() => handlelick(d, idx, d.active, d.path)}
              key={d.type}
              className={`${
                d.active ? 'text-white' : 'text-[var(--color-background)] hover:bg-[var(--color-background-opacity-2)]'
              } cursor-pointer w-full text-left block shadow-none p-2 mb-1 text-[12px] md:text-[16px]`}
            >
              {t(d.title)}
            </Button>
          );
        })}
      </div>

      <div className="col-span-5 lg:col-span-4 shadow-md shadow-gray-500 rounded-lg overflow-y-scroll my-scroll relative pb-0 h-[calc(100vh-160px)] md:h-[calc(100vh-80px)]">
        {screen}
      </div>
    </div>
  );
}

export default BootStrategy;
