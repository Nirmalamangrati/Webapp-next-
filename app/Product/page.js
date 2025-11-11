import Link from "next/link";
import React from "react";

const page = () => {
  return (
    <div className="flex justify gap-5">
      <Link href="/Product/Men">Men </Link>
      <Link href="/Product/Women">Women </Link>
    </div>
  );
};

export default page;
