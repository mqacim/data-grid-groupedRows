import * as React from "react";
import {
  DataGridPremium,
  GridDataSource,
  useGridApiRef,
} from "@mui/x-data-grid-premium";
import { useMockServer } from "./mockServer";

interface Row {
  id: number;
  category: string;
  name: string;
  price: number;
}

const columns = [
  { field: "category", headerName: "Category", width: 150 },
  { field: "name", headerName: "Name", width: 200 },
  { field: "price", headerName: "Price", type: "number", width: 120 },
];

export default function App() {
  const apiRef = useGridApiRef();
  const { fetchRows } = useMockServer();

  const dataSource: GridDataSource = {
    getRows: async (params) => {
      const { paginationModel, sortModel, filterModel } = params;

      const result = await fetchRows({
        page: paginationModel.page,
        pageSize: paginationModel.pageSize,
        sortModel,
        filterModel,
      });

      return {
        rows: result.rows,
        rowCount: result.totalCount,
      };
    },
    getGroupKey: (row: Row) => row.category,
    getChildrenCount: () => -1,
  };

  return (
    <div style={{ height: 600, width: "100%" }}>
      <DataGridPremium
        apiRef={apiRef}
        columns={columns}
        dataSource={dataSource}
        pagination
        initialState={{
          pagination: { paginationModel: { page: 0, pageSize: 5 } },
          rowGrouping: { model: ["category"] },
        }}
        pageSizeOptions={[5, 10, 20]}
      />
    </div>
  );
}