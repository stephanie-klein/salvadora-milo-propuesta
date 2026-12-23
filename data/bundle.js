/* Auto-generated */
window.SALVADORA = {
  "spaces": {
    "floors": [
      {
        "id": "subsuelo",
        "label": "Subsuelo",
        "plan": "assets/plantas/01-subsuelo.png",
        "note": "Reverso + Surco. Solo eventos privados (día lounge / noche club)."
      },
      {
        "id": "pb",
        "label": "Planta baja",
        "plan": "assets/plantas/02-planta-baja.png",
        "note": "Salvia a la calle · Salón y mesas de trabajo hacia el interior."
      },
      {
        "id": "pb-patio",
        "label": "PB · Patio / Remanso",
        "plan": "assets/plantas/03-planta-baja-patio.png",
        "note": "Jardín, pile y quincho — acceso por turno, no pasillo libre desde la calle."
      },
      {
        "id": "piso1",
        "label": "Primer piso",
        "plan": "assets/plantas/04-primer-piso.png",
        "note": "Estancia (habitaciones) + Suite Milo. Sin público de calle."
      },
      {
        "id": "piso2",
        "label": "Segundo piso",
        "plan": "assets/plantas/05-segundo-piso.png",
        "note": "Spa japonés / wellness — solo huéspedes y residencia."
      },
      {
        "id": "terraza",
        "label": "Terraza",
        "plan": "assets/plantas/06-terraza.png",
        "note": "Uso privado — sin render comercial; solo plano."
      }
    ],
    "spaces": [
      {
        "id": "BAR",
        "name": "Salvia",
        "floor": "pb",
        "access": "Público",
        "role": "Local gastronómico a la calle",
        "blurb": "Local a la calle: yogur griego, matcha, bowls, menú corto saludable y take away. Diferencial vs. specialty coffee enfrente (Cuervo): comida + permanencia diurna, no solo espresso. Ancla consumo para jardín, eventos, catering y desayunos de la Estancia.",
        "renders": [
          "assets/renders/salvia-bar-cafe-01.png",
          "assets/renders/salvia-bar-cafe-02.png",
          "assets/renders/salvia-bar-cafe-03.png",
          "assets/renders/fachada-01.png"
        ],
        "hotspot": {
          "floor": "pb",
          "x": 78,
          "y": 48
        },
        "revenue": [
          "Consumo",
          "Take away",
          "Catering",
          "Desayunos Estancia"
        ]
      },
      {
        "id": "SHOP",
        "name": "Ediciones",
        "floor": "pb",
        "access": "Público",
        "role": "Vitrina curada",
        "blurb": "Libros, vinilos, arte y merch en consignación. Cartelera visible desde el local; no una librería grande.",
        "renders": [
          "assets/renders/salvia-bar-cafe-04.png"
        ],
        "hotspot": {
          "floor": "pb",
          "x": 72,
          "y": 35
        },
        "revenue": [
          "Consignación",
          "Venta directa"
        ]
      },
      {
        "id": "WORK",
        "name": "Mesas de trabajo",
        "floor": "pb",
        "access": "Sólo con reserva",
        "role": "Mesas de trabajo (misma cocina Salvia)",
        "blurb": "Rincones y mesas con Wi‑Fi y enchufes — interiores y también afuera para estar — fuera del frente de café de calle. Misma cocina y menú de Salvia. No es cowork ni booths de escucha. Sirve a Focus Session, Work & Swim y a quien reservó o ya consumió.",
        "renders": [
          "assets/renders/pb-salon-living-01.png",
          "assets/renders/pb-salon-living-03.png"
        ],
        "hotspot": {
          "floor": "pb",
          "x": 42,
          "y": 45
        },
        "revenue": [
          "Paquetes Focus",
          "Consumo mínimo",
          "Créditos membresía"
        ]
      },
      {
        "id": "SALON",
        "name": "Salón",
        "floor": "pb",
        "access": "Sólo con reserva",
        "role": "Encuentros, lectura, workshops",
        "blurb": "Sala polivalente (ex Cocina/Living en renders): literatura, paneles, workshops y descanso. Alquiler o entrada.",
        "renders": [
          "assets/renders/pb-salon-living-02.png",
          "assets/renders/pb-salon-living-04.png"
        ],
        "hotspot": {
          "floor": "pb",
          "x": 35,
          "y": 55
        },
        "revenue": [
          "Entrada",
          "Alquiler",
          "Patrocinio editorial"
        ]
      },
      {
        "id": "MASSAGE",
        "name": "Cabina",
        "floor": "pb",
        "access": "Sólo con reserva",
        "role": "Masajes para huéspedes",
        "blurb": "Cabina de masajes pensada sobre todo para huéspedes de la Estancia (hotel boutique). Modular y reversible (~10 m²) si ventilación y privacidad lo permiten — sin obra estructural. También puede sumarse a paquetes de patio (Pausa profunda / Private Escape).",
        "renders": [
          "assets/renders/patio-interno-01.png"
        ],
        "hotspot": {
          "floor": "pb",
          "x": 28,
          "y": 40
        },
        "revenue": [
          "Comisión / alquiler de bloque"
        ]
      },
      {
        "id": "GARDEN",
        "name": "Remanso",
        "floor": "pb-patio",
        "access": "Sólo con reserva",
        "role": "Jardín, pile, quincho",
        "blurb": "Piscinas, jardín, parrilla/quincho y apoyo gastronómico. Day passes y turnos 2–3 h. Clima y capacidad limitan el uso.",
        "renders": [
          "assets/renders/patio-interno-02.png",
          "assets/renders/jardin-quincho-01.png",
          "assets/renders/jardin-quincho-02.png",
          "assets/renders/jardin-parrilla-01.png"
        ],
        "hotspot": {
          "floor": "pb-patio",
          "x": 35,
          "y": 50
        },
        "revenue": [
          "Day pass",
          "Turnos privados",
          "Paquetes"
        ]
      },
      {
        "id": "STUDIO",
        "name": "Surco",
        "floor": "subsuelo",
        "access": "Sólo con reserva",
        "role": "Estudio AV",
        "blurb": "Grabación, podcast, video, streaming. Horas, producciones B2B y operador under demand. Compatible con sesiones íntimas filmadas.",
        "renders": [
          "assets/renders/subsuelo-surco-estudio-01.png"
        ],
        "hotspot": {
          "floor": "subsuelo",
          "x": 45,
          "y": 40
        },
        "revenue": [
          "Horas",
          "Producción",
          "Edición",
          "Contratos B2B"
        ]
      },
      {
        "id": "LOUNGE",
        "name": "Reverso",
        "floor": "subsuelo",
        "access": "Sólo con reserva",
        "role": "Eventos privados · día lounge / noche club",
        "blurb": "Mismo espacio de los renders (Vinyl Bar + Club nocturno), reinterpretado: de día lounge íntimo; de noche puede armarse como club según el diseño. En la propuesta comercial NO es club abierto al público: solo eventos privados (amigos del dueño, alquiler chico, o programación que él arme). Ruido acotado por coexistencia con el alojamiento.",
        "renders": [
          "assets/renders/subsuelo-reverso-lounge-01.png",
          "assets/renders/subsuelo-reverso-lounge-02.png",
          "assets/renders/subsuelo-club-noche-01.png",
          "assets/renders/subsuelo-club-noche-02.png"
        ],
        "modes": [
          {
            "id": "day",
            "label": "Día · lounge íntimo",
            "renders": [
              "assets/renders/subsuelo-reverso-lounge-01.png",
              "assets/renders/subsuelo-reverso-lounge-02.png"
            ]
          },
          {
            "id": "night",
            "label": "Noche · club (evento privado)",
            "renders": [
              "assets/renders/subsuelo-club-noche-01.png",
              "assets/renders/subsuelo-club-noche-03.png"
            ]
          }
        ],
        "hotspot": {
          "floor": "subsuelo",
          "x": 22,
          "y": 50
        },
        "revenue": [
          "Alquiler evento",
          "Consumo mínimo",
          "Entrada privada"
        ]
      },
      {
        "id": "STAY",
        "name": "Estancia",
        "floor": "piso1",
        "access": "Privado",
        "role": "Alojamiento premium",
        "blurb": "Habitaciones con anfitrión presente. Desayuno vía logística de Salvia, sin abrir la Estancia al público de calle. Suite Milo fuera del inventario comercial.",
        "renders": [
          "assets/renders/piso1-dormitorio-01.png",
          "assets/renders/piso1-dormitorio-02.png",
          "assets/renders/piso1-suite-01.png"
        ],
        "hotspot": {
          "floor": "piso1",
          "x": 55,
          "y": 45
        },
        "revenue": [
          "Noches",
          "Extras",
          "Paquetes Stay & Create"
        ]
      },
      {
        "id": "SUITE",
        "name": "Suite Milo",
        "floor": "piso1",
        "access": "Privado",
        "role": "Residencia — no comercial",
        "blurb": "Residencia privada de Milo. No se alquila. El público y los eventos no circulan por aquí: es casa, no inventario comercial.",
        "renders": [
          "assets/renders/piso1-suite-01.png",
          "assets/renders/piso1-suite-bano-01.png"
        ],
        "hotspot": {
          "floor": "piso1",
          "x": 30,
          "y": 40
        },
        "revenue": []
      },
      {
        "id": "PRIVATE_SPA",
        "name": "Spa japonés",
        "floor": "piso2",
        "access": "Privado",
        "role": "Wellness solo huéspedes / residencia",
        "blurb": "Wellness de segundo piso (renders originales). Exclusivo de huéspedes y residencia. No day pass ni venta al público de PB.",
        "renders": [
          "assets/renders/piso2-spa-wellness-01.png",
          "assets/renders/piso2-spa-wellness-02.png"
        ],
        "hotspot": {
          "floor": "piso2",
          "x": 50,
          "y": 48
        },
        "revenue": [
          "Incluido o extra de estadía"
        ]
      },
      {
        "id": "TERRAZA",
        "name": "Terraza",
        "floor": "terraza",
        "access": "Privado",
        "role": "Uso privado",
        "blurb": "Terraza superior de uso privado, ligada a la residencia. No hay render comercial aparte: por ahora solo el plano de Marzano.",
        "renders": [],
        "hotspot": {
          "floor": "terraza",
          "x": 50,
          "y": 48
        },
        "revenue": []
      }
    ]
  },
  "packages": {
    "items": [
      {
        "id": "mesa-calle",
        "name": "Mesa de calle",
        "kind": "Paquete",
        "units": [
          "BAR"
        ],
        "customer": "Peatón / local",
        "why": "Consumo diurno healthy frente a specialty coffee",
        "comboNote": "Ticket unitario recurrente; ancla de flujo a la casa."
      },
      {
        "id": "focus",
        "name": "Focus Session",
        "kind": "Paquete",
        "units": [
          "WORK",
          "BAR"
        ],
        "customer": "Remotos",
        "why": "2–4 h en mesas interiores (o patio) + misma cocina/menú de Salvia",
        "comboNote": "Misma cocina y carta del café; asiento fuera del frente de calle para no saturar. Mayor permanencia + ticket comida."
      },
      {
        "id": "work-swim",
        "name": "Work & Swim",
        "kind": "Paquete",
        "units": [
          "WORK",
          "GARDEN",
          "BAR"
        ],
        "customer": "Remotos",
        "why": "Bloque trabajo + patio/pile + menú de Salvia",
        "comboNote": "Misma cocina y carta del café; mesas interiores o afuera para estar. Ticket medio-alto; estacional."
      },
      {
        "id": "brunch",
        "name": "Brunch botánico",
        "kind": "Paquete",
        "units": [
          "BAR",
          "GARDEN"
        ],
        "customer": "Amigos / parejas",
        "why": "Fin de semana healthy + jardín",
        "comboNote": "Fines de semana; buen margen de comida + uso de patio."
      },
      {
        "id": "remanso",
        "name": "Remanso",
        "kind": "Paquete",
        "units": [
          "GARDEN",
          "BAR"
        ],
        "customer": "Locales / turistas",
        "why": "Day pass 2–3 h pile + consumo del local",
        "comboNote": "Referencia Home Hotel pool day; escala más íntima."
      },
      {
        "id": "pausa",
        "name": "Pausa profunda",
        "kind": "Paquete",
        "units": [
          "MASSAGE",
          "GARDEN",
          "BAR"
        ],
        "customer": "Premium",
        "why": "Masaje + pile + comida",
        "comboNote": "Ticket alto; servicio pensado para huéspedes y paquetes premium."
      },
      {
        "id": "escape",
        "name": "Private Escape",
        "kind": "Paquete",
        "units": [
          "GARDEN",
          "MASSAGE",
          "BAR"
        ],
        "customer": "Pareja / grupo",
        "why": "Turno exclusivo del patio + catering",
        "comboNote": "Alto ticket, bajo volumen; costo de oportunidad del patio."
      },
      {
        "id": "creator",
        "name": "Creator Day",
        "kind": "Paquete",
        "units": [
          "STUDIO",
          "BAR"
        ],
        "customer": "Creadores",
        "why": "Jornada AV + alimentación in-house",
        "comboNote": "B2B recurrente potencial; catering suma margen."
      },
      {
        "id": "brand",
        "name": "Brand House",
        "kind": "Paquete",
        "units": [
          "STUDIO",
          "SALON",
          "GARDEN",
          "BAR"
        ],
        "customer": "Marcas / agencias",
        "why": "Locación + producción + catering",
        "comboNote": "Mayor ticket por evento; un presupuesto, varios ítems."
      },
      {
        "id": "retreat",
        "name": "Creative Retreat",
        "kind": "Paquete",
        "units": [
          "WORK",
          "SALON",
          "GARDEN",
          "STUDIO",
          "BAR"
        ],
        "customer": "Equipos",
        "why": "Día corporativo: trabajo, patio, estudio y comida",
        "comboNote": "Bloquea varios recursos — cobrar exclusividad."
      },
      {
        "id": "stay-create",
        "name": "Stay & Create",
        "kind": "Paquete",
        "units": [
          "STAY",
          "STUDIO"
        ],
        "customer": "Artistas B2B",
        "why": "Estadía + estudio, accesos separados",
        "comboNote": "Hospitalidad + AV sin mezclar público de calle."
      },
      {
        "id": "casa",
        "name": "Casa de huéspedes",
        "kind": "Paquete",
        "units": [
          "STAY",
          "PRIVATE_SPA",
          "BAR"
        ],
        "customer": "Huéspedes",
        "why": "Noche + desayuno del local + spa privado",
        "comboNote": "Core hospitalidad; spa no se vende a day guests."
      },
      {
        "id": "entre-lineas",
        "name": "Entre líneas",
        "kind": "Evento",
        "modality": "Entrada",
        "units": [
          "SALON",
          "BAR"
        ],
        "customer": "Lectores / editoriales",
        "why": "Autores, presentaciones, consumo",
        "comboNote": "Entrada o patrocinio + consumo en barra."
      },
      {
        "id": "margen",
        "name": "Margen",
        "kind": "Evento",
        "modality": "Consumición mínima",
        "units": [
          "SALON"
        ],
        "customer": "Lectores",
        "why": "Clubes de lectura y debate",
        "comboNote": "Bajo costo; fideliza comunidad."
      },
      {
        "id": "voz",
        "name": "En voz alta",
        "kind": "Evento",
        "modality": "Entrada",
        "units": [
          "SALON",
          "LOUNGE"
        ],
        "customer": "Público cultural",
        "why": "Narrativa, poesía, música suave",
        "comboNote": "Reverso solo si es evento privado cerrado."
      },
      {
        "id": "ciclos-canto",
        "name": "Ciclos de canto",
        "kind": "Evento",
        "modality": "Entrada",
        "units": [
          "SALON",
          "BAR"
        ],
        "customer": "Público musical / coral",
        "why": "Series de canto, recitales íntimos y ciclos corales",
        "comboNote": "Programación recurrente; ticket + barra. Alternativa: consumición mínima según el ciclo."
      },
      {
        "id": "sobremesa",
        "name": "Sobremesa",
        "kind": "Evento",
        "modality": "Consumición mínima",
        "units": [
          "SALON",
          "BAR"
        ],
        "customer": "Curiosos",
        "why": "Ciencia, filosofía, arte, sociedad",
        "comboNote": "Consumo + curaduría."
      },
      {
        "id": "lado-b",
        "name": "Lado B",
        "kind": "Evento",
        "modality": "Consumición mínima",
        "units": [
          "LOUNGE",
          "BAR"
        ],
        "customer": "Melómanos / invitados",
        "why": "Álbum completo + conversación (evento privado)",
        "comboNote": "Modo día lounge; alquiler o lista cerrada."
      },
      {
        "id": "en-crudo",
        "name": "En crudo",
        "kind": "Evento",
        "modality": "Entrada",
        "units": [
          "STUDIO",
          "LOUNGE",
          "BAR"
        ],
        "customer": "Artistas / invitados",
        "why": "Acústico filmado + lounge + catering (privado)",
        "comboNote": "Producción + evento; alto valor combinado."
      },
      {
        "id": "fuego",
        "name": "A fuego lento",
        "kind": "Evento",
        "modality": "Consumición mínima",
        "units": [
          "BAR",
          "GARDEN",
          "SALON"
        ],
        "customer": "Food + música",
        "why": "Encuentro gastronómico con música",
        "comboNote": "Patio + cocina; clima sensible."
      },
      {
        "id": "reverso-privado",
        "name": "Noche Reverso",
        "kind": "Evento",
        "modality": "Entrada",
        "units": [
          "LOUNGE",
          "BAR"
        ],
        "customer": "Grupo privado / alquiler",
        "why": "Modo club nocturno solo para evento cerrado que arma o aprueba el dueño",
        "comboNote": "Ticket alto / noche; límite de ruido vs. huéspedes arriba."
      }
    ]
  },
  "synergies": {
    "scale": "0 = nula · 1 = baja · 2 = media · 3 = alta. Hipótesis estratégica, no venta observada.",
    "units": [
      "BAR",
      "WORK",
      "SALON",
      "GARDEN",
      "MASSAGE",
      "STUDIO",
      "LOUNGE",
      "STAY"
    ],
    "labels": {
      "BAR": "Salvia",
      "WORK": "Mesas",
      "SALON": "Salón",
      "GARDEN": "Remanso",
      "MASSAGE": "Cabina",
      "STUDIO": "Surco",
      "LOUNGE": "Reverso",
      "STAY": "Estancia"
    },
    "matrix": {
      "BAR": {
        "BAR": 0,
        "WORK": 3,
        "SALON": 3,
        "GARDEN": 3,
        "MASSAGE": 2,
        "STUDIO": 2,
        "LOUNGE": 3,
        "STAY": 3
      },
      "WORK": {
        "BAR": 3,
        "WORK": 0,
        "SALON": 2,
        "GARDEN": 3,
        "MASSAGE": 1,
        "STUDIO": 2,
        "LOUNGE": 1,
        "STAY": 1
      },
      "SALON": {
        "BAR": 3,
        "WORK": 2,
        "SALON": 0,
        "GARDEN": 2,
        "MASSAGE": 0,
        "STUDIO": 3,
        "LOUNGE": 3,
        "STAY": 1
      },
      "GARDEN": {
        "BAR": 3,
        "WORK": 3,
        "SALON": 2,
        "GARDEN": 0,
        "MASSAGE": 3,
        "STUDIO": 1,
        "LOUNGE": 1,
        "STAY": 1
      },
      "MASSAGE": {
        "BAR": 2,
        "WORK": 1,
        "SALON": 0,
        "GARDEN": 3,
        "MASSAGE": 0,
        "STUDIO": 0,
        "LOUNGE": 0,
        "STAY": 1
      },
      "STUDIO": {
        "BAR": 2,
        "WORK": 2,
        "SALON": 3,
        "GARDEN": 1,
        "MASSAGE": 0,
        "STUDIO": 0,
        "LOUNGE": 3,
        "STAY": 2
      },
      "LOUNGE": {
        "BAR": 3,
        "WORK": 1,
        "SALON": 3,
        "GARDEN": 1,
        "MASSAGE": 0,
        "STUDIO": 3,
        "LOUNGE": 0,
        "STAY": 1
      },
      "STAY": {
        "BAR": 3,
        "WORK": 1,
        "SALON": 1,
        "GARDEN": 1,
        "MASSAGE": 1,
        "STUDIO": 2,
        "LOUNGE": 1,
        "STAY": 0
      }
    },
    "comboLogic": [
      {
        "pair": [
          "BAR",
          "WORK"
        ],
        "title": "Comida + permanencia",
        "text": "Focus Session: misma cocina/menú de Salvia; mesas interiores (o afuera) retienen sin saturar el frente de calle."
      },
      {
        "pair": [
          "BAR",
          "GARDEN"
        ],
        "title": "Patio + gastronomía",
        "text": "Remanso / brunch: ticket mayor por turno; estacionalidad y capacidad."
      },
      {
        "pair": [
          "GARDEN",
          "MASSAGE"
        ],
        "title": "Bienestar premium",
        "text": "Pausa profunda / Private Escape: alto ticket, bajo volumen."
      },
      {
        "pair": [
          "STUDIO",
          "LOUNGE"
        ],
        "title": "Producción + evento privado",
        "text": "En crudo / Noche Reverso: un cliente paga estudio + espacio + catering."
      },
      {
        "pair": [
          "STUDIO",
          "SALON",
          "BAR"
        ],
        "title": "Brand House",
        "text": "Marca contrata locación, captura y hospitalidad en un solo presupuesto."
      },
      {
        "pair": [
          "STAY",
          "BAR"
        ],
        "title": "Estancia + local",
        "text": "Desayunos y extras sin abrir spa/suite al público."
      }
    ],
    "cannibalizationNote": "Empaquetar no siempre suma ingresos nuevos: medir si el cliente hubiera pagado cada pieza por separado. Eventos en Reverso o patio pueden bloquear otras reservas — cobrar exclusividad."
  },
  "prices": {
    "asOf": "2026-12",
    "disclaimer": "ARS nominales publicados. No son tarifas Salvadora ni ingresos observados. Revalidar antes de business case. Clic en la fuente para abrir el link.",
    "items": [
      {
        "offer": "Nalüa espresso",
        "price": "ARS 4.500",
        "band": "Café / healthy",
        "source": "F08 · Nalüa Rituals",
        "url": "https://naluawellness.com/rituals"
      },
      {
        "offer": "Nalüa latte",
        "price": "ARS 6.500",
        "band": "Café / healthy",
        "source": "F08 · Nalüa Rituals",
        "url": "https://naluawellness.com/rituals"
      },
      {
        "offer": "Nalüa matcha latte",
        "price": "ARS 8.500",
        "band": "Café / healthy",
        "source": "F08 · Nalüa Rituals",
        "url": "https://naluawellness.com/rituals"
      },
      {
        "offer": "Nalüa bowl yogur + frutas",
        "price": "ARS 17.000",
        "band": "Café / healthy",
        "source": "F08 · Nalüa Rituals",
        "url": "https://naluawellness.com/rituals"
      },
      {
        "offer": "Nalüa matcha + bowl",
        "price": "ARS 25.000",
        "band": "Café / healthy",
        "source": "F08 · Nalüa Rituals",
        "url": "https://naluawellness.com/rituals"
      },
      {
        "offer": "Manawa 1 h / 4 h / día",
        "price": "ARS 10k / 20k / 30k",
        "band": "Cowork",
        "source": "F16 · Manawa",
        "url": "https://www.manawacoworking.com/"
      },
      {
        "offer": "Manawa Flex / Full (mes)",
        "price": "ARS 200k / 300k",
        "band": "Cowork",
        "source": "F16 · Manawa",
        "url": "https://www.manawacoworking.com/"
      },
      {
        "offer": "Las Argies @ Casa Caravan (17/12/26)",
        "price": "USD 40 día · ARS 60k tarjeta",
        "band": "Cowork",
        "source": "F25 · Las Argies",
        "url": "https://www.lasargies.com/event-details-registration/coworking-day-las-argies",
        "note": "Evento puntual"
      },
      {
        "offer": "Home Hotel pile 3 h + desayuno/merienda",
        "price": "ARS 85k lista · 75k efectivo",
        "band": "Patio / spa",
        "source": "F11 · iProfesional",
        "url": "https://www.iprofesional.com/actualidad/471516-pool-day-en-palermo-cuanto-cuesta-pasar-el-dia-en-la-pileta-del-home-hotel.amp",
        "note": "09/12/26"
      },
      {
        "offer": "Home Hotel pile + brunch (día)",
        "price": "ARS 140k lista · 125k efectivo",
        "band": "Patio / spa",
        "source": "F11 · iProfesional",
        "url": "https://www.iprofesional.com/actualidad/471516-pool-day-en-palermo-cuanto-cuesta-pasar-el-dia-en-la-pileta-del-home-hotel.amp"
      },
      {
        "offer": "Home Hotel spa completo",
        "price": "ARS 300.000 / persona",
        "band": "Patio / spa",
        "source": "F10 · Home Hotel",
        "url": "https://homebuenosaires.com/es/spa_es/"
      },
      {
        "offer": "Home Hotel Bigbox brunch + pile ×2",
        "price": "ARS 195.000 / dos",
        "band": "Patio / spa",
        "source": "F12 · Bigbox",
        "url": "https://www.bigbox.com.ar/experiencias/pool-day-en-home-hotel/"
      },
      {
        "offer": "El Ruido ensayo 2 h",
        "price": "ARS 60.000–72.000",
        "band": "Estudio / AV",
        "source": "F21 · El Ruido",
        "url": "https://www.elruidorecords.com/book-online"
      },
      {
        "offer": "El Ruido grabación 4 h / 8 h",
        "price": "ARS 220k / 400k",
        "band": "Estudio / AV",
        "source": "F21 · El Ruido",
        "url": "https://www.elruidorecords.com/book-online"
      },
      {
        "offer": "El Ruido live session AV 4 h",
        "price": "ARS 400.000",
        "band": "Estudio / AV",
        "source": "F21 · El Ruido",
        "url": "https://www.elruidorecords.com/book-online"
      },
      {
        "offer": "DIGITV streaming c/ operador",
        "price": "Desde ARS 35.000/h",
        "band": "Estudio / AV",
        "source": "F23 · DIGITV",
        "url": "https://digitalizados.com.ar/preguntas-frecuentes",
        "note": "CABA, no Palermo"
      },
      {
        "offer": "Casa Caravan habitación (directorio)",
        "price": "Desde USD 60 / noche",
        "band": "Hospitalidad",
        "source": "F26 · VeggieHotels",
        "url": "https://www.veggie-hotels.com/11-1-1349-casa-caravan-plant-based-concept-house-buenos-aires-palermo-argentina.html",
        "note": "No cotización comparable de lujo"
      }
    ]
  },
  "competitors": {
    "finding": "No hay vacío sin competencia (Casa Caravan, Nalüa, Roland). Frente a Cuervo, el diferencial de calle es gastronómico. La apuesta es integración casa + patio + cultura + eventos privados en subsuelo.",
    "items": [
      {
        "name": "Cuervo Café",
        "address": "El Salvador 4580",
        "category": "Café / healthy",
        "offer": "Specialty coffee enfrente",
        "angle": "Local gastronómico healthy, no pelear solo espresso"
      },
      {
        "name": "NEGRO",
        "address": "El Salvador 4200",
        "category": "Café / healthy",
        "offer": "Café y platos diurnos",
        "angle": "Menú corto + yogur/matcha + vínculo patio/cultura"
      },
      {
        "name": "Nalüa / Rituals",
        "address": "Palermo (verificar)",
        "category": "Café / healthy",
        "offer": "Wellness, matcha, yogur",
        "angle": "Frente de calle + jardín, pile y cultura en la misma casa"
      },
      {
        "name": "Roland Coffee",
        "address": "Malabia 1659",
        "category": "Listening",
        "offer": "Café, vinilos, sesiones",
        "angle": "Gastronomía a la calle + AV/lounge en eventos privados"
      },
      {
        "name": "Roman Kissa Bar",
        "address": "Gurruchaga 1916",
        "category": "Listening",
        "offer": "Listening bar nocturno",
        "angle": "Reverso solo privado; frente = comida"
      },
      {
        "name": "Victor Audio Bar",
        "address": "Soler 5130",
        "category": "Listening",
        "offer": "Hi-fi, vinilo, coctelería",
        "angle": "Diferencial diurno gastronómico + bienestar"
      },
      {
        "name": "Casa Caravan",
        "address": "Uriarte 1642",
        "category": "Hospitalidad",
        "offer": "Guesthouse, cowork, pile",
        "angle": "Hospitalidad premium + local de calle propio"
      },
      {
        "name": "Home Hotel",
        "address": "Honduras 5860",
        "category": "Hospitalidad",
        "offer": "Boutique, spa, pool day",
        "angle": "Productos 2–3 h + gastronomía a la calle"
      },
      {
        "name": "Legado Mítico",
        "address": "Gurruchaga 1848",
        "category": "Hospitalidad",
        "offer": "Lujo temático",
        "angle": "Identidad cultural + casa de huéspedes"
      },
      {
        "name": "Manawa Coworking",
        "address": "Nicaragua 4817",
        "category": "Cowork",
        "offer": "Hot desks, pases",
        "angle": "No es cowork; posible aliado"
      },
      {
        "name": "El Ruido Records",
        "address": "Av. Córdoba 5200",
        "category": "Estudio / AV",
        "offer": "Ensayo, grabación",
        "angle": "AV + gastronomía + locación juntos"
      },
      {
        "name": "Stream Lab",
        "address": "Arévalo 1462",
        "category": "Estudio / AV",
        "offer": "Streaming multicámara",
        "angle": "Paquete estudio + evento + catering"
      },
      {
        "name": "Casa Spotify",
        "address": "Fitz Roy 1460",
        "category": "Estudio / AV",
        "offer": "Podcast, escucha, acústicos",
        "angle": "Modelo de programación; no alquiler convencional"
      },
      {
        "name": "Eterna Cadencia",
        "address": "Honduras 5582",
        "category": "Cultura",
        "offer": "Librería, editorial",
        "angle": "Alianza editorial, no replicar gran librería"
      }
    ]
  },
  "memberships": {
    "note": "Salvia, el patio y los eventos se pueden usar sin ser miembro. Las membresías no son ‘todo incluido’: dan cupos o créditos por mes para no saturar lo que escasea (mesas, pile, masajes).",
    "exclusions": "Suite Milo, el spa japonés del piso superior y las habitaciones de Estancia no vienen con la membresía. Se reservan aparte, como huésped o paquete, si hay disponibilidad.",
    "priceDisclaimer": "Precios mensuales exploratorios en ARS (dic 2026), anclados a referentes Palermo (Manawa Flex/Full, day pass pile Home Hotel, ticket café Nalüa). No son tarifas finales de Salvadora.",
    "rows": [
      {
        "id": "price",
        "label": "Precio / mes (aprox.)",
        "kind": "price"
      },
      {
        "id": "bar",
        "label": "Crédito consumo en Salvia",
        "kind": "quota"
      },
      {
        "id": "work",
        "label": "Mesas de trabajo (sesiones 2–4 h)",
        "kind": "quota"
      },
      {
        "id": "pool",
        "label": "Turnos pile Remanso",
        "kind": "quota"
      },
      {
        "id": "massage",
        "label": "Masajes Cabina (huésped / premium)",
        "kind": "quota"
      },
      {
        "id": "events",
        "label": "Entradas a eventos culturales",
        "kind": "quota"
      },
      {
        "id": "priority",
        "label": "Preventa / prioridad de cupo",
        "kind": "flag"
      },
      {
        "id": "guests",
        "label": "Invitaciones transferibles",
        "kind": "quota"
      }
    ],
    "tiers": [
      {
        "id": "habituales",
        "name": "Habituales",
        "blurb": "Vecino frecuente: consumo + comunidad cultural.",
        "priceApprox": "ARS 45.000",
        "perMonth": {
          "price": "ARS 45.000",
          "bar": "ARS 25.000",
          "work": "—",
          "pool": "—",
          "massage": "—",
          "events": "1 / mes",
          "priority": "Sí",
          "guests": "—"
        }
      },
      {
        "id": "focus",
        "name": "Focus",
        "blurb": "Remoto / creador: mesas + misma cocina Salvia.",
        "priceApprox": "ARS 120.000",
        "perMonth": {
          "price": "ARS 120.000",
          "bar": "ARS 35.000",
          "work": "8 / mes",
          "pool": "—",
          "massage": "—",
          "events": "2 / mes",
          "priority": "Sí",
          "guests": "—"
        }
      },
      {
        "id": "remanso",
        "name": "Remanso",
        "blurb": "Bienestar: pile + masaje + consumo.",
        "priceApprox": "ARS 180.000",
        "perMonth": {
          "price": "ARS 180.000",
          "bar": "ARS 40.000",
          "work": "—",
          "pool": "3 / mes",
          "massage": "1 / mes",
          "events": "2 / mes",
          "priority": "Sí",
          "guests": "—"
        }
      },
      {
        "id": "casa",
        "name": "Casa",
        "blurb": "Todo el hub en cupos mensuales + invitados.",
        "priceApprox": "ARS 280.000",
        "perMonth": {
          "price": "ARS 280.000",
          "bar": "ARS 50.000",
          "work": "8 / mes",
          "pool": "4 / mes",
          "massage": "2 / mes",
          "events": "4 / mes",
          "priority": "Sí",
          "guests": "2 / mes"
        }
      }
    ]
  },
  "opex_notes": {
    "northStar": "La prioridad es un hub tranquilo, social y flexible: un lugar para estar, crear y encontrarse sin forzar el ritmo. Si se cubren los costos operativos sosteniendo esa calidad, el proyecto va bien — no hace falta maximizar ingresos a costa de la calma o la identidad.",
    "explorerIntro": "Los precios arrancan en tarifas publicadas de referentes en Palermo / CABA (research dic 2026). La idea es subir o bajar esos precios y ver cómo se mueve la cobertura. Los volúmenes (días, cubiertos, cupos, horas, noches) son hipótesis de uso, no ventas observadas.",
    "costCenters": [
      {
        "id": "residence",
        "name": "Residencia privada",
        "includes": "Suite Milo y gastos de vivir en el edificio",
        "rule": "No es inventario comercial. Acordar si algún gasto entra en el objetivo de cobertura."
      },
      {
        "id": "hospitality",
        "name": "Hospitalidad + spa superior",
        "includes": "Habitaciones vendibles, spa japonés, amenities, atención del anfitrión",
        "rule": "Separado del público de calle. Spa no se vende como day pass."
      },
      {
        "id": "commercial",
        "name": "Operación comercial",
        "includes": "Salvia, Ediciones, mesas, Salón, Remanso, Cabina, Surco, Reverso (eventos privados)",
        "rule": "Asignar costos compartidos con reglas transparentes (m², horas, uso)."
      }
    ],
    "levers": [
      {
        "id": "barDays",
        "kind": "volume",
        "label": "Días de local abiertos / mes",
        "unit": "días",
        "default": 26,
        "min": 16,
        "max": 30,
        "hint": "Volumen (hipótesis de uso)."
      },
      {
        "id": "barTicket",
        "kind": "price",
        "label": "Ticket promedio Salvia (ARS)",
        "unit": "ARS",
        "default": 17000,
        "min": 4500,
        "max": 30000,
        "hint": "Default = bowl yogur Nalüa ARS 17.000 (F08, dic 2026). Subí/bajá vs. ese referente."
      },
      {
        "id": "barCovers",
        "kind": "volume",
        "label": "Cubiertos / día",
        "unit": "pers.",
        "default": 40,
        "min": 10,
        "max": 120,
        "hint": "Volumen (hipótesis de uso)."
      },
      {
        "id": "poolSlots",
        "kind": "volume",
        "label": "Cupos pile vendidos / mes",
        "unit": "cupos",
        "default": 60,
        "min": 0,
        "max": 200,
        "hint": "Volumen (hipótesis; estacional)."
      },
      {
        "id": "poolPrice",
        "kind": "price",
        "label": "Precio day pass pile (ARS)",
        "unit": "ARS",
        "default": 75000,
        "min": 30000,
        "max": 150000,
        "hint": "Default = Home Hotel pile 3 h efectivo ARS 75.000 (F11, dic 2026). Lista ~85.000."
      },
      {
        "id": "studioHours",
        "kind": "volume",
        "label": "Horas estudio vendidas / mes",
        "unit": "h",
        "default": 20,
        "min": 0,
        "max": 80,
        "hint": "Volumen (hipótesis de uso)."
      },
      {
        "id": "studioRate",
        "kind": "price",
        "label": "Tarifa estudio / h (ARS)",
        "unit": "ARS",
        "default": 35000,
        "min": 20000,
        "max": 100000,
        "hint": "Default = DIGITV streaming c/ operador desde ARS 35.000/h (F23). El Ruido ensayo ~30–36k/h implícito."
      },
      {
        "id": "privateEvents",
        "kind": "volume",
        "label": "Eventos privados Reverso / mes",
        "unit": "eventos",
        "default": 2,
        "min": 0,
        "max": 8,
        "hint": "Volumen (hipótesis; solo eventos privados)."
      },
      {
        "id": "eventFee",
        "kind": "price",
        "label": "Ingreso medio por evento privado (ARS)",
        "unit": "ARS",
        "default": 400000,
        "min": 100000,
        "max": 1500000,
        "hint": "Default = El Ruido live session AV 4 h ARS 400.000 (F21) como proxy de paquete evento+producción."
      },
      {
        "id": "roomsSold",
        "kind": "volume",
        "label": "Noches habitación / mes",
        "unit": "noches",
        "default": 40,
        "min": 0,
        "max": 150,
        "hint": "Volumen (hipótesis; Suite Milo fuera del inventario)."
      },
      {
        "id": "adr",
        "kind": "price",
        "label": "ADR Estancia (ARS)",
        "unit": "ARS",
        "default": 180000,
        "min": 60000,
        "max": 400000,
        "hint": "Sin comp-set boutique homogéneo en Palermo aún. Punto de partida para sensibilidad (no tarifa de un competidor concreto)."
      },
      {
        "id": "fixedOpex",
        "kind": "cost",
        "label": "OPEX fijo comercial / mes (ARS)",
        "unit": "ARS",
        "default": 3500000,
        "min": 1000000,
        "max": 10000000,
        "hint": "Costo (placeholder). Reemplazar con números reales de operación."
      }
    ],
    "formulas": [
      "Ingreso bar ≈ días × cubiertos × ticket",
      "Ingreso pile ≈ cupos × precio",
      "Ingreso estudio ≈ horas × tarifa",
      "Ingreso Reverso ≈ eventos × fee",
      "Ingreso Estancia ≈ noches × ADR",
      "Cobertura ≈ (suma ingresos) / OPEX fijo × 100% — sin costos variables ni impuestos"
    ],
    "warnings": [
      "Precios por defecto = tarifas publicadas de referentes (Nalüa, Home Hotel, DIGITV, El Ruido, etc., dic 2026). El explorador sirve para ver la rentabilidad si Salvadora cobra más o menos que esos referentes.",
      "Volúmenes (días, cubiertos, cupos, horas, noches) son hipótesis de uso, no demanda medida.",
      "ADR de Estancia no tiene aún un comparable boutique homogéneo en Palermo; es solo punto de partida.",
      "No incluyen costos variables, impuestos, deuda ni residencia. El OPEX fijo es un placeholder."
    ]
  }
};
