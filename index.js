 const students = [
    { name: "রাহুল", passingYear: 2021, city: "Dhaka" },
    { name: "সারা", passingYear: 2022, city: "Dhaka" },
    { name: "অনিক", passingYear: 2023, city: "Chittagong" },
    { name: "মিতা", passingYear: 2024, city: "Dhaka" },
    { name: "করিম", passingYear: 2025, city: "Dhaka" },
    { name: "ফারহান", passingYear: 2020, city: "Dhaka" },
    { name: "নাদিয়া", passingYear: 2022, city: "Sylhet" },
    { name: "আলী", passingYear: 2023, city: "Dhaka" },
    { name: "তানিয়া", passingYear: 2024, city: "Rajshahi" },
    { name: "সোহান", passingYear: 2025, city: "Dhaka" },
    { name: "মেহরিন", passingYear: 2021, city: "Dhaka" },
    { name: "জুবায়ের", passingYear: 2022, city: "Dhaka" },
    { name: "রিয়া", passingYear: 2023, city: "Barisal" },
    { name: "ইমরান", passingYear: 2024, city: "Dhaka" },
    { name: "শিমা", passingYear: 2025, city: "Khulna" },
    { name: "আরিফ", passingYear: 2022, city: "Dhaka" },
    { name: "সুমাইয়া", passingYear: 2023, city: "Dhaka" },
    { name: "তাহমিদ", passingYear: 2021, city: "Chittagong" },
    { name: "নুসরাত", passingYear: 2024, city: "Dhaka" },
    { name: "সাকিব", passingYear: 2025, city: "Dhaka" },
];

const filteredStudents = students.filter(student =>
    student.passingYear >= 2022 &&
    student.passingYear <= 2025 &&
    student.city === "Dhaka"
);

console.log("The Students is Passed in 2022-2025 & Live in Dhaka city):");
filteredStudents.forEach(student => {
    console.log(`${student.name} - ${student.passingYear}, ${student.city}`);
});
