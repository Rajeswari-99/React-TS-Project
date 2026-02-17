import React from "react";
import FunctionalComponent from "../../components/FunctionalComponent";
import DataFetchComponent from "../../components/DataFetchComponent";

export default function Home(): React.ReactElement {
  return (
    <div>
      <FunctionalComponent message={"userName"} />
      <DataFetchComponent />
    </div>
  );
}
