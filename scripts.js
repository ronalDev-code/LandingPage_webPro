
  const bgData = {
    inicio: [
      "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1508766206392-8bd5cf550d1b?auto=format&fit=crop&w=1920&q=80"
    ],
    servicios: [
      "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1591696205602-2f950c417cb3?auto=format&fit=crop&w=1920&q=80"
    ],
    planes: [
      "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1581090700227-1e8e9d019fbd?auto=format&fit=crop&w=1920&q=80"
    ],
    portafolio: [
      "https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1582727461326-ec9f23439f3a?auto=format&fit=crop&w=1920&q=80"
    ],
    testimonios: [
      "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1611175694989-c25370cded1b?auto=format&fit=crop&w=1920&q=80"
    ],
    contacto: [
      "https://images.unsplash.com/photo-1525182008055-f88b95ff7980?auto=format&fit=crop&w=1920&q=80",
      "https://images.unsplash.com/photo-1581092787763-3be0ec152f8f?auto=format&fit=crop&w=1920&q=80"
    ]
  };

  document.querySelectorAll('.dynamic-bg').forEach(section => {
    const id = section.id;
    const images = bgData[id];
    if (!images || images.length === 0) return;

    let index = 0;
    setInterval(() => {
      index = (index + 1) % images.length;
      section.style.backgroundImage = `url('${images[index]}')`;
    }, 6000); // cambia cada 6 segundos
  });



