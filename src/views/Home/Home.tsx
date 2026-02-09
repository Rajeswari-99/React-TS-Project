import React from "react";
import FunctionalComponent from "../../components/FunctionalComponent";

export default function Home(): React.ReactElement {
  return (
    <div>
      <FunctionalComponent message={"userName"} />
    </div>
  );
}
