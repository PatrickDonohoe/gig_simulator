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
        `${isActive ? 'bg-primary text-white border-primary' : 'bg-bg-main text-text-main  border-dashed border-text-main'} flex items-center gap-1 px-1 sm:px-2 hover:bg-border-subtle lg:px-4 border h-11 md:max-w-24 lg:max-w-36`
      }
    >
      <div className="flex size-8 items-center justify-center [&>svg]:size-full">
        {icon}
      </div>

      <span className="hidden text-sm md:inline lg:text-base">
        {label}
      </span>
    </NavLink>
  );
};
export default NavbarLink;
