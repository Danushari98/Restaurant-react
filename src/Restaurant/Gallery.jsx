import React, { useState } from "react";
import "./Style.css";
import vid1 from "./videoplayback-1.mp4"
import vid2 from "./videoplayback-2.mp4"
import vid3 from "./3.mp4"
import vid4 from "./6.mp4"
import vid5 from "./7.mp4"


export default function Gallery() {
  const [selected, setSelected] = useState(null);

 
  const videos = [
    { id: 1, src: vid1 },
    { id: 2, src: vid2},
    { id: 3, src: vid3 },
    { id: 4, src: vid4 },
    { id: 5, src: vid5 },
  ];

  return (
    <section className="section gallery" id="gallery">
      <h2>Restaurant Moments</h2>

      <div className="gallery-grid">
        {videos.map((video) => (
          <video
            key={video.id}
            src={video.src}
            onClick={() => setSelected(video.src)}
            muted
            loop
            autoPlay
            playsInline
          />
        ))}
      </div>

      {selected && (
        <div className="modal" onClick={() => setSelected(null)}>
          <video src={selected} controls autoPlay />
        </div>
      )}
    </section>
  );
}
