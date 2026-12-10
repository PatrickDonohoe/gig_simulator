const DemoVideo = () => {
  return (
    <section
      id="video-container"
      className="flex w-full flex-col items-center gap-2 min-[968px]:flex-row md:gap-8"
    >
      <div className="flex flex-col md:max-w-1/3 md:gap-4">
        <h2 className="text-2xl font-bold text-shadow-md">
          Setlist Builder at work
        </h2>
        <span className="font-semibold text-shadow-sm">
          Drag and drop songs from your library to build a setlist.
        </span>
        <span className="font-semibold text-shadow-sm">
          ** Demo video coming soon. **
        </span>
      </div>

      <video
        className="aspect-video h-auto max-w-200"
        src={undefined}
        controls
        autoPlay
        muted
        loop
      >
        Video is missing or unsupported.
      </video>
    </section>
  );
};
export default DemoVideo;
