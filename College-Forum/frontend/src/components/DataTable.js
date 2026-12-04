import React from 'react';
import { LuEye, LuPencil, LuTrash2 } from 'react-icons/lu';

export default function DataTable({ columns, data, onView, onEdit, onDelete, actions = true }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-xs">
        <thead>
          <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
            {columns.map((col) => (
              <th key={col.key} className="text-left py-3 px-3 font-medium" style={{ color: '#9CA3AF' }}>{col.label}</th>
            ))}
            {actions && <th className="text-right py-3 px-3 font-medium" style={{ color: '#9CA3AF' }}>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {data.map((row, i) => (
            <tr key={row.id || i} className="transition-colors hover:opacity-80" style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}>
              {columns.map((col) => (
                <td key={col.key} className="py-3 px-3" style={{ color: '#D1D5DB' }}>
                  {col.render ? col.render(row[col.key], row) : row[col.key] ?? '-'}
                </td>
              ))}
              {actions && (
                <td className="py-3 px-3 text-right">
                  <div className="flex justify-end gap-2">
                    {onView && <button onClick={() => onView(row)} style={{ color: '#3B82F6' }} className="hover:opacity-70"><LuEye size={14} /></button>}
                    {onEdit && <button onClick={() => onEdit(row)} style={{ color: '#F97316' }} className="hover:opacity-70"><LuPencil size={14} /></button>}
                    {onDelete && <button onClick={() => onDelete(row)} style={{ color: '#EF4444' }} className="hover:opacity-70"><LuTrash2 size={14} /></button>}
                  </div>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
