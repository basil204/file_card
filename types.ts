export type Country = 'VIETNAM';

export interface University {
  name: string;
  logo: string;
  logos?: { [key: string]: string };
  vietnameseName?: string;
  englishName?: string;
  subtitle: string;
  themeColor: string;
}

export interface StudentInfo {
  university: University;
  fullName: string;
  dob: string;
  validity: string;
  course: string;
  department: string;
  studentId: string;
  expiryDate: string;
  email: string;
  country: Country;
  labels: {
    fullName: string;
    dob: string;
    validity: string;
    course: string;
    department: string;
    studentId: string;
    expiryDate: string;
    yearOfAdmission?: string;
  };
  vietnamSpecific?: {
    yearOfAdmission: string;
    bankCardNumber: string;
  };
}