import Navbar from '@/layouts/components/Navbar';
import ThemeToggle from '@/layouts/components/theme_toggle/ThemeToggle';
import Branding from '@/layouts/components/Branding';

const HeaderLayout = () => {
  return (
    <header className="flex w-full items-center border-b-4 border-border-bold px-4">
      <div id="branding-navbar" className="flex grow items-center">
        <Branding />

        <Navbar />
      </div>

      <ThemeToggle />
    </header>
  );
};
export default HeaderLayout;
