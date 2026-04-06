const isMissingValue = (value) =>
  value === null || value === undefined || (typeof value === "string" && value.trim() === "");

export const toNumber = (value) => {
  if (typeof value === "number" && Number.isFinite(value)) {
    return value;
  }

  if (typeof value !== "string") {
    return null;
  }

  const normalized = value.replace(/,/g, "").trim();
  if (!normalized) {
    return null;
  }

  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : null;
};

const isDateLike = (value) => {
  if (isMissingValue(value)) {
    return false;
  }

  const parsed = Date.parse(String(value));
  return Number.isFinite(parsed);
};

export const getColumnMeta = (rows, columns) =>
  columns.map((column) => {
    const values = rows.map((row) => row[column]).filter((value) => !isMissingValue(value));
    const numericValues = values.map(toNumber).filter((value) => value !== null);
    const numericRatio = values.length ? numericValues.length / values.length : 0;
    const dateRatio = values.length
      ? values.filter((value) => isDateLike(value)).length / values.length
      : 0;

    let kind = "categorical";
    if (numericRatio >= 0.8 && numericValues.length > 0) {
      kind = "numeric";
    } else if (dateRatio >= 0.8) {
      kind = "date";
    }

    return {
      name: column,
      kind,
      sampleCount: values.length,
    };
  });

export const getDefaultSelections = (columnMeta) => {
  if (!columnMeta.length) {
    return null;
  }

  const numeric = columnMeta.filter((column) => column.kind === "numeric");
  const categorical = columnMeta.filter(
    (column) => column.kind === "categorical" || column.kind === "date"
  );

  return {
    barX: categorical[0]?.name ?? columnMeta[0]?.name ?? "",
    barY: numeric[0]?.name ?? "",
    histogramField: numeric[0]?.name ?? "",
    scatterX: numeric[0]?.name ?? "",
    scatterY: numeric[1]?.name ?? numeric[0]?.name ?? "",
    boxField: numeric[0]?.name ?? "",
    areaX: columnMeta.find((column) => column.kind === "date")?.name ?? "__index",
    areaY: numeric[0]?.name ?? "",
  };
};

export const getPreviewRows = (rows, count = 5) => rows.slice(0, count);

export const getSummaryMetrics = (rows, columnMeta) => ({
  rows: rows.length,
  columns: columnMeta.length,
  numericColumns: columnMeta.filter((column) => column.kind === "numeric").length,
});

export const buildBarChartData = (rows, categoryKey, numericKey) => {
  const grouped = new Map();

  rows.forEach((row) => {
    const category = row[categoryKey];
    const value = toNumber(row[numericKey]);

    if (isMissingValue(category) || value === null) {
      return;
    }

    const current = grouped.get(category) ?? { total: 0, count: 0 };
    current.total += value;
    current.count += 1;
    grouped.set(category, current);
  });

  return Array.from(grouped.entries())
    .slice(0, 12)
    .map(([label, stats]) => ({
      [categoryKey]: String(label),
      [numericKey]: Number((stats.total / Math.max(stats.count, 1)).toFixed(2)),
    }));
};

export const buildHistogramData = (rows, numericKey, desiredBins = 8) => {
  const values = rows.map((row) => toNumber(row[numericKey])).filter((value) => value !== null);

  if (!values.length) {
    return [];
  }

  const min = Math.min(...values);
  const max = Math.max(...values);

  if (min === max) {
    return [{ label: `${min}`, count: values.length }];
  }

  const binCount = Math.min(desiredBins, Math.max(4, Math.ceil(Math.sqrt(values.length))));
  const step = (max - min) / binCount;

  const bins = Array.from({ length: binCount }, (_, index) => {
    const start = min + index * step;
    const end = index === binCount - 1 ? max : start + step;
    return {
      start,
      end,
      count: 0,
    };
  });

  values.forEach((value) => {
    const index = Math.min(Math.floor((value - min) / step), binCount - 1);
    bins[index].count += 1;
  });

  return bins.map((bin) => ({
    label: `${bin.start.toFixed(1)}-${bin.end.toFixed(1)}`,
    count: bin.count,
  }));
};

export const buildScatterData = (rows, xKey, yKey) =>
  rows
    .map((row, index) => {
      const x = toNumber(row[xKey]);
      const y = toNumber(row[yKey]);

      if (x === null || y === null) {
        return null;
      }

      return {
        id: index + 1,
        [xKey]: x,
        [yKey]: y,
      };
    })
    .filter(Boolean)
    .slice(0, 400);

const sortNumbers = (values) => [...values].sort((a, b) => a - b);

const median = (values) => {
  if (!values.length) {
    return 0;
  }

  const middle = Math.floor(values.length / 2);
  if (values.length % 2 === 0) {
    return (values[middle - 1] + values[middle]) / 2;
  }

  return values[middle];
};

const quartile = (values, part) => {
  if (!values.length) {
    return 0;
  }

  const position = (values.length - 1) * part;
  const base = Math.floor(position);
  const rest = position - base;

  if (values[base + 1] !== undefined) {
    return values[base] + rest * (values[base + 1] - values[base]);
  }

  return values[base];
};

export const buildBoxPlotStats = (rows, numericKey) => {
  const values = sortNumbers(
    rows.map((row) => toNumber(row[numericKey])).filter((value) => value !== null)
  );

  if (!values.length) {
    return null;
  }

  const min = values[0];
  const max = values[values.length - 1];
  const q1 = quartile(values, 0.25);
  const q3 = quartile(values, 0.75);
  const med = median(values);
  const iqr = q3 - q1;
  const lowerFence = q1 - 1.5 * iqr;
  const upperFence = q3 + 1.5 * iqr;
  const inliers = values.filter((value) => value >= lowerFence && value <= upperFence);
  const outliers = values.filter((value) => value < lowerFence || value > upperFence);

  return {
    min,
    q1,
    median: med,
    q3,
    max,
    whiskerLow: inliers[0] ?? min,
    whiskerHigh: inliers[inliers.length - 1] ?? max,
    outliers,
  };
};

export const buildAreaChartData = (rows, xKey, yKey) => {
  if (xKey === "__index") {
    return rows
      .map((row, index) => {
        const value = toNumber(row[yKey]);
        if (value === null) {
          return null;
        }

        return {
          label: `Row ${index + 1}`,
          value,
        };
      })
      .filter(Boolean)
      .slice(0, 60);
  }

  const grouped = new Map();

  rows.forEach((row) => {
    const xValue = row[xKey];
    const numericValue = toNumber(row[yKey]);

    if (isMissingValue(xValue) || numericValue === null) {
      return;
    }

    const label = String(xValue);
    const current = grouped.get(label) ?? { total: 0, count: 0 };
    current.total += numericValue;
    current.count += 1;
    grouped.set(label, current);
  });

  return Array.from(grouped.entries())
    .map(([label, stats]) => ({
      label,
      value: Number((stats.total / Math.max(stats.count, 1)).toFixed(2)),
    }))
    .slice(0, 40);
};
