import { Search, Bell, User, Play } from "lucide-react";
import heroImage from "../images/15e05af87f1c8f36cdf5c90e272ec03f.jpg";

export default function Hero() {
  return (
    <div className="h-[6vh] w-full bg-black text-white">

      {/* Top Navbar */}
      <nav className="flex items-center justify-between px-6 py-4">
        
        {/* Search */}
        <div className="relative w-[380px]">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-white/50 w-4 h-4" />
          <input
            type="text"
            placeholder="Search for films, directors or actors"
            className="w-full pl-10 pr-4 py-2 rounded-full
                       bg-white/10 text-sm text-white
                       placeholder-white/50
                       outline-none focus:ring-0"
          />
        </div>

        {/* Icons */}
        <div className="flex items-center gap-4">
          <div className="w-9 h-9 flex items-center justify-center
                          rounded-full bg-white/10">
            <Bell size={16} />
          </div>
          <div className="w-9 h-9 flex items-center justify-center
                          rounded-full bg-white/10">
            <User size={16} />
          </div>
        </div>
      </nav>

  
      <div
        className="relative mx-6 h-[85vh] rounded-2xl
                   bg-cover bg-center overflow-hidden"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t
                        from-black/90 via-black/40 to-transparent"></div>

        {/* Content */}
        <div className="absolute bottom-10 left-10 z-10 max-w-xl">

          {/* Trending Badge */}
          <div className="inline-flex items-center gap-2
                          px-4 py-1.5 mb-4
                          bg-white/20 backdrop-blur
                          rounded-full text-xs">
            🔥 New Trending
          </div>

          {/* Tags */}
          <div className="flex gap-2 mb-4">
            <span className="px-3 py-1 text-xs rounded-full
                             bg-white/20 backdrop-blur">
              Drama
            </span>
            <span className="px-3 py-1 text-xs rounded-full
                             bg-white/20 backdrop-blur">
              Fantasy
            </span>
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold leading-tight mb-4 text-red-800">
            GOTHAM: SHADOWS OF THE KNIGHT
          </h1>

          {/* Description */}
          <p className="text-sm md:text-base text-gray-300 /80 mb-6">
            In a city drowning in corruption and fear, a silent guardian rises from the darkness. As crime tightens its grip on Gotham, the Knight returns—unseen, unstoppable, and unafraid. This is not just a battle against villains, but a war against the city’s deepest shadows.
          </p>

          {/* Buttons */}
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 px-6 py-3
                               bg-purple-600 hover:bg-purple-700
                               rounded-full text-sm font-medium transition">
              <Play /> Watch Now
            </button>

            <button className="w-11 h-11 flex items-center justify-center
                               bg-white/20 backdrop-blur
                               rounded-full text-lg">
              ⋯
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
