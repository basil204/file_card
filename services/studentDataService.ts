import { Country, StudentInfo } from '../types';
import { UNIVERSITY_DATA } from '../constants';
import universityService from './universityService';

const SURNAMES: string[] = ['Nguyễn', 'Trần', 'Lê', 'Phạm', 'Hoàng', 'Huỳnh', 'Phan', 'Vũ', 'Võ', 'Đặng', 'Bùi', 'Đỗ', 'Hồ', 'Ngô', 'Dương', 'Lý', 'Đinh', 'Đoàn', 'Tạ', 'Trịnh'];
const FEMALE_MIDDLE_NAMES: string[] = ['Thị', 'Thùy', 'Bích', 'Ngọc', 'Quỳnh', 'Phương', 'Thu', 'Hà', 'Minh', 'Diệu', 'Khánh', 'An', 'Bảo', 'Gia', 'Mỹ', 'Thanh', 'Kiều', 'Như'];
const MALE_MIDDLE_NAMES: string[] = ['Văn', 'Hữu', 'Đức', 'Minh', 'Quang', 'Tuấn', 'Công', 'Đình', 'Duy', 'Xuân', 'Ngọc', 'Gia', 'Hoàng', 'Bảo', 'Tấn', 'Thành', 'Chí', 'Khắc'];
const FEMALE_FIRST_NAMES: string[] = ['Linh', 'Trang', 'Anh', 'Hà', 'Mai', 'Hằng', 'Nga', 'Thảo', 'Chi', 'Duyên', 'Hương', 'Lan', 'Vy', 'Yến', 'My', 'Quyên', 'Nhi', 'Như', 'Tâm', 'Tú'];
const MALE_FIRST_NAMES: string[] = ['An', 'Dũng', 'Huy', 'Long', 'Nam', 'Phong', 'Sơn', 'Tuấn', 'Việt', 'Bách', 'Cường', 'Hiếu', 'Khang', 'Minh', 'Quân', 'Sang', 'Thành', 'Phúc', 'Tùng', 'Đạt'];

const DEPARTMENTS: Record<Country, string[]> = {
  VIETNAM: ['Kế toán', 'Công nghệ thông tin', 'Quản trị kinh doanh', 'Ngôn ngữ Anh', 'Cơ khí chế tạo máy', 'Điện tử viễn thông'],
};

const LABELS: Record<Country, StudentInfo['labels']> = {
  VIETNAM: { fullName: 'Họ tên/ Full name', dob: 'Ngày sinh/ DoB', department: 'Ngành học/ Major', yearOfAdmission: 'Năm nhập học/ Year of admission', studentId: 'Mã số/ ID', validity: 'VALID FROM', course: '', expiryDate: '' },
};

const getRandomItem = <T,>(arr: T[]): T => arr[Math.floor(Math.random() * arr.length)];

const randomDate = (start: Date, end: Date): string => {
  const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  return `${day}/${month}/${year}`;
};

const randomDigits = (length: number): string => {
  return Math.random().toString().slice(2, 2 + length);
}

export const generateStudentData = (country: Country): StudentInfo => {
  let university = UNIVERSITY_DATA[country];
  if (country === 'VIETNAM') {
    const u = universityService.getRandomVietnamUniversity();
    if (u) university = u as any;
  }

  const generateVietnameseName = (): string => {
    const surname = getRandomItem(SURNAMES);
    const isMale = Math.random() > 0.5;
    let middleName, firstName;

    if (isMale) {
      middleName = getRandomItem(MALE_MIDDLE_NAMES);
      firstName = getRandomItem(MALE_FIRST_NAMES);
    } else {
      middleName = getRandomItem(FEMALE_MIDDLE_NAMES);
      firstName = getRandomItem(FEMALE_FIRST_NAMES);
    }

    // Add a chance for a 2-part name (surname + first name) for more variety
    if (Math.random() < 0.2) {
      return `${surname} ${firstName}`;
    }

    return `${surname} ${middleName} ${firstName}`;
  };

  const fullName = generateVietnameseName();
  const dob = randomDate(new Date(1999, 0, 1), new Date(2005, 11, 31));
  const emailName = fullName.toLowerCase().replace(/\s/g, '.').normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d");

  const yearOfAdmission = (new Date().getFullYear() - Math.floor(Math.random() * 6)).toString();
  const studentId = `${yearOfAdmission.slice(2)}${randomDigits(6)}`;
  const month = String(Math.floor(Math.random() * 12) + 1).padStart(2, '0');
  const validity = `${month}/${yearOfAdmission.slice(2)}`;
  const bankCardNumber = `${randomDigits(4)} ${randomDigits(4)} ${randomDigits(4)} ${randomDigits(4)}`;
  const department = getRandomItem(DEPARTMENTS.VIETNAM);
  // Build an email based on the university name + a numeric suffix (studentId) to reduce collisions.
  // Prefer the English name (if available) to compute an acronym for the domain (e.g. HCMUTE -> hcmute.edu.vn)
  const uniNameRaw = (university && (university.englishName || university.vietnameseName || (university as any).name)) || 'university';
  const uniNameNormalized = String(uniNameRaw).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  const uniAcronym = (uniNameNormalized.match(/\b\w/g) || []).join('').toLowerCase() || 'uni';
  const emailDomain = `${uniAcronym}.edu.vn`;
  // local part: sanitized full name + dot + studentId to keep it human-readable and unique-ish
  const email = `${emailName}.${studentId}@${emailDomain}`;

  return {
    university,
    fullName,
    dob,
    validity,
    course: '', // Not applicable for this card
    department,
    studentId,
    expiryDate: '', // Not applicable for this card
    email,
    country,
    labels: LABELS.VIETNAM,
    vietnamSpecific: {
      yearOfAdmission,
      bankCardNumber
    }
  };
};

export const generateFromGemini = async (prompt: string) => {
  try {
    const res = await fetch('/api/generate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt })
    });
    if (!res.ok) throw new Error(`Server error: ${res.status}`);
    const data = await res.json();
    return data;
  } catch (err) {
    console.error('Error calling local Gemini proxy', err);
    throw err;
  }
};