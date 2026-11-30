import sertifikatMagangImg from '../assets/Sertifikat-magang.jpeg';
import sertifikatJaringanImg from '../assets/Sertifikat-jaringan-komputer.jpeg';
import sertifikatBc400Img from '../assets/Sertifikat-Sap-BC400jpeg.jpeg';
import sertifikatSap01Img from '../assets/Sertifikat-Sap-Sap01.jpeg';

export const achievements = [
  {
    title: 'Backend Developer Internship - Parto.id',
    issuer: 'PT Septa Muda Berkarya',
    category: 'Professional',
    tags: ['Professional', 'Backend'],
    date: 'Juli 2025',
    certificateNumber: '196/EKS/HCLGA/ATI/VIII/2025',
    image: sertifikatMagangImg,
  },
  {
    title: 'Sertifikat Jaringan Komputer',
    issuer: 'BNSP',
    category: 'Course',
    tags: ['Course', 'Networking'],
    date: 'September 2025',
    // TODO: fill certificate number from certificate
    certificateNumber: 'TODO',
    image: sertifikatJaringanImg,
  },
  {
    title: 'BC400 — Introduction to the ABAP Workbench',
    issuer: 'SAP University Partnership Program (PT Harfan Tri Megah)',
    category: 'Course',
    tags: ['Course', 'SAP'],
    date: 'Juli 2025',
    image: sertifikatBc400Img,
  },
  {
    title: 'SAP01 — SAP Overview',
    issuer: 'SAP University Partnership Program (PT Harfan Tri Megah)',
    category: 'Course',
    tags: ['Course', 'SAP'],
    date: 'Januari 2024',
    image: sertifikatSap01Img,
  },
];

export default achievements;
