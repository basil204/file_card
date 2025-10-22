import raw from '../EDU/university_logos_20.json';

type RawCountry = {
    name: string;
    universities: Array<{ name: string; logo: string }>;
};

type University = {
    name: string; // english or display name
    vietnameseName?: string;
    englishName?: string;
    logos: { hcmute?: string };
    subtitle?: string;
    themeColor?: string;
};

const data = raw as { countries: RawCountry[] };

function parseUniversityName(rawName: string): { vietnamese?: string; english?: string; display?: string } {
    // Many entries are like "Đại học Bách Khoa Hà Nội\n(Hanoi University of Science and Technology)"
    // or "Đại học XYZ\n(English name)" or sometimes just a single name.
    if (!rawName) return { display: '' };
    const parts = rawName.split('\n').map(p => p.trim()).filter(Boolean);
    if (parts.length >= 2) {
        const viet = parts[0];
        const eng = parts[1].replace(/^\(|\)$/g, '').trim();
        return { vietnamese: viet, english: eng, display: eng || viet };
    }
    // try to extract parenthesis
    const m = rawName.match(/^(.+)\s*\((.+)\)\s*$/s);
    if (m) {
        const viet = m[1].trim();
        const eng = m[2].trim();
        return { vietnamese: viet, english: eng, display: eng || viet };
    }
    return { display: rawName };
}

export function getVietnamUniversities(): University[] {
    const country = data.countries.find(c => /vietnam/i.test(c.name));
    if (!country) return [];
    return country.universities.map(u => {
        const parsed = parseUniversityName(u.name);
        return {
            name: parsed.display || u.name,
            vietnameseName: parsed.vietnamese || parsed.display,
            englishName: parsed.english || parsed.display,
            logos: { hcmute: u.logo },
            subtitle: 'THẺ SINH VIÊN',
            themeColor: '#00509E'
        } as University;
    });
}

export function getRandomVietnamUniversity(): University | null {
    const list = getVietnamUniversities();
    if (!list.length) return null;
    return list[Math.floor(Math.random() * list.length)];
}

export default {
    getVietnamUniversities,
    getRandomVietnamUniversity
};
