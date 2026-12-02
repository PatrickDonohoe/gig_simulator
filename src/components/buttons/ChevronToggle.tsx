import Chevron from '@icons/chevron-up-svgrepo-com.svg?react';

interface ToggleInterface {
  isOpen: boolean;
  toggleOpen: () => void;
}

const ChevronToggle = ({ isOpen, toggleOpen }: ToggleInterface) => {
  return (
    <button
      type="button"
      className="group sm:hidden"
      onClick={toggleOpen}
      aria-expanded={isOpen}
    >
      <Chevron className="inline-block size-11 text-text-main transition-transform duration-300 ease-in-out group-aria-expanded:rotate-180 hover:text-text-muted" />
    </button>
  );
};
export default ChevronToggle;
