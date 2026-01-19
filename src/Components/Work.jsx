import React, { useEffect, useState } from "react";
import { useScroll } from "framer-motion";

function Work() {
  const [images, setImages] = useState([
  {
    url: "https://images.unsplash.com/photo-1743328008236-894ce463461e?w=600&auto=format&fit=crop&q=60",
    top: "50%",
    left: "50%",
    isActive: false,
  },
  {
    url: "https://plus.unsplash.com/premium_photo-1753391213369-b60bf90d1556?w=600&auto=format&fit=crop&q=60",
    top: "45%",
    left: "60%",
    isActive: false,
  },
  {
    url: "https://images.unsplash.com/photo-1753118202506-259f86ed3e40?w=600&auto=format&fit=crop&q=60",
    top: "55%",
    left: "40%",
    isActive: false,
  },
  {
    url: "https://plus.unsplash.com/premium_photo-1751523623391-a0e0e33ec443?w=600&auto=format&fit=crop&q=60",
    top: "60%",
    left: "52%",
    isActive: false,
  },
  {
    url: "https://images.unsplash.com/photo-1753298999092-0df8a80bfe34?w=600&auto=format&fit=crop&q=60",
    top: "47%",
    left: "35%",
    isActive: false,
  },
  {
    url: "https://plus.unsplash.com/premium_photo-1752497523879-b56ea12fc3e8?w=600&auto=format&fit=crop&q=60",
    top: "63%",
    left: "60%",
    isActive: false,
  },
]);


  const { scrollYProgress } = useScroll();

  // Helper function
  const showImages = (arr) => {
    setImages((prev) =>
      prev.map((item, index) =>
        arr.includes(index)
          ? { ...item, isActive: true }
          : { ...item, isActive: false }
      )
    );
  };

  useEffect(() => {
  const unsubscribe = scrollYProgress.on("change", (progress) => {
    const percent = Math.floor(progress * 100);

    // Determine how many images to show based on scroll position
    let visibleIndexes = [];

    if (percent >= 5) visibleIndexes.push(0);
    if (percent >= 15) visibleIndexes.push(1);
    if (percent >= 30) visibleIndexes.push(2);
    if (percent >= 45) visibleIndexes.push(3);
    if (percent >= 60) visibleIndexes.push(4);
    if (percent >= 75) visibleIndexes.push(5);

    setImages((prev) =>
      prev.map((item, index) =>
        visibleIndexes.includes(index)
          ? { ...item, isActive: true }
          : { ...item, isActive: false }
      )
    );
  });

  return () => unsubscribe();
}, [scrollYProgress]);


  return (
    <div className="w-full mt-10">
      <div className="relative max-w-screen-xl mx-auto text-center">
        <h1 className="text-[30vw] leading-none font-medium select-none tracking-light">
          Work
        </h1>
        <div className="absolute top-0 w-full h-full">
          {images.map(
            (elem, index) =>
              elem.isActive && (
                <img
                  key={index}
                  className="absolute w-40 rounded-md transform -translate-x-1/2 -translate-y-1/2"
                  src={elem.url}
                  style={{ top: elem.top, left: elem.left }}
                  alt=""
                />
              )
          )}
        </div>
      </div>
    </div>
  );
}

export default Work;

