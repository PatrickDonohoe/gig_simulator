import { NavLink } from 'react-router';

export interface NavLinkProps {
  address: string;
  label: string;
  icon: React.ReactNode;
}

const NavbarLink = ({ address, label, icon }: NavLinkProps) => {
  return (
    <NavLink
      to={address}
      className={({ isActive }) =>
        `${isActive ? 'border-primary bg-primary text-bg-main hover:text-text-main' : 'border-dashed border-text-main bg-bg-main text-text-main'} flex h-11 min-w-11 items-center gap-1 border px-1 hover:bg-border-subtle sm:px-2 md:max-w-24 lg:max-w-36 lg:px-4`
      }
    >
      <div
        aria-hidden="true"
        className="flex size-8 items-center justify-center [&>svg]:size-full"
      >
        {icon}
      </div>

      <span className="sr-only text-sm md:not-sr-only">{label}</span>
    </NavLink>
  );
};
export default NavbarLink;
