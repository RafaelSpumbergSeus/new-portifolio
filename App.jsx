import React from "react";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import DashboardDemo from "./components/DashboardDemo";
import Header from "./components/header.jsx";
import "./styles/globals.css";


export default function App() {
return (
<div className="min-h-screen bg-white dark:bg-black text-black dark:text-white transition-colors duration-500">
<Header />
<Hero />
<Projects />
<DashboardDemo />
</div>
);
}