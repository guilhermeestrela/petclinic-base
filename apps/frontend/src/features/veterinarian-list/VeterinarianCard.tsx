import type { Veterinarian } from '@entities/veterinarian/types';
import { t } from '@shared/i18n';

interface VeterinarianCardProps {
  veterinarian: Veterinarian;
}

export function VeterinarianCard({ veterinarian }: VeterinarianCardProps) {
  const { firstName, lastName, specialties } = veterinarian;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-4">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
        {firstName} {lastName}
      </h3>
      {specialties && specialties.length > 0 ? (
        <ul className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          {specialties.map((specialty, index) => (
            <li key={index}>{specialty}</li>
          ))}
        </ul>
      ) : (
        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400 italic">
          {t('veterinarians.noSpecialties')}
        </p>
      )}
    </div>
  );
}
