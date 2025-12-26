const data = [
  {
    title: "Midnight Mitchell Squad",
    episode: "EP1, EP3",
    duration: "1hr 30min 20sec",
    image: "https://i.pinimg.com/1200x/22/17/fc/2217fc652f7ac2785c640a1f9fe7e9d9.jpg",
  },
  {
    title: "Rise of Last Guardian",
    episode: "EP5, EP8",
    duration: "50min 20sec",
    image: "https://i.pinimg.com/736x/64/d2/51/64d251e8d1a9dc544cefe64b51b6b4c3.jpg",
  },
  {
    title: "Legend of the Emerald Mist",
    episode: "EP3, EP9",
    duration: "2hr 20min 20sec",
    image: "https://i.pinimg.com/736x/55/16/40/551640da597668e1aed94ed05f3cf3e4.jpg",
  },
];

export default function ContinueWatching() {
  return (
    <div className=" flex flex-col px-6 mt-10 text-white ">
      
      {/* Section Title */}
      <h2 className="text-lg font-semibold mb-4">
        Continue Watching
      </h2>

      {/* Cards */}
      <div className="flex flex-col  gap-6 overflow-x-auto scrollbar-hide">
        {data.map((item, index) => (
          <div
            key={index}
            className="min-w-[300px] h-[170px]
                       relative rounded-xl overflow-hidden
                       bg-cover bg-center cursor-pointer
                       hover:scale-[1.03] transition-transform"
            style={{ backgroundImage: `url(${item.image})` }}
          >
            {/* Dark Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t
                            from-black/90 via-black/40 to-transparent"></div>

            {/* Content */}
            <div className="absolute bottom-3 left-3 right-3 z-10">
              <h3 className="text-sm font-semibold leading-tight">
                {item.title}
              </h3>

              <div className="flex justify-between items-center
                              text-xs text-white/70 mt-1">
                <span>{item.episode}</span>
                <span>{item.duration}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
