import { useNavigate } from 'react-router-dom';
import { Heart, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import PetImage from '../common/PetImage';

export default function PetCard({
  pet,
  showAdoptButton = false,
  isWishlisted = false,
  onToggleWishlist,
}) {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleGoToPet = () => {
    const target = `/pets/${pet._id}`;
    if (!user) {
      navigate('/login', { state: { from: { pathname: target } } });
      return;
    }
    navigate(target);
  };

  const isAvailable = pet.status === 'available';

  return (
    <motion.article
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="flex h-full flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:shadow-md dark:border-stone-800 dark:bg-stone-900"
    >
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100 dark:bg-stone-800">
        <PetImage
          src={pet.imageUrl}
          alt={`${pet.name} (${pet.species})`}
          className="h-full w-full object-cover transition duration-300 hover:scale-105"
        />
        <span
          className={`absolute left-3 top-3 rounded-full px-2.5 py-1 text-xs font-semibold ${
            isAvailable
              ? 'bg-emerald-600 text-white'
              : 'bg-stone-800/85 text-stone-100'
          }`}
        >
          {isAvailable ? 'Available' : 'Adopted'}
        </span>

        {user && onToggleWishlist && (
          <button
            type="button"
            onClick={() => onToggleWishlist(pet._id, isWishlisted)}
            aria-label={isWishlisted ? `Remove ${pet.name} from wishlist` : `Save ${pet.name} to wishlist`}
            className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-stone-700 shadow-sm transition hover:bg-white dark:bg-stone-900/90 dark:text-stone-200"
          >
            <Heart
              className={`h-4 w-4 ${
                isWishlisted ? 'fill-rose-500 text-rose-500' : ''
              }`}
            />
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-2">
          <div>
            <h3 className="text-lg font-bold text-stone-900 dark:text-white">
              {pet.name}
            </h3>
            <p className="text-sm text-stone-600 dark:text-stone-400">
              {pet.species} &middot; {pet.breed}
            </p>
          </div>
          <span className="shrink-0 rounded-lg bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-800 dark:bg-amber-950/60 dark:text-amber-300">
            ${pet.adoptionFee}
          </span>
        </div>

        <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-stone-600 dark:text-stone-400">
          <span>
            {pet.age} {pet.age === 1 ? 'yr' : 'yrs'} &middot; {pet.gender}
          </span>
          <span className="flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5 text-teal-600 dark:text-teal-400" />
            {pet.location}
          </span>
        </div>

        <div className="mt-auto flex gap-2.5 pt-5">
          <button
            type="button"
            onClick={handleGoToPet}
            className="flex-1 rounded-xl border border-teal-600 px-3.5 py-2 text-sm font-semibold text-teal-700 transition hover:bg-teal-50 dark:border-teal-500 dark:text-teal-300 dark:hover:bg-teal-950/50"
          >
            View Details
          </button>
          {showAdoptButton && (
            <button
              type="button"
              onClick={handleGoToPet}
              className="flex-1 rounded-xl bg-teal-600 px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-teal-700"
            >
              Adopt Now
            </button>
          )}
        </div>
      </div>
    </motion.article>
  );
}
