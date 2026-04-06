import Papa from "papaparse";

const sanitizeCell = (value) => {
  if (typeof value !== "string") {
    return value ?? "";
  }

  return value.trim();
};

const sanitizeRows = (rows) =>
  rows
    .map((row) =>
      Object.fromEntries(
        Object.entries(row ?? {}).map(([key, value]) => [key, sanitizeCell(value)])
      )
    )
    .filter((row) =>
      Object.values(row).some((value) => value !== "" && value !== null && value !== undefined)
    );

export const parseCsvFile = (file) =>
  new Promise((resolve, reject) => {
    if (!file || !file.name?.toLowerCase().endsWith(".csv")) {
      reject(new Error("Please upload a valid .csv file."));
      return;
    }

    Papa.parse(file, {
      header: true,
      skipEmptyLines: "greedy",
      dynamicTyping: false,
      complete: (results) => {
        if (results.errors?.length) {
          reject(new Error(results.errors[0].message || "CSV parsing failed."));
          return;
        }

        const parsedRows = sanitizeRows(results.data ?? []);
        const columns = (results.meta?.fields ?? []).filter(Boolean);

        if (!columns.length || !parsedRows.length) {
          reject(new Error("CSV must include headers and at least one populated row."));
          return;
        }

        resolve({
          columns,
          rows: parsedRows,
        });
      },
      error: (error) => {
        reject(new Error(error.message || "CSV parsing failed."));
      },
    });
  });
