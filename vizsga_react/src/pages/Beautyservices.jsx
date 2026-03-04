import { useEffect, useState } from "react";

export default function ServicesBeauty() {
  const [beauticians, setBeautician] = useState([]);
  useEffect(() => {
    fetch("http://localhost:3000/beauticians")
      .then((res) => res.json())
      .then((data) => setBeautician(data));
  }, []);
  return (
    <>
      <h2>Kozmetikai szolgáltatások</h2>
      {beauticians.map((beautician) => (
        <div className="card" key={beautician.id}>
          <div className="card-body">
            <h5 className="card-title">{beautician.name}</h5>
            {beautician.services.map((service, index) => (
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
