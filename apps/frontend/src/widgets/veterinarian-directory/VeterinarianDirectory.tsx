import { useSearchParams } from 'react-router-dom';
import { VeterinarianList } from '@features/veterinarian-list/VeterinarianList';
import { t } from '@shared/i18n';

function useInitialPage(): number {
  const [searchParams] = useSearchParams();
  const raw = searchParams.get('page');
  if (!raw) return 1;
  const parsed = Number(raw);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : 1;
}

export function VeterinarianDirectory() {
  const initialPage = useInitialPage();
  return (
    <div className="px-4 py-8 sm:px-6 lg:px-8">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white sm:text-3xl mb-6">
        {t('veterinarians.title')}
      </h2>
      <VeterinarianList initialPage={initialPage} />
    </div>
  );
}
