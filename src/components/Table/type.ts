export interface columns {
    label: string;
    dataIndex: string;
    width?: number;
}
export interface TableProps {
    data: any[];
    columns: columns[];
    isExpand: boolean
    childColumns: columns[];
}
