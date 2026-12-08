const Loading = () => {
  return (
    <div
      id="loading"
      role="status"
      className="flex w-full grow animate-delayed-fade flex-col items-center gap-3 text-text-main"
    >
      {/* Track */}
      <div className="5 h-1 w-full overflow-hidden rounded-full bg-primary/15">
        {/* Moving strip: light -> dark -> light */}
        <div className="h-full w-1/3 animate-loading-bar bg-linear-to-r from-primary/20 via-primary to-primary/20 motion-reduce:w-full motion-reduce:animate-none" />
      </div>
      <span className="sr-only">Loading...</span>
    </div>
  );
};
export default Loading;
