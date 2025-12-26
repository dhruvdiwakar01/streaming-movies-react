import React from "react";
import Dashboard from "./components/Dashboard";
import Main from "./components/Main";
import Sliders from "./components/Sliders";

const App = () => {
  return (
    <div className="flex gap-3 bg-black p-3 h-screen">
      <Dashboard />
      <Main />
      <Sliders />
    </div>
  );
};

export default App;
