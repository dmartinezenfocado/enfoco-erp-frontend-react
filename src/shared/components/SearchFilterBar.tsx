import { Search } from 'lucide-react';
import { useI18n } from '../../core/i18n/useI18n';

export interface FilterOption {
  value: string;
  label: string;
}

interface SearchFilterBarProps {
  query: string;
  onQueryChange: (next: string) => void;
  placeholder?: string;
  filters?: FilterOption[];
  activeFilter?: string;
  onFilterChange?: (value: string) => void;
}

export function SearchFilterBar({
  query,
  onQueryChange,
  placeholder,
  filters,
  activeFilter,
  onFilterChange,
}: SearchFilterBarProps) {
  const { t } = useI18n();

  return (
    <div className="toolbar">
      <div style={{ position: 'relative', flex: '1 1 260px', maxWidth: 380 }}>
        <Search
          size={15}
          color="var(--ink-muted)"
          style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}
          aria-hidden="true"
        />
        <input
          type="search"
          className="input"
          style={{ paddingLeft: 34 }}
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder={placeholder ?? t('common.search')}
          aria-label={placeholder ?? t('common.search')}
        />
      </div>

      {filters && onFilterChange && (
        <div className="filter-pills" role="group">
          {filters.map((filter) => (
            <button
              key={filter.value}
              type="button"
              className={`pill-btn ${activeFilter === filter.value ? 'active' : ''}`}
              onClick={() => onFilterChange(filter.value)}
            >
              {filter.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

