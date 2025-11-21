
export default function Menu() {
  const items=[
    {id:1,name:'Ensalada César',price:'$8.50',desc:'Lechuga orgánica, parmesano.'},
    {id:2,name:'Pollo Teriyaki',price:'$12.00',desc:'Con arroz y verduras.'},
    {id:3,name:'Wrap Veggie',price:'$7.00',desc:'Hummus y vegetales.'},
  ];

  return (
    <section id="menu" className="bg-white border-t">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <h3 className="text-2xl font-semibold">Menú destacado</h3>

        <div className="mt-6 grid sm:grid-cols-2 md:grid-cols-3 gap-6">
          {items.map(m=>(
            <div key={m.id} className="p-4 border rounded-lg bg-gray-50">
              <h5 className="font-medium">{m.name}</h5>
              <p className="text-sm text-gray-500">{m.desc}</p>
              <div className="text-lg font-semibold mt-2">{m.price}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
