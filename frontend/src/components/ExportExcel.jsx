import * as XLSX from "xlsx";

import { saveAs } from "file-saver";

export default function ExportExcel({
  students
}) {

  const exportToExcel = () => {

    const worksheet =
      XLSX.utils.json_to_sheet(
        students
      );

    const workbook =
      XLSX.utils.book_new();

    XLSX.utils.book_append_sheet(
      workbook,
      worksheet,
      "Students"
    );

    const excelBuffer =
      XLSX.write(workbook, {
        bookType: "xlsx",
        type: "array",
      });

    const fileData =
      new Blob(
        [excelBuffer],
        {
          type:
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
        }
      );

    saveAs(
      fileData,
      "students.xlsx"
    );
  };

  return (

    <button
      onClick={exportToExcel}
      className="bg-green-600 text-white px-5 py-3 rounded-xl"
    >
      Export Excel
    </button>
  );
}