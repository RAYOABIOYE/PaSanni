export interface FamilyMember {
  id: string;
  name: string;
  role: string;
  image: string;
  descendants?: string[];
  rawLineage?: string;
}

export const wivesAndProgenitor: FamilyMember[] = [
  {
    id: "progenitor",
    name: "PA SANNI ABIOYE",
    role: "PROGENITOR",
    image: "/assets/images/family tree/Family 1st gen/IMG-20240817-WA0004_LE_photos_v2_x4.jpg"
  },
  {
    id: "wife-1",
    name: "IYA ADEAGBA",
    role: "1st wife",
    image: "/assets/images/family tree/Family 1st gen/Peeps25.jpg"
  },
  {
    id: "wife-2",
    name: "AWANATU (IYA ONIJOGI)",
    role: "2nd wife",
    image: "/assets/images/family tree/Family 1st gen/MRS_AWANATU_ABIOYE_IYA_ONIJOGI-removebg-preview.png"
  },
  {
    id: "wife-3",
    name: "RODIAT ABIOYE (IYA ALARO)",
    role: "3rd wife",
    image: "/assets/images/abioye logo.jpg"
  }
];

export const children16: FamilyMember[] = [
  {
    id: "child-1",
    name: "SURAKATU ABIOYE – BABA AGBA 1ST CHILD",
    role: "1st Child",
    image: "/assets/images/family tree/Family 1st gen/SURAKAT_1-removebg-preview.png",
    rawLineage: `1. ALHAJI SURAKATU ABIOYE
i. ALHAJI ABDUL RASAQ ABIOYE

ii. ALHAJA MUSLIMAT
   a. MR. LUQMAN OSENI
   b. MRS. SADIAT OSENI
   c. MRS. FAUSAT YUSUF
   d. ALHAJI QODIR YUSUF

iii. MADAM RAMOTA
   a. MR. TAJUDEEN OLAJIDE
   b. MR. MUSILIU OLAJIDE
   c. ALHAJA RISIKAT AKINTOYE
   d. ALHAJI JAMIU AKINTOYE
   e. ALHAJI KAMORU OLAJIDE

iv. MR. ABDUR RAUF ABIOYE
   a. MRS. MOSIRURAH ABIOYE
   b. MR. MOSHOOD ABIOYE
   c. MRS. SALIMOT ABIOYE
   d. MR. SHERIFDEEN ABIOYE`
  },
  {
    id: "child-2",
    name: "PA ABDULKAREEM ABIOYE",
    role: "2nd Child",
    image: "/assets/images/family tree/Family 1st gen/Kareem_2-removebg-preview.png",
    rawLineage: `2. PA ABDULKAREEM ABIOYE

i. ALHAJI MUBASHIR ABIOYE
   a. ALHAJA AMUDAT LOLA OLANIPEKUN
   b. ALHAJA THAIBAT OLABISI KAMAR-AZEEZ
   c. MR. ABDULKAREEM BABATUNDE ABIOYE
   d. MR. ABDULQUADRI ABIOYE
   e. MRS. RUKAYAT TEMITOPE LAWAL
   f. MS. HABIBAH ABIOYE
   g. MR. ABDULHAFEEZ ABIOYE

ii. ALHAJA ASANAT ABIOYE
   a. MRS. BOLA KUSIMO
   b. MR. NURUDEEN KUSIMO
   c. MR. TAOFEEQ KUSIMO

iii. ALHAJI RAZAK ABIOYE
   a. ALHAJI ABDUL-KAREEM ABIOYE
   b. ALHAJI RIDWAN ABIOYE
   c. ALHAJA KAFILAT ABIOYE
   d. ALHAJI MUDASHIR ABIOYE
   e. ALHAJA BARAKAT ABIOYE
   f. ALHAJI KABIR ABIOYE
   g. ALHAJA BASIRAT ABIOYE
   h. ALHAJI IDRIS ABIOYE
   i. ALHAJI BILAL ABIOYE`
  },
  {
    id: "child-3",
    name: "PA YINUSA ABIOYE",
    role: "3rd Child",
    image: "/assets/images/family tree/Family 1st gen/3_YINUSA_ABIOYE-removebg-preview.png",
    rawLineage: `3. PA YINUSA ABIOYE

i. ALHAJI BADRU ABIOYE
   a. MRS. AMINAT ODUNTAN
   b. MR. MUSTAPHA ABIOYE
   c. MR. GANIYU ABIOYE
   d. MR. NURUDEEN ABIOYE
   e. MR. SULIYMAN ABIOYE
   f. MR. YINUSA ABIOYE
   g. MRS. BASIRAT OLAKANPO
   h. MRS. BARAKAT YUSUF
   i. MR. IDRIS ABIOYE

ii. ALHAJI SURAJU ABIOYE
   a. MR. KAREEM ABIOYE
   b. MR. JIMOH ABIOYE
   c. MR. LATIFU ABIOYE
   d. MR. OLANREWAJU ABIOYE
   e. MR. OPEYEMI ABIOYE
   f. MR. BASIRU ABIOYE
   g. MRS. AJOKE ABIOYE
   h. MRS. ADUNNI ABIOYE
   i. MRS. RASHIDAT ABIOYE

iii. MADAM MORILIAT AKANBI
   a. MR. WAIDI AKANBI
   b. MR. TAJUDEEN AKANBI
   c. MR. FATAI AKANBI
   d. MRS. ABISOLA AKANBI
   e. MRS. TITILAYO AKANBI
   f. MRS. BILIKISU AKANBI

iv. MADAM AYISAT JINADU
   a. MR. KAMORU JINADU
   b. MR. LATEEF JINADU
   c. MR. ADESHINA JINADU
   d. MRS. RAMOTA JINADU
   e. MRS. KUDI JINADU
   f. MR. MUKAILA JINADU

v. MADAM BELAWU BABALOLA
   a. MR. ISHOLA BABALOLA
   b. MR. TAOREED BABALOLA
   c. MRS. ABIDEMI BABALOLA
   d. MRS. TAWAKALITU BABALOLA

vi. MR. KAREEM ABIOYE
   a. MR. RILWAN ABIOYE
   b. MR. RIDWAN ABIOYE
   c. MRS. HALIMAT ABIOYE`
  },
  {
    id: "child-4",
    name: "ALHAJI ABDUL RAHEEM ABIOYE",
    role: "4th Child",
    image: "/assets/images/family tree/Family 1st gen/4_ALHAJI_RAIMI_ABIOYE_4TH_CHILD-removebg-preview.png",
    rawLineage: `4. ALHAJI ABDUL RAHEEM ABIOYE

i. MR. ISHOLA ABIOYE
   a. MRS. TAIWO ADISA
   b. MRS. KEHINDE ABIOYE
   c. MR. WASIU ABIOYE

ii. MR. SIKIRU ABIOYE
   a. MR. HAMZAT ABIOYE
   b. MRS. ZULIAT ABIOYE
   c. MR. ZIKIRULLAH ABIOYE
   d. MISS ROFIAT ABIOYE
   e. MR. RIDWANULLAH ABIOYE

iii. MRS. SUWEBATU BABALOLA
   a. MR. NURUDEEN BABALOLA
   b. MR. TAOFEEQ BABALOLA
   c. MRS. RUKAYAT BABALOLA
   d. MR. SHUAIB BABALOLA

iv. ALHAJI KAMORUDEEN ABIOYE
   a. MR. KHIDIR ABIOYE
   b. MISS KHADIJAH ABIOYE
   c. MR. ABDUL-RAHEEM ABIOYE
   d. MISS FAIDAT ABIOYE
   e. MR. ABDUL-MUIZ ABIOYE

v. MR. ABDUL-FATAHI ABIOYE
   a. MR. ABDUL-FATAHI ABIOYE (JNR)
   b. MR. ABDUL-RAHEEM ABIOYE
   c. MISS FATIAH ABIOYE
   d. MISS MARIAM ABIOYE
   e. MR. FARUQ ABIOYE

vi. MRS. RISIKATU AFOLABI
   a. MRS. AMINAT AFOLABI
   b. MR. WASIU AFOLABI
   c. MR. TAOFEEQ AFOLABI
   d. MISS BARAKAT AFOLABI

vii. MRS. AMINAT AMOO
   a. MR. IBRAHIM AMOO
   b. MISS BALIQIS AMOO
   c. MR. ISHOLA AMOO

viii. MR. MUKAILA ABIOYE
   a. MR. LUKMAN ABIOYE
   b. MR. USMAN ABIOYE
   c. MISS MARYAM ABIOYE
   d. MR. AMEEN ABIOYE`
  },
  {
    id: "child-5",
    name: "ALHAJI SULAYMAN ABIOYE",
    role: "5th Child",
    image: "/assets/images/abioye logo.jpg",
    rawLineage: `5. ALHAJI SULAYMAN ABIOYE

i. ALHAJI GANIYU ABIOYE
   a. MR. SULAIMON ABIOYE
   b. MRS. SHUKURAT ABIOYE
   c. MR. FARUQ ABIOYE
   d. MR. HABEEB ABIOYE
   e. MISS AISHA ABIOYE`
  },
  {
    id: "child-6",
    name: "ALHAJA ANIFAT ADEOLA",
    role: "6th Child",
    image: "/assets/images/family tree/Family 1st gen/anifata_6th_child-removebg-preview.png",
    rawLineage: `6. ALHAJA ANIFAT ADEOLA

i. ALHAJI YEKINI ADEOLA
   a. MR. WASIU ADEOLA
   b. MRS. MUINAT ADEOLA
   c. MR. MUDASHIR ADEOLA
   d. MRS. KHADIJAH ADEOLA
   e. MR. LATEEF ADEOLA`
  },
  {
    id: "child-7",
    name: "ALHAJI IBRAHEEM DENDE",
    role: "7th Child",
    image: "/assets/images/family tree/Family 1st gen/7_IBRAHIM_ABIOYE-removebg-preview.png",
    rawLineage: `7. ALHAJI IBRAHEEM DENDE

i. MR. ISHOLA ABIOYE
   a. MR. NURUDEEN ABIOYE
   b. MR. LUKMAN ABIOYE
   c. MRS. AZEEZAT ABIOYE

ii. MRS. KUBURAT OGUNLESI
   a. MR. BASHIR OGUNLESI
   b. MRS. SHAKIRAT OGUNLESI
   c. MR. HAMZAT OGUNLESI

iii. MRS. WASILAT BANKOLE
   a. MR. AFEEZ BANKOLE
   b. MISS BALIQIS BANKOLE
   c. MR. RIDWAN BANKOLE`
  },
  {
    id: "child-8",
    name: "ALHAJI IMAM HASSAN ABIOYE",
    role: "8th Child",
    image: "/assets/images/family tree/Family 1st gen/8_HASSAN-removebg-preview.png",
    rawLineage: `8. ALHAJI IMAM HASSAN ABIOYE

i. ALHAJI MUDASHIRU ABIOYE
   a. MR. HASSAN ABIOYE
   b. MR. HUSSEIN ABIOYE
   c. MRS. TAIWO ABIOYE
   d. MRS. KEHINDE ABIOYE
   e. MR. ABDULLAHI ABIOYE

ii. ALHAJA SADIAT AKINWUNMI
   a. MR. SHINA AKINWUNMI
   b. MRS. FUNKE AKINWUNMI
   c. MR. TAOREED AKINWUNMI
   d. MR. BOLA AKINWUNMI

iii. ALHAJI SHUAIB ABIOYE
   a. MR. RIDWAN ABIOYE
   b. MR. AWWAL ABIOYE
   c. MISS FATIMAH ABIOYE
   d. MR. BILAL ABIOYE

iv. ALHAJA MUINAT SHITTU
   a. MR. ABDUR-RAHMAN SHITTU
   b. MISS MARYAM SHITTU
   c. MR. ABDUL-BASIT SHITTU

v. MR. ABDUL-WAHAB ABIOYE
   a. MISS KHADIJAT ABIOYE
   b. MR. HASSAN ABIOYE
   c. MR. HUSSEIN ABIOYE

vi. MRS. BARAKAT DOSUNMU
   a. MR. FARUQ DOSUNMU
   b. MISS HIKMAH DOSUNMU
   c. MR. FUAD DOSUNMU`
  },
  {
    id: "child-9",
    name: "ALHAJA AFSAT BALOGUN",
    role: "9th Child",
    image: "/assets/images/family tree/Family 1st gen/9_AFSAT_ABIOYE-removebg-preview.png",
    rawLineage: `9. ALHAJA AFSAT BALOGUN

i. ALHAJI TAJUDEEN BALOGUN
   a. MR. WASIU BALOGUN
   b. MR. LUKMAN BALOGUN
   c. MRS. MORIAMO BALOGUN
   d. MR. YUSUF BALOGUN

ii. ALHAJA SULIAT ADELEKE
   a. MR. RASHEED ADELEKE
   b. MRS. BARAKAT ADELEKE
   c. MR. TAOFEEQ ADELEKE

iii. MR. FATAI BALOGUN
   a. MISS HALIMAT BALOGUN
   b. MR. SULIYMAN BALOGUN
   c. MISS KHADIJAH BALOGUN`
  },
  {
    id: "child-10",
    name: "ALHAJI IDRIS ABIOYE",
    role: "10th Child",
    image: "/assets/images/family tree/Family 1st gen/10_IDRIS_ABIOYE-removebg-preview.png",
    rawLineage: `10. ALHAJI IDRIS ABIOYE

i. MR. ISMAIL ABIOYE
   a. MR. IDRIS ABIOYE (JNR)
   b. MISS AMINAT ABIOYE
   c. MR. ZUBAYR ABIOYE

ii. MRS. KAFILAT SOAGA
   a. MR. ABDUL-MUIZ SOAGA
   b. MISS HIKMAT SOAGA
   c. MR. MUHYIDEEN SOAGA

iii. MR. MUIDEEN ABIOYE
   a. MISS ASMAU ABIOYE
   b. MR. UTHMAN ABIOYE
   c. MISS BARAKAT ABIOYE

iv. MR. IBRAHIM ABIOYE
   a. MR. AHMAD ABIOYE
   b. MISS MARYAM ABIOYE`
  },
  {
    id: "child-11",
    name: "MADAM NUSIRAT ABIOYE BELLO",
    role: "11th Child",
    image: "/assets/images/family tree/Family 1st gen/11_MADAM_NUSIRAT_ABIOYE_BELLO_-removebg-preview.png",
    rawLineage: `11. MADAM NUSIRAT ABIOYE BELLO

i. MR. SIKIRU BELLO
   a. MR. KAREEM BELLO
   b. MRS. ASANAT BELLO
   c. MR. TAOREED BELLO

ii. MRS. ALIMOT SHOREMEKUN
   a. MR. NURUDEEN SHOREMEKUN
   b. MRS. BISOLA SHOREMEKUN
   c. MISS BARAKAT SHOREMEKUN`
  },
  {
    id: "child-12",
    name: "MADAM AISHAT ABIOYE BALOGUN",
    role: "12th Child",
    image: "/assets/images/abioye logo.jpg",
    rawLineage: `12. MADAM AISHAT ABIOYE BALOGUN

i. MR. GANIYU BALOGUN
   a. MR. MUKAILA BALOGUN
   b. MRS. SHERIFAT BALOGUN
   c. MR. HAMZAT BALOGUN

ii. MRS. MORILISHO BALOGUN
   a. MR. TAOFEEQ BALOGUN
   b. MRS. WASILAT BALOGUN`
  },
  {
    id: "child-13",
    name: "PROF TALIAT ADEWUNMI ABIOYE",
    role: "13th Child",
    image: "/assets/images/family tree/Family 1st gen/13_TALIAT_ABIOYE-removebg-preview.png",
    rawLineage: `13. PROF TALIAT ADEWUNMI ABIOYE

i. MR. TAOFEEQ ABIOYE
   a. MISS UBAIDAH ABIOYE
   b. MR. ABDUL-MATEEN ABIOYE
   c. MISS NUSAIBAH ABIOYE

ii. DR. (MRS.) ZULIKHA ABIOYE
   a. MR. ABDUL-HAMEED BELLO
   b. MISS HAWWA BELLO

iii. ENGR. ABDUL-KABIR ABIOYE
   a. MISS KHADIJAH ABIOYE
   b. MR. ABDUL-BASIT ABIOYE
   c. MISS RUQAYYAH ABIOYE

iv. MR. LUQMAN ABIOYE
   a. MR. RAYYAN ABIOYE
   b. MISS MARYAM ABIOYE`
  },
  {
    id: "child-14",
    name: "ALHAJA ABIBAT KELANI",
    role: "14th Child",
    image: "/assets/images/family tree/Family 1st gen/14_ABIBATU_ABIOYE-removebg-preview.png",
    rawLineage: `14. ALHAJA ABIBAT KELANI

i. MR. TAJUDEEN KELANI
   a. MR. WASIU KELANI
   b. MRS. RASHEEDAT KELANI
   c. MR. YUSUF KELANI

ii. MRS. SILIFAT ODEKANYIN
   a. MR. HAKEEM ODEKANYIN
   b. MRS. MEDINAT ODEKANYIN
   c. MR. SODIQ ODEKANYIN

iii. MR. ISHOLA KELANI
   a. MISS BALIQIS KELANI
   b. MR. RIDWAN KELANI
   c. MISS BARAKAT KELANI`
  },
  {
    id: "child-15",
    name: "ALHAJA SAUDAT OKEDARA",
    role: "15th Child",
    image: "/assets/images/family tree/Family 1st gen/15_SAUDAT_ABIOYE-removebg-preview.png",
    rawLineage: `15. ALHAJA SAUDAT OKEDARA

i. MR. WASIU OKEDARA
   a. MISS FADILAT OKEDARA
   b. MR. RIDWAN OKEDARA
   c. MR. SULAIMON OKEDARA

ii. MRS. MONSURAT OYESANYA
   a. MR. ABDUL-AZEEZ OYESANYA
   b. MISS AMINAT OYESANYA
   c. MR. ABDULLAHI OYESANYA

iii. MR. KASALI OKEDARA
   a. MISS AFUSAT OKEDARA
   b. MR. HABEEB OKEDARA`
  },
  {
    id: "child-16",
    name: "ALHAJI NURUDEEN ABIOYE",
    role: "16th Child",
    image: "/assets/images/family tree/Family 1st gen/16_NURUDEEN-removebg-preview.png",
    rawLineage: `16. ALHAJI NURUDEEN ABIOYE

i. MR. WASIU ABIOYE
   a. MISS MARIAM ABIOYE
   b. MR. ABDUL-SAMAD ABIOYE
   c. MISS AISHA ABIOYE

ii. MRS. TAWAKALITU AKINBO
   a. MR. BASIT AKINBO
   b. MISS HIKMAH AKINBO
   c. MR. FARUQ AKINBO

iii. MR. KAMORUDEEN ABIOYE
   a. MR. ABDULLAHI ABIOYE
   b. MISS FATIMAH ABIOYE
   c. MR. HAMZAH ABIOYE

iv. MRS. MORIAMO SULAIMON
   a. MISS BARAKAT SULAIMON
   b. MR. MUHYIDEEN SULAIMON
   c. MISS SHUKURAT SULAIMON

v. MR. ABDUL-HAFEEZ ABIOYE
   a. MISS KHADIJAH ABIOYE
   b. MR. ABDUL-MALIK ABIOYE`
  }
];
