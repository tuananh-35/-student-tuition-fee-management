import jsPDF from "jspdf";

import autoTable from
"jspdf-autotable";

export default function ExportPDF({
  students
}) {

  const exportPDF = () => {

    const doc = new jsPDF();

    const tableColumn = [

      "Name",

      "Age",

      "Class",

      "Phone"

    ];

    const tableRows = [];

    students.forEach((student) => {

      const row = [

        student.fullName,

        student.age,

        student.className,

        student.phone

      ];

      tableRows.push(row);
    });

    autoTable(doc, {

      head: [tableColumn],

      body: tableRows,

    });

    doc.save("students.pdf");
  };

  return (

    <button
      onClick={exportPDF}
      className="bg-blue-600 text-white px-5 py-3 rounded-xl"
    >
      Export PDF
    </button>
  );
}