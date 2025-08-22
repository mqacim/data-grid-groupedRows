import * as React from "react";

interface Row {
  id: number;
  category: string;
  name: string;
  price: number;
}

const categories = ["A", "B", "C"];

const allData: Row[] = Array.from({ length: 100 }, (_, i) => ({
  id: i + 1,
  category: categories[i % categories.length],
  name: `Item ${i + 1}`,
  price: Math.round(Math.random() * 100),
}));

export function useMockServer() {
  const fetchRows = React.useCallback(
    async ({ page, pageSize, sortModel, filterModel }: any) => {
      let data = [...allData];

      // Filtering
      filterModel?.items?.forEach((f: any) => {
        if (f.value) {
          data = data.filter((row) =>
            String(row[f.field] ?? "")
              .toLowerCase()
              .includes(String(f.value).toLowerCase())
          );
        }
      });

      // Sorting (single column demo)
      if (sortModel?.length) {
        const { field, sort } = sortModel[0];
        data = data.sort((a, b) => {
          if (a[field] < b[field]) return sort === "asc" ? -1 : 1;
          if (a[field] > b[field]) return sort === "asc" ? 1 : -1;
          return 0;
        });
      }

      const totalCount = data.length;

      // Pagination
      const start = page * pageSize;
      const paginated = data.slice(start, start + pageSize);

      await new Promise((resolve) => setTimeout(resolve, 300)); // simulate delay

      return { rows: paginated, totalCount };
    },
    []
  );

  return { fetchRows };
}