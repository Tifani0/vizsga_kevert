import { useEffect, useState } from "react";

export default function ServicesHair() {
  const [hairdressers, setHairdressers] = useState([]);
  useEffect(() => {
    fetch("http://localhost:3000/hairdressers")
      .then((res) => res.json())
      .then((data) => setHairdressers(data));
  }, []);
  return (
    <>
      <h2>Fodrász szolgáltatások</h2>
      {hairdressers.map((hairdresser) => (
        <div className="card" key={hairdresser.id}>
          <div className="card-body">
            <h5 className="card-title">{hairdresser.name}</h5>
            {hairdresser.services.map((service, index) => (
              <>
                <p key={index} className="card-text">
                  {service.name}
                </p>

                <p className="card-text">{service.description}</p>
                <a href="#" className="btn btn-primary">
                    Időpont foglalása
                </a>
              </>
            ))}
          </div>
        </div>
      ))}
    </>
  );
}
