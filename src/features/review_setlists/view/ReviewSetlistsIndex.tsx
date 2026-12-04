import SetlistsSidebar from '@/features/review_setlists/saved_setlists_sidebar/SetlistsSidebar';
import SetlistEmpty from '@/features/review_setlists/SetlistEmpty';

const ReviewSetlistsIndex = () => {
  return (
    <div id="setlists-index" className="flex flex-col grow sm:grow-0 sm:flex-row w-full">
      <SetlistsSidebar />
      <SetlistEmpty />
    </div>
  );
};
export default ReviewSetlistsIndex;
