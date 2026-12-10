// ============================================================================
// Equipment database — Flake Ice Machines (Snowkey), Ice Generators (GENEGLACE),
// Plate Heat Exchangers (Thermowave thermolineVario)
// All figures transcribed directly from manufacturer catalogues supplied by the user.
// ============================================================================
// GENEGLACE — tách từ EEselect ngày 2026-11-26.
// ============================================================================

const DATABASE = {
 "brands": [
  {
   "id": "geneglace",
   "name": "GENEGLACE",
   "fullName": "GENEGLACE — Flake-Ice Generators F600 to F2000",
   "color": "#1155aa",
   "productLines": [
    {
     "id": "generators",
     "name": "Máy tạo đá vảy (Generators) F600–F2000",
     "kind": "generator",
     "reqTemplate": "ice",
     "note": "Chọn dòng máy + phiên bản để xem kích thước/kết nối, hoặc dùng công cụ tra bảng thông số vận hành theo môi chất/tần số/công suất mong muốn.",
     "families": [
      {
       "family": "F600",
       "variants": [
        {
         "code": "ABF (R22/R404a)",
         "netWeight": 970,
         "length": 1500,
         "width": 1200,
         "height": 2050,
         "volume": 200,
         "mwp": 15,
         "chargeR22R404a": 100,
         "chargeNH3": 80
        },
        {
         "code": "ABF NH3",
         "netWeight": 950,
         "length": 1560,
         "width": 1200,
         "height": 2050,
         "volume": 200,
         "mwp": 15,
         "chargeR22R404a": 100,
         "chargeNH3": 80
        },
        {
         "code": "SBF (R22/R404a)",
         "netWeight": 850,
         "length": 1050,
         "width": 1050,
         "height": 1800,
         "volume": 90,
         "mwp": 15,
         "chargeR22R404a": 60,
         "chargeNH3": 40
        },
        {
         "code": "SBF NH3",
         "netWeight": 850,
         "length": 1100,
         "width": 1050,
         "height": 1800,
         "volume": 90,
         "mwp": 18.5,
         "chargeR22R404a": 60,
         "chargeNH3": 40,
         "suction": "DN 80",
         "liquidIn": "2\"",
         "feed": "Cấp dịch bằng bơm tuần hoàn, tỉ lệ tuần hoàn 4–5; van tiết lưu và van an toàn ngoài phạm vi cung cấp",
         "source": "Catalogue GENEGLACE TEC-GU-F 600 SBF NH3 (01/2017)"
        }
       ],
       "opParams": {
        "units": {
         "power": "kW",
         "condT": "°C",
         "speed": "r.p.h",
         "thickness": "mm",
         "evapT": "°C"
        },
        "R22": {
         "f50": [
          {
           "prod": 9,
           "power": 45,
           "condMax": 55,
           "condMin": 30,
           "speed": 74,
           "thickness": 2,
           "evapT": -18
          },
          {
           "prod": 10,
           "power": 50,
           "condMax": 55,
           "condMin": 30,
           "speed": 74,
           "thickness": 2.3,
           "evapT": -21
          },
          {
           "prod": 11,
           "power": 55,
           "condMax": 55,
           "condMin": 30,
           "speed": 93,
           "thickness": 2,
           "evapT": -21.5
          },
          {
           "prod": 12,
           "power": 60,
           "condMax": 55,
           "condMin": 30,
           "speed": 93,
           "thickness": 2.2,
           "evapT": -24
          },
          {
           "prod": 13,
           "power": 65,
           "condMax": 55,
           "condMin": 30,
           "speed": 112,
           "thickness": 2,
           "evapT": -25.5
          },
          {
           "prod": 14,
           "power": 70,
           "condMax": 53,
           "condMin": 30,
           "speed": 132,
           "thickness": 1.8,
           "evapT": -25.5
          }
         ],
         "f60": [
          {
           "prod": 9,
           "power": 45,
           "condMax": 55,
           "condMin": 30,
           "speed": 74,
           "thickness": 2,
           "evapT": -18
          },
          {
           "prod": 10,
           "power": 50,
           "condMax": 55,
           "condMin": 30,
           "speed": 74,
           "thickness": 2.3,
           "evapT": -21
          },
          {
           "prod": 11,
           "power": 55,
           "condMax": 55,
           "condMin": 30,
           "speed": 89,
           "thickness": 2.1,
           "evapT": -22
          },
          {
           "prod": 12,
           "power": 60,
           "condMax": 55,
           "condMin": 30,
           "speed": 89,
           "thickness": 2.3,
           "evapT": -25
          },
          {
           "prod": 13,
           "power": 65,
           "condMax": 55,
           "condMin": 30,
           "speed": 113,
           "thickness": 2,
           "evapT": -25.5
          },
          {
           "prod": 14,
           "power": 70,
           "condMax": 55,
           "condMin": 30,
           "speed": 120,
           "thickness": 2,
           "evapT": -27
          }
         ]
        },
        "R404a": {
         "f50": [
          {
           "prod": 9,
           "power": 45,
           "condMax": 55,
           "condMin": 30,
           "speed": 74,
           "thickness": 2.5,
           "evapT": -18.5
          },
          {
           "prod": 10,
           "power": 50,
           "condMax": 52,
           "condMin": 30,
           "speed": 74,
           "thickness": 2.2,
           "evapT": -19
          },
          {
           "prod": 11,
           "power": 55,
           "condMax": 50,
           "condMin": 30,
           "speed": 93,
           "thickness": 1.9,
           "evapT": -19.5
          },
          {
           "prod": 12,
           "power": 60,
           "condMax": 44,
           "condMin": 30,
           "speed": 112,
           "thickness": 1.9,
           "evapT": -23
          }
         ],
         "f60": [
          {
           "prod": 9,
           "power": 45,
           "condMax": 55,
           "condMin": 30,
           "speed": 74,
           "thickness": 2,
           "evapT": -18
          },
          {
           "prod": 10,
           "power": 50,
           "condMax": 52,
           "condMin": 30,
           "speed": 89,
           "thickness": 1.9,
           "evapT": -19.5
          },
          {
           "prod": 11,
           "power": 55,
           "condMax": 50,
           "condMin": 30,
           "speed": 89,
           "thickness": 2.1,
           "evapT": -22
          },
          {
           "prod": 12,
           "power": 60,
           "condMax": 44,
           "condMin": 30,
           "speed": 113,
           "thickness": 1.9,
           "evapT": -23
          }
         ]
        },
        "NH3": {
         "f50": [
          {
           "prod": 9,
           "power": 45,
           "condMax": null,
           "condMin": null,
           "speed": 74,
           "thickness": 2.1,
           "evapT": -18.0
          },
          {
           "prod": 10,
           "power": 50,
           "condMax": null,
           "condMin": null,
           "speed": 74,
           "thickness": 2.3,
           "evapT": -21.0
          },
          {
           "prod": 11,
           "power": 55,
           "condMax": null,
           "condMin": null,
           "speed": 93,
           "thickness": 2.0,
           "evapT": -21.5
          },
          {
           "prod": 12,
           "power": 60,
           "condMax": null,
           "condMin": null,
           "speed": 93,
           "thickness": 2.2,
           "evapT": -24.0
          },
          {
           "prod": 13,
           "power": 65,
           "condMax": null,
           "condMin": null,
           "speed": 112,
           "thickness": 2.0,
           "evapT": -25.5
          },
          {
           "prod": 14,
           "power": 70,
           "condMax": null,
           "condMin": null,
           "speed": 132,
           "thickness": 1.8,
           "evapT": -25.5
          }
         ],
         "f60": [
          {
           "prod": 9,
           "power": 45,
           "condMax": null,
           "condMin": null,
           "speed": 74,
           "thickness": 2.1,
           "evapT": -18.0
          },
          {
           "prod": 10,
           "power": 50,
           "condMax": null,
           "condMin": null,
           "speed": 74,
           "thickness": 2.3,
           "evapT": -21.0
          },
          {
           "prod": 11,
           "power": 55,
           "condMax": null,
           "condMin": null,
           "speed": 89,
           "thickness": 2.1,
           "evapT": -22.0
          },
          {
           "prod": 12,
           "power": 60,
           "condMax": null,
           "condMin": null,
           "speed": 89,
           "thickness": 2.3,
           "evapT": -24.5
          },
          {
           "prod": 13,
           "power": 65,
           "condMax": null,
           "condMin": null,
           "speed": 113,
           "thickness": 2.0,
           "evapT": -25.5
          },
          {
           "prod": 14,
           "power": 70,
           "condMax": null,
           "condMin": null,
           "speed": 135,
           "thickness": 1.7,
           "evapT": -25.0
          }
         ]
        }
       }
      },
      {
       "family": "F800",
       "variants": [
        {
         "code": "ABF (R22/R404a)",
         "netWeight": 2500,
         "length": 1550,
         "width": 1550,
         "height": 3100,
         "volume": 325,
         "mwp": 15,
         "chargeR22R404a": 180,
         "chargeNH3": 130
        },
        {
         "code": "ABF NH3",
         "netWeight": 2500,
         "length": 1550,
         "width": 1550,
         "height": 3100,
         "volume": 325,
         "mwp": 15,
         "chargeR22R404a": 180,
         "chargeNH3": 130
        },
        {
         "code": "ABF-2 (R22/R404a)",
         "netWeight": null,
         "length": null,
         "width": null,
         "height": null,
         "volume": 715,
         "mwp": 15,
         "chargeR22R404a": 350,
         "chargeNH3": null
        },
        {
         "code": "SBF (R22/R404a)",
         "netWeight": 2300,
         "length": 1300,
         "width": 1300,
         "height": 2750,
         "volume": 190,
         "mwp": 15,
         "chargeR22R404a": 125,
         "chargeNH3": 85
        },
        {
         "code": "SBF NH3",
         "netWeight": 2200,
         "length": 1340,
         "width": 1340,
         "height": 2750,
         "volume": 190,
         "mwp": 18.5,
         "chargeR22R404a": 125,
         "chargeNH3": 85,
         "suction": "DN 150",
         "liquidIn": "DN 80",
         "feed": "Cấp dịch bằng bơm tuần hoàn, tỉ lệ tuần hoàn 4–5; van tiết lưu và van an toàn ngoài phạm vi cung cấp",
         "source": "Catalogue GENEGLACE TEC-GU-F 800 SBF NH3 (01/2021)"
        }
       ],
       "opParams": {
        "units": {
         "power": "kW",
         "condT": "°C",
         "speed": "r.p.h",
         "thickness": "mm",
         "evapT": "°C"
        },
        "R22": {
         "f50": [
          {
           "prod": 13,
           "power": 65,
           "condMax": 55,
           "condMin": 30,
           "speed": 62,
           "thickness": 2.1,
           "evapT": -17
          },
          {
           "prod": 14,
           "power": 70,
           "condMax": 55,
           "condMin": 30,
           "speed": 62,
           "thickness": 2.2,
           "evapT": -20
          },
          {
           "prod": 15,
           "power": 75,
           "condMax": 55,
           "condMin": 30,
           "speed": 77,
           "thickness": 1.9,
           "evapT": -19
          },
          {
           "prod": 16,
           "power": 80,
           "condMax": 55,
           "condMin": 30,
           "speed": 77,
           "thickness": 2,
           "evapT": -21
          },
          {
           "prod": 17,
           "power": 85,
           "condMax": 55,
           "condMin": 30,
           "speed": 77,
           "thickness": 2.2,
           "evapT": -22.5
          },
          {
           "prod": 18,
           "power": 90,
           "condMax": 55,
           "condMin": 30,
           "speed": 93,
           "thickness": 1.9,
           "evapT": -22.5
          }
         ],
         "f60": [
          {
           "prod": 13,
           "power": 65,
           "condMax": 55,
           "condMin": 30,
           "speed": 60,
           "thickness": 2.1,
           "evapT": -17
          },
          {
           "prod": 14,
           "power": 70,
           "condMax": 55,
           "condMin": 30,
           "speed": 74,
           "thickness": 1.9,
           "evapT": -18
          },
          {
           "prod": 15,
           "power": 75,
           "condMax": 55,
           "condMin": 30,
           "speed": 74,
           "thickness": 2,
           "evapT": -19.5
          },
          {
           "prod": 16,
           "power": 80,
           "condMax": 55,
           "condMin": 30,
           "speed": 74,
           "thickness": 2.1,
           "evapT": -21
          },
          {
           "prod": 17,
           "power": 85,
           "condMax": 55,
           "condMin": 30,
           "speed": 74,
           "thickness": 2.3,
           "evapT": -23
          },
          {
           "prod": 18,
           "power": 90,
           "condMax": 55,
           "condMin": 30,
           "speed": 93,
           "thickness": 1.9,
           "evapT": -22.5
          }
         ]
        },
        "R404a": {
         "f50": [
          {
           "prod": 13,
           "power": 65,
           "condMax": 55,
           "condMin": 30,
           "speed": 50,
           "thickness": 2.5,
           "evapT": -18.5
          },
          {
           "prod": 14,
           "power": 70,
           "condMax": 52,
           "condMin": 30,
           "speed": 62,
           "thickness": 2.2,
           "evapT": -19
          },
          {
           "prod": 15,
           "power": 75,
           "condMax": 48,
           "condMin": 30,
           "speed": 77,
           "thickness": 1.9,
           "evapT": -19.5
          },
          {
           "prod": 15.5,
           "power": 77.5,
           "condMax": 45,
           "condMin": 30,
           "speed": 77,
           "thickness": 2,
           "evapT": -21
          }
         ],
         "f60": [
          {
           "prod": 13,
           "power": 65,
           "condMax": 55,
           "condMin": 30,
           "speed": 60,
           "thickness": 2.1,
           "evapT": -17
          },
          {
           "prod": 14,
           "power": 70,
           "condMax": 52,
           "condMin": 30,
           "speed": 74,
           "thickness": 1.9,
           "evapT": -18
          },
          {
           "prod": 15,
           "power": 75,
           "condMax": 48,
           "condMin": 30,
           "speed": 74,
           "thickness": 2,
           "evapT": -20
          },
          {
           "prod": 15.5,
           "power": 77.5,
           "condMax": 45,
           "condMin": 30,
           "speed": 74,
           "thickness": 2.1,
           "evapT": -21
          }
         ]
        },
        "NH3": {
         "f50": [
          {
           "prod": 13,
           "power": 65,
           "condMax": null,
           "condMin": null,
           "speed": 62,
           "thickness": 2.1,
           "evapT": -17.0
          },
          {
           "prod": 14,
           "power": 70,
           "condMax": null,
           "condMin": null,
           "speed": 62,
           "thickness": 2.2,
           "evapT": -19.0
          },
          {
           "prod": 15,
           "power": 75,
           "condMax": null,
           "condMin": null,
           "speed": 77,
           "thickness": 1.9,
           "evapT": -19.0
          },
          {
           "prod": 16,
           "power": 80,
           "condMax": null,
           "condMin": null,
           "speed": 77,
           "thickness": 2.0,
           "evapT": -20.5
          },
          {
           "prod": 17,
           "power": 85,
           "condMax": null,
           "condMin": null,
           "speed": 77,
           "thickness": 2.2,
           "evapT": -22.5
          },
          {
           "prod": 18,
           "power": 90,
           "condMax": null,
           "condMin": null,
           "speed": 93,
           "thickness": 1.9,
           "evapT": -22.5
          },
          {
           "prod": 19,
           "power": 95,
           "condMax": null,
           "condMin": null,
           "speed": 93,
           "thickness": 2.0,
           "evapT": -24.0
          },
          {
           "prod": 20,
           "power": 100,
           "condMax": null,
           "condMin": null,
           "speed": 93,
           "thickness": 2.1,
           "evapT": -26.0
          },
          {
           "prod": 21,
           "power": 105,
           "condMax": null,
           "condMin": null,
           "speed": 93,
           "thickness": 2.2,
           "evapT": -28.0
          }
         ],
         "f60": [
          {
           "prod": 13,
           "power": 65,
           "condMax": null,
           "condMin": null,
           "speed": 60,
           "thickness": 2.1,
           "evapT": -17.5
          },
          {
           "prod": 14,
           "power": 70,
           "condMax": null,
           "condMin": null,
           "speed": 74,
           "thickness": 1.9,
           "evapT": -18.0
          },
          {
           "prod": 15,
           "power": 75,
           "condMax": null,
           "condMin": null,
           "speed": 74,
           "thickness": 2.0,
           "evapT": -19.5
          },
          {
           "prod": 16,
           "power": 80,
           "condMax": null,
           "condMin": null,
           "speed": 74,
           "thickness": 2.1,
           "evapT": -21.0
          },
          {
           "prod": 17,
           "power": 85,
           "condMax": null,
           "condMin": null,
           "speed": 74,
           "thickness": 2.3,
           "evapT": -23.0
          },
          {
           "prod": 18,
           "power": 90,
           "condMax": null,
           "condMin": null,
           "speed": 93,
           "thickness": 1.9,
           "evapT": -22.5
          },
          {
           "prod": 19,
           "power": 95,
           "condMax": null,
           "condMin": null,
           "speed": 93,
           "thickness": 2.0,
           "evapT": -24.0
          },
          {
           "prod": 20,
           "power": 100,
           "condMax": null,
           "condMin": null,
           "speed": 93,
           "thickness": 2.1,
           "evapT": -26.0
          },
          {
           "prod": 21,
           "power": 105,
           "condMax": null,
           "condMin": null,
           "speed": 93,
           "thickness": 2.2,
           "evapT": -28.0
          }
         ]
        }
       }
      },
      {
       "family": "F900",
       "variants": [
        {
         "code": "ABF (R22/R404a)",
         "netWeight": 3100,
         "length": 1950,
         "width": 1950,
         "height": 3100,
         "volume": 485,
         "mwp": 15,
         "chargeR22R404a": 260,
         "chargeNH3": 200
        },
        {
         "code": "ABF NH3",
         "netWeight": 3100,
         "length": 1950,
         "width": 1950,
         "height": 3100,
         "volume": 485,
         "mwp": 15,
         "chargeR22R404a": 260,
         "chargeNH3": 200
        },
        {
         "code": "SBF (R22/R404a)",
         "netWeight": 2800,
         "length": 1700,
         "width": 1660,
         "height": 2750,
         "volume": 260,
         "mwp": 15,
         "chargeR22R404a": 145,
         "chargeNH3": 100
        },
        {
         "code": "SBF NH3",
         "netWeight": 2800,
         "length": 1600,
         "width": 1600,
         "height": 2750,
         "volume": 260,
         "mwp": 18.5,
         "chargeR22R404a": 145,
         "chargeNH3": 100,
         "suction": "DN 150",
         "liquidIn": "DN 80",
         "feed": "Cấp dịch bằng bơm tuần hoàn, tỉ lệ tuần hoàn 4–5; van tiết lưu và van an toàn ngoài phạm vi cung cấp",
         "source": "Catalogue GENEGLACE TEC-GU-F 900 SBF NH3 (01/2017)"
        }
       ],
       "opParams": {
        "units": {
         "power": "kW",
         "condT": "°C",
         "speed": "r.p.h",
         "thickness": "mm",
         "evapT": "°C"
        },
        "R22": {
         "f50": [
          {
           "prod": 19,
           "power": 95,
           "condMax": 55,
           "condMin": 30,
           "speed": 62,
           "thickness": 2.3,
           "evapT": -19
          },
          {
           "prod": 20,
           "power": 100,
           "condMax": 55,
           "condMin": 30,
           "speed": 77,
           "thickness": 2,
           "evapT": -18
          },
          {
           "prod": 22,
           "power": 110,
           "condMax": 55,
           "condMin": 30,
           "speed": 77,
           "thickness": 2.2,
           "evapT": -20
          },
          {
           "prod": 24,
           "power": 120,
           "condMax": 55,
           "condMin": 30,
           "speed": 93,
           "thickness": 1.9,
           "evapT": -21.5
          },
          {
           "prod": 25,
           "power": 125,
           "condMax": 55,
           "condMin": 30,
           "speed": 93,
           "thickness": 2,
           "evapT": -23
          },
          {
           "prod": 27,
           "power": 135,
           "condMax": 51,
           "condMin": 30,
           "speed": 93,
           "thickness": 2.2,
           "evapT": -26
          }
         ],
         "f60": [
          {
           "prod": 19,
           "power": 95,
           "condMax": 55,
           "condMin": 30,
           "speed": 74,
           "thickness": 1.9,
           "evapT": -19.5
          },
          {
           "prod": 20,
           "power": 100,
           "condMax": 55,
           "condMin": 30,
           "speed": 74,
           "thickness": 2,
           "evapT": -18.5
          },
          {
           "prod": 22,
           "power": 110,
           "condMax": 55,
           "condMin": 30,
           "speed": 74,
           "thickness": 2.2,
           "evapT": -21
          },
          {
           "prod": 24,
           "power": 120,
           "condMax": 55,
           "condMin": 30,
           "speed": 93,
           "thickness": 1.9,
           "evapT": -21.5
          },
          {
           "prod": 25,
           "power": 125,
           "condMax": 55,
           "condMin": 30,
           "speed": 93,
           "thickness": 2,
           "evapT": -23
          },
          {
           "prod": 27,
           "power": 135,
           "condMax": 51,
           "condMin": 30,
           "speed": 93,
           "thickness": 2.2,
           "evapT": -26
          }
         ]
        },
        "R404a": {
         "f50": [
          {
           "prod": 17,
           "power": 85,
           "condMax": 55,
           "condMin": 30,
           "speed": 62,
           "thickness": 2.1,
           "evapT": -17.5
          },
          {
           "prod": 19,
           "power": 95,
           "condMax": 55,
           "condMin": 30,
           "speed": 77,
           "thickness": 1.9,
           "evapT": -17.5
          },
          {
           "prod": 21,
           "power": 105,
           "condMax": 54,
           "condMin": 30,
           "speed": 77,
           "thickness": 2,
           "evapT": -19.5
          },
          {
           "prod": 23,
           "power": 115,
           "condMax": 48,
           "condMin": 30,
           "speed": 93,
           "thickness": 1.9,
           "evapT": -21.5
          }
         ],
         "f60": [
          {
           "prod": 17,
           "power": 85,
           "condMax": 55,
           "condMin": 30,
           "speed": 60,
           "thickness": 2.1,
           "evapT": -17.5
          },
          {
           "prod": 19,
           "power": 95,
           "condMax": 55,
           "condMin": 30,
           "speed": 74,
           "thickness": 1.9,
           "evapT": -18
          },
          {
           "prod": 21,
           "power": 105,
           "condMax": 54,
           "condMin": 30,
           "speed": 74,
           "thickness": 2.1,
           "evapT": -20
          },
          {
           "prod": 23,
           "power": 115,
           "condMax": 48,
           "condMin": 30,
           "speed": 93,
           "thickness": 1.9,
           "evapT": -21.5
          }
         ]
        },
        "NH3": {
         "f50": [
          {
           "prod": 17,
           "power": 85,
           "condMax": null,
           "condMin": null,
           "speed": 62,
           "thickness": 2.1,
           "evapT": -17.5
          },
          {
           "prod": 19,
           "power": 95,
           "condMax": null,
           "condMin": null,
           "speed": 77,
           "thickness": 1.9,
           "evapT": -17.5
          },
          {
           "prod": 21,
           "power": 105,
           "condMax": null,
           "condMin": null,
           "speed": 77,
           "thickness": 2.0,
           "evapT": -19.5
          },
          {
           "prod": 23,
           "power": 115,
           "condMax": null,
           "condMin": null,
           "speed": 77,
           "thickness": 2.2,
           "evapT": -21.5
          },
          {
           "prod": 25,
           "power": 125,
           "condMax": null,
           "condMin": null,
           "speed": 93,
           "thickness": 2.0,
           "evapT": -23.0
          },
          {
           "prod": 27,
           "power": 135,
           "condMax": null,
           "condMin": null,
           "speed": 93,
           "thickness": 2.2,
           "evapT": -26.0
          },
          {
           "prod": 29,
           "power": 145,
           "condMax": null,
           "condMin": null,
           "speed": 122,
           "thickness": 1.8,
           "evapT": -25.0
          },
          {
           "prod": 31,
           "power": 155,
           "condMax": null,
           "condMin": null,
           "speed": 130,
           "thickness": 1.7,
           "evapT": -27.0
          }
         ],
         "f60": [
          {
           "prod": 17,
           "power": 85,
           "condMax": null,
           "condMin": null,
           "speed": 60,
           "thickness": 2.1,
           "evapT": -17.5
          },
          {
           "prod": 19,
           "power": 95,
           "condMax": null,
           "condMin": null,
           "speed": 74,
           "thickness": 1.9,
           "evapT": -18.0
          },
          {
           "prod": 21,
           "power": 105,
           "condMax": null,
           "condMin": null,
           "speed": 74,
           "thickness": 2.1,
           "evapT": -19.5
          },
          {
           "prod": 23,
           "power": 115,
           "condMax": null,
           "condMin": null,
           "speed": 93,
           "thickness": 1.9,
           "evapT": -20.5
          },
          {
           "prod": 25,
           "power": 125,
           "condMax": null,
           "condMin": null,
           "speed": 93,
           "thickness": 2.0,
           "evapT": -23.0
          },
          {
           "prod": 27,
           "power": 135,
           "condMax": null,
           "condMin": null,
           "speed": 93,
           "thickness": 2.2,
           "evapT": -26.0
          },
          {
           "prod": 29,
           "power": 145,
           "condMax": null,
           "condMin": null,
           "speed": 117,
           "thickness": 1.8,
           "evapT": -26.5
          },
          {
           "prod": 31,
           "power": 155,
           "condMax": null,
           "condMin": null,
           "speed": 130,
           "thickness": 1.7,
           "evapT": -27.0
          }
         ]
        }
       }
      },
      {
       "family": "F2000",
       "variants": [
        {
         "code": "ABF (R22/R404a)",
         "netWeight": 5200,
         "length": 2435,
         "width": 2435,
         "height": 3100,
         "volume": 745,
         "mwp": 14.5,
         "chargeR22R404a": 370,
         "chargeNH3": 260
        },
        {
         "code": "ABF NH3",
         "netWeight": 5200,
         "length": 2435,
         "width": 2435,
         "height": 3100,
         "volume": 745,
         "mwp": 14.5,
         "chargeR22R404a": 370,
         "chargeNH3": 260
        },
        {
         "code": "SBF (R22/R404a)",
         "netWeight": 4800,
         "length": 2080,
         "width": 2080,
         "height": 2750,
         "volume": 405,
         "mwp": 14.5,
         "chargeR22R404a": 270,
         "chargeNH3": 200
        }
       ],
       "opParams": {
        "units": {
         "power": "kW",
         "condT": "°C",
         "speed": "r.p.h",
         "thickness": "mm",
         "evapT": "°C"
        },
        "note": "Nước cấp cho F2000 tính ở 5°C (khác 15°C của F600/800/900).",
        "R22": {
         "f50": [
          {
           "prod": 28,
           "power": 130,
           "condMax": 55,
           "condMin": 30,
           "speed": 62,
           "thickness": 2.3,
           "evapT": -18.5
          },
          {
           "prod": 33,
           "power": 153,
           "condMax": 55,
           "condMin": 30,
           "speed": 77,
           "thickness": 2.2,
           "evapT": -20
          },
          {
           "prod": 38,
           "power": 176,
           "condMax": 55,
           "condMin": 30,
           "speed": 93,
           "thickness": 2,
           "evapT": -22.5
          },
          {
           "prod": 43,
           "power": 199,
           "condMax": 55,
           "condMin": 30,
           "speed": 109,
           "thickness": 2,
           "evapT": -25.5
          },
          {
           "prod": 48,
           "power": 222,
           "condMax": 51,
           "condMin": 30,
           "speed": 139,
           "thickness": 1.7,
           "evapT": -25
          },
          {
           "prod": 50,
           "power": 232,
           "condMax": 40,
           "condMin": 30,
           "speed": 139,
           "thickness": 1.8,
           "evapT": -28
          }
         ],
         "f60": [
          {
           "prod": 28,
           "power": 130,
           "condMax": 55,
           "condMin": 30,
           "speed": 60,
           "thickness": 2.3,
           "evapT": -18.5
          },
          {
           "prod": 33,
           "power": 153,
           "condMax": 55,
           "condMin": 30,
           "speed": 74,
           "thickness": 2.2,
           "evapT": -20
          },
          {
           "prod": 38,
           "power": 176,
           "condMax": 55,
           "condMin": 30,
           "speed": 93,
           "thickness": 2,
           "evapT": -22.5
          },
          {
           "prod": 43,
           "power": 199,
           "condMax": 55,
           "condMin": 30,
           "speed": 111,
           "thickness": 1.9,
           "evapT": -25.5
          },
          {
           "prod": 48,
           "power": 222,
           "condMax": 51,
           "condMin": 30,
           "speed": 130,
           "thickness": 1.8,
           "evapT": -27
          },
          {
           "prod": 50,
           "power": 232,
           "condMax": 40,
           "condMin": 30,
           "speed": 147,
           "thickness": 1.6,
           "evapT": -26
          }
         ]
        },
        "R404a": {
         "f50": [
          {
           "prod": 28,
           "power": 130,
           "condMax": 55,
           "condMin": 30,
           "speed": 62,
           "thickness": 2.3,
           "evapT": -18.5
          },
          {
           "prod": 33,
           "power": 153,
           "condMax": 55,
           "condMin": 30,
           "speed": 77,
           "thickness": 2.2,
           "evapT": -21
          },
          {
           "prod": 38,
           "power": 176,
           "condMax": 45,
           "condMin": 30,
           "speed": 93,
           "thickness": 2,
           "evapT": -24
          },
          {
           "prod": 40,
           "power": 185,
           "condMax": 41,
           "condMin": 30,
           "speed": 109,
           "thickness": 1.9,
           "evapT": -24.5
          }
         ],
         "f60": [
          {
           "prod": 28,
           "power": 130,
           "condMax": 55,
           "condMin": 30,
           "speed": 60,
           "thickness": 2.3,
           "evapT": -18.5
          },
          {
           "prod": 33,
           "power": 153,
           "condMax": 55,
           "condMin": 30,
           "speed": 74,
           "thickness": 2.2,
           "evapT": -21
          },
          {
           "prod": 38,
           "power": 176,
           "condMax": 45,
           "condMin": 30,
           "speed": 93,
           "thickness": 2,
           "evapT": -24
          },
          {
           "prod": 40,
           "power": 185,
           "condMax": 41,
           "condMin": 30,
           "speed": 111,
           "thickness": 1.8,
           "evapT": -24.5
          }
         ]
        },
        "NH3": {
         "f50": [
          {
           "prod": 26,
           "power": 130,
           "condMax": null,
           "condMin": null,
           "speed": 62,
           "thickness": 2.1,
           "evapT": -18.0
          },
          {
           "prod": 29,
           "power": 145,
           "condMax": null,
           "condMin": null,
           "speed": 77,
           "thickness": 1.9,
           "evapT": -18.5
          },
          {
           "prod": 32,
           "power": 160,
           "condMax": null,
           "condMin": null,
           "speed": 77,
           "thickness": 2.1,
           "evapT": -20.5
          },
          {
           "prod": 35,
           "power": 175,
           "condMax": null,
           "condMin": null,
           "speed": 77,
           "thickness": 2.3,
           "evapT": -23.5
          },
          {
           "prod": 38,
           "power": 190,
           "condMax": null,
           "condMin": null,
           "speed": 93,
           "thickness": 2.1,
           "evapT": -24.5
          },
          {
           "prod": 41,
           "power": 205,
           "condMax": null,
           "condMin": null,
           "speed": 109,
           "thickness": 1.9,
           "evapT": -26.0
          },
          {
           "prod": 44,
           "power": 220,
           "condMax": null,
           "condMin": null,
           "speed": 122,
           "thickness": 1.8,
           "evapT": -27.5
          },
          {
           "prod": 47,
           "power": 235,
           "condMax": null,
           "condMin": null,
           "speed": 139,
           "thickness": 1.6,
           "evapT": -27.5
          }
         ],
         "f60": [
          {
           "prod": 26,
           "power": 130,
           "condMax": null,
           "condMin": null,
           "speed": 60,
           "thickness": 2.2,
           "evapT": -18.0
          },
          {
           "prod": 29,
           "power": 145,
           "condMax": null,
           "condMin": null,
           "speed": 74,
           "thickness": 2.0,
           "evapT": -18.5
          },
          {
           "prod": 32,
           "power": 160,
           "condMax": null,
           "condMin": null,
           "speed": 74,
           "thickness": 2.2,
           "evapT": -20.5
          },
          {
           "prod": 35,
           "power": 175,
           "condMax": null,
           "condMin": null,
           "speed": 93,
           "thickness": 1.9,
           "evapT": -21.5
          },
          {
           "prod": 38,
           "power": 190,
           "condMax": null,
           "condMin": null,
           "speed": 93,
           "thickness": 2.1,
           "evapT": -24.5
          },
          {
           "prod": 41,
           "power": 205,
           "condMax": null,
           "condMin": null,
           "speed": 111,
           "thickness": 1.9,
           "evapT": -26.0
          },
          {
           "prod": 44,
           "power": 220,
           "condMax": null,
           "condMin": null,
           "speed": 130,
           "thickness": 1.7,
           "evapT": -25.5
          },
          {
           "prod": 47,
           "power": 235,
           "condMax": null,
           "condMin": null,
           "speed": 147,
           "thickness": 1.5,
           "evapT": -26.0
          }
         ]
        }
       }
      }
     ],
     "nh3Note": "Bảng NH3 (R717) tính từ đường cong vận hành trong phần mềm chọn máy Genelog 2021 của GENEGLACE, nước cấp 15 °C, năng suất lạnh 5 kW cho mỗi T/24h. Với mỗi sản lượng chọn tốc độ dao cạo cho đá dày nhất không quá 2,3 mm; catalogue có thể chọn tốc độ khác. Máy NH3 cấp dịch bằng bơm tuần hoàn; catalogue không ghi giới hạn nhiệt độ ngưng tụ (cột Cond để trống). Đã đối chiếu với catalogue F600/F800/F900 SBF NH3: nhiệt độ bay hơi lệch ≤ 0,3 °C."
    }
   ]
  }
 ]
};
