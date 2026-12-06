"use client";

import { useEffect } from "react";

export default function Subscribe() {
  useEffect(() => {
    const script = document.createElement("script");
    script.async = true;
    script.dataset.uid = "2012eb92cd";
    script.src =
      "https://kishorkarthik.kit.com/2012eb92cd/index.js";

    const container = document.getElementById("Subscribe");
    container?.appendChild(script);

    return () => script.remove();
  }, []);

  return (
    <section id="Subscribe">
      {/*<p className="page-description" style={{textAlign: "center"}}>
       New posts straight to your inbox. 
      </p>*/}
    </section>
  );
}
