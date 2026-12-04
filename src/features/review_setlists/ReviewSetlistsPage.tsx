import { Outlet, useParams } from 'react-router';

const ReviewSetlistsPage = () => {
  const { setlistId } = useParams();

  return (
    <div data-cy="view-page" className="flex min-h-0 grow">
      <Outlet key={setlistId} />
    </div>
  );
};
export default ReviewSetlistsPage;
