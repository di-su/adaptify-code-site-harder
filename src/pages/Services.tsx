const services = [
  { name: 'Check-ups', text: 'A full look at your teeth and gums, with X-rays when needed.' },
  { name: 'Hygiene visits', text: 'Cleaning and simple advice to keep your gums healthy.' },
  { name: 'Teeth whitening', text: 'Dentist-supervised whitening at the practice or at home.' },
]

export default function Services() {
  return (
    <>
      <h1>Our services</h1>
      {services.map((service) => (
        <section key={service.name} className="card">
          <h2>{service.name}</h2>
          <p>{service.text}</p>
        </section>
      ))}
    </>
  )
}
