import React from "react";
import "./App.css"
import { LifeCycleComponent } from "./components/LifeCycleComponent";
import { RenderPropsComponent } from "./components/RenderPropsComponent";
import { RefInputComponent } from "./components/RefInputComponent";
import { EventComponent } from "./components/EventComponent";
import { HocComponent } from "./components/HocComponent";
import ListAndKeys from "./components/ListAndKeys";

export default function App() {
  return (
    <>
      <h1>Step 3 – Rendering</h1>

      <h2>1. Lifecycle</h2>
      <LifeCycleComponent />

      <h2>2. Lists and Keys</h2>
      < ListAndKeys/>

      <h2>3. Render Props</h2>
      <RenderPropsComponent />

      <h2>4. Refs</h2>
      <RefInputComponent />

      <h2>5. Events</h2>
      <EventComponent />

      <h2>6. Higher Order Components (HOC)</h2>
      <HocComponent />
    </>
  );
}
