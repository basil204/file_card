import React, { forwardRef } from 'react';
import { StudentInfo } from '../types';

function getAcronym(university: any) {
    const name = (university.englishName || university.name || '') as string;
    if (!name) return '';
    // remove parenthesis content
    const cleaned = name.replace(/\(.+?\)/g, '').replace(/[\n\r]/g, ' ').trim();
    const parts = cleaned.split(/\s+/).filter(p => p.length > 0 && /[A-Za-z0-9]/.test(p[0]));
    if (!parts.length) return name.slice(0, 6).toUpperCase();
    const initials = parts.map(p => p[0].toUpperCase()).join('');
    return initials.slice(0, 6);
}

interface CardPreviewProps {
    studentData: StudentInfo;
    profileImage: string;
}

const VietnamBarcode: React.FC<{}> = () => (
    <div className="flex justify-center my-1">
        <svg height="50" width="100%" className="">
            {[...Array(80)].map((_, i) => (
                <rect
                    key={i}
                    x={`${i * 1.25}%`}
                    y="0"
                    width={Math.random() > 0.5 ? '1%' : '0.5%'}
                    height="50"
                    fill="black"
                />
            ))}
        </svg>
    </div>
);


const CardPreview = forwardRef<HTMLDivElement, CardPreviewProps>(({ studentData, profileImage }, ref) => {
    const { university, fullName, dob, validity, department, studentId, labels, vietnamSpecific } = studentData;

    // The app now only supports Vietnam, so we can directly render the Vietnam card layout.
    // The checks ensure that the necessary data is available before rendering.
    if (!university.logos || !vietnamSpecific) {
        return (
            <div className="flex items-center justify-center p-8 bg-white rounded-lg shadow-lg">
                <p>Loading card data...</p>
            </div>
        );
    }

    const backgroundStyle = {
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='200' height='20' viewBox='0 0 200 20' xmlns='http://www.w3.org/2000/svg'%3E%3Ctext x='0' y='15' font-family='Arial' font-size='10' fill='rgba(0,0,0,0.04)'%3EBỘ GIÁO DỤC VÀ ĐÀO TẠO%3C/text%3E%3C/svg%3E")`,
        backgroundColor: '#F7F6E8',
    };
    return (
        <div ref={ref} className="bg-gray-200 p-1 rounded-xl shadow-2xl w-full max-w-2xl mx-auto font-sans">
            <div style={backgroundStyle} className="rounded-lg border-[1.5px] border-gray-300 overflow-hidden text-gray-800">
                <header className="px-3 pt-2">
                    <div className="flex justify-between items-start">
                        <div className="text-center w-1/5">
                            <img src={university.logos.hcmute} alt="University Logo" className="h-14 mx-auto object-contain" />
                            <p className="text-xs font-bold text-blue-800">{getAcronym(university)}</p>
                        </div>
                        <div className="text-center text-xs font-semibold text-blue-900 flex-grow">
                            <p className="font-bold">BỘ GIÁO DỤC VÀ ĐÀO TẠO</p>
                            <p className="text-[10px] -mt-0.5">MINISTRY OF EDUCATION AND TRAINING</p>
                            <p className="text-blue-800 font-bold text-sm mt-0.5">{university.vietnameseName}</p>
                            <p className="text-orange-600 text-[10px] -mt-0.5 font-bold">{university.name}</p>
                        </div>
                        <div className="w-1/5"></div>
                    </div>
                    <div className="text-center my-1">
                        <h2 style={{ color: university.themeColor }} className="text-xl font-extrabold tracking-wider">{university.subtitle}</h2>
                        <p className="text-xs font-bold -mt-1">Student ID Card</p>
                    </div>
                </header>
                <main className="px-3">
                    <div className="flex gap-3">
                        <div className="w-1/3 flex-shrink-0">
                            <img crossOrigin="anonymous" src={profileImage} alt="Student" className="w-full h-auto object-cover border-2 border-blue-200" />
                        </div>
                        <div className="text-[10px] font-bold w-2/3 space-y-1.5">
                            <div className="flex border-b border-gray-300/50 pb-0.5">
                                <span className="w-2/5 text-gray-600">{labels.fullName}:</span>
                                <span className="w-3/5 text-base font-extrabold">{fullName}</span>
                            </div>
                            <div className="flex border-b border-gray-300/50 pb-0.5">
                                <span className="w-2/5 text-gray-600">{labels.dob}:</span>
                                <span className="w-3/5 font-semibold">{dob}</span>
                            </div>
                            <div className="flex border-b border-gray-300/50 pb-0.5">
                                <span className="w-2/5 text-gray-600">{labels.department}:</span>
                                <span className="w-3/5 font-semibold">{department}</span>
                            </div>
                            <div className="flex border-b border-gray-300/50 pb-0.5">
                                <span className="w-2/5 text-gray-600">{labels.yearOfAdmission}:</span>
                                <span className="w-3/5 font-semibold">{vietnamSpecific.yearOfAdmission}</span>
                            </div>
                        </div>
                    </div>
                </main>
                <footer className="px-3 pb-1.5 text-xs">
                    <div className="flex justify-between items-end mt-1">
                        <div className="font-bold">
                            <p className="text-gray-600">{labels.studentId}:</p>
                            <p className="text-lg">{studentId}</p>
                        </div>
                        <div className="flex-grow mx-4">
                            <p className="text-center font-mono text-xl tracking-widest font-bold">{vietnamSpecific.bankCardNumber}</p>
                            <VietnamBarcode />
                        </div>
                        <div className="text-center font-semibold">
                            <p className="text-gray-500 text-[10px]">VALID<br />FROM</p>
                            <p>{validity}</p>
                        </div>
                    </div>
                </footer>
            </div>
        </div>
    );
});

export default CardPreview;