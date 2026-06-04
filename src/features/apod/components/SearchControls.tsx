import { Button } from '../../../components/ui/Button';
import { Card } from '../../../components/ui/Card';

type SearchControlsProps = {
  selectedDate: string;
  maxDate: string;
  isLoading: boolean;
  onDateChange: (date: string) => void;
  onSearchDate: () => void;
  onRandom: () => void;
  onToday: () => void;
};

export function SearchControls({
  selectedDate,
  maxDate,
  isLoading,
  onDateChange,
  onSearchDate,
  onRandom,
  onToday,
}: SearchControlsProps) {
  return (
    <Card className="p-5">
      <div className="flex flex-col gap-3 md:flex-row">
        <input
          type="date"
          value={selectedDate}
          max={maxDate}
          onChange={(event) => onDateChange(event.target.value)}
          className="h-12 flex-1 rounded-xl border border-white/10 bg-slate-900 px-4 text-white outline-none ring-blue-400 transition focus:ring-2"
        />

        <Button
          variant="primary"
          onClick={onSearchDate}
          disabled={isLoading || !selectedDate}
        >
          Search date
        </Button>

        <Button variant="secondary" onClick={onRandom} disabled={isLoading}>
          Random
        </Button>

        <Button onClick={onToday} disabled={isLoading}>
          Today
        </Button>
      </div>
    </Card>
  );
}