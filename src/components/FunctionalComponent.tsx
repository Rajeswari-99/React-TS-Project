import React from "react";


interface Message {
message: string;
}

export default function FunctionalComponent(prop:Message) {
    const ele = <h1>Welcome {prop.message}</h1>;
return (
<>
    {ele}
</>
);

}

