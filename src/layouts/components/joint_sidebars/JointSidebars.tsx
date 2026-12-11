import SongLibrarySidebar from '@/features/create_setlist/components/sidebar/SongLibrarySidebar';
import SetlistsSidebar from '@/features/review_setlists/saved_setlists_sidebar/SetlistsSidebar';
import type { SongLibrarySidebarProps } from '@/features/create_setlist/components/sidebar/SongLibrarySidebar';

export interface JointSidebarsProps {
  sidebar: SongLibrarySidebarProps;
  collapsibleLibrary: boolean; // review: true, create: false
  libraryOpen: boolean;
}

const JointSidebars = ({
  sidebar,
  collapsibleLibrary,
  libraryOpen,
}: JointSidebarsProps) => {
  return (
    <div id="joint-sidebars" className="flex flex-col sm:flex-row">
      {/* If the setlist sidebar is on a page with a collapsible sidebar (review setlist page), display it. */}
      {collapsibleLibrary && <SetlistsSidebar />}

      {(!collapsibleLibrary || libraryOpen) && (
        <SongLibrarySidebar {...sidebar} />
      )}
    </div>
  );
};
export default JointSidebars;
