
export default function Contact() {
  return (
    <section id="contact" className="bg-amber-50">
      <div className="max-w-7xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10">
        <div>
          <h3 className="text-2xl font-semibold">Contacto</h3>
          <form className="mt-6 grid gap-3">
            <input className="border p-2 rounded" placeholder="Empresa"/>
            <input className="border p-2 rounded" placeholder="Email"/>
            <input className="border p-2 rounded" placeholder="Teléfono"/>
            <textarea className="border p-2 rounded" rows="4" placeholder="Mensaje"/>
            <button className="px-4 py-2 bg-amber-500 text-white rounded-md mt-2">Enviar</button>
          </form>
        </div>

        <div className="p-6 bg-white shadow rounded-lg">
          <h4 className="font-semibold mb-2">Datos</h4>
          <p>Calle Falsa 123 · hola@foodcorp.com</p>
        </div>
      </div>
    </section>
  );
}
