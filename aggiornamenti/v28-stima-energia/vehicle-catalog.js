/* Catalogo EcoMove. Valori forniti dall'utente, espressi per 100 km.
   Ordine dei valori: urbano, extraurbano, autostrada, medio. */
(function(root) {
  const rows = `
#AL|alVolante · rilevamenti per ciclo
Alfa Romeo MiTo 1.4 Turbo Distinctive|-|B|10.10|7.09|9.17|8.47|A
Alfa Romeo Giulia Quadrifoglio|02/2017|B|-|-|-|10.10|A
Alfa Romeo Junior 1.2 Hybrid|08/2025|HB|5.81|4.90|7.30|5.95|A
Jeep Avenger 1.2 Turbo Summit|06/2023|B|6.58|4.81|7.41|6.13|A
Jeep Renegade 1.4 MultiAir|11/2017|B|8.26|5.99|9.09|-|A
Audi A1 Sportback 1.4 TDI|04/2016|D|5.41|4.29|-|~5.00|A
Audi A3 Sportback 2.0 TDI (140 CV)|04/2005|D|8.06|5.81|6.49|6.71|A
Audi A3 Sportback 2.0 TDI (150 CV)|06/2013|D|6.67|5.21|6.21|5.85|A
Audi A3 Sportback 35 TDI S tronic (150 CV)|08/2020|D|5.99|4.41|5.10|5.00|A
Audi A3 Sportback 35 TDI S tronic (150 CV)|08/2024|D|6.21|3.80|5.71|5.00|A
BMW Serie 1 120d Urban 5p (184 CV)|02/2012|D|6.41|5.59|6.29|5.99|A
BMW Serie 1 118i Sport (140 CV)|05/2020|B|7.52|5.10|6.58|6.17|A
BMW Serie 1 120d M Sport (163 CV)|05/2025|HD|5.00|4.00|5.10|4.65|A
BMW X1 20d xDrive|08/2016|D|6.80|5.21|-|-|A
BMW iX M60|12/2022|E|-|-|-|-|A|-|Autonomie rilevate 576 km extra, 363 km autostrada, 505 km media. Consumo elettrico non fornito.
Mini Cooper 3 porte 1.5 turbo (136 CV, aut.)|05/2014|B|7.52|5.95|7.30|6.71|A
Mini Countryman 1.5 Cooper C Favoured|08/2024|B|8.33|5.29|7.52|6.76|A
Citroën C3 1.2 VTi (82 CV)|09/2013|B|7.09|5.71|7.69|6.58|A
Citroën C3 1.2 PureTech S&S (110 CV)|01/2017|B|6.80|5.10|7.09|6.10|A
Citroën C3 1.2 PureTech (110 CV)|12/2020|B|6.99|5.10|7.19|6.25|A
Citroën C3 1.2 PureTech (101 CV)|08/2024|B|5.99|4.69|7.58|6.02|A
Dacia Sandero GPL|10/2013|G|10.20|7.87|-|-|A|sandero-gpl
Dacia Sandero GPL|10/2013|B|8.26|5.65|-|-|A|sandero-gpl
Dacia Sandero Streetway 1.0 TCe CVT|10/2022|B|8.13|5.21|-|6.90|A
Dacia Duster 1.0 TCe Eco-G|03/2025|G|9.26|7.69|11.11|9.26|A|duster-ecog
Dacia Duster 1.0 TCe Eco-G|03/2025|B|7.30|6.29|8.00|7.14|A|duster-ecog
Fiat 500 1.2 (69 CV, S&S)|11/2009|B|7.09|5.88|7.87|6.58|A
Fiat 500 1.2 Lounge Dualogic|1ª serie|B|7.69|6.10|7.52|-|A
Fiat 500 0.9 TwinAir Turbo (Lounge)|12/2010|B|7.09|5.88|8.06|6.90|A
Fiat 500 0.9 TwinAir (6 marce)|12/2014|B|7.30|5.65|7.58|6.71|A
Fiat 500 1.3 Multijet|1ª serie|D|6.41|5.10|6.58|5.81|A
Fiat 500 1.2 (69 CV)|10/2015|B|7.09|4.90|7.58|6.41|A
Fiat 500 1.0 Hybrid (70 CV, Euro 6d)|05/2020|HB|5.29|4.20|6.49|5.26|A
Fiat 500 1.0 Hybrid (65 CV)|03/2026|HB|5.71|4.69|6.58|5.62|A
Fiat 500e 3+1 (118 CV, 42 kWh)|01/2022|E|-|-|-|17.54|A|-|Autonomie 273 km città, 236 km extra, 155 km autostrada, 212 km media.
Fiat Panda 1.2 Emotion (60 CV)|06/2007|B|7.58|5.49|7.87|6.71|A
Fiat Panda 1.2 Easy (69 CV)|02/2012|B|7.09|5.71|8.06|6.71|A
Fiat Panda 0.9 TwinAir 80 CV Natural Power|03/2013|M3|<7.69|-|8.55|-|A|panda-np|Urbano indicato come limite in m³/100 km.
Fiat Panda 0.9 TwinAir 80 CV Natural Power|03/2013|B|<7.14|-|7.58|6.58|A|panda-np|Urbano indicato come limite.
Fiat Panda 1.0 Hybrid (70 CV, Euro 6d)|06/2020|HB|5.59|4.41|6.80|5.52|A
Fiat Panda 1.0 Hybrid (70 CV, Euro 6e)|12/2024|HB|5.92|4.29|7.09|5.65|A
Fiat Punto|02/2013|B|7.41|6.10|7.87|-|A
Fiat 500X 1.0 T3 (120 CV)|12/2018|B|8.70|6.58|9.26|8.00|A
Fiat 600 1.2 Hybrid (110 CV)|10/2024|HB|7.52|5.00|6.99|6.25|A
Ford Focus Active (automatica)|01/2020|B|8.47|6.21|7.87|7.30|A
Ford Puma 1.0 EcoBoost Hybrid (155 CV)|03/2021|HB|6.80|5.29|7.52|6.41|A
Ford Puma 1.5 ST|10/2021|B|8.20|6.41|8.62|7.58|A
Ford Kuga 2.5 Plug-in Hybrid 225 CV CVT|08/2020|PB|4.81|4.90|7.58|5.88|A|kuga-phev|Batteria scarica.
Ford Kuga 2.5 Plug-in Hybrid 225 CV CVT|08/2020|PE|21.28|22.73|30.30|24.39|A|kuga-phev|Solo elettrico, autonomia media 55 km.
Hyundai i10 1.0 MPi (67 CV)|02/2021|B|6.58|5.21|7.58|6.37|A
Hyundai i20 1.0 T-GDI DCT|-|B|7.41|5.81|-|-|A
Kia Picanto 1.0 Style|07/2011|B|6.80|5.71|8.06|6.58|A
Nissan Juke HEV|08/2025|FB|4.69|4.81|7.52|-|A
Nissan X-Trail e-Power e-4orce|06/2024|FB|5.92|5.49|9.62|7.09|A
Mercedes GLA diesel|10/2014|D|6.49|4.90|5.81|-|A
Opel Corsa 1.2 (80 CV)|11/2006|B|7.87|~5.99|7.09|6.58|A|-|Extraurbano interpretato dal refuso 16,7,2 km/L.
Opel Corsa 1.0 Turbo SGE (116 CV)|03/2015|B|7.58|5.71|7.41|6.71|A
Opel Corsa 1.2 Turbo (101 CV)|02/2020|B|7.09|5.10|7.09|6.25|A
Opel Corsa 1.2 Hybrid DCT6 (110 CV)|08/2025|HB|5.49|4.00|6.58|5.26|A
Opel Mokka 1.2 131 CV GS Line AT8|06/2021|B|7.87|6.10|7.58|7.04|A
Peugeot 208 1.6 BlueHDi (5 marce)|05/2016|D|5.59|4.29|6.29|5.21|A
Peugeot 208 1.2 PureTech 100 Allure|2020|B|7.19|5.29|6.80|6.25|A
Peugeot 208 1.2 PureTech 101 GT Line|06/2020|B|7.09|5.41|6.90|-|A
Peugeot 308 1.5 BlueHDi 131 CV|01/2023|D|5.59|4.41|5.71|-|A
Peugeot 508 SW 1.6 THP|02/2020|B|10.00|6.58|7.81|-|A
Peugeot 2008 1.2 PureTech T. S&S (110 CV)|03/2017|B|7.81|5.29|7.09|6.49|A
Peugeot 2008 1.2 PureTech EAT8 (131 CV)|11/2023|B|8.40|5.21|7.30|6.62|A
Renault Clio GPL|11/2017|G|9.17|6.80|8.93|-|A|clio-gpl
Renault Clio GPL|11/2017|B|6.99|5.71|7.41|-|A|clio-gpl
Renault Clio 1.5 Blue dCi (115/116 CV)|01/2020|D|5.41|4.00|5.00|-|A
Renault Clio 1.6 E-Tech 145 esprit Alpine (143 CV)|01/2024|FB|3.50|4.29|6.41|4.90|A
Renault Clio 1.8 E-Tech 160 (158 CV)|05/2026|FB|3.91|4.10|6.21|4.83|A
Skoda Karoq 1.5 TSI|04/2019|B|7.87|6.41|8.20|7.35|A
Volkswagen Polo 1.0 TSI 95 CV Life|01/2022|B|6.58|4.90|6.41|5.81|A
Volkswagen Golf 1.4 TGI|05/2016|M|5.29|3.85|4.90|-|A|golf-tgi
Volkswagen Golf 1.4 TGI|05/2016|B|8.20|6.29|-|-|A|golf-tgi
Volkswagen T-Cross|01/2020|B|6.58|4.81|6.71|5.88|A
Volkswagen T-Roc 1.5 eTSI 116 CV DSG|11/2026|HB|6.21|4.90|-|5.75|A
Suzuki Swift 1.2 Hybrid (83 CV)|03/2021|HB|5.29|4.29|6.49|5.32|A
Suzuki Swift 1.2 Hybrid (83 CV)|07/2024|HB|4.50|3.60|5.59|4.52|A
Toyota Yaris 5 porte|12/2011|B|7.52|5.59|7.69|-|A
Toyota Yaris 1.5 HSD Hybrid|04/2015|FB|4.61|4.55|7.52|-|A
Toyota Yaris Cross 131 CV GR Sport|01/2026|FB|4.10|4.20|-|5.26|A
Toyota C-HR 2.0 Hybrid|02/2021|FB|4.61|5.00|-|-|A
Toyota RAV4 2.5 PHEV AWD-i (306 CV, batt. scarica)|11/2022|PB|5.10|5.21|8.40|6.29|A
Lamborghini Revuelto V12 HPEV (1.015 CV, batt. scarica)|07/2025|PB|22.22|11.49|12.99|14.29|A
Porsche 911 Carrera S PDK|01/2013|B|13.51|8.70|-|-|A
Porsche 911 Carrera S|02/2020|B|12.05|7.87|-|-|A
Tesla Model Y Long Range|02/2023|E|-|-|-|-|A|-|Autonomie 330 km autostrada, 510 km media. Consumo non fornito.
KGM Tivoli 1.5 GDI Turbo AT (163 CV)|07/2026|B|-|6.29|8.77|7.87|A
#ALP|alVolante · rilevamenti parziali
Ford Kuga 2.5 FHEV|-|FB|-|3.92|-|-|A
Honda Jazz 1.5 e:HEV|-|FB|-|3.80|6.21|-|A
Mazda 2 Hybrid 1.5 VVT-iE|-|FB|-|3.80|-|-|A
Mercedes E 220 d|-|HD|-|3.91|5.00|-|A
Mercedes GLA 200 d|-|D|-|-|6.21|-|A
Skoda Octavia Wagon 2.0 TDI|-|D|-|-|5.49|-|A
Toyota Yaris 1.5 Hybrid|-|FB|-|3.91|-|-|A
Volkswagen Golf 1.5 eTSI|-|HB|-|-|6.10|-|A
Hyundai Kona|-|FB|-|-|-|4.50|A|-|Media classifica ibride 06/2025.
Kia Niro|-|FB|-|-|-|4.41|A|-|Media classifica ibride 06/2025.
Lexus LBX|-|FB|-|-|-|4.50|A|-|Media classifica ibride 06/2025.
MG 3|-|FB|-|-|-|4.41|A|-|Media classifica ibride 06/2025.
Renault Captur|-|FB|-|-|-|4.41|A|-|Media classifica ibride 06/2025.
Toyota Corolla Touring Sports|-|FB|-|-|-|4.50|A|-|Media classifica ibride 06/2025.
#MO|Motor1 Italia · media Roma–Forlì
Mercedes GLC 300 de 4MATIC Plug-in Coupé AMG Line Premium Plus|2025|PD|-|-|-|3.05|A
Volkswagen Tiguan 1.5 TSI eHybrid DSG R-Line|2025|PB|-|-|-|3.10|A
Audi Q3 e-hybrid 200 kW S tronic S line edition|-|PB|-|-|-|3.35|A
Opel Corsa 1.3 CDTI 95 CV b-Color (3 porte)|2015|D|-|-|-|3.36|A
Audi A3 Sportback S line 45 TFSI e S tronic|2025|PB|-|-|-|3.40|A
Mercedes A 180 d Automatic Premium AMG Line|-|D|-|-|-|3.40|A
Mercedes GLA 200 d 4Matic Premium|-|D|-|-|-|3.40|A
Jaecoo 7 Super Hybrid Exclusive|2025|PB|-|-|-|3.45|A
Leapmotor C10 REEV Design|-|PB|-|-|-|3.50|A|-|Range extender, media della prova.
MG HS PHEV Luxury|-|PB|-|-|-|3.50|A
Volkswagen Golf 2.0 TDI 150 CV DSG R-Line Plus|-|D|-|-|-|3.50|A
Renault Clio esprit Alpine full hybrid E-Tech 160|2026|FB|-|-|-|3.75|A
Toyota Aygo X Hybrid 115 GR Sport|2026|FB|-|-|-|3.75|A
BMW 118d M Sport|2025|D|-|-|-|3.95|A
Dacia Jogger hybrid 155 7p Journey|2026|FB|-|-|-|4.00|A
Fiat Panda 1.0 Hybrid 70 CV Pandina|2025|HB|-|-|-|4.10|A
Mercedes GLB 200 d AMG Line Advanced Plus|2025|D|-|-|-|4.15|A
Audi Q3 TDI 110 kW S tronic S line edition|2025|D|-|-|-|4.20|A
Honda Civic i-MMD eCVT Hybrid Advance|2026|FB|-|-|-|4.30|A
Citroën C3 Aircross Hybrid 145 CV Aut. Max|2025|HB|-|-|-|4.35|A
Dacia Duster Extreme mild hybrid 130|2025|HB|-|-|-|4.65|A
Jaecoo 5 SHS-H Exclusive|2026|HB|-|-|-|4.70|A
Toyota Corolla Cross 2.0 Hybrid AWD-i GR Sport|2026|FB|-|-|-|5.25|A
#VAN|Spritmonitor / Autohled e prove indicate dall’utente
Fiat Ducato VAN 2.2 Multijet3 120 CV (manuale)|2023|D|-|-|-|9.75|B|-|Range 6,28–12,79 L/100 km, n=119.
Fiat Ducato VAN 2.2 Multijet3 140 CV (manuale)|2023|D|-|-|-|9.36|B|-|Range 7,65–11,88 L/100 km, n=42.
Fiat Ducato VAN 2.2 Multijet3 140 CV (automatico)|2023|D|-|-|-|9.67|B|-|Range 7,85–12,68 L/100 km, n=25.
Fiat Ducato VAN 2.2 Multijet3 180 CV (automatico)|2023|D|-|-|-|10.29|B|-|Range 8,20–12,49 L/100 km, n=29.
Fiat Ducato VAN 2.2 Multijet3 180 CV (manuale)|2023|D|-|-|-|11.26|B|-|Range 9,64–12,79 L/100 km, n=3.
Citroën Berlingo VAN 1.5 BlueHDi 100 CV (manuale)|2024|D|-|-|-|6.29|AB|-|Range 5,76–7,45 L/100 km, n=11.
Citroën Berlingo VAN 1.5 BlueHDi 130 CV (automatico)|2024|D|-|-|-|6.27|AB|-|Range 5,76–7,45 L/100 km, n=8.
Citroën Berlingo VAN 1.5 BlueHDi 130 CV (manuale)|2024|D|-|-|-|6.31|AB|-|Range 5,76–7,45 L/100 km, n=9.
Citroën Berlingo VAN 1.2 PureTech 110 CV (manuale)|2024|B|-|-|-|6.92|AB|-|Range 5,32–7,60 L/100 km, n=5.
Fiat Doblò Cargo Passo Lungo 1.6 Multijet 105 CV|2010|D|-|-|-|14.10|AB|-|Prova Motor1, computer di bordo, media 71 km/h.
#EXTRA|alVolante · rilevamenti per ciclo
Lancia Ypsilon 1.2 Hybrid 101 CV (110 comb.) LX|03/2025|HB|6.10|4.50|7.09|5.78|A
Lancia Ypsilon 0.9 TwinAir Gold|10/2011|B|7.19|5.59|-|6.29|A
Ford Fiesta 1.5 TDCi 120 CV Titanium 5p|09/2017|D|5.49|4.61|5.88|5.00|A
Fiat Tipo 5p 1.6 Multijet 120 CV Lounge|05/2016|D|5.81|4.69|6.17|5.29|A
Seat Ibiza 1.0 TSI 95 CV Connect|04/2016|B|6.41|5.10|7.09|5.99|A
Seat Arona 1.5 TSI EVO ACT FR 150 CV DSG|08/2022|B|7.69|5.00|6.80|6.21|A
Seat Leon ST 2.0 TDI 150 CV Xcellence DSG|01/2021|D|5.81|4.00|5.10|4.78|A
Cupra Formentor 1.5 Hybrid 150 CV DSG|02/2025|HB|6.99|5.10|7.58|6.41|A
Skoda Fabia 1.0 MPI 75 CV Ambition|07/2015|B|6.71|4.95|8.00|6.41|A
Volvo XC40 D4 AWD 190 CV Geartronic Momentum|04/2018|D|7.41|5.71|7.52|6.71|A
Land Rover Range Rover D250 Autobiography (249 CV)|11/2022|HD|9.62|6.29|8.70|7.87|A
Smart fortwo coupé 70 twinamic urban (71 CV)|02/2016|B|7.41|5.21|7.58|6.49|A|-|Media della tabella rilevamenti.
Smart forfour 70 (manuale)|08/2015|B|7.58|5.29|7.87|6.71|A
Abarth 500 / 595 1.4 T-jet 165 CV Turismo|05/2017|B|8.70|5.99|8.26|7.41|A
DS 3 1.2 PureTech 130 CV Sport Chic|07/2016|B|6.99|5.49|6.49|6.10|A
Subaru Crosstrek 2.0i e-Boxer 136 CV Premium|04/2024|HB|7.69|6.41|9.00|7.63|A
DR 2 1.3 EcoPower (83 CV)|06/2010|B|9.80|6.99|8.70|8.26|A
Maserati Grecale 3.0 V6 Trofeo (530 CV)|04/2023|B|14.49|9.43|10.99|11.11|A
Renault Twingo 0.9 TCe 90 CV Energy Sport|05/2015|B|6.41|5.21|7.52|6.21|A
Renault Mégane 1.6 dCi 130 CV GT Line|03/2016|D|5.59|4.50|6.21|5.21|A
Renault Austral 1.2 E-Tech hybrid (199 CV) Iconic|03/2023|FB|4.50|4.81|7.41|5.68|A
Peugeot 3008 1.6 BlueHDi 120 CV Allure EAT6|12/2016|D|6.80|5.21|7.19|6.10|A
Citroën C1 1.0 VTi S&S Feel 3p|08/2014|B|6.21|4.69|6.58|5.59|A
Citroën C4 1.6 e-HDi (111/115 CV) CMP-6/ETG-6|01/2011|D|6.90|5.81|-|6.49|A
Opel Astra 1.2 Turbo 131 CV GS Line|07/2022|B|7.09|5.29|6.21|6.02|A
#ELE|alVolante · elettrico / plug-in
Volvo XC60 T6 Ultimate AWD (349 CV, 14,9 kWh)|05/2023|PB|8.70|7.52|9.09|8.33|A|xc60-t6|Batteria scarica.
Volvo XC60 T6 Ultimate AWD (349 CV, 14,9 kWh)|05/2023|PE|-|-|-|24.39|A|xc60-t6|Autonomie 86 km città, 53 km a 130 km/h, 72 km media.
Mitsubishi Eclipse Cross 2.4 PHEV Instyle S-AWC|01/2022|PB|6.71|6.10|10.00|7.63|A|eclipse-phev|Batteria scarica.
Mitsubishi Eclipse Cross 2.4 PHEV Instyle S-AWC|01/2022|PE|-|-|-|35.71|A|eclipse-phev|Autonomie 43 km città, 28 km a 130 km/h, 38 km media.
BYD Seal U 1.5 T DM-i Design (324 CV, 18,3 kWh)|01/2025|PB|5.71|5.81|9.09|6.99|A|seal-phev
BYD Seal U 1.5 T DM-i Design (324 CV, 18,3 kWh)|01/2025|PE|-|-|-|20.00|A|seal-phev|Autonomie 96 km città, 72 km media.
Cupra Born 58 kWh (204 CV)|04/2022|E|-|-|-|16.67|A|-|Autonomie 420 km extra, 230 km a 130 km/h, 357 km media.
Volvo EX30 Single Motor Ext. Range (64 kWh)|07/2024|E|-|-|-|18.52|A|-|Autonomie 440 km extra, 237 km a 130 km/h, 372–373 km media.
#MULTI|alVolante · multispazio strumentali
Renault Kangoo 1.5 Blue dCi 95 CV Edition One Plus|12/2021|D|6.10|4.90|6.41|5.71|A
Volkswagen Caddy 2.0 TDI 102 CV Life|08/2021|D|6.41|4.50|6.29|5.75|A|-|Valori dal testo e dal riepilogo della prova.
#COMM|Spritmonitor / Autohled, Carvago e prove indicate dall’utente
Ford Transit VAN 2.0 EcoBlue 77 kW (manuale)|2019|D|-|-|-|7.69|B|-|Range 6,77–8,62, n=5.
Ford Transit VAN 2.0 EcoBlue 96 kW (manuale)|2019|D|-|-|-|8.29|B|-|Range 5,36–11,60, n=50.
Ford Transit VAN 2.0 EcoBlue 96 kW (automatico)|2019|D|-|-|-|9.14|B|-|Range 7,81–10,57, n=13.
Ford Transit VAN 2.0 EcoBlue 121 kW (automatico)|2019|D|-|-|-|10.67|B|-|Range 9,42–11,25, n=5.
Ford Transit VAN 2.0 EcoBlue 121 kW (manuale)|2019|D|-|-|-|10.89|B|-|Range 9,42–11,73, n=7.
Ford Transit Custom VAN 110 kW (manuale)|2023|D|-|-|-|7.76|B|-|Range 6,89–8,70, n=5.
Ford Transit Custom VAN 100 kW (manuale)|2023|D|-|-|-|8.23|B|-|Range 7,91–8,98, n=5.
Ford Transit Custom VAN 81 kW (manuale)|2023|D|-|-|-|8.81|B|-|Range 5,60–13,22, n=88.
Ford Transit Custom VAN 125 kW (automatico)|2023|D|-|-|-|8.88|B|-|Range 7,41–10,75, n=12.
Ford Transit Custom VAN 100 kW (automatico)|2023|D|-|-|-|9.03|B|-|Range 8,31–9,69, n=4.
Ford Transit Custom VAN 171 kW (PHEV automatico)|2023|PB|-|-|-|7.70|B|-|Range 7,46–8,19, n=6.
Ford Tourneo Connect 1.5 EcoBlue (2ª gen.)|-|D|-|-|-|5.60|A|-|Carvago, media riportata.
Ford Tourneo Connect 2.0 EcoBlue (3ª gen.)|-|D|-|-|-|5.80|A|-|Carvago, media riportata.
Ford Tourneo Connect 1.0 EcoBoost (2ª gen.)|-|B|-|-|-|7.00|A|-|Carvago, media riportata.
Ford Tourneo Connect 1.5 EcoBoost (3ª gen.)|-|B|-|-|-|7.20|A|-|Carvago, media riportata.
Ford Transit Connect VAN diesel aggregato 75/90 kW|2024|D|-|-|-|9.15|B|-|Dato aggregato, range 5,60–13,21, n=54.
Mercedes Citan Tourer 110/112 CDI (W420)|-|D|-|-|-|5.70|AB|-|Carvago, media riportata.
Mercedes Citan Tourer 110/113 (W420)|-|B|-|-|-|7.30|AB|-|Carvago, media riportata.
Renault Trafic VAN 96 kW (manuale)|2021|D|-|-|-|7.60|B|-|Range 6,24–9,19, n=5.
Renault Trafic VAN 81 kW (manuale)|2021|D|-|-|-|7.73|B|-|Range 7,33–7,88, n=4.
Renault Trafic VAN 125 kW (manuale)|2021|D|-|-|-|8.15|B|-|Range 7,31–13,14, n=10.
Renault Trafic VAN 110 kW (manuale)|2021|D|-|-|-|8.16|B|-|Range 6,69–9,80, n=7.
Renault Master VAN diesel aggregato 77–125 kW|2024|D|-|-|-|10.46|B|-|Range 7,73–12,65, n=8.
Peugeot Boxer VAN diesel aggregato 88–132 kW|2024|D|-|-|-|9.39|B|-|Range 9,25–9,90, n=3.
Iveco Daily E6 35S 2.3 auto 8 marce|-|D|-|-|-|9.00|B|-|CarsGuide, 323 km misti con carico.
Iveco Daily 3.0|2011–2014|D|-|~9.80|-|-|B|-|Van Reviewer, extraurbano a pieno carico.
Iveco Daily 75 CV manuale|1993|D|11.19|-|-|10.87|B|-|Città 11,19, extra/autostrada combinati 10,83 L/100 km, 1.581 km.
#PARZ|Rilevamenti parziali e testimonianze forniti dall’utente
Peugeot 108|-|B|-|-|-|-|A|-|Autoblog: 3,79 a 90 km/h, 4,17 a 100 km/h, 6,80 a 130 km/h. Inserire un consumo prima del calcolo.
Fiat Fiorino benzina/diesel · campioni misti|-|U|-|-|-|-|AB|-|Fuelly, campioni eterogenei per anno: 2009 5,75; 2010 8,55; 2012 11,94; 2013 8,98; 2014 7,76. Selezionare alimentazione e consumo effettivi manualmente.
Mercedes Sprinter 906 211 CDI automatico L2H2|2008|D|-|-|~10.00|-|B|-|Testimonianza su 30.000 km a 110–120 km/h.
Mercedes Sprinter 218 CDI|-|D|-|-|-|10.79|B|-|Testimonianza su 95.000 km.
VW Crafter 2.5 TDI L2H2 163 CV|-|D|-|-|10.60|-|B|-|Testimonianza a carico su 1.350 km.
VW Crafter 2.0 TDI 4x4 camperizzato|-|D|-|-|-|-|B|-|Testimonianza: 11,5 L/100 km a 90 km/h, 14–15+ oltre 100–120 km/h.
Maserati Ghibli|02/2015|U|~7.58|~6.99|-|-|A|-|Alimentazione da confermare. Dati da 13,2 / 14,3 km/L.
Maserati Levante|10/2017|U|~10.31|~7.58|-|-|A|-|Alimentazione da confermare. Dati da 9,7 / 13,2 km/L.
Abarth 500e|-|E|-|-|-|-|A|-|Autonomia 282 km media, 157 km a 130 km/h. Consumo non fornito.
BYD Atto 3|-|E|-|-|-|-|A|-|Autonomia media 356 km. Consumo non fornito.
BYD Dolphin|-|E|-|-|-|-|A|-|Autonomia media 358 km. Consumo non fornito.
`;
  const fuels = {
    U:['','L','Da configurare'], B:['Benzina','L','Benzina'], D:['Diesel','L','Diesel'],
    G:['GPL','L','GPL'], M:['Metano','kg','Metano (kg)'],
    M3:['Metano','m³','Metano (m³)'], E:['Elettrico','kWh','Elettrico'],
    HB:['Mild hybrid (Benzina)','L','Mild hybrid benzina'], HD:['Mild hybrid (Diesel)','L','Mild hybrid diesel'],
    FB:['Full hybrid (Benzina)','L','Full hybrid benzina'],
    PB:['Plug-in (Benzina)','L','Benzina'], PD:['Plug-in (Diesel)','L','Diesel'],
    PE:['Elettrico','kWh','Elettrico']
  };
  const entries = [], groups = new Map(), number = s => !s || s === '-' || s.startsWith('<') ? null : Number(s.replace(/^~/, ''));
  let source = '', count = 0;
  for (const raw of rows.trim().split('\n')) {
    const line=raw.trim();
    if (!line) continue;
    if (line.startsWith('#')) { source=line.split('|')[1]; continue; }
    const [name,date,code,u,e,a,m,cls,group,note] = line.split('|');
    const [fuel,unit,label] = fuels[code];
    const flags=[u,e,a,m].map((v,i)=>v?.startsWith('<') ? ['Urbano','Extraurbano','Autostrada','Medio'][i]+' '+v+' '+unit+'/100 km' :
      v?.startsWith('~') ? ['Urbano','Extraurbano','Autostrada','Medio'][i]+' circa '+v.slice(1)+' '+unit+'/100 km' : '').filter(Boolean);
    const mode={fuel,energyUnit:unit,label:note?.includes('Batteria scarica') ? label+' · batteria scarica' : label,
      urb:number(u),ext:number(e),aut:number(a),avg:number(m),
      note:[note,...flags,['PB','PD'].includes(code)?'Il costo elettrico di ricarica non è incluso in questa modalità.':''].filter(Boolean).join(' · '),source};
    let entry = group && group !== '-' ? groups.get(group) : null;
    if (!entry) {
      entry={id:'catalog-'+String(++count).padStart(3,'0'),name,date:date==='-'?'':date,
        tollClass:cls==='B'?'B':'A',classHint:cls,source,modes:[]};
      entries.push(entry);
      if(group && group!=='-') groups.set(group,entry);
    }
    entry.modes.push(mode);
  }
  root.ECOMOVE_CATALOG=entries;
})(globalThis);
