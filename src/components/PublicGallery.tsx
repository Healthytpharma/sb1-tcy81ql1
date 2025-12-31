import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { Calendar, Building2, Lock } from 'lucide-react';

interface Poster {
  id: string;
  image_url: string;
  title: string;
  presenting_author: string;
  institution: string;
  conference: string;
  year: number;
}

interface PublicGalleryProps {
  onSignUpClick: () => void;
}

export function PublicGallery({ onSignUpClick }: PublicGalleryProps) {
  const [posters, setPosters] = useState<Poster[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPosters();
  }, []);

  const fetchPosters = async () => {
    try {
      setLoading(true);
      const { data } = await supabase
        .from('posters')
        .select('id, image_url, title, presenting_author, institution, conference, year')
        .order('created_at', { ascending: false })
        .limit(12);

      setPosters(data || []);
    } catch (err) {
      console.error('Failed to load posters:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-gray-600">Loading preview...</div>
      </div>
    );
  }

  if (posters.length === 0) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <p className="text-gray-600 text-lg mb-2">Gallery coming soon</p>
          <p className="text-gray-500 text-sm">Be among the first to share your research</p>
        </div>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3">
      {posters.map((poster) => (
        <div
          key={poster.id}
          className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow group"
        >
          <div className="aspect-[3/4] relative overflow-hidden bg-gray-100">
            <img
              src={poster.image_url}
              alt="Research Poster"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 blur-lg"
              loading="lazy"
            />

            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black bg-opacity-40 hover:bg-opacity-30 transition-colors">
              <Lock size={48} className="text-white mb-2" />
              <p className="text-white font-semibold text-center px-4">Sign in to view</p>
            </div>
          </div>

          <div className="p-4">
            {poster.title && (
              <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2 text-sm">
                {poster.title}
              </h3>
            )}

            <div className="space-y-1.5 text-xs text-gray-600">
              <div className="line-clamp-1 font-medium text-gray-700">
                {poster.presenting_author}
              </div>

              <div className="flex items-center gap-1.5">
                <Building2 size={14} className="text-gray-400 flex-shrink-0" />
                <span className="line-clamp-1">{poster.institution}</span>
              </div>

              <div className="flex items-center gap-1.5">
                <Calendar size={14} className="text-gray-400 flex-shrink-0" />
                <span>{poster.conference}, {poster.year}</span>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
