// Video data for all subjects

export interface Video {
  id: string;
  title: string;
  embedId: string;
}

export interface Subject {
  id: string;
  name: string;
  videos: Video[];
}

// Science Subjects
export const bangla1stPaper: Subject = {
  id: "bangla_1st_paper",
  name: "বাংলা ১ম পত্র",
  videos: [
    { id: "1", title: "বাংলা ১ম পত্র - পদ্য পাঠ", embedId: "dQw4w9WgXcQ" },
    { id: "2", title: "বাংলা ১ম পত্র - গদ্য পাঠ", embedId: "dQw4w9WgXcQ" },
    { id: "3", title: "বাংলা ১ম পত্র - ব্যাকরণ", embedId: "dQw4w9WgXcQ" },
  ]
};

export const bangla2ndPaper: Subject = {
  id: "bangla_2nd_paper",
  name: "বাংলা ২য় পত্র",
  videos: [
    { id: "1", title: "বাংলা ২য় পত্র - রচনা", embedId: "dQw4w9WgXcQ" },
    { id: "2", title: "বাংলা ২য় পত্র - পত্র লিখন", embedId: "dQw4w9WgXcQ" },
  ]
};

export const english1stPaper: Subject = {
  id: "english_1st_paper",
  name: "English 1st Paper",
  videos: [
    { id: "1", title: "English 1st Paper - Reading", embedId: "dQw4w9WgXcQ" },
    { id: "2", title: "English 1st Paper - Grammar", embedId: "dQw4w9WgXcQ" },
  ]
};

export const english2ndPaper: Subject = {
  id: "english_2nd_paper",
  name: "English 2nd Paper",
  videos: [
    { id: "1", title: "English 2nd Paper - Composition", embedId: "dQw4w9WgXcQ" },
    { id: "2", title: "English 2nd Paper - Letter Writing", embedId: "dQw4w9WgXcQ" },
  ]
};

export const ict: Subject = {
  id: "ict",
  name: "ICT",
  videos: [
    { id: "1", title: "ICT - কম্পিউটার পরিচিতি", embedId: "dQw4w9WgXcQ" },
    { id: "2", title: "ICT - প্রোগ্রামিং", embedId: "dQw4w9WgXcQ" },
  ]
};

export const physics1stPaper: Subject = {
  id: "physics_1st_paper",
  name: "পদার্থবিজ্ঞান ১ম পত্র",
  videos: [
    { id: "1", title: "পদার্থবিজ্ঞান ১ম পত্র - গতিবিদ্যা", embedId: "dQw4w9WgXcQ" },
    { id: "2", title: "পদার্থবিজ্ঞান ১ম পত্র - তাপ", embedId: "dQw4w9WgXcQ" },
  ]
};

export const physics2ndPaper: Subject = {
  id: "physics_2nd_paper",
  name: "পদার্থবিজ্ঞান ২য় পত্র",
  videos: [
    { id: "1", title: "পদার্থবিজ্ঞান ২য় পত্র - তড়িৎ", embedId: "dQw4w9WgXcQ" },
    { id: "2", title: "পদার্থবিজ্ঞান ২য় পত্র - আলো", embedId: "dQw4w9WgXcQ" },
  ]
};

export const chemistry1stPaper: Subject = {
  id: "chemistry_1st_paper",
  name: "রসায়ন ১ম পত্র",
  videos: [
    { id: "1", title: "রসায়ন ১ম পত্র - পরমাণুর গঠন", embedId: "dQw4w9WgXcQ" },
    { id: "2", title: "রসায়ন ১ম পত্র - রাসায়নিক বন্ধন", embedId: "dQw4w9WgXcQ" },
  ]
};

export const chemistry2ndPaper: Subject = {
  id: "chemistry_2nd_paper",
  name: "রসায়ন ২য় পত্র",
  videos: [
    { id: "1", title: "রসায়ন ২য় পত্র - জৈব রসায়ন", embedId: "dQw4w9WgXcQ" },
    { id: "2", title: "রসায়ন ২য় পত্র - কার্বন যৌগ", embedId: "dQw4w9WgXcQ" },
  ]
};

export const biology1stPaper: Subject = {
  id: "biology_1st_paper",
  name: "জীববিজ্ঞান ১ম পত্র",
  videos: [
    { id: "1", title: "জীববিজ্ঞান ১ম পত্র - কোষ", embedId: "dQw4w9WgXcQ" },
    { id: "2", title: "জীববিজ্ঞান ১ম পত্র - টিস্যু", embedId: "dQw4w9WgXcQ" },
  ]
};

