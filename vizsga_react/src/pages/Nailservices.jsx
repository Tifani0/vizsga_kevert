import { useEffect, useState } from "react";

export default function ServicesNail() {
  const [nailbuilders, setNailbuilders] = useState([]);
  useEffect(() => {
    fetch("http://localhost:3000/nailbuilders")
      .then((res) => res.json())
      .then((data) => setNailbuilders(data));
  }, []);
  return (
    <>
      <h2>Műkörmös szolgáltatások</h2>
      {nailbuilders.map((nailbuilder) => (
        <div className="card" key={nailbuilder.id}>
          <div className="card-body">
            <h5 className="card-title">{nailbuilder.name}</h5>
            {nailbuilder.services.map((service, index) => (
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
