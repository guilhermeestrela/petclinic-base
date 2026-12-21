import { useState, useEffect, useCallback } from 'react';
import { fetchVeterinarians } from '@shared/api/veterinarians';
import type { Veterinarian, VeterinarianPage } from '@entities/veterinarian/types';
import { t } from '@shared/i18n';
import { VeterinarianCard } from './VeterinarianCard';
import { Pagination } from './Pagination';

interface VeterinarianListProps {
  initialPage?: number;
}

export function VeterinarianList({ initialPage = 1 }: VeterinarianListProps) {
  const [veterinarians, setVeterinarians] = useState<Veterinarian[]>([]);
  const [page, setPage] = useState(initialPage);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadPage = useCallback(async (pageNum: number) => {
    setLoading(true);
    setError(null);
    try {
      const data: VeterinarianPage = await fetchVeterinarians({ page: pageNum });
      setVeterinarians(data.data);
      setTotalPages(data.totalPages);
      setPage(pageNum);
    } catch (err) {
      setError('An error occurred while loading veterinarians.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadPage(initialPage);
  }, [initialPage, loadPage]);

  const handlePageChange = useCallback((newPage: number) => {
    void loadPage(newPage);
  }, [loadPage]);

  if (loading) {
    return (
      <div className="flex justify-center items-center py-8">
        <div className="text-gray-500 dark:text-gray-400">
          {t('veterinarians.loading')}
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-8">
        <div className="text-red-600 dark:text-red-400">
          {error}
        </div>
      </div>
    );
  }

  if (veterinarians.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="text-gray-500 dark:text-gray-400">
          {t('veterinarians.empty')}
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="space-y-4">
        {veterinarians.map((veterinarian) => (
          <VeterinarianCard key={veterinarian.id} veterinarian={veterinarian} />
        ))}
      </div>
      {totalPages > 1 && (
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      )}
    </div>
  );
}
