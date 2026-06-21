import React, { useMemo } from 'react';
import { TableState } from '../../types';
import { getCurrentPartialRow } from '../../utils/tableParser';

interface StreamTableProps {
  tableState: TableState;
  isStreaming: boolean;
}

const StreamTable: React.FC<StreamTableProps> = ({ tableState, isStreaming }) => {
  const { headers, rows, hasSeparator } = tableState;
  const partialRow = useMemo(() => getCurrentPartialRow(tableState), [tableState]);

  const columnCount = useMemo(() => {
    const counts = [headers.length, ...rows.map(r => r.length), partialRow?.length || 0];
    return Math.max(...counts.filter(c => c > 0), 1);
  }, [headers, rows, partialRow]);

  if (headers.length === 0 && !isStreaming) {
    return null;
  }

  return (
    <div className="my-4 overflow-x-auto rounded-lg border border-gray-700">
      <table className="w-full text-sm text-left">
        {headers.length > 0 && (
          <thead className="bg-gray-800 text-gray-300">
            <tr>
              {Array.from({ length: columnCount }).map((_, idx) => (
                <th
                  key={idx}
                  className="px-4 py-3 font-medium border-b border-gray-700"
                >
                  <span className={!headers[idx] ? 'opacity-0' : ''}>
                    {headers[idx] || '\u00A0'}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
        )}
        <tbody>
          {rows.map((row, rowIdx) => (
            <tr
              key={rowIdx}
              className={`${rowIdx % 2 === 0 ? 'bg-gray-900/50' : 'bg-gray-850/30'} hover:bg-gray-800/50 transition-colors`}
            >
              {Array.from({ length: columnCount }).map((_, colIdx) => (
                <td
                  key={colIdx}
                  className="px-4 py-3 text-gray-300 border-b border-gray-700/50"
                >
                  {row[colIdx] || ''}
                </td>
              ))}
            </tr>
          ))}
          {isStreaming && partialRow && partialRow.length > 0 && (
            <tr className="bg-gray-800/30">
              {Array.from({ length: columnCount }).map((_, colIdx) => (
                <td
                  key={colIdx}
                  className="px-4 py-3 text-gray-400 border-b border-gray-700/50"
                >
                  {partialRow[colIdx] || ''}
                  {colIdx === partialRow.length - 1 && (
                    <span className="inline-block w-1 h-4 ml-1 bg-green-500 rounded-sm animate-pulse align-middle" />
                  )}
                </td>
              ))}
            </tr>
          )}
          {isStreaming && hasSeparator && rows.length === 0 && !partialRow && (
            <tr className="bg-gray-900/50">
              {Array.from({ length: columnCount }).map((_, colIdx) => (
                <td
                  key={colIdx}
                  className="px-4 py-3 border-b border-gray-700/50"
                >
                  <div className="h-5" />
                </td>
              ))}
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default StreamTable;