export const biology2ndPaper: Subject = {
  id: "biology_2nd_paper",
  name: "জীববিজ্ঞান ২য় পত্র",
  videos: [
    { id: "1", title: "জীববিজ্ঞান ২য় পত্র - বংশগতি", embedId: "dQw4w9WgXcQ" },
    { id: "2", title: "জীববিজ্ঞান ২য় পত্র - বিবর্তন", embedId: "dQw4w9WgXcQ" },
  ]
};

export const higherMath1stPaper: Subject = {
  id: "higher_math_1st_paper",
  name: "উচ্চতর গণিত ১ম পত্র",
  videos: [
    { id: "1", title: "উচ্চতর গণিত ১ম পত্র - ম্যাট্রিক্স", embedId: "dQw4w9WgXcQ" },
    { id: "2", title: "উচ্চতর গণিত ১ম পত্র - নির্ণায়ক", embedId: "dQw4w9WgXcQ" },
  ]
};

export const higherMath2ndPaper: Subject = {
  id: "higher_math_2nd_paper",
  name: "উচ্চতর গণিত ২য় পত্র",
  videos: [
    { id: "1", title: "উচ্চতর গণিত ২য় পত্র - ক্যালকুলাস", embedId: "dQw4w9WgXcQ" },
    { id: "2", title: "উচ্চতর গণিত ২য় পত্র - সমাকলন", embedId: "dQw4w9WgXcQ" },
  ]
};

export const statistics1stPaper: Subject = {
  id: "statistics_1st_paper",
  name: "পরিসংখ্যান ১ম পত্র",
  videos: [
    { id: "1", title: "পরিসংখ্যান ১ম পত্র - বর্ণনামূলক পরিসংখ্যান", embedId: "dQw4w9WgXcQ" },
    { id: "2", title: "পরিসংখ্যান ১ম পত্র - সম্ভাব্যতা", embedId: "dQw4w9WgXcQ" },
  ]
};

export const statistics2ndPaper: Subject = {
  id: "statistics_2nd_paper",
  name: "পরিসংখ্যান ২য় পত্র",
  videos: [
    { id: "1", title: "পরিসংখ্যান ২য় পত্র - অনুমিতিক পরিসংখ্যান", embedId: "dQw4w9WgXcQ" },
    { id: "2", title: "পরিসংখ্যান ২য় পত্র - হাইপোথিসিস টেস্ট", embedId: "dQw4w9WgXcQ" },
  ]
};

// Humanities Subjects
export const economics1stPaper: Subject = {
  id: "economics_1st_paper",
  name: "অর্থনীতি ১ম পত্র",
  videos: [
    { id: "1", title: "অর্থনীতি ১ম পত্র - চাহিদা ও যোগান", embedId: "dQw4w9WgXcQ" },
    { id: "2", title: "অর্থনীতি ১ম পত্র - বাজার", embedId: "dQw4w9WgXcQ" },
  ]
};

export const economics2ndPaper: Subject = {
  id: "economics_2nd_paper",
  name: "অর্থনীতি ২য় পত্র",
  videos: [
    { id: "1", title: "অর্থনীতি ২য় পত্র - জাতীয় আয়", embedId: "dQw4w9WgXcQ" },
    { id: "2", title: "অর্থনীতি ২য় পত্র - মুদ্রা ও ব্যাংক", embedId: "dQw4w9WgXcQ" },
  ]
};

export const civics1stPaper: Subject = {
  id: "civics_1st_paper",
  name: "পৌরনীতি ১ম পত্র",
  videos: [
    { id: "1", title: "পৌরনীতি ১ম পত্র - রাষ্ট্র ও সরকার", embedId: "dQw4w9WgXcQ" },
    { id: "2", title: "পৌরনীতি ১ম পত্র - নাগরিকতা", embedId: "dQw4w9WgXcQ" },
  ]
};

export const civics2ndPaper: Subject = {
  id: "civics_2nd_paper",
  name: "পৌরনীতি ২য় পত্র",
  videos: [
    { id: "1", title: "পৌরনীতি ২য় পত্র - বাংলাদেশের সংবিধান", embedId: "dQw4w9WgXcQ" },
    { id: "2", title: "পৌরনীতি ২য় পত্র - স্থানীয় সরকার", embedId: "dQw4w9WgXcQ" },
  ]
};

// Commerce Subjects
export const accounting1stPaper: Subject = {
  id: "accounting_1st_paper",
  name: "হিসাববিজ্ঞান ১ম পত্র",
  videos: [
    { id: "1", title: "হিসাববিজ্ঞান ১ম পত্র - হিসাব চক্র", embedId: "dQw4w9WgXcQ" },
    { id: "2", title: "হিসাববিজ্ঞান ১ম পত্র - জাবেদা", embedId: "dQw4w9WgXcQ" },
  ]
};

