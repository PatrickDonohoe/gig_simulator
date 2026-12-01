import NavbarLink from './NavbarLink';
import { paths } from '@/routes/paths';

import CreateIcon from '@icons/playlist-add-svgrepo-com.svg?react';
import ReviewIcon from '@icons/playlist-2-svgrepo-com.svg?react';
import Library from '@icons/music-note-navlink.svg?react';
import AnalyticsIcon from '@icons/analytics-graph-chart-svgrepo-com.svg?react';

const Navbar = () => {
  return (
    <nav
      id="navbar"
      // className="flex max-w-164 grow items-center gap-1 bg-bg-main px-4 py-2 sm:gap-2 lg:gap-4"
      className="flex justify-around max-w-164 grow items-center bg-bg-main mx-4 py-2 "
    >
      <NavbarLink
        address={paths.createSetlist}
        label="Create Setlist"
        icon={<CreateIcon />}
      />

      <NavbarLink
        address={paths.reviewSetlists}
        label="Review Setlists"
        icon={<ReviewIcon />}
      />

      <NavbarLink
        address={paths.library}
        label="Song Library"
        icon={<Library />}
      />

      <NavbarLink
        address={paths.analytics}
        label="Analytics"
        icon={<AnalyticsIcon />}
      />
    </nav>
  );
};
export default Navbar;
