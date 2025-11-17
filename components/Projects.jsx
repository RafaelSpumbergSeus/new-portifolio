import React from "react";
import { motion } from "framer-motion";


const items = [
{ title: "Dashboard de Vendas", desc: "Análises interativas usando Python e Power BI." },
{ title: "Modelos de Machine Learning", desc: "Classificação, regressão e clustering." },
{ title: "ETL / Data Engineering", desc: "Pipelines com Pandas, SQL e automações." }
];


export default function Projects() {
return (
<section className="py-20 px-10">
<h2 className="text-4xl font-bold mb-10 text-center">Projetos</h2>


<div className="grid md:grid-cols-3 gap-8">
{items.map((p, i) => (
<motion.div
key={i}
initial={{ opacity: 0, y: 20 }}
whileInView={{ opacity: 1, y: 0 }}
viewport={{ once: true }}
transition={{ duration: 0.7 }}
className="p-6 rounded-2xl bg-gray-100 dark:bg-gray-900 hover:scale-[1.03] transition cursor-pointer"
>
<h3 className="text-2xl font-semibold mb-2">{p.title}</h3>
<p className="opacity-80">{p.desc}</p>
</motion.div>
))}
</div>
</section>
);
}