import Chevron from '@icons/chevron-up-svgrepo-com.svg?react';

interface ToggleInterface {
  isOpen: boolean;
  toggleOpen: () => void;
  /** What the button shows/hides, e.g. "Library". Read as "Toggle Library". */
  label: string;
}

const ChevronToggle = ({ isOpen, toggleOpen, label }: ToggleInterface) => {
  return (
    <button
      type="button"
      className="group sm:hidden"
      onClick={toggleOpen}
      aria-expanded={isOpen}
      aria-label={`Toggle ${label}`}
    >
      <Chevron
        aria-hidden="true"
        className="inline-block size-11 text-text-main transition-transform duration-300 ease-in-out group-aria-expanded:rotate-180 hover:text-text-muted"
      />
    </button>
  );
};
export default ChevronToggle;
