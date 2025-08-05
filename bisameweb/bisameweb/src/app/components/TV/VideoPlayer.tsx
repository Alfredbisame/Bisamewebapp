import React from 'react';
import Video from 'next-video';

interface VideoPlayerProps {
  src: string;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ src }) => {
  return (
    <section className="flex items-center justify-center py-8 bg-white">
      <div className="w-full max-w-4xl mx-auto">
        <Video
          src={src}
          controls
          className="w-full h-auto rounded-md"
        />
      </div>
    </section>
  );
};

export default VideoPlayer;

// import React from 'react';

// interface VideoPlayerProps {
//   videoId: string;
// }

// const VideoPlayer: React.FC<VideoPlayerProps> = ({ videoId = 'dQw4w9WgXcQ' }) => {
//   return (
//     <section className="flex items-center justify-center py-8 bg-white">
//       <div className="w-full max-w-4xl mx-auto">
//         <div className="relative w-full h-0 pb-[56.25%]">
//           <iframe 
//             className="absolute top-0 left-0 w-full h-full rounded-md"
//             src={`https://www.youtube.com/embed/${videoId}`}
//             title="YouTube video player"
//             allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
//             allowFullScreen
//           />
//         </div>
//       </div>
//     </section>
//   );
// };

// export default VideoPlayer;
