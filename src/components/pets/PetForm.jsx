import { useForm } from 'react-hook-form';

const SPECIES_OPTIONS = ['Dog', 'Cat', 'Bird', 'Rabbit', 'Other'];
const GENDER_OPTIONS = ['Male', 'Female'];

export default function PetForm({
  defaultValues,
  ownerEmail,
  onSubmit,
  isSubmitting = false,
  submitLabel = 'Save Pet',
  onCancel,
}) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: defaultValues?.name || '',
      species: defaultValues?.species || 'Dog',
      breed: defaultValues?.breed || '',
      age: defaultValues?.age ?? '',
      gender: defaultValues?.gender || 'Male',
      imageUrl: defaultValues?.imageUrl || '',
      healthStatus: defaultValues?.healthStatus || 'Healthy',
      vaccinationStatus: defaultValues?.vaccinationStatus || 'Fully Vaccinated',
      location: defaultValues?.location || '',
      adoptionFee: defaultValues?.adoptionFee ?? '',
      description: defaultValues?.description || '',
    },
  });

  const inputClass =
    'w-full rounded-xl border border-stone-300 bg-white px-3.5 py-2.5 text-sm text-stone-900 dark:border-stone-700 dark:bg-stone-800 dark:text-stone-100';
  const labelClass =
    'mb-1 block text-sm font-medium text-stone-700 dark:text-stone-300';

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="pet-name" className={labelClass}>
            Pet Name
          </label>
          <input
            id="pet-name"
            type="text"
            {...register('name', { required: 'Pet name is required' })}
            className={inputClass}
            placeholder="Bella"
          />
          {errors.name && (
            <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="pet-species" className={labelClass}>
            Species
          </label>
          <select
            id="pet-species"
            {...register('species', { required: 'Species is required' })}
            className={inputClass}
          >
            {SPECIES_OPTIONS.map((sp) => (
              <option key={sp} value={sp}>
                {sp}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="pet-breed" className={labelClass}>
            Breed
          </label>
          <input
            id="pet-breed"
            type="text"
            {...register('breed', { required: 'Breed is required' })}
            className={inputClass}
            placeholder="Golden Retriever"
          />
          {errors.breed && (
            <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
              {errors.breed.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="pet-age" className={labelClass}>
            Age (years)
          </label>
          <input
            id="pet-age"
            type="number"
            step="0.5"
            min="0"
            {...register('age', {
              required: 'Age is required',
              min: { value: 0, message: 'Age cannot be negative' },
            })}
            className={inputClass}
            placeholder="2"
          />
          {errors.age && (
            <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
              {errors.age.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="pet-gender" className={labelClass}>
            Gender
          </label>
          <select
            id="pet-gender"
            {...register('gender', { required: 'Gender is required' })}
            className={inputClass}
          >
            {GENDER_OPTIONS.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="pet-fee" className={labelClass}>
            Adoption Fee ($)
          </label>
          <input
            id="pet-fee"
            type="number"
            min="0"
            {...register('adoptionFee', {
              required: 'Adoption fee is required',
              min: { value: 0, message: 'Fee cannot be negative' },
            })}
            className={inputClass}
            placeholder="75"
          />
          {errors.adoptionFee && (
            <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
              {errors.adoptionFee.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="pet-health" className={labelClass}>
            Health Status
          </label>
          <input
            id="pet-health"
            type="text"
            {...register('healthStatus', { required: 'Health status is required' })}
            className={inputClass}
            placeholder="Healthy"
          />
          {errors.healthStatus && (
            <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
              {errors.healthStatus.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="pet-vaccination" className={labelClass}>
            Vaccination Status
          </label>
          <input
            id="pet-vaccination"
            type="text"
            {...register('vaccinationStatus', {
              required: 'Vaccination status is required',
            })}
            className={inputClass}
            placeholder="Fully Vaccinated"
          />
          {errors.vaccinationStatus && (
            <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
              {errors.vaccinationStatus.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="pet-location" className={labelClass}>
            Location
          </label>
          <input
            id="pet-location"
            type="text"
            {...register('location', { required: 'Location is required' })}
            className={inputClass}
            placeholder="Portland, OR"
          />
          {errors.location && (
            <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
              {errors.location.message}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="pet-owner-email" className={labelClass}>
            Owner Email
          </label>
          <input
            id="pet-owner-email"
            type="email"
            value={ownerEmail || ''}
            readOnly
            className="w-full rounded-xl border border-stone-200 bg-stone-100 px-3.5 py-2.5 text-sm text-stone-600 dark:border-stone-700 dark:bg-stone-800/70 dark:text-stone-400"
          />
        </div>
      </div>

      <div>
        <label htmlFor="pet-image" className={labelClass}>
          Image URL (direct link from imgbb or postimage)
        </label>
        <input
          id="pet-image"
          type="url"
          {...register('imageUrl', { required: 'Image URL is required' })}
          className={inputClass}
          placeholder="https://i.ibb.co/... or https://i.postimg.cc/..."
        />
        <p className="mt-1 text-xs text-stone-500 dark:text-stone-400">
          Paste the direct image link ending in .jpg, .png, or .webp so it loads properly.
        </p>
        {watch('imageUrl') && (
          <div className="mt-2 h-32 w-48 overflow-hidden rounded-xl border border-stone-200 bg-stone-100 dark:border-stone-700 dark:bg-stone-800">
            <img
              src={watch('imageUrl')}
              alt="Pet preview"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover"
            />
          </div>
        )}
        {errors.imageUrl && (
          <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
            {errors.imageUrl.message}
          </p>
        )}
      </div>

      <div>
        <label htmlFor="pet-description" className={labelClass}>
          Description
        </label>
        <textarea
          id="pet-description"
          rows={4}
          {...register('description', { required: 'Description is required' })}
          className={inputClass}
          placeholder="Describe temperament, energy level, and ideal home..."
        />
        {errors.description && (
          <p className="mt-1 text-xs text-rose-600 dark:text-rose-400">
            {errors.description.message}
          </p>
        )}
      </div>

      <div className="flex flex-wrap justify-end gap-3 pt-2">
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-xl border border-stone-300 px-5 py-2.5 text-sm font-semibold text-stone-700 transition hover:bg-stone-50 dark:border-stone-700 dark:text-stone-200 dark:hover:bg-stone-800"
          >
            Cancel
          </button>
        )}
        <button
          type="submit"
          disabled={isSubmitting}
          className="rounded-xl bg-teal-600 px-6 py-2.5 text-sm font-semibold text-white transition hover:bg-teal-700 disabled:opacity-60"
        >
          {isSubmitting ? 'Saving...' : submitLabel}
        </button>
      </div>
    </form>
  );
}
