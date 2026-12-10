import { Link } from 'react-router';

interface LPLinkProps {
  id: string;
  address: string;
  text: string;
}

const LPLink = ({ id, address, text }: LPLinkProps) => {
  return (
    <Link
      id={id}
      to={address}
      className="inline-block h-full w-full rounded-md bg-menu px-2 py-1 text-center align-middle text-sm font-semibold transition duration-200 ease-in-out hover:bg-accent sm:text-base"
    >
      {text}
    </Link>
  );
};
export default LPLink;
