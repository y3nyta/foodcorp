
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="bg-gradient-to-r from-amber-50 to-white">
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">

        <motion.div initial={{ x:-50, opacity:0 }} animate={{ x:0, opacity:1 }} transition={{ duration:0.6 }}>
          <h2 className="text-3xl md:text-4xl font-extrabold leading-tight">Comida empresarial que inspira</h2>
          <p className="mt-4 text-gray-600">Productos frescos y platos preparados para oficinas y eventos.</p>

          <div className="mt-6 flex gap-3">
            <button className="px-4 py-2 bg-amber-500 text-white rounded-md">Pedir ahora</button>
            <a href="#contact" className="px-4 py-2 border rounded-md">Cotizar</a>
          </div>
        </motion.div>

        <motion.div initial={{ scale:0.95, opacity:0 }} animate={{ scale:1, opacity:1 }} transition={{ duration:0.6 }}>
          <img className="rounded-xl shadow-lg h-80 w-full object-cover"
            src="https://images.unsplash.com/photo-1542444459-db7b9a3b362f?q=80"
            alt="Plato corporativo"/>
        </motion.div>

      </div>
    </section>
  );
}
