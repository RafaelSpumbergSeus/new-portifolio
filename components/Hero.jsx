import React from "react";
import { motion } from "framer-motion";


export default function Hero() {
return (
<section className="h-[80vh] flex flex-col justify-center items-center text-center px-6">
<motion.h1
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 1 }}
className="text-5xl font-bold mb-4"
>
Portfólio Cinematográfico & Moderno
</motion.h1>


<motion.p
initial={{ opacity: 0, y: 20 }}
animate={{ opacity: 1, y: 0 }}
transition={{ duration: 1.3 }}
className="text-xl max-w-2xl opacity-80"
>
Visual minimalista. Transições suaves. Estética moderna. Voltado para Ciência de Dados e Análise.
</motion.p>
</section>
);
}