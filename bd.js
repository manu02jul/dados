const db = {
  "curso": [
    {
      "id": 1,
      "nome": "Enfermagem",
      "salarioMedioAtual": 4500,
      "cotas": [
        {
          "ano": 2016,
          "tipoCota": [
            { "cota": "Negros", "vagas": 1, "candidatos": 5, "notaMinima": null },
            { "cota": "Pública Negros", "vagas": 6, "candidatos": null, "notaMinima": null },
            { "cota": "PCD", "vagas": 1, "candidatos": null, "notaMinima": null },
            { "cota": "Esc. Pública", "vagas": 8, "candidatos": 104, "notaMinima": 2611 },
            { "cota": "Universal", "vagas": 8, "candidatos": 113, "notaMinima": 3584 }
          ]
        },
        {
          "ano": 2017,
          "tipoCota": [
            { "cota": "Negros", "vagas": 6, "candidatos": 4, "notaMinima": 2457 },
            { "cota": "Pública Negros", "vagas": 2, "candidatos": null, "notaMinima": null },
            { "cota": "PCD", "vagas": null, "candidatos": null, "notaMinima": null },
            { "cota": "Esc. Pública", "vagas": 2, "candidatos": 112, "notaMinima": 2925 },
            { "cota": "Universal", "vagas": 7, "candidatos": 122, "notaMinima": 3142 }
          ]
        },
        {
          "ano": 2018,
          "tipoCota": [
            { "cota": "Negros", "vagas": 2, "candidatos": 4, "notaMinima": null },
            { "cota": "Pública Negros", "vagas": null, "candidatos": null, "notaMinima": null },
            { "cota": "PCD", "vagas": null, "candidatos": null, "notaMinima": null },
            { "cota": "Esc. Pública", "vagas": 9, "candidatos": 136, "notaMinima": 3052 },
            { "cota": "Universal", "vagas": 11, "candidatos": 171, "notaMinima": 3485 }
          ]
        },
        {
          "ano": 2019,
          "tipoCota": [
            { "cota": "Negros", "vagas": 6, "candidatos": 10, "notaMinima": null },
            { "cota": "Pública Negros", "vagas": 1, "candidatos": null, "notaMinima": null },
            { "cota": "PCD", "vagas": null, "candidatos": null, "notaMinima": null },
            { "cota": "Esc. Pública", "vagas": 1, "candidatos": 131, "notaMinima": 3052 },
            { "cota": "Universal", "vagas": 8, "candidatos": 160, "notaMinima": 3485 }
          ]
        },
        {
          "ano": 2020,
          "tipoCota": [
            { "cota": "Negros", "vagas": null, "candidatos": null, "notaMinima": null },
            { "cota": "Pública Negros", "vagas": 3, "candidatos": 10, "notaMinima": 1919 },
            { "cota": "PCD", "vagas": null, "candidatos": null, "notaMinima": null },
            { "cota": "Esc. Pública", "vagas": 12, "candidatos": 78, "notaMinima": 2590 },
            { "cota": "Universal", "vagas": 15, "candidatos": 131, "notaMinima": 3059 }
          ]
        },
        {
          "ano": 2021,
          "tipoCota": [
            { "cota": "Negros", "vagas": null, "candidatos": null, "notaMinima": null },
            { "cota": "Pública Negros", "vagas": 2, "candidatos": 7, "notaMinima": 2331 },
            { "cota": "PCD", "vagas": null, "candidatos": null, "notaMinima": null },
            { "cota": "Esc. Pública", "vagas": 6, "candidatos": 99, "notaMinima": 3204 },
            { "cota": "Universal", "vagas": 7, "candidatos": 83, "notaMinima": 3739 }
          ]
        },
        {
          "ano": 2022,
          "tipoCota": [
            { "cota": "Negros", "vagas": 2, "candidatos": 2, "notaMinima": 2146 },
            { "cota": "Pública Negros", "vagas": 3, "candidatos": 5, "notaMinima": 2146 },
            { "cota": "PCD", "vagas": 2, "candidatos": 1, "notaMinima": null },
            { "cota": "Esc. Pública", "vagas": 12, "candidatos": 65, "notaMinima": 2762 },
            { "cota": "Universal", "vagas": 11, "candidatos": 68, "notaMinima": 3304 }
          ]
        },
        {
          "ano": 2023,
          "tipoCota": [
            { "cota": "Negros", "vagas": 2, "candidatos": 5, "notaMinima": 2184 },
            { "cota": "Pública Negros", "vagas": 3, "candidatos": 1, "notaMinima": 2184 },
            { "cota": "PCD", "vagas": 2, "candidatos": 6, "notaMinima": null },
            { "cota": "Esc. Pública", "vagas": 12, "candidatos": 81, "notaMinima": 2692 },
            { "cota": "Universal", "vagas": 11, "candidatos": 67, "notaMinima": 3426 }
          ]
        },
        {
          "ano": 2024,
          "tipoCota": [
            { "cota": "Negros", "vagas": 2, "candidatos": 8, "notaMinima": 2661 },
            { "cota": "Pública Negros", "vagas": 4, "candidatos": 2, "notaMinima": 2661 },
            { "cota": "PCD", "vagas": 2, "candidatos": 6, "notaMinima": null },
            { "cota": "Esc. Pública", "vagas": 5, "candidatos": 82, "notaMinima": 3282 },
            { "cota": "Universal", "vagas": 14, "candidatos": 68, "notaMinima": 3414 }
          ]
        },
        {
          "ano": 2025,
          "tipoCota": [
            { "cota": "Negros", "vagas": 2, "candidatos": 3, "notaMinima": 2348 },
            { "cota": "Pública Negros", "vagas": 4, "candidatos": 7, "notaMinima": 2348 },
            { "cota": "PCD", "vagas": 2, "candidatos": 1, "notaMinima": null },
            { "cota": "Esc. Pública", "vagas": 5, "candidatos": 62, "notaMinima": 3213 },
            { "cota": "Universal", "vagas": 14, "candidatos": 54, "notaMinima": 3430 }
          ]
        }
      ]
    }
  ]
};