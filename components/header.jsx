import React from "react";
import ThemeToggle from "./ThemeToggle";


export default function Header() {
return (
<header className="flex justify-between items-center px-8 py-6 text-xl font-semibold">
<div>Meu Portfólio</div>
<ThemeToggle />
</header>
);
}