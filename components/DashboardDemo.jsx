import React from "react";
import { motion } from "framer-motion";


export default function DashboardDemo() {
return (
<section className="py-20 px-10 bg-gray-100 dark:bg-gray-900 rounded-t-3xl mt-20">
<h2 className="text-4xl font-bold text-center mb-14">Mini Dashboard</h2>


<div className="grid md:grid-cols-3 gap-8">
<motion.div
className="p-6 rounded-2xl bg-white dark:bg-black shadow"
initial={{ opacity: 0, scale: 0.9 }}
whileInView={{ opacity: 1, scale: 1 }}
>
<h3 className="text-xl font-semibold mb-2">Vendas</h3>
<p className="text-3xl font-bold">R$ 124k</p>
</motion.div>


<motion.div
className="p-6 rounded-2xl bg-white dark:bg-black shadow"
initial={{ opacity: 0, scale: 0.9 }}
whileInView={{ opacity: 1, scale: 1 }}
>
<h3 className="text-xl font-semibold mb-2">Clientes Ativos</h3>
<p className="text-3xl font-bold">3.240</p>
</motion.div>


<motion.div
className="p-6 rounded-2xl bg-white dark:bg-black shadow"
initial={{ opacity: 0, scale: 0.9 }}
whileInView={{ opacity: 1, scale: 1 }}
>
<h3 className="text-xl font-semibold mb-2">Precisão do Modelo</h3>
<p className="text-3xl font-bold">92%</p>
</motion.div>
</div>
</section>
);
}