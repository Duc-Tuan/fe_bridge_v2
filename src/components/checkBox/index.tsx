import { useTranslation } from 'react-i18next';
import { useToggle } from '../../hooks/useToggle';

function CheckBox({ title, handle, init, id, className = 'ml-4', disabled = false }: { disabled?: boolean;className?: string; title?: string; handle: (isCheck: boolean, id: number) => void, init?: boolean, id?: number }) {
  const { t } = useTranslation();
  const [isOpen, toggleOpen] = useToggle(init);
  
  const handleClick = () => {
    if (!disabled) {
      id && handle(!isOpen, id);
      toggleOpen()
    }
  }

  return (
    <button className={`flex items-center cursor-pointer ${className}`} onClick={handleClick}>
      <input
        checked={isOpen}
        readOnly
        disabled={disabled}
        type="checkbox"
        value=""
        className="custom-checkbox cursor-pointer appearance-none bg-gray-100 checked:bg-[var(--color-background)] w-4 h-4 rounded-sm dark:bg-white border border-[var(--color-background)] ring-offset-[var(--color-background)]"
      />
      {title && (
        <label
          htmlFor="green-checkbox"
          className="cursor-pointer ms-2 text-sm font-medium text-gray-900 dark:text-gray-900"
        >
          {t(title)}
        </label>
      )}
    </button>
  );
}

export default CheckBox;
