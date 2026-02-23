import type { Filter } from '../types';

interface Props {
  filter: Filter;
  onFilterChange: (f: Filter) => void;
  activeCount: number;
  completedCount: number;
  onClearCompleted: () => void;
}

const FILTER_LABELS: Record<Filter, string> = {
  all: 'すべて',
  active: '未完了',
  completed: '完了',
};

export function FilterBar({
  filter,
  onFilterChange,
  activeCount,
  completedCount,
  onClearCompleted,
}: Props) {
  return (
    <div className="filter-bar">
      <span className="todo-count">{activeCount}件残り</span>
      <div className="filter-buttons">
        {(Object.keys(FILTER_LABELS) as Filter[]).map(f => (
          <button
            key={f}
            onClick={() => onFilterChange(f)}
            className={`filter-btn${filter === f ? ' active' : ''}`}
          >
            {FILTER_LABELS[f]}
          </button>
        ))}
      </div>
      {completedCount > 0 && (
        <button onClick={onClearCompleted} className="clear-btn">
          完了済みを削除
        </button>
      )}
    </div>
  );
}
