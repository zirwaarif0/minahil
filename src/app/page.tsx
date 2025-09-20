import React from "react";
import Image from "next/image";

const HomePage = () => {
  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold mb-4">Welcome to My Website</h2>
      <p className="text-lg mb-6">
        This is the Home page built with Next.js 15 and TailwindCSS.
      </p>

      {/* Image Gallery */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8">
        <div className="flex justify-center">
          <Image
            src="/minahil1.jpg"
            alt="minahil 1"
            width={300}
            height={200}
            className="rounded-xl shadow-lg"
          />
        </div>
        <div className="flex justify-center">
          <Image
            src="/minahil2.jpg"
            alt="minahil 2"
            width={300}
            height={200}
            className="rounded-xl shadow-lg"
          />
        </div>
        <div className="flex justify-center">
          <Image
            src="/minahil3.jpg"
            alt="minahil 3"
            width={300}
            height={200}
            className="rounded-xl shadow-lg"
          />
        </div>
      </div>
    </div>
  );
};

export default HomePage;