export const accounting2ndPaper: Subject = {
  id: "accounting_2nd_paper",
  name: "হিসাববিজ্ঞান ২য় পত্র",
  videos: [
    { id: "1", title: "হিসাববিজ্ঞান ২য় পত্র - অংশীদারি ব্যবসা", embedId: "dQw4w9WgXcQ" },
    { id: "2", title: "হিসাববিজ্ঞান ২য় পত্র - কোম্পানি হিসাব", embedId: "dQw4w9WgXcQ" },
  ]
};

export const management1stPaper: Subject = {
  id: "management_1st_paper",
  name: "ব্যবস্থাপনা ১ম পত্র",
  videos: [
    { id: "1", title: "ব্যবস্থাপনা ১ম পত্র - ব্যবস্থাপনার নীতি", embedId: "dQw4w9WgXcQ" },
    { id: "2", title: "ব্যবস্থাপনা ১ম পত্র - পরিকল্পনা", embedId: "dQw4w9WgXcQ" },
  ]
};

export const management2ndPaper: Subject = {
  id: "management_2nd_paper",
  name: "ব্যবস্থাপনা ২য় পত্র",
  videos: [
    { id: "1", title: "ব্যবস্থাপনা ২য় পত্র - মানব সম্পদ", embedId: "dQw4w9WgXcQ" },
    { id: "2", title: "ব্যবস্থাপনা ২য় পত্র - নেতৃত্ব", embedId: "dQw4w9WgXcQ" },
  ]
};

export const finance1stPaper: Subject = {
  id: "finance_1st_paper",
  name: "ফিন্যান্স ১ম পত্র",
  videos: [
    { id: "1", title: "ফিন্যান্স ১ম পত্র - অর্থায়ন", embedId: "dQw4w9WgXcQ" },
    { id: "2", title: "ফিন্যান্স ১ম পত্র - বিনিয়োগ", embedId: "dQw4w9WgXcQ" },
  ]
};

export const finance2ndPaper: Subject = {
  id: "finance_2nd_paper",
  name: "ফিন্যান্স ২য় পত্র",
  videos: [
    { id: "1", title: "ফিন্যান্স ২য় পত্র - ব্যাংকিং", embedId: "dQw4w9WgXcQ" },
    { id: "2", title: "ফিন্যান্স ২য় পত্র - বীমা", embedId: "dQw4w9WgXcQ" },
  ]
};

export const marketing1stPaper: Subject = {
  id: "marketing_1st_paper",
  name: "মার্কেটিং ১ম পত্র",
  videos: [
    { id: "1", title: "মার্কেটিং ১ম পত্র - বিপণন ধারণা", embedId: "dQw4w9WgXcQ" },
    { id: "2", title: "মার্কেটিং ১ম পত্র - পণ্য পরিকল্পনা", embedId: "dQw4w9WgXcQ" },
  ]
};

export const marketing2ndPaper: Subject = {
  id: "marketing_2nd_paper",
  name: "মার্কেটিং ২য় পত্র",
  videos: [
    { id: "1", title: "মার্কেটিং ২য় পত্র - বিজ্ঞাপন", embedId: "dQw4w9WgXcQ" },
    { id: "2", title: "মার্কেটিং ২য় পত্র - বিক্রয়", embedId: "dQw4w9WgXcQ" },
  ]
};

// Subject mapping for easy access
export const subjects: Record<string, Subject> = {
  "bangla_1st_paper": bangla1stPaper,
  "bangla_2nd_paper": bangla2ndPaper,
  "english_1st_paper": english1stPaper,
  "english_2nd_paper": english2ndPaper,
  "ict": ict,
  "physics_1st_paper": physics1stPaper,
  "physics_2nd_paper": physics2ndPaper,
  "chemistry_1st_paper": chemistry1stPaper,
  "chemistry_2nd_paper": chemistry2ndPaper,
  "biology_1st_paper": biology1stPaper,
  "biology_2nd_paper": biology2ndPaper,
  "higher_math_1st_paper": higherMath1stPaper,
  "higher_math_2nd_paper": higherMath2ndPaper,
  "statistics_1st_paper": statistics1stPaper,
  "statistics_2nd_paper": statistics2ndPaper,
  "economics_1st_paper": economics1stPaper,
  "economics_2nd_paper": economics2ndPaper,
  "civics_1st_paper": civics1stPaper,
  "civics_2nd_paper": civics2ndPaper,
  "accounting_1st_paper": accounting1stPaper,
  "accounting_2nd_paper": accounting2ndPaper,
  "management_1st_paper": management1stPaper,
  "management_2nd_paper": management2ndPaper,
  "finance_1st_paper": finance1stPaper,
  "finance_2nd_paper": finance2ndPaper,
  "marketing_1st_paper": marketing1stPaper,
  "marketing_2nd_paper": marketing2ndPaper,
};